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
let latest,subs=new Set(),busy=false
function sync(s){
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
function PairQR({code}){
 const art=React.useMemo(()=>{
  try{
   const url=new URL('https://chatgpt.com/codex/pair');url.searchParams.set('pairing_code',code)
   const m=qr(url.toString());return {size:m.length+8,d:qrPath(m)}
  }catch{return null}
 },[code])
 if(!art)return <div style={line}>QR을 만들지 못했어요. 아래 코드를 입력하세요.</div>
 return <div style={{textAlign:'center'}}><svg width="240" height="240" viewBox={`0 0 ${art.size} ${art.size}`} shapeRendering="crispEdges" role="img" aria-label="휴대폰 연결 QR"><rect width={art.size} height={art.size} fill="#fff"/><path d={art.d} fill="#000"/></svg></div>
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
 {s.desktop?<>{guarded(names[s.provider]+' 설치 및 로그인…','Konsole에서 공식 CLI 설치 또는 브라우저 로그인을 진행합니다. 끝나면 「고른 AI 로그인 확인」을 누르세요.','setup',s.provider)}
 {!s.voice&&button('기기 내 음성 인식 설치','setup','voice')}
 {s.provider==='claude'&&button('Claude 휴대폰 연결 처음 설정','setup','trust')}</>:<Row><div style={line}>설치와 로그인은 데스크톱 모드에서 진행하세요. 앱 메뉴에서 Decky AI Assistant 로그인을 열고 사용할 AI의 번호를 고르세요.</div></Row>}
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
 {s.qr&&<Row><PairQR code={s.qr}/></Row>}
 {s.code&&<Row><div style={{...line,fontSize:19}}>{s.code}</div></Row>}
 {s.remote&&button('원격 연결 종료','disconnect')}
 {s.on&&button('다시 시작 · 원격 종료','restart')}
 </Group>}
 </>
}
export default definePlugin(()=>{
 console.info('[Decky AI Assistant] UI ready; native controls: '+['PanelSection','ButtonItem','TextField','ToggleField','DropdownItem'].filter(k=>controls[k]).length)
 refresh()
 const timer=setInterval(()=>{if(latest?.on||subs.size)refresh()},800)
 return {name:'Decky AI Assistant',titleView:<div>Decky AI Assistant</div>,content:<Panel/>,icon:mic,onDismount(){clearInterval(timer);subs.clear()}}
})
