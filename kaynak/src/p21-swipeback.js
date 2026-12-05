/* ===================== Sol kenardan kaydırarak geri dön =====================
   Yalnızca iç sayfalarda çalışır; ana akışın kamera hareketlerine dokunmaz. */
(()=>{
 const EDGE=24,MIN=72;
 let g=null;
 const style=document.createElement('style');
 style.textContent=`
  #main.kare-swipe-drag{will-change:transform;transform-origin:left center;border-radius:18px 0 0 18px;overflow:hidden;box-shadow:-16px 0 38px rgba(0,0,0,.18)}
  body.kare-swiping{overscroll-behavior-x:none}
 `;
 document.head.appendChild(style);
 const blocked=e=>!e.isPrimary||e.button!==0||e.clientX>EDGE||
  !stack.length||!cur||cur.v==='home'||cur.v==='reels'||
  Date.now()-(S.navT||0)<450||
  !!e.target.closest('input,textarea,select,[contenteditable="true"],.tabs,.sheet,.story,.tmodal,.camwrap,.callw,.lightbox,.car,.stories,.reels,.rseek,video,audio');
 function clearDrag(main,animate){
  if(!main)return;
  main.classList.remove('kare-swipe-drag');
  document.body.classList.remove('kare-swiping');
  if(animate){
   main.style.transition='transform 260ms cubic-bezier(.2,.8,.2,1),box-shadow 260ms ease,border-radius 260ms ease';
   main.style.transform='translate3d(0,0,0)';
   main.style.boxShadow='';
   const done=()=>{main.style.transition='';main.style.transform='';main.style.boxShadow='';main.removeEventListener('transitionend',done)};
   main.addEventListener('transitionend',done);
   setTimeout(done,320);
  }else{
   main.style.transition='';main.style.transform='';main.style.boxShadow='';
  }
 }
 document.addEventListener('pointerdown',e=>{
  const main=document.getElementById('main');
  if(!main||!main.contains(e.target)||blocked(e))return;
  g={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastT:performance.now(),dx:0,active:false,main};
 },{passive:true});
 document.addEventListener('pointermove',e=>{
  if(!g||e.pointerId!==g.id)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.active){
   if(dx<-8||Math.abs(dy)>Math.max(10,Math.abs(dx)*1.15)){g=null;return}
   if(dx<8)return;
   g.active=true;
   g.main.classList.add('kare-swipe-drag');
   document.body.classList.add('kare-swiping');
  }
  if(dx<0){const q=g;g=null;clearDrag(q.main,true);return}
  e.preventDefault();
  g.prevDX=g.dx;g.lastT=performance.now();g.dx=dx;
  g.main.style.transition='none';
  g.main.style.transform='translate3d('+dx+'px,0,0)';
  g.main.style.boxShadow='-'+Math.min(22,8+dx*.035)+'px 0 34px rgba(0,0,0,.2)';
  g.lastX=e.clientX;g.lastT=performance.now();
 },{passive:false});
 const finish=(e,cancelled=false)=>{
  if(!g||e.pointerId!==g.id)return;
  const q=g;g=null;
  if(!q.active)return;
  const width=q.main.getBoundingClientRect().width||innerWidth;
  const velocity=(q.dx-(q.prevDX||0))/Math.max(1,performance.now()-q.lastT);
  const commit=!cancelled&&(q.dx>Math.max(MIN,width*.28)||(q.dx>42&&velocity>.45));
  if(commit){
   q.main.classList.remove('kare-swipe-drag');
   document.body.classList.remove('kare-swiping');
   q.main.style.transition='';q.main.style.transform='';q.main.style.boxShadow='';
   S.swipeBackOffset=q.dx;
   back();
  }else clearDrag(q.main,true);
 };
 document.addEventListener('pointerup',e=>finish(e,false),{passive:true});
 document.addEventListener('pointercancel',e=>finish(e,true),{passive:true});
 window.addEventListener('blur',()=>{if(g){const q=g;g=null;if(q.active)clearDrag(q.main,true)}});
})();
