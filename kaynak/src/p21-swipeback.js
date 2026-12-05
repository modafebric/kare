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
 const blocked=(e,t)=>t.clientX>EDGE||!stack.length||!cur||cur.v==='home'||cur.v==='reels'||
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
 document.addEventListener('touchstart',e=>{
  if(g||!e.changedTouches.length)return;
  const t=e.changedTouches[0],main=document.getElementById('main');
  if(!main||!main.contains(e.target)||blocked(e,t))return;
  g={id:t.identifier,x:t.clientX,y:t.clientY,dx:0,active:false,main};
 },{passive:true});
 document.addEventListener('touchmove',e=>{
  if(!g)return;
  const t=[...e.changedTouches].find(x=>x.identifier===g.id);
  if(!t)return;
  const dx=t.clientX-g.x,dy=t.clientY-g.y;
  if(!g.active){
   if(dx<-8||Math.abs(dy)>Math.max(10,Math.abs(dx)*1.15)){g=null;return}
   if(dx<8)return;
   g.active=true;
   g.main.classList.add('kare-swipe-drag');
   document.body.classList.add('kare-swiping');
  }
  if(dx<0){const q=g;g=null;clearDrag(q.main,true);return}
  e.preventDefault();
  g.dx=dx;
  g.main.style.transition='none';
  g.main.style.transform='translate3d('+dx+'px,0,0)';
  g.main.style.boxShadow='-'+Math.min(22,8+dx*.035)+'px 0 34px rgba(0,0,0,.2)';
 },{passive:false});
 const finish=(t,cancelled=false)=>{
  if(!g||t.identifier!==g.id)return;
  const q=g;g=null;
  if(!q.active)return;
  const width=q.main.getBoundingClientRect().width||innerWidth;
  const commit=!cancelled&&q.dx>Math.max(MIN,width*.28);
  if(commit){
   q.main.classList.remove('kare-swipe-drag');
   document.body.classList.remove('kare-swiping');
   q.main.style.transition='';q.main.style.transform='';q.main.style.boxShadow='';
   S.swipeBackOffset=q.dx;
   back();
  }else clearDrag(q.main,true);
 };
 document.addEventListener('touchend',e=>{for(const t of e.changedTouches)finish(t,false)},{passive:true});
 document.addEventListener('touchcancel',e=>{for(const t of e.changedTouches)finish(t,true)},{passive:true});
 window.addEventListener('blur',()=>{if(g){const q=g;g=null;if(q.active)clearDrag(q.main,true)}});
})();
