require('esbuild').build({entryPoints:['index.jsx'],bundle:true,format:'esm',target:'chrome100',outfile:'decky-ai-assistant/dist/index.js',alias:{'@decky/manifest':require('path').resolve('decky-ai-assistant/plugin.json')},plugins:[{name:'deck',setup(b){
 b.onResolve({filter:/^react(-dom)?$/},a=>({path:a.path,namespace:'steam'}))
 b.onLoad({filter:/.*/,namespace:'steam'},a=>({contents:'module.exports='+(a.path==='react'?'SP_REACT':'SP_REACTDOM')}))
}}]}).catch(()=>process.exit(1))
