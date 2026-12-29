// node verify.mjs — no server or network required.
import {readFileSync as read,statSync,readdirSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {Script} from 'node:vm';
import {createHash} from 'node:crypto';
import decodeCampus from './docs/outputs/layers33.js';
import assert from 'node:assert/strict';
const root=join(dirname(fileURLToPath(import.meta.url)),'docs');
const need=rel=>{const f=join(root,rel);assert(statSync(f).size>0,rel);return f};
const text=rel=>read(need(rel),'utf8').replace(/\r\n/g,'\n');
const atlas=text('atlas.js');
const rows=JSON.parse(atlas.split('const rows=')[1].split(';\nconst all=')[0]);
const ids=new Set(rows.map(row=>row[0]));
assert.equal(ids.size,rows.length);
for(const [id,,group,art,base] of rows){
 if(art)need('views/'+art+'.webp');
 if(base)assert(ids.has(base),id+' missing stop '+base)
}
for(const k of ['station','train','nebula','cloudTowers','loop','shell','hongtu','pale','lift','bank','relay'])assert(ids.has(k),k);
for(const page of ['index.html','outputs/index.html','orbit.html']){
 const h=text(page);
 for(const [,rel] of h.matchAll(/(?:src|href)="([^"<>\s]+)"/g)){
  const file=rel.split(/[?#]/)[0];
  if(/^[a-z./0-9_-]+\.(?:css|js|webp|svg|html)$/i.test(file))need(join(dirname(page),file))
 }
}
const band=text('outputs/band.js'),orbit=text('orbit.html');
assert(band.includes(atlas.trim())&&orbit.includes(atlas.trim().replaceAll('远行.html','orbit.html').replaceAll('outputs/呈贡校园漫游.html','outputs/index.html')),'Scene index mismatch');
for(const k of ['home.js','atlas.js','outputs/stream.js','outputs/campus.js','outputs/band.js','outputs/foundation25.js','outputs/three160.js']){
 const s=text(k);new Script(s,{filename:k});
 if(k.endsWith('campus.js'))for(const [,x] of s.matchAll(/["'](tiles\/[a-zA-Z0-9_.-]+\.(?:bin|webp|png|jpg))["']/g))need('outputs/'+x)
}
const foundation=text('outputs/foundation25.js');
for(let i=0;i<18;i++){
 const rel=foundation.split('"time29_'+i+'":"')[1].split('"')[0];
 assert.match(rel,/^folio\/\d\d-[a-f0-9]{12}\.jpg$/);
 const frame=read(need('outputs/'+rel));
 assert.equal(frame.readUInt16BE(),0xffd8);
 assert(rel.endsWith('-'+createHash('sha256').update(frame).digest('hex').slice(0,12)+'.jpg'));
}
const windowHTML=text('outputs/index.html');
assert(windowHTML.indexOf('id="threshold17"')<windowHTML.indexOf('src="band.js'));
assert(!windowHTML.includes('/*build:doors*/'));
const base='outputs/tiles/',tiles=readdirSync(join(root,base));
assert.equal(tiles.filter(x=>/^q.*\.bin$/.test(x)).length,381);
const world=gunzipSync(read(need(base+'world.bin')));
assert.equal(world.readUInt32LE(0),0x46546c67);
assert.equal(world.readUInt32LE(8),world.length);
assert.equal(createHash('sha256').update(world).digest('hex'),'9e09440a016da90d34f935919f91b23499c4db4700f00af80c1a2a2293ed8093');
assert(gunzipSync(read(need(base+'sky.bin'))).length);
const plan=JSON.parse(text('outputs/transfer/layout.json'));
const lanes=plan.blocks.map(([key,offset,size])=>{
 const b=read(need('outputs/transfer/'+key));
 assert.equal(b.length,size);
 assert(key.endsWith('-'+createHash('sha256').update(b).digest('hex').slice(0,10)+'.bin'));
 return gunzipSync(b)
});
const original=Buffer.from(decodeCampus(plan,lanes).buffer);
assert(original.equals(world),'model decoding must be bit-exact');
assert.equal(createHash('sha256').update(original).digest('hex'),plan.hash);
assert(text('outputs/stream.js').includes(JSON.stringify(plan)));
for(const [,img] of text('home.js').matchAll(/^\s*\['(\w+)','\w+','/gm)){
 need('postcards/'+img+'.webp');need('views/'+img+'.webp')
}
console.log(original.length,'identical bytes in GLB, transmitted bytes',plan.blocks.reduce((n,p)=>n+p[2],0));
console.log('OK',rows.length,'destinations,',tiles.length,'assets in tiles, GLB and scripts verified.');
