/* ===================== Kenardan kaydırarak geri ===================== */
(()=>{
 let start=null,main=null,active=false,done=false;
 const edge=24,threshold=105,verticalLimit=65;
 const blocked=e=>!!e.target.closest('input,textarea,select,button,a,[contenteditable="true"],.sheet,.story,.camwrap,.reels,.car,.stories,.hl,.filt,.emo,.tabs');
 const reset=()=>{
  if(!main)return;
  main.style.transition='transform .2s ease, box-shadow .2s ease';
  main.style.transform='';
  main.style.boxShadow='';
  setTimeout(()=>{if(main){main.style.transition='';main.style.boxShadow=''}},220);
  start=null;active=false;done=false;main=null;
 };
 document.addEventListener('touchstart',e=>{
  if(e.touches.length!==1||cur?.v==='home'||!stack.length||document.querySelector('.sheet,.story,.camwrap'))return;
  const t=e.touches[0];
  if(t.clientX>edge||blocked(e))return;
  main=$('#main');if(!main)return;
  start={x:t.clientX,y:t.clientY,lastX:t.clientX,time:Date.now()};
  active=false;done=false;
 },{passive:true});
 document.addEventListener('touchmove',e=>{
  if(!start||e.touches.length!==1||done)return;
  const t=e.touches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;
  if(!active){
   if(Math.abs(dy)>verticalLimit||dx<0){start=null;main=null;return}
   if(dx<8)return;
   active=true;main.style.transition='none';
  }
  if(dx<=0){reset();return}
  if(e.cancelable)e.preventDefault();
  start.lastX=t.clientX;start.time=Date.now();
  const w=Math.max(1,window.innerWidth);
  main.style.transform='translate3d('+Math.min(dx,w*.86)+'px,0,0)';
  main.style.boxShadow='-10px 0 28px rgba(0,0,0,'+Math.min(.18,dx/w*.22)+')';
 },{passive:false});
 const finish=()=>{
  if(!start)return;
  const dx=(start.lastX||start.x)-start.x;
  if(active&&dx>threshold&&stack.length&&!done){
   done=true;
   main.style.transition='transform .18s ease-out';
   main.style.transform='translate3d(100vw,0,0)';
   setTimeout(()=>{if(main){main.style.transition='';main.style.transform='';main.style.boxShadow=''}main=null;start=null;active=false;back()},180);
  }else reset();
 };
 document.addEventListener('touchend',finish,{passive:true});
 document.addEventListener('touchcancel',reset,{passive:true});
})();
