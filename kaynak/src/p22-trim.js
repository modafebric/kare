/* ---------- Klipler kırpma (Gemini ile planlandı, GitHub konu #2) ----------
   Video telefonda yeniden kodlanmaz: seçilen aralık Cloudinary adres dönüşümüyle uygulanır
   (/video/upload/so_<s>,eo_<e>/...). Böylece akış, reels ve kapak resmi kırpılmış hali kullanır. */
const TRIM_MIN=1,TRIM_MAX=90;
function trimUI(box,src,preview){const T={s:0,e:0,d:0,ready:false};let drag=null,dead=false,thumbVideo=null,metadataCancel=null,seekCancel=null;const fmt=x=>`${Math.floor(x/60)}:${(x%60).toFixed(1).padStart(4,'0')}`;
 box.innerHTML=`<div class="trim"><div class="trs" id="trs"></div><div class="trsel" id="trsel"><span class="trh l" data-h="s"></span><span class="trh r" data-h="e"></span></div><i class="trpl" id="trpl"></i></div><div class="trinfo"><span id="trlab">Video yükleniyor…</span><button type="button" class="trrst" id="trrst" hidden>Sıfırla</button></div>`;
 const strip=box.querySelector('#trs'),sel=box.querySelector('#trsel'),lab=box.querySelector('#trlab'),pl=box.querySelector('#trpl'),rst=box.querySelector('#trrst');
 const paint=()=>{if(!T.d)return;const W=strip.clientWidth;sel.style.left=T.s/T.d*W+'px';sel.style.width=Math.max(8,(T.e-T.s)/T.d*W)+'px';
  const len=T.e-T.s,cut=T.s>.05||T.e<T.d-.05;lab.textContent=cut?`${fmt(T.s)} – ${fmt(T.e)} · ${len.toFixed(1)} sn`:`${len.toFixed(1)} sn · kırpmak için kenarları sürükle`;rst.hidden=!cut};
 /* önizleme seçilen aralıkta dönsün */
 const onTime=()=>{if(!T.ready||drag||dead)return;if(preview.currentTime>=T.e-.05||preview.currentTime<T.s-.2){preview.currentTime=T.s;preview.play().catch(()=>{})}if(T.d)pl.style.left=preview.currentTime/T.d*strip.clientWidth+'px'};const onEnded=()=>{if(dead)return;preview.currentTime=T.s;preview.play().catch(()=>{})};if(preview){preview.loop=false;preview.addEventListener('timeupdate',onTime);preview.addEventListener('ended',onEnded)}
 /* küçük resim şeridi: gizli video, sırayla seeked bekleyerek (iOS Safari'de güvenilir yol) */
 (async()=>{const v=thumbVideo=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
  await new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;clearTimeout(timer);metadataCancel=null;v.removeEventListener('loadedmetadata',finish);v.removeEventListener('error',finish);resolve()};const timer=setTimeout(finish,8000);metadataCancel=finish;v.addEventListener('loadedmetadata',finish);v.addEventListener('error',finish);v.src=src});if(dead||!box.isConnected){v.pause();v.removeAttribute('src');v.load();thumbVideo=null;return}const d=isFinite(v.duration)?v.duration:0;if(!d){lab.textContent='Video süresi okunamadı, kırpmadan paylaşılacak.';v.removeAttribute('src');v.load();thumbVideo=null;return}
  T.d=d;T.s=0;T.e=Math.min(d,TRIM_MAX);T.ready=true;paint();if(d>TRIM_MAX)toast(`Klip en fazla ${TRIM_MAX} saniye olabilir, ilk ${TRIM_MAX} saniye seçildi`);
  try{await v.play();v.pause()}catch(_){}
  const N=8,H=56,W=Math.round(H*9/16)*2;for(let i=0;i<N;i++){const c=document.createElement('canvas');c.width=W;c.height=H*2;strip.appendChild(c)}
  const cs=[...strip.children],span=Math.min(d,TRIM_MAX*2);for(let i=0;i<N;i++){if(!box.isConnected)break;v.currentTime=Math.min(d-.05,(i+.5)*span/N);
   await new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;clearTimeout(timer);seekCancel=null;v.removeEventListener('seeked',finish);resolve()};const timer=setTimeout(finish,2500);seekCancel=finish;v.addEventListener('seeked',finish,{once:true})});if(dead||!box.isConnected)break;const c=cs[i],g=c.getContext('2d'),vw=v.videoWidth||9,vh=v.videoHeight||16,k=Math.max(c.width/vw,c.height/vh);
   try{g.drawImage(v,(c.width-vw*k)/2,(c.height-vh*k)/2,vw*k,vh*k)}catch(_){}}v.removeAttribute('src');v.load();thumbVideo=null})().catch(e=>{if(!dead)lab.textContent='Video önizlemesi hazırlanamadı.';try{thumbVideo?.pause();thumbVideo?.removeAttribute('src');thumbVideo?.load()}catch(_){}thumbVideo=null});
 /* tutamaçlar */
 sel.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(!h||!T.d)return;e.preventDefault();e.stopPropagation();drag=h.dataset.h;try{h.setPointerCapture(e.pointerId)}catch(_){}preview?.pause();haptic()});
 sel.addEventListener('pointermove',e=>{if(!drag)return;const b=strip.getBoundingClientRect(),t=Math.min(T.d,Math.max(0,(e.clientX-b.left)/b.width*T.d));
  if(drag==='s'){T.s=Math.min(t,T.e-TRIM_MIN);T.s=Math.max(T.s,T.e-TRIM_MAX,0)}else{T.e=Math.max(t,T.s+TRIM_MIN);T.e=Math.min(T.e,T.s+TRIM_MAX,T.d)}
  if(preview)preview.currentTime=drag==='s'?T.s:T.e;paint()});
 const up=()=>{if(!drag)return;drag=null;if(preview){preview.currentTime=T.s;preview.play().catch(()=>{})}};sel.addEventListener('pointerup',up);sel.addEventListener('pointercancel',up);
 rst.addEventListener('click',()=>{T.s=0;T.e=Math.min(T.d,TRIM_MAX);paint();if(preview)preview.currentTime=0});
 const dispose=()=>{if(dead)return;dead=true;metadataCancel?.();seekCancel?.();removeEventListener('resize',onRz);if(preview){preview.removeEventListener('timeupdate',onTime);preview.removeEventListener('ended',onEnded)}if(thumbVideo){try{thumbVideo.pause();thumbVideo.removeAttribute('src');thumbVideo.load()}catch(_){}thumbVideo=null}};const onRz=()=>{if(!box.isConnected)return dispose();paint()};addEventListener('resize',onRz);T.dispose=dispose;return T}
/* yüklenen video adresine kırpma dönüşümünü ekle (gerekirse) */
function trimUrl(url,T){if(!/\/video\/upload\//.test(url))return url;url=url.replace(/\.(webm|mov|m4v|mkv|3gp)$/i,'.mp4');if(!T||!T.d)return url;if(T.s<=.05&&T.e>=T.d-.05)return url;
 return url.replace('/video/upload/',`/video/upload/so_${T.s.toFixed(1)},eo_${T.e.toFixed(1)}/`)}
