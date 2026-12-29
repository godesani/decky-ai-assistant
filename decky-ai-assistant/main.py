import asyncio as a
import contextlib, json, os, signal, time, glob, re
from pathlib import Path
import decky

import pwd, shutil
USER=pwd.getpwuid(os.getuid())
HOME=Path(USER.pw_dir)
ROOT=HOME/'.local/share/decky-ai-assistant'
legacy=HOME/'.local/share/decky-codex-ai'
if not ROOT.exists() and legacy.is_dir(): ROOT=legacy
TASK=ROOT/'tasks'
PATH=f"{ROOT}/bin:{HOME}/.local/bin:/usr/local/bin:/usr/bin:/bin"
def cli(key):
    name={'codex':'codex','claude':'claude','gemini':'agy'}[key]
    return shutil.which(name,path=PATH) or name
BIN=cli('codex')
CHECK={'codex':['login','status'],'claude':['auth','status'],'gemini':['login','--status']}
SETUP=Path(__file__).resolve().with_name("setup.sh")
RUNTIME=f"/run/user/{os.getuid()}"
KEYS={'L4':(13,2),'R4':(13,4),'L5':(9,128),'R5':(10,1)}
ENV=dict(HOME=str(HOME),USER=USER.pw_name,XDG_RUNTIME_DIR=RUNTIME,
         DBUS_SESSION_BUS_ADDRESS=f'unix:path={RUNTIME}/bus',PATH=PATH,LANG='C.UTF-8',OPENBLAS_NUM_THREADS='1')
# Antigravity uses a separate profile for SSH logins. Only probe the
# existing noninteractive profile after the desktop keyring check fails.
AGY_ENV=dict(ENV)
async def proc(*args):
    return await a.create_subprocess_exec(*args,cwd=TASK,env=AGY_ENV if args[0]==cli('gemini') else ENV,start_new_session=True,
        stdin=a.subprocess.PIPE,stdout=a.subprocess.PIPE,stderr=a.subprocess.DEVNULL)

async def end(p):
    if p.returncode is None:
        with contextlib.suppress(ProcessLookupError): os.killpg(p.pid,signal.SIGKILL)
        await p.wait()

async def run(*args,data=b'',limit=30):
    p=await proc(*args)
    try:
        out,_=await a.wait_for(p.communicate(data),limit)
        if p.returncode: raise RuntimeError(Path(args[0]).name+' 실행 실패 · 로그인 및 연결 확인')
        return out.decode(errors='replace').strip()
    finally: await end(p)

def pressed(b,keys):
    return len(b)>=14 and b[:3]==b'\x01\x00\x09' and all(b[KEYS[k][0]]&KEYS[k][1] for k in keys)

