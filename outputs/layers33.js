/* Layout v1. Reassemble exactly the original GLB; every index and float is lossless.
   Decoding is confined to a short-lived worker so the loading UI stays interactive.
   The Node verifier exercises this same function without networking. */
'use strict';
function decodeCampus(layout,blocks){
 const len=layout.length,first=layout.start,n=(len-first)/4;
 if(layout.layout!=='zz'||!Number.isInteger(n)||n<1||first%4||
    blocks.length!==5||blocks[0].byteLength!==first||blocks.slice(1).some(a=>a.length!==n))
   throw Error('Unexpected model size');
 const file=new Uint8Array(len);file.set(blocks[0]);
 const v=new DataView(file.buffer);
 if(v.getUint32(0,true)!==0x46546c67||v.getUint32(8,true)!==len)throw Error('Bad header');
 const textLength=v.getUint32(12,true),base=textLength+28;
 if(base>=first)throw Error('Bad offset');
 const item=JSON.parse(new TextDecoder().decode(file.subarray(20,20+textLength)));
 const fields=item.accessors.map(a=>{
   const buffer=item.bufferViews[a.bufferView],stride={SCALAR:1,VEC2:2,VEC3:3}[a.type];
   if(!stride||a.byteOffset||buffer.byteStride||buffer.byteLength!==4*stride*a.count||!Number.isInteger(a.count)||a.count<1)throw Error('Bad model layout');
   return [base+(buffer.byteOffset||0),a.count,stride]
 }).sort((a,b)=>a[0]-b[0]);
 const [head,b0,b1,b2,b3]=blocks,words=new Uint32Array(file.buffer);
 if(new Uint8Array(new Uint32Array([1]).buffer)[0]!==1)throw Error('Endianness');
 let i=0;
 for(const [offset,count,width]of fields){
   if(offset!==first+4*i||i+count*width>n)throw Error('Noncontiguous field');
   for(let j=0;j<width;j++){
     let here=(offset>>>2)+j,z=0,stop=i+count;
     while(i<stop){
       const d=(b0[i]|b1[i]<<8|b2[i]<<16|b3[i]<<24);
       z=(z+((d>>>1)^-(d&1)))|0;
       words[here]=z;here+=width;i++
     }
   }
 }
 if(i!==n)throw Error('Incomplete mesh');
 return file
}
if(typeof module!=='undefined'&&module.exports)module.exports=decodeCampus;
else self.onmessage=async({data:q})=>{
 const counts=q.blocks.map(()=>0);
 try{
   async function fetchBlock([key,at],j){
    const want=(q.blocks[j+1]?.[1]||q.length)-at;
    if(!/^base[0-4]-[0-9a-f]{10}\.bin$/.test(key))throw Error('Invalid part');
    const block=new Uint8Array(want);
    for(let pass=0;pass<2;pass++){
     const ac=new AbortController();let timer;
     const pulse=()=>{clearTimeout(timer);timer=setTimeout(()=>ac.abort(),38500)};
     counts[j]=0;let posted=0,offset=0;
     try{
       pulse();
       const res=await fetch('transfer/'+key,{signal:ac.signal,credentials:'same-origin',cache:pass?'reload':'default'});
       if(!res.ok||!res.body)throw Error('Part response '+res.status);
       const readable=res.body.pipeThrough(new TransformStream({transform(bytes,ctrl){
        pulse();counts[j]+=bytes.byteLength;ctrl.enqueue(bytes);
        if(performance.now()>posted){
          postMessage({bytes:counts.reduce((a,b)=>a+b,0)});posted=performance.now()+100
        }
       }})).pipeThrough(new DecompressionStream('gzip')).getReader();
       for(;;){const {value,done}=await readable.read();if(done)break;
         if(value.length+offset>want)throw Error('Bad block length');
         block.set(value,offset);offset+=value.length
       }
       if(offset!==want)throw Error('Truncated model');
       return block
     }catch(e){if(pass)throw e;ac.abort()}
     finally{clearTimeout(timer)}
    }
   }
   const blocks=await Promise.all(q.blocks.map(fetchBlock));
   const file=decodeCampus(q,blocks);
   // All browsers verify gzip CRCs. The build additionally checks the complete GLB hash.
   postMessage({file:file.buffer},[file.buffer])
 }catch(e){postMessage({retry:String(e).slice(0,100)})}
};
