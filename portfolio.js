(() => {
'use strict';
const $=selector=>document.querySelector(selector);
const data=$('#series-data');
if(!data)return;
const series=JSON.parse(data.textContent), image=$('#screen-image img'), counter=$('.frame-count'), previous=$('.previous-frame'), next=$('.next-frame'), nextSeries=$('.screen-next-series'), sequence=$('#screen-sequence'), toggle=$('.sequence-toggle'), buttons=[...sequence.querySelectorAll('[data-frame]')];
const count=series.photos.length;
let frame=0, touch=null;
function hashFrame(){const m=location.hash.match(/^#frame-([1-9]\d*)$/);return m?Math.min(count-1,Number(m[1])-1):0;}
function render(updateURL=true){
 const p=series.photos[frame];
 image.src=p.src;image.width=p.width;image.height=p.height;image.alt=`${series.title}，第 ${frame+1} 张`;
 counter.textContent=String(frame+1).padStart(2,'0')+' / '+String(count).padStart(2,'0');previous.disabled=frame===0;next.disabled=frame===count-1;nextSeries.hidden=frame!==count-1;
 buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===frame)));
 $('.screen-progress span').style.width=((frame+1)/count*100)+'%';
 if(updateURL)history.replaceState(null,'','#frame-'+(frame+1));
 if(frame<count-1){const preload=new Image();preload.src=series.photos[frame+1].src;}
}
function move(delta){const n=Math.max(0,Math.min(count-1,frame+delta));if(n!==frame){frame=n;render();}}
previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
buttons.forEach((b,i)=>b.addEventListener('click',()=>{frame=i;render();}));
toggle.addEventListener('click',()=>{const open=sequence.hidden;sequence.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'收起序列 −':'展开序列 ＋';if(open)buttons[frame].scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}else if(e.key==='ArrowRight'){e.preventDefault();move(1);}else if(e.key==='Escape'){location.href='index.html#works';}
});
$('#screen-image').addEventListener('touchstart',e=>{touch=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
$('#screen-image').addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1);},{passive:true});
$('#screen-image').addEventListener('touchcancel',()=>{touch=null;},{passive:true});
window.addEventListener('hashchange',()=>{frame=hashFrame();render(false);});
frame=hashFrame();render(false);
})();
