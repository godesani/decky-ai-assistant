"""Offline checks: never use real credentials, HID hardware or the network."""
import subprocess, sys, types, tempfile, unittest, os, logging, asyncio
from unittest.mock import patch
from pathlib import Path
from urllib.parse import urlencode, urlsplit
sys.path.insert(0, str(Path(__file__).parent/'decky-ai-assistant'))
sys.modules['decky']=types.SimpleNamespace(logger=logging.getLogger())
import main

class Tests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        folder=tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        base=Path(folder.name)
        self.calls=[]
        self.ps=''
        async def fake(*args,**kwargs):
            self.calls.append(args)
            if '-U' in args: return self.ps
            if 'pair' in args: return '{"pairingCode":"TEST-QR","manualPairingCode":"TEST-ONLY"}'
            if 'models' in args: return 'gemini-test-medium Test'
            if 'status' in args: return 'Daemon status: inactive'
            return 'ok'
        mock=patch.multiple(main,HOME=base,ROOT=base,TASK=base/'tasks',MARK=base/'remote.json',READY_WAIT=.1,run=fake,cli=lambda x:x)
        mock.start()
        self.addCleanup(mock.stop)
        self.p=main.Plugin()
        with patch.object(os,'getuid',return_value=1000):
            await self.p._main()
        async def signed(k): return True
        self.p._check=signed

    async def test_buttons(self):
        for k,(i,mask) in main.KEYS.items():
            b=bytearray(64)
            b[:3]=bytes([1,0,9])
            b[i]=mask
            for j in main.KEYS:
                self.assertEqual(main.pressed(b,[j]),k==j)
                if k!=j:self.assertFalse(main.pressed(b,[j,k]))

    async def test_providers(self):
        for k in main.CHECK:
            await self.p.action('provider',k)
            self.p.text='안녕'
            await self.p._ask(False)
            self.assertEqual(self.calls[-1][0],k)
            self.assertEqual(self.p.answer,'ok')
            self.assertNotIn('--dangerously-skip-permissions',self.calls[-1])
        await self.p.action('provider','unexpected')
        self.assertEqual(self.p.provider,'gemini')

    async def test_pair_off(self):
        self.assertFalse(self.p.remote)
        await self.p._pair()
        self.assertEqual((await self.p.state())['code'],'TEST-ONLY')
        self.assertEqual((await self.p.state())['qr'],'TEST-QR')
        self.assertTrue(main.MARK.exists())
        await self.p._off()
        self.assertFalse(self.p.remote)
        self.assertIn(('codex','remote-control','stop'),self.calls)
        self.assertFalse(main.MARK.exists())
        self.assertFalse((await self.p.state())['code'])

    async def test_google_session(self):
        self.p.provider='gemini'
        await self.p._pair()
        self.assertIn('--session',self.calls[-1])
        await self.p._off()
        self.assertIn(('gemini','remote-control','stop'),self.calls)

    async def test_adopt_and_sweep(self):
        main.MARK.write_text('{"provider":"codex","pid":0}')
        self.ps=' 11 /x/codex app-server --remote-control --listen unix://\n 12 /x/codex app-server daemon pid-update-loop\n'
        await self.p._adopt()
        self.assertTrue(self.p.remote)
        with patch.object(os,'kill') as kill:
            await self.p._sweep()
            kill.assert_not_called()
            self.ps=' 12 /x/codex app-server daemon pid-update-loop\n 13 sh -c codex app-server --remote-control\n'
            await self.p._off()
            self.assertEqual({c.args[0] for c in kill.call_args_list},{12})
        self.assertFalse(self.p.remote)

    async def test_game_mode_login(self):
        done=asyncio.Event()
        ended,extras=[],[]
        self.sign_in_later()
        class Process:
            returncode=None
            async def wait(self):
                await done.wait()
                return 0
        async def start(*args,merge=False,extra=None):
            self.calls.append(args)
            p=Process()
            p.stdout=self.out=asyncio.StreamReader()
            extras.append(extra)
            return p
        async def end(p): ended.append(p)
        back='&redirect_uri=http%3A%2F%2Flocalhost%3A1455%2Fcallback&state=x'
        async def step(): return (await self.p.state())['login']
        def opened(url):
            subprocess.run([extras[-1]['BROWSER'],url],check=True)
        with patch.multiple(main,proc=start,end=end), patch.object(main.shutil,'which',return_value=None):
            # Codex: link in the output, delivered in two reads.
            link='https://auth.openai.com/oauth/authorize?a=1'+back
            await self.p.action('login',None)
            await asyncio.sleep(.05)
            self.assertIn('--install-only',[a for c in self.calls for a in c])
            self.out.feed_data(('see https://example.com/x?a=1'+back+'\n\n'+link[:-3]).encode())
            await asyncio.sleep(.4)
            self.assertEqual((await step())['url'],'')
            self.out.feed_data((link[-3:]+'\n\nOn a remote').encode())
            await asyncio.sleep(.4)
            self.assertEqual(await step(),dict(step='wait',url=link))
            box=Path(extras[-1]['BROWSER']).parent
            done.set()
            await self.p.login_job
            self.assertEqual((await step())['step'],'done')
            self.assertEqual(len(ended),1)
            self.assertFalse(box.exists())
            # Claude: the printed link needs a pasted code, so only the opened one counts.
            done.clear()
            await self.p.action('provider','claude')
            await self.p.action('login',None)
            await asyncio.sleep(.05)
            self.out.feed_data(b'visit:\nhttps://claude.ai/oauth/authorize?abc\nPaste code > ')
            await asyncio.sleep(.4)
            self.assertEqual((await step())['url'],'')
            link='https://claude.com/cai/oauth/authorize?a=1'+back
            opened(link)
            await asyncio.sleep(.4)
            self.assertEqual(await step(),dict(step='wait',url=link))
            # Switching AI stops the login. Gemini must not look like an SSH session.
            main.AGY_ENV['SSH_CLIENT']='local'
            await self.p.action('provider','gemini')
            self.assertEqual(len(ended),2)
            self.assertEqual(await step(),dict(step='',url=''))
            await self.p.action('login',None)
            await asyncio.sleep(.05)
            self.assertNotIn('SSH_CLIENT',main.AGY_ENV)
            self.assertEqual(extras[-1]['DISPLAY'],':0')
            link='https://accounts.google.com/o/oauth2/auth?a=1'+back
            opened(link)
            await asyncio.sleep(.4)
            self.assertEqual((await step())['url'],link)
            await self.p.action('login_stop',None)
            self.assertEqual(len(ended),3)

    def sign_in_later(self):
        # Signed out until a sign-in is waiting for the user.
        async def signed(k): return self.p.login['step'] in ('wait','phone','device','check')
        self.p._check=signed

    async def test_cancelled_install(self):
        self.sign_in_later()
        left=main.ROOT/'login-setup.x'
        async def slow(*args,**kwargs):
            left.mkdir()
            await asyncio.sleep(60)
        with patch.object(main,'run',slow), patch.object(main.shutil,'which',return_value=None):
            await self.p.action('login',None)
            await asyncio.sleep(.05)
            self.assertTrue(left.exists())
            await self.p.action('login_stop',None)
        self.assertFalse(left.exists())

    async def test_already_signed_in(self):
        with patch.object(main,'proc',side_effect=AssertionError('must not start')), patch.object(main.shutil,'which',return_value='x'):
            await self.p.action('login',None)
            await self.p.login_job
        self.assertEqual((await self.p.state())['login']['step'],'done')

    async def test_leftover_login_folder(self):
        left=main.ROOT/'login-old'
        left.mkdir()
        (left/'url').write_text('x')
        await self.p._unload()
        await self.p._main()
        self.assertFalse(left.exists())

    async def test_phone_login(self):
        done=asyncio.Event()
        got=[]
        self.sign_in_later()
        class Pipe:
            def write(self,data): got.append(data)
            async def drain(self): done.set()
        class Process:
            returncode=None
            stdin=Pipe()
            async def wait(self):
                await done.wait()
                return 0
        async def start(*args,merge=False,extra=None):
            self.calls.append(args)
            p=Process()
            p.stdout=self.out=asyncio.StreamReader()
            return p
        async def end(p): pass
        async def ask(link,data=None,path=None):
            u=urlsplit(link)
            r,w=await asyncio.open_connection(u.hostname,u.port)
            body=urlencode(data).encode() if data else b''
            w.write(f"{'POST' if data else 'GET'} {path or u.path} HTTP/1.1\r\nHost: x\r\nContent-Length: {len(body)}\r\n\r\n".encode()+body)
            text=(await r.read()).decode()
            w.close()
            return text
        url='https://claude.ai/oauth/authorize?a=1&b="2'
        with patch.multiple(main,proc=start,end=end), patch('phone.address',return_value='127.0.0.1'):
            await self.p.action('provider','claude')
            await self.p.action('login_phone',None)
            await asyncio.sleep(.05)
            self.out.feed_data(('visit:\n'+url+'\nPaste code > ').encode())
            await asyncio.sleep(.5)
            login=(await self.p.state())['login']
            self.assertEqual(login['step'],'phone')
            link=login['link']
            self.assertIn('404',await ask(link,path='/'))
            self.assertIn('404',await ask(link,dict(code='x'*20),path='/nope'))
            page=await ask(link)
            self.assertIn('href="https://claude.ai/oauth/authorize?a=1&amp;b=&quot;2"',page)
            self.assertIn('<b>claude.ai</b>',page)
            self.assertIn('400',(await ask(link,dict(code='short'))).split('\r\n')[0])
            self.assertEqual(got,[])
            self.assertIn('보냈어요',await ask(link,dict(code=' abc123\n#state9 ')))
            await self.p.login_job
            self.assertEqual(got,[b'abc123#state9\n'])
            self.assertEqual((await self.p.state())['login']['step'],'done')
            with self.assertRaises(OSError): await ask(link)
            # Codex: no local page, only its official page and the short code.
            done.clear()
            await self.p.action('provider','codex')
            await self.p.action('login_phone',None)
            await asyncio.sleep(.05)
            self.out.feed_data(b'1. Open\n   \x1b[94mhttps://auth.openai.com/codex/device\x1b[0m\n\n2. Enter this one-time code \x1b[90m(expires)\x1b[0m\n   \x1b[94mTEST-')
            await asyncio.sleep(.4)
            self.assertEqual((await self.p.state())['login']['step'],'open')
            self.out.feed_data(b'CODE1\x1b[0m\n')
            await asyncio.sleep(.4)
            self.assertEqual((await self.p.state())['login'],dict(step='device',url='',link='https://auth.openai.com/codex/device',code='TEST-CODE1'))
            done.set()
            await self.p.login_job
            self.assertEqual((await self.p.state())['login'],dict(step='done',url=''))

    async def test_claude_first_use(self):
        with patch.object(main,'claude_ready',return_value=(True,False)): self.p._claude_guide()
        self.assertIn('y/n',self.p.guide)
        self.assertNotIn('신뢰',self.p.guide)

    async def test_claude_session(self):
        class Process:
            pid=1
            stdout=asyncio.StreamReader()
            async def wait(self): return 0
        async def start(*args):
            self.calls.append(args)
            return Process()
        async def end(p): p.stdout.feed_eof()
        with patch.multiple(main,proc=start,end=end,claude_ready=lambda:(True,True)):
            self.p.provider='claude'
            await self.p._pair()
            self.assertIn('session',self.calls[-1])
            await self.p._off()
            await self.p.remote_watch
            self.assertFalse(self.p.remote)

if __name__=='__main__': unittest.main()