class Plugin:
    async def _main(self):
        if os.getuid()==0: raise RuntimeError('Do not run as root')
        TASK.mkdir(mode=0o700,parents=True,exist_ok=True)
        self.provider='codex'
        self.accounts={k:'확인 전' for k in CHECK}
        self.models=[]
        self.model=''
        self.desktop=False
        self.cfg=ROOT/'controls.json'
        self.keys=['L4']
        self.tts=False
        with contextlib.suppress(Exception):
            c=json.loads(self.cfg.read_text())
            if 1<=len(c['keys'])<=2 and all(k in KEYS for k in c['keys']): self.keys=c['keys']
            self.tts=bool(c['tts'])
            if c.get('provider') in CHECK: self.provider=c['provider']
            self.model=c.get('gemini','')
        self.on=self.remote=self.hid=False
        self.phase='꺼짐'
        self.text=self.answer=self.code=''
        self.expiry=0
        self.job=self.watch=None
        self.lock=a.Lock()
        self.stop=a.Event()
        self.source=''
        self.remote_proc=None
        self.remote_watch=None
        self.rev=0
        self.desktop=await self._desktop()
        self.entry=HOME/'.local/share/applications/decky-ai-assistant.desktop'
        if SETUP.parent.name=='decky-ai-assistant' and SETUP.parent.parent.name=='plugins':
            with contextlib.suppress(OSError):
                self.entry.parent.mkdir(parents=True,exist_ok=True)
                if not self.entry.exists() or 'X-DeckyAI=true' in self.entry.read_text():
                    self.entry.write_text('[Desktop Entry]\nType=Application\nName=Decky AI Assistant - Login\nName[ko]=Decky AI Assistant 로그인\nX-DeckyAI=true\nIcon=utilities-terminal\nExec=/usr/bin/konsole --hold -e /usr/bin/bash "' + str(SETUP) + '"\nTerminal=false\nCategories=Utility;\n')
        decky.logger.info('Decky AI Assistant ready • microphone off')

    async def state(self):
        return dict(provider=self.provider,accounts=self.accounts,desktop=self.desktop,voice=(ROOT/'ko.bin').is_file() and (ROOT/'libs/pywhispercpp').is_dir(),models=self.models,model=self.model,on=self.on,keys=self.keys,tts=self.tts,hid=self.hid,phase=self.phase,
            text=self.text,answer=self.answer,remote=self.remote,rev=self.rev,
            code=self.code if time.monotonic()<self.expiry else '')

    def _notice(self,phase):
        self.phase=phase
        self.rev+=1

    async def _listen(self):
        while self.on:
            fd=None
            try:
                path=next(p for p in glob.glob('/dev/input/by-id/*Steam_Controller_*-if02-hidraw')
                    if '000028DE:00001205' in (Path('/sys/class/hidraw')/Path(p).resolve().name/'device/uevent').read_text())
                fd=os.open(path,os.O_RDONLY|os.O_NONBLOCK)
                down=None
                last=time.monotonic()
                while self.on:
                    await a.sleep(.04)
                    b=None
                    with contextlib.suppress(BlockingIOError):
                        for _ in range(64):
                            b=os.read(fd,64)
                            if not b: raise OSError()
                    if b is None:
                        if time.monotonic()-last>1: raise OSError()
                        continue
                    last=time.monotonic()
                    self.hid=True
                    now=pressed(b,self.keys)
                    if now and down is False: self._begin('key')
                    elif not now and down and self.source=='key': self.stop.set()
                    down=now
            except (OSError,StopIteration):
                self.hid=False
                if self.source=='key': self.stop.set()
                await a.sleep(2)
            finally:
                if fd is not None: os.close(fd)

    def _begin(self,source):
        if not self.on or (self.job and not self.job.done()): return
        if not (ROOT/'ko.bin').is_file(): return self._notice('음성 인식을 먼저 설치하세요')
        self.stop.clear()
        self.source=source
        self.text=self.answer=''
        self._notice('녹음 중')
        self.job=a.create_task(self._guard(self._record))

    async def _guard(self,fn):
        try: await fn()
        except a.TimeoutError: self._notice('시간 초과 · 다시 시도하세요')
        except Exception as e:
            decky.logger.warning(type(e).__name__+' in '+self.phase)
            self._notice(str(e)[:100] if isinstance(e,RuntimeError) else '실행 실패 · 다시 시도하세요')
        finally: self.source=''

    async def _record(self):
        p=await proc('/usr/bin/pw-record','--raw','--rate=16000','--channels=1','--format=s16','-')
        buf=bytearray()
        try:
            until=time.monotonic()+20
            while not self.stop.is_set() and time.monotonic()<until and len(buf)<640000:
                try: chunk=await a.wait_for(p.stdout.read(4096),.15)
                except a.TimeoutError: continue
                if not chunk: raise RuntimeError('마이크 연결을 확인하세요')
                buf.extend(chunk)
        finally: await end(p)
        if len(buf)<12800: return self._notice('조금 더 길게 눌러 주세요')
        self._notice('한국어 인식 중')
        self.text=await run('/usr/bin/python3',str(Path(__file__).with_name('voice.py')),data=bytes(buf),limit=65)
        self.text=self.text.replace('스팀텍','스팀덱')
        self._notice('명령 확인' if self.text else '목소리가 들리지 않았어요')

    async def _check(self,key):
        if not shutil.which(cli(key),path=PATH):
            self.accounts[key]='미설치'
            return False
        try:
            try:
                await run(cli(key),*CHECK[key],limit=12)
            except RuntimeError:
                if key!='gemini': raise
                if 'SSH_CLIENT' in AGY_ENV: AGY_ENV.pop('SSH_CLIENT')
                else: AGY_ENV['SSH_CLIENT']='local'
                await run(cli(key),*CHECK[key],limit=12)
            self.accounts[key]='로그인됨'
            return True
        except Exception:
            self.accounts[key]='로그인 필요'
            return False

    async def _desktop(self):
        try:
            env=await run('/usr/bin/systemctl','--user','show-environment',limit=4)
            return any(line.startswith('XDG_CURRENT_DESKTOP=') and 'kde' in line.lower() for line in env.splitlines())
        except Exception: return False

    async def _refresh(self):
        self.desktop=await self._desktop()
        await a.gather(*(self._check(k) for k in CHECK))

    async def _models(self):
        if self.models: return
        raw=await run(cli('gemini'),'models',limit=25)
        self.models=list(dict.fromkeys(re.findall(r'(?m)^(gemini-[A-Za-z0-9._-]+)\s',raw)))
        if not self.models: raise RuntimeError('Gemini 모델 목록을 확인하지 못했어요')
        if self.model not in self.models:
            self.model=next((m for m in self.models if m.endswith('-medium')),self.models[0])

    async def _ask(self,write):
        self._notice('답변 준비 중')
        prompt='스팀덱 사용자에게 한국어로 짧게 답하세요. 비밀번호·토큰·개인정보를 읽거나 노출하지 마세요. 외부 전송, 삭제, sudo, 보안 설정 변경은 금지합니다. '
        prompt+=('쓰기 허용 범위는 현재 작업 폴더뿐입니다. ' if write else '조회만 허용됩니다. ')+self.text
        key=self.provider
        if not await self._check(key): raise RuntimeError('선택한 서비스 로그인을 확인하세요')
        if key=='codex':
            args=[cli(key),'exec','--ephemeral','--skip-git-repo-check','-s',
                  'workspace-write' if write else 'read-only','-C',str(TASK),'-']
        else:
            if key=='claude':
                args=[cli(key),'-p','--restricted','--strict-mcp-config','--disable-slash-commands',
                      '--tools','Read,Edit,Write' if write else 'Read','--permission-mode',
                      'acceptEdits' if write else 'dontAsk','--no-session-persistence']
            else:
                await self._models()
                deny=['command(*)','unsandboxed(*)','mcp(*)','read_url(*)','execute_url(*)']
                if not write: deny.append('write_file(*)')
                args=[cli(key),'--no-server','--disable-slash-commands','--settings',
                      json.dumps({'permissions':{'deny':deny}}),'--model',self.model]
                if write: args+=['--mode','accept-edits']
                args+=['-p',prompt]
                prompt=''
        self.answer=await run(*args,data=prompt.encode(),limit=180)
        if not self.answer: raise RuntimeError('빈 응답 · 계정 사용량을 확인하세요')
        self._notice('답변 도착')
        if self.tts:
            with contextlib.suppress(Exception):
                await run('/usr/bin/espeak-ng','-v','ko','-s','155','--stdin',data=self.answer[:260].encode(),limit=70)

    async def _cancel(self):
        if self.job and not self.job.done():
            self.job.cancel()
            with contextlib.suppress(a.CancelledError): await self.job
        self.source=''
        self._notice('대기 중')

    async def _observe(self,p):
        while await p.stdout.read(4096): pass
        await p.wait()
        if self.remote_proc==p:
            self.remote=False
            self.remote_proc=None
            self.code=''
            self._notice("Claude 연결 종료 · 최초 실행은 데스크톱에서 폴더 신뢰 확인")

    async def _disconnect(self):
        if not self.remote: return
        if self.provider=='claude':
            p,self.remote_proc=self.remote_proc,None
            if p: await end(p)
        elif self.provider=='gemini':
            await run(cli('gemini'),'remote-control','stop')
        else:
            await run(cli('codex'),'remote-control','stop')
        self.remote=False
        self.code=''

    async def _pair(self):
        key=self.provider
        if not await self._check(key): raise RuntimeError('login')
        if key=='claude':
            if self.remote:
                self.expiry=time.monotonic()+120
                return
            p=await proc(cli(key),'remote-control','--spawn','session','--permission-mode','default','--name','Decky AI Assistant')
            self.remote_proc=p
            self.remote=True
            self.remote_watch=a.create_task(self._observe(p))
            self.code='Claude 앱 → Code에서 Decky AI Assistant 확인'
        elif key=='gemini':
            if not self.remote:
                status=await run(cli(key),'remote-control','status')
                if 'daemon status: active' in status.lower():
                    self._notice('이미 실행 중인 원격 세션 확인 필요')
                    return
                await run(cli(key),'remote-control','start','--session',limit=60)
                self.remote=True
            self.code='Antigravity의 Remote Control에서 이 기기를 선택하세요. 계정별 지원 범위가 다릅니다.'
        else:
            if not self.remote:
                await run(cli(key),'remote-control','start','--json',limit=50)
                self.remote=True
            reply=json.loads(await run(cli(key),'remote-control','pair','--json'))
            self.code=reply.get('manualPairingCode') or reply.get('manual_pairing_code') or reply.get('pairingCode') or reply.get('code') or reply.get('pairing_code') or 'ChatGPT 앱의 원격 연결에서 확인하세요'
        self.expiry=time.monotonic()+120

    async def _off(self):
        self.on=False
        if self.watch:
            self.watch.cancel()
            with contextlib.suppress(a.CancelledError): await self.watch
        await self._cancel()
        self.hid=False
        self.text=self.answer=self.code=''
        self._notice('꺼짐')
        await self._disconnect()

    async def action(self,op,value):
        async with self.lock:
            try:
                if op in ['off','restart']: await self._off()
                if op in ['on','restart'] and not self.on:
                    if not await self._check(self.provider):
                        self._notice('계정 연결 필요')
                        return await self.state()
                    self.on=True
                    self._notice('대기 중')
                    self.watch=a.create_task(self._listen())
                elif op=='refresh':
                    await self._refresh()
                    if self.provider=='gemini' and self.accounts['gemini']=='로그인됨':
                        with contextlib.suppress(Exception): await self._models()
                elif op=='setup' and value in (*CHECK,'voice','trust'):
                    self.desktop=await self._desktop()
                    if not self.desktop: self._notice('데스크톱 모드에서 실행하세요')
                    else:
                        await run('/usr/bin/systemd-run','--user','--collect','/usr/bin/konsole','--hold','-e','/usr/bin/bash',str(SETUP),value)
                        self._notice('Konsole에서 완료 후 새로고침')
                elif op=='provider' and value in CHECK:
                    if self.on or self.remote: await self._off()
                    self.provider=value
                    await self._check(value)
                    if value=='gemini' and self.accounts[value]=='로그인됨':
                        with contextlib.suppress(Exception): await self._models()
                elif op=='model' and value in self.models and self.provider=='gemini':
                    self.model=value
                elif op=='key'  and isinstance(value,list) and 1<=len(value)<=2 and all(k in KEYS for k in value):
                    self.keys=list(dict.fromkeys(value))
                elif op=='tts': self.tts=bool(value)
                elif op=='disconnect' and self.remote:
                    await self._disconnect()
                elif self.on:
                    if op=='record': self._begin('panel')
                    elif op=='stop': self.stop.set()
                    elif op=='cancel': await self._cancel()
                    elif op in ['ask','write'] and isinstance(value,str) and value.strip() and len(value)<=1200:
                        await self._cancel()
                        self.text=value.strip()
                        self.answer=''
                        self.job=a.create_task(self._guard(lambda:self._ask(op=='write')))
                    elif op=='pair': await self._pair()
                if op in ['key','tts','provider','model']:
                    self.cfg.write_text(json.dumps(dict(keys=self.keys,tts=self.tts,provider=self.provider,gemini=self.model)))
            except Exception as e:
                self._notice('연결 실패 · 계정 및 원격 권한 확인' if op=='pair' else '연결 실패 · 로그인과 네트워크를 확인하세요')
                decky.logger.warning('control '+op+' '+type(e).__name__)
            return await self.state()

    async def _uninstall(self):
        with contextlib.suppress(OSError):
            if 'X-DeckyAI=true' in self.entry.read_text(): self.entry.unlink()

    async def _unload(self):
        await self._off()
