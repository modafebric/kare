/* ---------- TikTok tarzı reels eklentileri ---------- */
S.reelMode=S.reelMode||'fy';S.rrate=1;S.rauto=false;
try{S.rauto=localStorage.getItem('kare-rauto')==='1'}catch(_){}
const RATES=[1,1.5,2,.5];
function reelsExtra(box){
 box.querySelectorAll('.reel').forEach(r=>{const v=r.querySelector('video');if(!v||v._x)return;v._x=1;v.loop=!S.rauto;v.playbackRate=S.rrate;
  v.addEventListener('play',()=>{if(r.classList.contains('fast'))return;v.playbackRate=S.rrate});
  v.addEventListener('ended',()=>{if(!S.rauto)return;const nx=r.nextElementSibling;if(nx)box.scrollTo({top:nx.offsetTop,behavior:'smooth'});else{v.currentTime=0;v.play().catch(()=>{})}});
  const sk=r.querySelector('.rseek');if(!sk||sk._b)return;sk._b=1;
  const bar=r.querySelector('.rprog'),lab=sk.querySelector('.rtime'),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  let on=false,was=false;const at=x=>{const b=sk.getBoundingClientRect(),k=Math.min(1,Math.max(0,(x-b.left)/b.width));if(v.duration){v.currentTime=k*v.duration;bar.querySelector('i').style.width=k*100+'%';lab.textContent=`${fmt(k*v.duration)} / ${fmt(v.duration)}`}};
  sk.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();on=true;was=!v.paused;v.pause();r.classList.add('seeking');try{sk.setPointerCapture(e.pointerId)}catch(_){}at(e.clientX);haptic()});
  sk.addEventListener('pointermove',e=>{if(on)at(e.clientX)});
  const up=e=>{if(!on)return;on=false;r.classList.remove('seeking');if(was)v.play().catch(()=>{})};sk.addEventListener('pointerup',up);sk.addEventListener('pointercancel',up);
  sk.addEventListener('click',e=>e.stopPropagation())})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-rmode],[data-rspeed],[data-rauto]');if(!t)return;e.stopPropagation();haptic();
 if(t.dataset.rmode){if(S.reelMode===t.dataset.rmode)return;S.reelMode=t.dataset.rmode;return draw()}
 if('rspeed' in t.dataset){S.rrate=RATES[(RATES.indexOf(S.rrate)+1)%RATES.length];document.querySelectorAll('.reel video').forEach(v=>v.playbackRate=S.rrate);document.querySelectorAll('[data-rspeed]').forEach(b=>b.textContent=S.rrate+'x');return toast(`Oynatma hızı ${S.rrate}x`)}
 if('rauto' in t.dataset){S.rauto=!S.rauto;try{localStorage.setItem('kare-rauto',S.rauto?'1':'0')}catch(_){}document.querySelectorAll('.reel video').forEach(v=>v.loop=!S.rauto);document.querySelectorAll('[data-rauto]').forEach(b=>b.classList.toggle('on',S.rauto));return toast(S.rauto?'Otomatik kaydırma açık':'Otomatik kaydırma kapalı')}},true);
function reelTop(){return `<div class="rtop"><div class="rtabs"><button data-rmode="fl" class="${S.reelMode==='fl'?'on':''}">Takip</button><button data-rmode="fy" class="${S.reelMode!=='fl'?'on':''}">Senin için</button><button data-act="shake">Yakınında</button></div><span class="sp"></span><button class="rchip" data-rspeed aria-label="Oynatma hızı">${S.rrate}x</button><button class="rchip ${S.rauto?'on':''}" data-rauto aria-label="Otomatik kaydır">${I.down?I.down.replace('class="i"','class="i" style="width:16px;height:16px"'):'↓'}</button><button class="ib" data-act="newreel" aria-label="Klip paylaş">${I.cam}</button></div>`}

/* ---------- dokunulan yerde kalp patlaması ---------- */
(()=>{let lt=0,lx=0,ly=0,le=null;
 document.addEventListener('pointerup',e=>{const el=e.target.closest('.reel,.post .media');if(!el||e.target.closest('button,.rseek,a,input'))return;const n=Date.now();
  if(n-lt<300&&le===el&&Math.hypot(e.clientX-lx,e.clientY-ly)<40){lt=0;burst(el,e.clientX,e.clientY)}else{lt=n;lx=e.clientX;ly=e.clientY;le=el}},true);
 function burst(el,x,y){const b=el.getBoundingClientRect();el.querySelector('.pop')?.classList.add('hide');setTimeout(()=>el.querySelector('.pop')?.classList.remove('hide'),900);
  for(let i=0;i<(el.classList.contains('reel')?3:1);i++){const h=document.createElement('div');h.className='hburst';const rot=(Math.random()*40-20).toFixed(0),s=i?.6+Math.random()*.3:1;
   h.style.cssText=`left:${x}px;top:${y}px;--r:${rot}deg;--s:${s};--dx:${(Math.random()*80-40).toFixed(0)}px;animation-delay:${i*70}ms`;h.innerHTML=`<svg viewBox="0 0 24 24">${HP}</svg>`;document.body.appendChild(h);setTimeout(()=>h.remove(),1100)}}})();

/* ---------- mesaja uzun basınca odak görünümü ---------- */
function focusify(s,mid){const b=document.querySelector(`#main [data-mid="${CSS.escape(mid)}"]`),w=b?.closest('.msgw');if(!w)return;
 const r=w.getBoundingClientRect(),me=w.classList.contains('me'),card=s.querySelector('.card'),body=s.querySelector('.cbody'),rx=body.querySelector('.rxbar'),mn=body.querySelector('.menu');if(!rx||!mn)return;
 s.classList.add('mfocus');if(me)s.classList.add('mfme');const cl=w.cloneNode(true);cl.classList.add('mfclone');cl.style.width=r.width+'px';cl.style[me?'marginRight':'marginLeft']=(me?innerWidth-r.right:r.left)-10+'px';
 body.insertBefore(cl,mn);rx.style[me?'marginRight':'marginLeft']='0';w.style.visibility='hidden';
 const h0=rx.offsetHeight+8;let top=r.top-h0;card.style.top=top+'px';
 requestAnimationFrame(()=>{const kb=window.visualViewport?innerHeight-visualViewport.height:0,avail=innerHeight-56-kb;let H=card.offsetHeight;
  /* a very tall message (long text, photo) is clipped so the reactions and every menu item stay on screen */
  if(H>avail){cl.style.maxHeight=Math.max(60,cl.offsetHeight-(H-avail))+'px';cl.style.overflow='hidden';H=card.offsetHeight}
  const maxT=innerHeight-H-16-kb;if(top>maxT)top=maxT;if(top<40)top=40;card.style.top=top+'px'});
 const prev=s.onclose;s.onclose=()=>{setTimeout(()=>w.style.visibility='',200);prev&&prev()}}
