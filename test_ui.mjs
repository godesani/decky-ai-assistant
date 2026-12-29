import {readFileSync} from 'node:fs'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import assert from 'node:assert/strict'
globalThis.SP_REACT=React
const s={on:true,keys:['L4'],provider:'codex',accounts:{codex:'ok'},models:[],phase:'대기 중',voice:true,hid:true,text:'',answer:'',remote:true,code:'ABCD-EFGH',qr:'TEST_ONLY'}
globalThis.window={__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit:{connect:()=>({_version:2,callable:()=>async()=>s})}}
for(const mode of [0,1]){
 if(mode)globalThis.DFL={DropdownItem:p=>React.createElement('span',{},p.label)}
 let m=await import('data:text/javascript;base64,'+readFileSync('decky-ai-assistant/dist/index.js').toString('base64')+'#'+mode)
 let app=m.default()
 await Promise.resolve()
 const html=renderToStaticMarkup(app.content)
 assert(html.includes('AI 선택')&&html.includes('한국어로 말하기'))
 assert(html.includes('휴대폰 연결 QR')&&html.includes('ABCD-EFGH'))
 app.onDismount()
}

// Game mode login: opens only the official page, and only once.
{
 const went=[],link='https://auth.openai.com/oauth/authorize?x=1'
 globalThis.DFL={Navigation:{NavigateToExternalWeb:u=>went.push(u),CloseSideMenus(){}}}
 s.accounts={codex:'로그인 필요'};s.on=false;s.remote=false;s.login={step:'wait',url:link}
 const m=await import('data:text/javascript;base64,'+readFileSync('decky-ai-assistant/dist/index.js').toString('base64')+'#login')
 const app=m.default();await new Promise(r=>setTimeout(r,1800))
 const html=renderToStaticMarkup(app.content)
 assert(html.includes('로그인 화면 다시 열기')&&html.includes('로그인 취소'))
 assert.deepEqual(went,[link])
 s.login={step:'wait',url:'https://auth.openai.com.example.com/x'};await new Promise(r=>setTimeout(r,1000))
 assert.equal(went.length,1)
 s.provider='gemini';s.accounts={gemini:'로그인 필요'};s.login={step:'wait',url:link+'&x'};await new Promise(r=>setTimeout(r,1000))
 assert.equal(went.length,1)
 s.login.url='https://accounts.google.com/o/oauth2/auth?x=1';await new Promise(r=>setTimeout(r,1000))
 assert.equal(went.length,2)
 s.login={step:'phone',url:'',link:'http://192.168.0.2:40000/abc'};await new Promise(r=>setTimeout(r,1000))
 assert(renderToStaticMarkup(app.content).includes('폰 로그인 QR'))
 s.login={step:'device',url:'',link:'https://auth.openai.com/codex/device',code:'TEST-CODE1'};await new Promise(r=>setTimeout(r,1000))
 assert(renderToStaticMarkup(app.content).includes('TEST-CODE1'))
 s.login={step:'',url:''};await new Promise(r=>setTimeout(r,1000))
 assert(renderToStaticMarkup(app.content).includes('로그인…'))
 const at=k=>renderToStaticMarkup(app.content).indexOf(k)
 assert(at('폰으로 로그인')>0&&at('폰으로 로그인')<at('스팀덱에서 로그인'))
 s.provider='codex';s.accounts={codex:'미설치'};await new Promise(r=>setTimeout(r,1000))
 assert(at('설치하고 스팀덱에서 로그인')>0&&at('스팀덱에서 로그인')<at('폰으로 로그인'))
 s.accounts={codex:'확인 전'};await new Promise(r=>setTimeout(r,1000))
 assert(at('스팀덱에서 로그인…')<0)
 app.onDismount()
}
