// Small QR encoder (byte mode, error level M). The pairing link never leaves the device.
const ECC=[0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28]
const BLOCKS=[0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49]
function raw(v){
 let r=(16*v+128)*v+64
 if(v>1){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>6)r-=36}
 return r
}
function mul(x,y){let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((y>>>i)&1)*x}return z}
function divisor(n){
 const r=Array(n).fill(0);r[n-1]=1;let root=1
 for(let i=0;i<n;i++){for(let j=0;j<n;j++){r[j]=mul(r[j],root);if(j+1<n)r[j]^=r[j+1]}root=mul(root,2)}
 return r
}
function remainder(data,div){
 const r=div.map(()=>0)
 for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=mul(c,f))}
 return r
}
export function qr(text){
 const bytes=[...new TextEncoder().encode(text)]
 let v=1
 for(;;v++){
  if(v>40)throw new Error('QR data too long')
  if(4+(v<10?8:16)+bytes.length*8<=(Math.floor(raw(v)/8)-ECC[v]*BLOCKS[v])*8)break
 }
 const total=Math.floor(raw(v)/8),cap=total-ECC[v]*BLOCKS[v],bits=[]
 const put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push((x>>>i)&1)}
 put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8))
 put(0,Math.min(4,cap*8-bits.length));put(0,(8-bits.length%8)%8)
 for(let p=0xec;bits.length<cap*8;p^=0xfd)put(p,8)
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2))
 const nb=BLOCKS[v],short=nb-total%nb,len=Math.floor(total/nb),div=divisor(ECC[v]),blocks=[]
 for(let i=0,k=0;i<nb;i++){
  const d=data.slice(k,k+len-ECC[v]+(i<short?0:1));k+=d.length
  const e=remainder(d,div);if(i<short)d.push(null)
  blocks.push(d.concat(e))
 }
 const words=[]
 for(let i=0;i<blocks[0].length;i++)for(const b of blocks)if(b[i]!==null)words.push(b[i])
 const n=v*4+17,m=Array.from({length:n},()=>Array(n).fill(false)),fixed=Array.from({length:n},()=>Array(n).fill(false))
 const set=(x,y,d)=>{m[y][x]=!!d;fixed[y][x]=true}
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
  const x=cx+dx,y=cy+dy,d=Math.max(Math.abs(dx),Math.abs(dy))
  if(x>=0&&x<n&&y>=0&&y<n)set(x,y,d!==2&&d!==4)
 }
 if(v>1){
  const c=Math.floor(v/7)+2,step=v===32?26:Math.ceil((v*4+4)/(c*2-2))*2,pos=[6]
  for(let p=n-7;pos.length<c;p-=step)pos.splice(1,0,p)
  for(let i=0;i<c;i++)for(let j=0;j<c;j++){
   if((i===0&&j===0)||(i===0&&j===c-1)||(i===c-1&&j===0))continue
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(pos[i]+dx,pos[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)
  }
 }
 function format(mask){
  let r=mask;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537)
  const b=((mask<<10)|r)^0x5412,g=i=>(b>>>i)&1
  for(let i=0;i<=5;i++)set(8,i,g(i))
  set(8,7,g(6));set(8,8,g(7));set(7,8,g(8))
  for(let i=9;i<15;i++)set(14-i,8,g(i))
  for(let i=0;i<8;i++)set(n-1-i,8,g(i))
  for(let i=8;i<15;i++)set(8,n-15+i,g(i))
  set(8,n-8,1)
 }
 format(0)
 if(v>6){
  let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25)
  const b=(v<<12)|r
  for(let i=0;i<18;i++){const x=n-11+i%3,y=Math.floor(i/3),d=(b>>>i)&1;set(x,y,d);set(y,x,d)}
 }
 let k=0
 for(let right=n-1;right>=1;right-=2){
  if(right===6)right=5
  for(let t=0;t<n;t++)for(let j=0;j<2;j++){
   const x=right-j,y=((right+1)&2)===0?n-1-t:t
   if(!fixed[y][x]&&k<words.length*8){m[y][x]=!!((words[k>>>3]>>>(7-(k&7)))&1);k++}
  }
 }
 const masks=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,
  (x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2]
 const flip=f=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!fixed[y][x]&&f(x,y)===0)m[y][x]=!m[y][x]}
 function penalty(){
  let p=0,dark=0
  for(const at of [(a,b)=>m[a][b],(a,b)=>m[b][a]])for(let a=0;a<n;a++){
   let s='';for(let b=0;b<n;b++)s+=at(a,b)?1:0
   for(const r of s.match(/0+|1+/g))if(r.length>=5)p+=r.length-2
   for(let b=0;b+11<=n;b++){const q=s.substr(b,11);if(q==='10111010000'||q==='00001011101')p+=40}
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   if(m[y][x])dark++
   if(x+1<n&&y+1<n&&m[y][x]===m[y][x+1]&&m[y][x]===m[y+1][x]&&m[y][x]===m[y+1][x+1])p+=3
  }
  return p+Math.floor(Math.abs(dark*20/(n*n)-10))*10
 }
 let best=0,low=Infinity
 masks.forEach((f,i)=>{format(i);flip(f);const p=penalty();if(p<low){low=p;best=i}flip(f)})
 format(best);flip(masks[best])
 return m
}
export function qrPath(m){
 let d='';m.forEach((r,y)=>r.forEach((on,x)=>{if(on)d+=`M${x+4} ${y+4}h1v1h-1z`}))
 return d
}
