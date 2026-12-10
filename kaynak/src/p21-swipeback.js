/* ---------- Instagram gibi yatay kaydırma ----------
   Ana sayfa: sağa kaydır → kamera (hikâye), sola kaydır → mesajlar.
   İç sayfalar (profil, gönderi, mesajlar, ayarlar...): ekranın herhangi bir yerinden sağa kaydır → geri.
   Sayfa parmakla birlikte kayar; %30'u geçince ya da hızlı fırlatınca geçer, yoksa yerine yaylanır.
   Yatay kayan alanlarda (hikâyeler, çoklu fotoğraf, şeritler) ve yazı alanlarında yalnızca sol kenardan çalışır.
   Sohbette mesajı sağa çekip yanıtlama olduğu için orada yalnızca sol kenardan geri gidilir. */
(()=>{const EDGE=30,COMMIT=.3;let s=null;
 const els=()=>[$('#main'),$('#hdr')].filter(Boolean);
 const modal=()=>document.querySelector('.sheet:not(.out),.camwrap,.story,.callw,.lightbox,.navghost,.live-shell');
 const hScroll=el=>{for(;el&&el!==document.body&&el.nodeType===1;el=el.parentElement){if(el.matches('input,textarea,select,[contenteditable="true"],canvas,input[type=range],[data-noswipe]'))return true;if(el.scrollWidth>el.clientWidth+2&&/(auto|scroll)/.test(getComputedStyle(el).overflowX))return true}return false};
 const mode=()=>{if(!S.me||modal())return null;if(cur?.v==='chat'&&$('#cin')===document.activeElement)return null;if(stack.length)return'back';if(cur?.v==='home')return'home';return null};
 const set=(x,tr)=>{els().forEach(el=>{el.style.transition=tr||'none';el.style.transform=x?`translate3d(${x}px,0,0)`:'';el.style.boxShadow=x?(x>0?'-12px 0 24px -12px rgba(0,0,0,.35)':'12px 0 24px -12px rgba(0,0,0,.35)'):''})};
 const EASE='transform .2s cubic-bezier(.2,.9,.3,1)';
 document.addEventListener('touchstart',e=>{s=null;if(e.touches.length!==1)return;const m=mode();if(!m)return;const t=e.touches[0],edge=t.clientX<=EDGE;
  if(!edge&&(m==='back'&&cur?.v==='chat'||hScroll(e.target)))return;
  s={m,x:t.clientX,y:t.clientY,dx:0,lock:0,lt:performance.now(),lx:t.clientX,v:0}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!s)return;const t=e.touches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
  if(!s.lock){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)>Math.abs(dy)*1.3&&(dx>0||s.m==='home'))s.lock=1;else{s=null;return}}
  if(e.cancelable)e.preventDefault();const now=performance.now();s.v=(t.clientX-s.lx)/Math.max(8,now-s.lt);s.lx=t.clientX;s.lt=now;
  s.dx=s.m==='back'?Math.max(0,dx):dx;set(s.dx)},{passive:false});
 const done=()=>setTimeout(()=>set(0),40);
 const end=()=>{if(!s||!s.lock){s=null;return}const{m,dx:d,v}=s;s=null;const W=innerWidth;
  const go_=Math.abs(d)>W*COMMIT||(Math.abs(d)>40&&Math.abs(v)>.5&&Math.sign(v)===Math.sign(d));
  if(!go_){set(0.001,'transform .28s cubic-bezier(.32,.72,0,1)');setTimeout(()=>set(0),290);return}
  haptic();
  if(m==='back'){set(W,EASE);
   setTimeout(()=>{const p=stack.pop()||{v:'home'};if(p.pt)ptab=p.pt;S.navAnim?.();S.dir='';S.navT=Date.now();document.body.classList.remove('tabhide');cur=p;draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(p.y||0));if(p.ry&&$('#reels'))$('#reels').scrollTop=p.ry;set(0)},190);return}
  if(d>0){set(W,EASE);setTimeout(()=>{openCamera('story');done()},190);return}
  set(-W,EASE);setTimeout(()=>{stack.push({...cur,y:scrollY,pt:ptab,ry:0});S.navAnim?.();S.dir='';S.navT=Date.now();cur={v:'dms'};draw();scrollTo(0,0);done()},190)};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true})})();
/* ---------- Android geri tuşu / tarayıcı geri ----------
   Önceden geri tuşu uygulamadan çıkıyordu. Artık Instagram gibi: açık pencereyi kapatır, önceki ekrana döner,
   sekmedeyken ana sayfaya gelir; ana sayfadayken "Çıkmak için tekrar geri" der, ikinci geri uygulamadan çıkar. */
setTimeout(()=>{if(NATIVE)return;let armed=false;
 const arm=()=>{if(armed)return;try{history.pushState({kare:1},'');armed=true}catch(e){}};
 addEventListener('popstate',()=>{armed=false;if(!S.me)return;
  const sh=[...document.querySelectorAll('.sheet:not(.out)')].pop();
  if(sh)close(sh);
  else if(document.querySelector('.story')&&typeof closeStory==='function')closeStory();
  else if(document.querySelector('.camwrap'))document.querySelector('.camwrap [data-c="x"]')?.click();
  else if(document.querySelector('.lightbox'))document.querySelector('.lightbox [data-x],.lightbox')?.click();
  else if(stack.length)back();
  else if(cur?.v!=='home')tab('home');
  else{toast('Çıkmak için tekrar geri git');return}
  arm()});
 addEventListener('pointerdown',arm,{capture:true,passive:true});
},0);
