(()=>{
'use strict';
const stops=[
 // art, route, selector, location, title, text, CTA
 ['moonrise','cloudTowers','双子楼','呈贡校区　·　双子楼','绕远路回去','穿过双子楼，沿着你记得的那条路走。','进入校园'],
 ['skycar','lift','太空电梯','公教楼　·　客机对面','到天上坐坐','登上玻璃舱，穿过云层，去晴昼空间站看看脚下的家。','走向电梯'],
 ['iris','shell','蜗牛书房','图书馆　·　门外','一字书房','从一扇比米粒还小的门，走进它的一天。','俯身敲门'],
 ['range','train','山海线','还早站　·　西窗','下一站，山海','在窗边坐一会儿，让雪线从身边经过。','上车看海'],
 ['awake','tree','草坡','树下　·　午后','树下的午休','草地上的空位，留给还没想好去哪儿的人。','去树下'],
 ['glide','eye','蝴蝶视角','晨光　·　玻璃温室','借一双眼睛','把目光放得低一些，跟着蝴蝶看看校园。','跟着蝴蝶'],
 ['bank','bank','水边','憬园　·　坡道旁','明天还来吗','在水边坐下。今天画不完的，明天可以接着画。','去水边'],
 ['epoch','nebula','宇宙','公教楼　·　南廊','宇宙的一生','翻到磁带的另一面，听星星诞生和熄灭。','打开 B 面']
];
const $=id=>document.getElementById(id);
let serial=0;
const cards=stops.map(([img,id,title],i)=>{
 const b=document.createElement('button'),pic=document.createElement('img'),name=document.createElement('span');
 b.type='button';b.setAttribute('aria-label','预览'+title);b.setAttribute('aria-pressed',i===0?'true':'false');
 pic.src='views/'+img+'.webp';pic.alt='';pic.decoding='async';
 name.textContent=title;b.append(pic,name);b.addEventListener('click',()=>select(i,true));
 $('switcher').append(b);return b
});
async function select(i,scroll){
 const n=++serial,[image,id,name,where,title,description,label]=stops[i];
 cards.forEach((c,j)=>c.setAttribute('aria-pressed',i===j?'true':'false'));
 if(scroll)cards[i].scrollIntoView({block:'nearest',inline:'nearest'});
 for(const [key,val] of Object.entries({eyebrow:where,title,description,enterlabel:label}))$(key).textContent=val;
 $('enter').href=kust32.route(kust32.byId.get(id));
 $('enter').onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();kust32.go(id)};
 const hero=$('back'),src='postcards/'+image+'.webp';
 if(hero.getAttribute('src')===src){hero.classList.remove('dim');return}
 hero.classList.add('dim');const a=new Image();a.src=src;try{await a.decode()}catch{a.src='views/'+image+'.webp'}
 if(n===serial){hero.src=a.src;hero.classList.remove('dim')}
}
select(0,false);
$('browse').onclick=()=>kust32.open();
$('manual').onclick=()=>$('guide').showModal();
$('guide').addEventListener('click',e=>{if(e.target===$('guide')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
if(matchMedia('(max-width:660px),(pointer:coarse)').matches)$('hint').textContent='左右滑动预览 · 横屏游玩 · 建议连接 Wi-Fi';
})();
