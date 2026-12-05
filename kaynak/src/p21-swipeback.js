/* ---------- Kenardan kaydırarak geri dönme (iç sayfalar) ----------
   Plan: Gemini ile birlikte (GitHub konu #2). Sol kenardan (<=24px) başlayan yatay hareket sayfayı parmakla
   birlikte kaydırır; %35'i geçince ya da hızlı fırlatınca geri gider, yoksa yerine yaylanır.
   Ana sayfadaki "kenardan kaydır → kamera" (p7-events.js) yalnızca stack boşken çalıştığı için çakışmaz. */
(()=>{const EDGE=24,COMMIT=.35;let s=null;
 const els=()=>[$('#main'),$('#hdr')].filter(Boolean);
 const blocked=()=>!stack.length||cur?.v==='chat'&&$('#cin')===document.activeElement||document.querySelector('.sheet:not(.out),.camwrap,.story,.callw,.lightbox,.navghost');
 const set=(x,tr)=>{els().forEach(el=>{el.style.transition=tr||'none';el.style.transform=x?`translate3d(${x}px,0,0)`:'';el.style.boxShadow=x?'-12px 0 24px -12px rgba(0,0,0,.35)':''})};
 document.addEventListener('touchstart',e=>{s=null;if(e.touches.length!==1)return;const t=e.touches[0];if(t.clientX>EDGE||blocked())return;s={x:t.clientX,y:t.clientY,dx:0,lock:0,lt:performance.now(),lx:t.clientX,v:0}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!s)return;const t=e.touches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
  if(!s.lock){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;if(dx>0&&Math.abs(dx)>Math.abs(dy)*1.2)s.lock=1;else{s=null;return}}
  if(e.cancelable)e.preventDefault();const now=performance.now();s.v=(t.clientX-s.lx)/Math.max(8,now-s.lt);s.lx=t.clientX;s.lt=now;s.dx=Math.max(0,dx);set(s.dx)},{passive:false});
 const end=()=>{if(!s||!s.lock){s=null;return}const d=s.dx,v=s.v;s=null;const W=innerWidth;
  if(d>W*COMMIT||(d>40&&v>.5)){set(W,'transform .2s cubic-bezier(.2,.9,.3,1)');haptic();
   setTimeout(()=>{const p=stack.pop()||{v:'home'};if(p.pt)ptab=p.pt;S.navAnim?.();S.dir='';S.navT=Date.now();document.body.classList.remove('tabhide');cur=p;draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(p.y||0));if(p.ry&&$('#reels'))$('#reels').scrollTop=p.ry;set(0)},190)}
  else{set(0.001,'transform .28s cubic-bezier(.32,.72,0,1)');setTimeout(()=>set(0),290)}};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true})})();
