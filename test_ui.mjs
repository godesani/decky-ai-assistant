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
