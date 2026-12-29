import {callable,definePlugin,toaster} from '@decky/api'
import {qr,qrPath} from './qr.js'
// Use the loader's Steam-compatible controls rather than scanning Steam's private modules.
const controls=typeof DFL==='undefined' ? {} : DFL
const Group=controls.PanelSection||(({title,children})=><section><strong>{title}</strong>{children}</section>)
const Row=controls.PanelSectionRow||(({children})=><div style={{padding:'6px 0'}}>{children}</div>)
const ButtonItem=controls.ButtonItem||(({children,onClick,disabled})=><button disabled={disabled} onClick={onClick}>{children}</button>)
const ToggleField=controls.ToggleField||(({label,checked,disabled,onChange})=><ButtonItem disabled={disabled} onClick={()=>onChange(!checked)}>{label} · {checked?'ON':'OFF'}</ButtonItem>)
const TextField=controls.TextField||(({label,value,onChange})=><label>{label}<input value={value} onChange={onChange}/></label>)
const DropdownItemInternal=controls.DropdownItem
const React=SP_REACT
const {useState,useEffect}=React
function DropdownItem(props){
 if(DropdownItemInternal)return <DropdownItemInternal childrenContainerWidth="min" {...props}/>
 const opts=props.rgOptions,idx=opts.findIndex(x=>x.data===props.selectedOption)
 return <ButtonItem layout="below" disabled={props.disabled} onClick={()=>props.onChange(opts[(idx+1)%opts.length])}>{props.label} · {opts[idx]?.label} ›</ButtonItem>
}
const status=callable("state"),act=callable("action")
const names={codex:'OpenAI Codex',claude:'Claude Code',gemini:'Google Gemini'}
const apps={codex:'ChatGPT',claude:'Claude',gemini:'Antigravity'}
const providers=Object.entries(names).map(([data,label])=>({data,label}))
const keys=['L4','R4','L5','R5']
const options=keys.concat(keys.flatMap((k,i)=>keys.slice(i+1).map(m=>k+' + '+m))).map(data=>({data,label:data}))
const mic=<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M9 22h6"/></svg>
const spark=<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 3.5c.9 4.9 2.6 6.6 7.5 7.5-4.9.9-6.6 2.6-7.5 7.5-.9-4.9-2.6-6.6-7.5-7.5 4.9-.9 6.6-2.6 7.5-7.5zM18.5 1.5c.4 2.1 1.1 2.8 3.2 3.2-2.1.4-2.8 1.1-3.2 3.2-.4-2.1-1.1-2.8-3.2-3.2 2.1-.4 2.8-1.1 3.2-3.2zM18.5 15.5c.4 2.1 1.1 2.8 3.2 3.2-2.1.4-2.8 1.1-3.2 3.2-.4-2.1-1.1-2.8-3.2-3.2 2.1-.4 2.8-1.1 3.2-3.2z"/></svg>
let latest,subs=new Set(),busy=false
// Steam's own browser runs on the Deck, so the CLI's localhost login callback can reach it.
let opened=''
const loginHosts={codex:['auth.openai.com'],claude:['claude.ai','claude.com'],gemini:['accounts.google.com']}
function openLogin(s){
 try{
  if(!loginHosts[s.provider].includes(new URL(s.login.url).hostname))return
  if(controls.Navigation?.NavigateToExternalWeb)controls.Navigation.NavigateToExternalWeb(s.login.url)
  controls.Navigation?.CloseSideMenus?.()
 }catch{}
}
const loginBusy=['install','open','wait','phone','device','check']
const loginText={phone:'폰 카메라로 QR을 찍어 로그인하세요. 폰과 스팀덱이 같은 와이파이에 있어야 하고, 10분 안에 마쳐야 합니다.',device:'폰 카메라로 QR을 찍어 공식 페이지에서 로그인한 뒤 아래 코드를 입력하세요. 15분 안에 마쳐야 합니다. 직접 시작한 로그인일 때만 입력하세요. 폰에 「관리자에게 문의」나 「기기 코드 인증 활성화」가 나오면 취소하고 「스팀덱에서 로그인」을 쓰세요.',check:'받은 코드로 로그인하는 중…',install:'공식 프로그램을 내려받는 중… 몇 분 걸릴 수 있어요. 이 화면을 닫아도 계속됩니다.',open:'로그인 준비 중…',wait:'브라우저에서 로그인을 마치면 자동으로 완료됩니다.',done:'로그인이 끝났어요. 이제 AI를 켤 수 있습니다.',fail:'로그인을 마치지 못했어요. 다시 시도하거나 데스크톱 모드에서 로그인하세요.',late:'시간이 지나 로그인을 멈췄어요. 다시 시도하세요.',installfail:'설치하지 못했어요. 인터넷과 저장 공간을 확인하고 다시 시도하세요.'}
function sync(s){
 const step=s.login?.step,before=latest?.login?.step
 if(step==='wait'&&s.login.url!==opened){opened=s.login.url;openLogin(s)}
 if(latest&&step!==before&&['done','fail','late','installfail'].includes(step))try{toaster.toast({title:'Decky AI Assistant',body:loginText[step],duration:4000})}catch{}
 if(!latest)console.info('[Decky AI Assistant] UI connected to backend')
 if(latest&&s.rev!==latest.rev&&s.on&&s.phase!=='대기 중'){
 try{toaster.toast({title:'Decky AI Assistant',body:s.phase==='명령 확인'?'인식 완료 · 데키에서 확인하세요':s.phase,duration:2300})}catch{}
 }
 latest=s;subs.forEach(f=>f(s))
}
async function refresh(){
 if(busy)return
 busy=true
 try{sync(await status())}catch(e){if(!latest)console.warn('[Decky AI Assistant] waiting for backend')}finally{busy=false}
}
// Same link the official desktop app puts in its pairing QR.
const pairLink=code=>'https://chatgpt.com/codex/pair?'+new URLSearchParams({pairing_code:code})
function LinkQR({link,label}){
 const art=React.useMemo(()=>{
  try{const m=qr(link);return {size:m.length+8,d:qrPath(m)}}catch{return null}
 },[link])
 if(!art)return <div style={line}>QR을 만들지 못했어요. 아래 내용을 직접 입력하세요.</div>
 return <div style={{textAlign:'center'}}><svg width="240" height="240" viewBox={`0 0 ${art.size} ${art.size}`} shapeRendering="crispEdges" role="img" aria-label={label}><rect width={art.size} height={art.size} fill="#fff"/><path d={art.d} fill="#000"/></svg></div>
}
const line={fontSize:13,lineHeight:1.5,overflowWrap:'anywhere',whiteSpace:'pre-wrap'}
function Panel(){
 const [s,set]=useState(latest),[text,edit]=useState(latest?.text||''),[pending,wait]=useState(false),[err,error]=useState(''),[confirm,ask]=useState('')
 useEffect(()=>{console.info('[Decky AI Assistant] panel mounted');subs.add(set);refresh();act('refresh',null).then(sync).catch(()=>{});return ()=>{subs.delete(set)}},[])
 useEffect(()=>{edit(s?.text||'');ask('')},[s?.text,s?.on,s?.provider])
 async function send(op,v=null){
  if(pending)return
  ask('');wait(true);error('')
  try{sync(await act(op,v))}catch{error('연결 오류 · 데키를 다시 열어 주세요')}finally{wait(false)}
 }
 function button(label,op,value=null,disabled=false){
  return <Row><ButtonItem layout="below" disabled={pending||disabled} onClick={()=>send(op,value)}>{label}</ButtonItem></Row>
 }
 function guarded(label,hint,op,value=null){
  return confirm===op?<><Row><div style={line}>{hint}</div></Row>{button('확인하고 진행',op,value)}<Row><ButtonItem layout="below" onClick={()=>ask('')}>취소</ButtonItem></Row></>:<Row><ButtonItem layout="below" disabled={pending} onClick={()=>ask(op)}>{label}</ButtonItem></Row>
 }
 if(!s)return <Group>스팀덱 연결 중…</Group>
 const rec=s.phase==='녹음 중',working=['한국어 인식 중','답변 준비 중'].includes(s.phase)
 const hot=s.keys.join(' + ')
 return <>
 <Group>
 <Row><DropdownItem label="AI 선택" rgOptions={providers} selectedOption={s.provider} disabled={pending||working||rec||s.remote} onChange={v=>send('provider',v.data)}/></Row>
 {s.provider==='gemini'&&s.models.length>0&&<Row><DropdownItem label="Gemini 모델" rgOptions={s.models.map(data=>({label:data,data}))} selectedOption={s.model} disabled={pending||working} onChange={v=>send('model',v.data)}/></Row>}
 <Row><ToggleField label="AI 켜기" checked={s.on} disabled={pending} onChange={b=>send(b?'on':'off')}/></Row>
 <Row><div style={{width:'100%',background:rec?'#552335':'#142432',padding:12,borderRadius:9,boxSizing:'border-box'}}>
 <div style={{display:'flex',alignItems:'center',gap:8,color:rec?'#ffb9b9':'#80ead7',fontWeight:650}}>{mic}{pending?'처리 중…':s.phase}</div>
 <div style={{...line,marginTop:6,color:'#ccd9e5'}}>{err||(s.on?(s.hid?hot+' 누른 채 말하고 놓기':'후면 버튼 연결 대기 · 화면 버튼 사용'):s.phase==='꺼짐'?s.accounts[s.provider]+' · 켜면 단축키를 쓸 수 있어요.':s.phase)}</div>
 </div></Row>
 {s.on&&s.voice&&button(rec?'녹음 끝내기':working?'작업 중지':'한국어로 말하기',rec?'stop':working?'cancel':'record')}
 {s.on&&!working&&!rec&&<>
 <Row><TextField label="명령 확인 · 수정" value={text} onChange={e=>{edit(e.target.value);ask('')}}/></Row>
 {button(names[s.provider]+'에 묻기','ask',text,!text.trim())}
 {s.answer&&<Row><div style={{...line,borderLeft:'3px solid #67dbc4',paddingLeft:10}}>{s.answer}</div></Row>}
 {text.trim()&&guarded('작업 폴더에 쓰기…','선택한 AI가 tasks 폴더에서 파일을 변경할 수 있습니다. 명령을 확인하세요.','write',text)}
 </>}
 </Group>
 <Group title="계정 및 설치">
 <Row><div style={{...line,width:'100%'}}>{providers.map(x=><div key={x.data} style={{display:'flex',justifyContent:'space-between',padding:'4px 0'}}><span>{x.label}</span><span style={{color:s.accounts[x.data]==='로그인됨'?'#80ead7':s.accounts[x.data]==='고르면 확인'?'#9aa7b3':'#e3c89d'}}>{s.accounts[x.data]}</span></div>)}
 <div style={{marginTop:6}}>한국어 음성 인식 · {s.voice?'설치됨':'미설치'}</div></div></Row>
 {button('고른 AI 로그인 확인','refresh')}
 {s.login&&(loginBusy.includes(s.login.step)||['로그인 필요','미설치'].includes(s.accounts[s.provider]))&&(loginBusy.includes(s.login.step)?<><Row><div style={line}>{loginText[s.login.step]}</div></Row>{s.login.url&&<Row><ButtonItem layout="below" onClick={()=>openLogin(s)}>로그인 화면 다시 열기</ButtonItem></Row>}{s.login.link&&<><Row><LinkQR link={s.login.link} label="폰 로그인 QR"/></Row>{s.login.code&&<Row><div style={{...line,fontSize:24,fontWeight:700,letterSpacing:2,textAlign:'center'}}>{s.login.code}</div></Row>}<Row><div style={line}>{s.login.link}</div></Row></>}{button('로그인 취소','login_stop')}</>:<>{loginText[s.login.step]&&<Row><div style={line}>{loginText[s.login.step]}</div></Row>}{(s.provider==='codex'?['s','p']:['p','s']).map(way=><React.Fragment key={way}>{way==='p'?guarded((s.accounts[s.provider]==='미설치'?'설치하고 ':'')+(s.provider==='codex'?'폰으로 로그인 (기기 코드 허용 계정)…':'폰으로 로그인 (구글 계정)…'),'공식 배포처에서 프로그램을 설치하고 QR을 보여 줍니다. '+(s.provider==='codex'?'폰의 공식 페이지에서 로그인한 뒤 이 화면에 나온 짧은 코드를 입력하면 됩니다. ChatGPT 보안 설정이나 회사 관리자가 기기 코드 로그인을 허용한 계정만 됩니다.':'폰에서 공식 로그인 화면으로 로그인한 뒤 나온 코드를 붙여 넣으면 됩니다. 집처럼 믿을 수 있는 와이파이에서만 사용하세요.')+' 비밀번호는 이 앱에 저장되지 않습니다.','login_phone'):guarded((s.accounts[s.provider]==='미설치'?'설치하고 ':'')+(s.provider==='claude'?'스팀덱에서 로그인 (이메일)…':'스팀덱에서 로그인…'),'공식 배포처에서 프로그램을 설치하고 Steam 브라우저에서 공식 로그인 화면을 엽니다. 비밀번호는 이 앱에 저장되지 않습니다.','login')}</React.Fragment>)}</>)}
 {s.desktop?<>{guarded(names[s.provider]+' 설치 및 로그인…','Konsole에서 공식 CLI 설치 또는 브라우저 로그인을 진행합니다. 끝나면 「고른 AI 로그인 확인」을 누르세요.','setup',s.provider)}
 {!s.voice&&button('기기 내 음성 인식 설치','setup','voice')}
 {s.provider==='claude'&&button('Claude 휴대폰 연결 처음 설정','setup','trust')}</>:<Row><div style={line}>위 버튼으로 안 되거나 음성 인식을 설치하려면 데스크톱 모드로 가세요. 앱 메뉴에서 Decky AI Assistant 로그인을 열고 사용할 AI의 번호를 고르세요.</div></Row>}
 </Group>
 <Group title="음성 설정">
 <Row><DropdownItem label="후면 단축키" selectedOption={hot} rgOptions={options} onChange={v=>send('key',v.data.split(' + '))}/></Row>
 <Row><ToggleField label="답변 읽어 주기" checked={s.tts} onChange={v=>send('tts',v)}/></Row>
 <Row><div style={line}>최대 20초 · 기기에서 음성 인식 후 확인한 명령을 선택한 AI로 보냅니다. 게임의 기존 버튼 동작은 유지됩니다.</div></Row>
 </Group>
 {(s.on||s.remote)&&<Group title={apps[s.provider]+' 원격 연결 · 실험 기능'}>
 <Row><div style={line}>{s.provider==='codex'?'아이폰 카메라로 QR을 찍거나, 폰에서 ChatGPT → Codex 원격 연결 → 코드 입력. 같은 계정과 워크스페이스를 사용하세요.':s.provider==='claude'?'처음 한 번은 데스크톱 로그인 메뉴의 5번을 먼저 마치세요. 폰의 Claude → Code에서 세션을 선택하세요.':'같은 Google 계정의 Antigravity 모바일 앱에서 Remote Control을 열고 스팀덱을 선택하세요.'}</div></Row>
 {s.on&&guarded(s.remote?(s.provider==='codex'?'새 연결 코드 발급':'연결 안내 다시 보기'):'휴대폰 연결 켜기…','선택한 서비스에 원격 제어를 허용합니다. 본인 기기만 연결하세요. 원격 작업은 별도 권한을 사용합니다. 종료 시 다른 세션도 중단될 수 있습니다.','pair')}
 {s.guide&&<Row><div style={{...line,fontWeight:700}}>{s.guide}</div></Row>}
 {s.qr&&<Row><LinkQR link={pairLink(s.qr)} label="휴대폰 연결 QR"/></Row>}
 {s.code&&<Row><div style={{...line,fontSize:19}}>{s.code}</div></Row>}
 {s.remote&&button('원격 연결 종료','disconnect')}
 {s.on&&button('다시 시작 · 원격 종료','restart')}
 </Group>}
 </>
}
export default definePlugin(()=>{
 console.info('[Decky AI Assistant] UI ready; native controls: '+['PanelSection','ButtonItem','TextField','ToggleField','DropdownItem'].filter(k=>controls[k]).length)
 refresh()
 const timer=setInterval(()=>{if(latest?.on||subs.size||loginBusy.includes(latest?.login?.step))refresh()},800)
 return {name:'Decky AI Assistant',titleView:<div>Decky AI Assistant</div>,content:<Panel/>,icon:spark,onDismount(){clearInterval(timer);subs.clear()}}
})
