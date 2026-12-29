require('esbuild').build({entryPoints:['index.jsx'],bundle:true,format:'esm',target:'chrome100',outfile:'decky-ai-assistant/dist/index.js',alias:{'@decky/manifest':require('path').resolve('decky-ai-assistant/plugin.json')},plugins:[{name:'deck',setup(b){
 // Guard the optional React 19 internals when Steam supplies React 18.
 b.onLoad({filter:/@decky\/ui\/dist\/utils\/react\/react\.js$/},({path})=>({contents:require('fs').readFileSync(path,'utf8').replace('THEY_CANNOT_UPGRADE).find','THEY_CANNOT_UPGRADE ?? {}).find')}))
 b.onResolve({filter:/^react\/jsx-runtime$/},()=>({path:'steam-jsx',namespace:'jsx'}))
 b.onLoad({filter:/.*/,namespace:'jsx'},()=>({contents:'export const Fragment=SP_REACT.Fragment,jsx=(t,p,k)=>SP_REACT.createElement(t,k===undefined?p:{...p,key:k}),jsxs=jsx'}))
 b.onResolve({filter:/^react(-dom)?$/},a=>({path:a.path,namespace:'steam'}))
 b.onLoad({filter:/.*/,namespace:'steam'},a=>({contents:'module.exports='+(a.path==='react'?'SP_REACT':'SP_REACTDOM')}))
}}]}).catch(()=>process.exit(1))
