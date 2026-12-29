/* Start the two shared base streams in parallel. Other locations are fetched by the scene graph. */
(()=>{
'use strict';
const cache=new Map(),records=new Map();
const signal=v=>{const o=document.getElementById('net32');if(o)o.textContent=v};
function show(){
 let n=0,w=0;for(let a of records.values()){n+=a[0];w+=a[1]}
 let s=document.getElementById('threshold17');
 if(!s)return;
 if(!document.getElementById('net32')){
   const o=document.createElement('div');o.id='net32';o.style.cssText='position:absolute;bottom:5vh;left:0;right:0;text-align:center;font:13px/2 system-ui;letter-spacing:.07em;color:#eee8ce;text-shadow:0 1px 6px #000;background:#101e1c66;width:max-content;max-width:94vw;margin:auto;border-radius:20px;padding:1px 17px';
   s.append(o)
 }
 if(n<w)signal('加载校园　'+Math.min(99,Math.floor(100*n/w))+'%　·　'+(w/1048576).toFixed(1)+' MB');
 else signal('准备场景　·　进入后按 J 选地点')
}
const load=async path=>{
 for(let trial=0;trial<3;trial++){
  let ac=new AbortController(),to=0;
  const pulse=()=>{clearTimeout(to);to=setTimeout(()=>ac.abort(),45000)};
  try{
   pulse();const r=await fetch(path,{signal:ac.signal,credentials:'same-origin',priority:'high',cache:trial?'reload':'default'});
   if(!r.ok)throw Error(path+' / '+r.status);
   const rec=records.get(path);rec[1]=+r.headers.get('Content-Length')||rec[1];rec[0]=0;
   const stream=r.body.pipeThrough(new TransformStream({transform(chunk,s){pulse();rec[0]+=chunk.byteLength;s.enqueue(chunk);let now=performance.now();if(now>(rec.next||0)){show();rec.next=now+110}}})).pipeThrough(new DecompressionStream('gzip'));
   let data=new Uint8Array(await new Response(stream).arrayBuffer());
   if(!data.length||path.endsWith('world.bin')&&(new DataView(data.buffer).getUint32(0,true)!==0x46546c67||new DataView(data.buffer).getUint32(8,true)!==data.length))throw Error('模型未读完');
   rec[0]=rec[1];show();return data
  }catch(e){if(trial===2)throw e;signal('网络暂时中断，正在重新连接…');await new Promise(ok=>setTimeout(ok,900*(trial+1)))}
  finally{clearTimeout(to)}
 }
};
window.kustLoad32=path=>{if(!cache.has(path)){const result=load(path);result.catch(()=>{});cache.set(path,result)}return cache.get(path)};
window.kustFail32=()=>{const a=document.createElement('div');a.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#102825;color:#fff;display:grid;place-content:center;text-align:center;padding:24px;font:16px/1.9 system-ui';
 a.innerHTML='<strong>校园未能打开</strong><p>请检查网络，并使用开启图形加速的浏览器。</p><a href="" style="color:#ffda95">重新载入</a>　<a href="../" style="color:#ffda95">回到场景页</a>';document.body.append(a)};
records.set('tiles/world.bin',[0,32027252]);records.set('tiles/sky.bin',[0,1250000]);
if(location.protocol==='file:'){document.addEventListener('DOMContentLoaded',()=>{window.kustFail32();document.body.lastElementChild.querySelector('p').textContent='请先在仓库根目录运行 python serve.py 或打开已发布的主页。'})}
else if(window.DecompressionStream){for(let k of records.keys())window.kustLoad32(k)}
else document.addEventListener('DOMContentLoaded',window.kustFail32);
})();