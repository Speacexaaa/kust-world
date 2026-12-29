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
 const entry=s.classList.contains('arriving');
 const ready=n>=w;
 s.classList.toggle('ready16',ready);
 if(entry)s.style.setProperty('--progress',String(Math.min(n/w,1)));
 if(!ready)signal('主模型　'+Math.min(99,Math.floor(100*n/w))+'%　·　'+(w/1e6).toFixed(1)+' MB');
 else signal(document.readyState==='loading'?'正在准备校园…':'正在布置场景…')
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
const packed={"hash":"9e09440a016da90d34f935919f91b23499c4db4700f00af80c1a2a2293ed8093","length":80799012,"start":12075208,"blocks":[["base0-e6dea9acb7.bin",0,7914325],["base1-f86d41ba18.bin",12075208,3850332],["base2-cd734efa8e.bin",29256159,3084939],["base3-44d860266d.bin",46437110,2050692],["base4-8ab2540451.bin",63618061,263752]],"layout":"zz"};
const primary='tiles/world.bin';
function fromLayers(){
 return new Promise((ready,fail)=>{
    const worker=new Worker('layers33.js?r=15'),rec=records.get(primary);
    let to,pending=true;
    const stop=(done,v)=>{if(!pending)return;pending=false;worker.terminate();clearTimeout(to);done(v)};
    const pulse=ms=>{clearTimeout(to);to=setTimeout(()=>stop(fail,Error('model timeout')),ms)};
    pulse(52000);
    worker.onerror=ev=>{ev.preventDefault();stop(fail,Error('model worker'))};
    worker.onmessageerror=()=>stop(fail,Error('model transfer'));
    worker.onmessage=({data})=>{
      if(data.file?.byteLength===packed.length){
        rec[0]=rec[1];show();stop(ready,new Uint8Array(data.file))
      }else if(Number.isFinite(data.bytes)){
        rec[0]=Math.min(rec[1]-1,data.bytes);show();pulse(51000)
      }else stop(fail,Error('model decode'))
    };
    worker.postMessage(packed)
 })
}
async function grab(path){
 if(path===primary&&packed&&typeof Worker==='function'){
    try{return await fromLayers()}catch{records.set(primary,[0,32027252]);signal('正在切换备用下载…')}
 }
 return load(path)
}
window.kustLoad32=path=>{if(!cache.has(path)){const result=grab(path);result.catch(()=>{});cache.set(path,result)}return cache.get(path)};
window.kustFail32??=()=>{const a=document.createElement('div');a.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#102825;color:#fff;display:grid;place-content:center;text-align:center;padding:24px;font:16px/1.9 system-ui';
 a.innerHTML='<strong>校园未能打开</strong><p>请检查网络，并使用开启图形加速的浏览器。</p><a href="" style="color:#ffda95">重新载入</a>　<a href="../" style="color:#ffda95">回到场景页</a>';document.body.append(a)};
records.set(primary,[0,packed&&typeof Worker==='function'?packed.blocks.reduce((sum,v)=>sum+v[2],0):32027252]);records.set('tiles/sky.bin',[0,1072560]);
show();
document.addEventListener('DOMContentLoaded',show,{once:true});
if(location.protocol==='file:'){document.addEventListener('DOMContentLoaded',()=>{window.kustFail32();(document.getElementById('arrival-problem')||document.body.lastElementChild).querySelector('p').textContent='请先在仓库根目录运行 python serve.py 或打开已发布的主页。'})}
else if(window.DecompressionStream){for(let k of records.keys())window.kustLoad32(k)}
else document.addEventListener('DOMContentLoaded',window.kustFail32);
})();