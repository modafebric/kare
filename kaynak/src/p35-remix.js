/* ---------- Remix: birinin klibinin yanına (üst yarı) kendini kaydet (alt yarı) ----------
   Önizlemede kamera görüntüsü aşağı kaydırılır; kayıtta üst yarıya orijinal klip, alt yarıya kameranın ortası çizilir.
   Ses: orijinal klibin sesi + mikrofon, tek kayıtta karıştırılır. Paylaşılan klipte "Remix · @kişi" yazar ve sahibine bildirim gider. */
(()=>{const st=document.createElement('style');st.textContent=`
.camwrap.remix #ccv,.camwrap.remix #carfx{transform:translateY(25%)}
.camwrap.remix .cmodes,.camwrap.remix #cmid,.camwrap.remix .cgal{visibility:hidden}.camwrap.remix [data-t=music]{display:none}
.crmx{position:absolute!important;left:0;top:0;width:100%!important;height:50%!important;object-fit:cover;z-index:3;background:#000;opacity:1!important;border-bottom:2px solid rgba(255,255,255,.85)}
.crmxl{position:absolute;left:50%;transform:translateX(-50%);top:calc(50% - 34px);z-index:4;font:600 12px/1 Inter,sans-serif;padding:6px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff}
.rmxtag{display:inline-flex;align-items:center;gap:5px;margin:0 0 6px;font:600 12px/1.2 Inter,sans-serif;opacity:.95;color:#fff}`;document.head.append(st)})();

function rmxVideo(view,r,wrap){
 const v=document.createElement('video');v.className='crmx';v.crossOrigin='anonymous';v.playsInline=true;v.setAttribute('playsinline','');v.muted=true;v.loop=true;v.preload='auto';v.src=r.url;
 view.append(v);const l=document.createElement('span');l.className='crmxl';l.textContent='Remix · @'+handle(r.u);view.append(l);wrap.classList.add('remix');
 const go=()=>{if(v.paused&&v.loop)v.play().catch(()=>{})};v.addEventListener('canplay',go);v.addEventListener('pause',()=>setTimeout(go,300));go();v.onerror=()=>toast('Orijinal klip açılamadı');return v}
/* ses grafiği bir kez kurulur: aynı video öğesi için createMediaElementSource yalnızca bir kez çağrılabilir */
function rmxAudio(v,mic){try{if(!v._ctx){const AC=window.AudioContext||window.webkitAudioContext;v._ctx=new AC();v._src=v._ctx.createMediaElementSource(v);v._dest=v._ctx.createMediaStreamDestination();v._src.connect(v._dest);v._src.connect(v._ctx.destination)}
  if(mic&&!v._mic){v._mic=v._ctx.createMediaStreamSource(mic);v._mic.connect(v._dest)}v._ctx.resume?.();return v._dest.stream.getAudioTracks()}catch(e){console.warn('remix ses:',e);return mic?mic.getAudioTracks():[]}}
function rmxDraw(x,v,cv,ar,W,H){const h2=H/2;x.fillStyle='#000';x.fillRect(0,0,W,H);
 if(v.readyState>=2&&v.videoWidth){const va=v.videoWidth/v.videoHeight,da=W/h2;let sw,sh;if(va>da){sh=v.videoHeight;sw=sh*da}else{sw=v.videoWidth;sh=sw/da}x.drawImage(v,(v.videoWidth-sw)/2,(v.videoHeight-sh)/2,sw,sh,0,0,W,h2)}
 /* kameranın orta yarısı = önizlemede alt yarıda görünen kısım */
 x.drawImage(cv,0,cv.height*.25,cv.width,cv.height*.5,0,h2,W,h2);if(ar)x.drawImage(ar,0,ar.height*.25,ar.width,ar.height*.5,0,h2,W,h2);
 x.fillStyle='rgba(255,255,255,.85)';x.fillRect(0,h2-1,W,2)}
function rmxPlay(v,onEnd){try{v._ctx?.resume?.()}catch(e){}v.loop=false;v.muted=false;try{v.currentTime=0}catch(e){}v.onended=()=>onEnd&&onEnd();v.play().catch(()=>{})}
function rmxPause(v){v.onended=null;v.pause();v.muted=true;v.loop=true;try{v.currentTime=0}catch(e){}v.play().catch(()=>{})}
function rmxDispose(v){v.onended=null;try{v.pause();v.removeAttribute('src');v.load()}catch(e){}try{v._ctx?.close()}catch(e){}}
function rmxOk(p){return p&&p.kind==='reel'&&p.media?.[0]?.type==='video'&&okUrl(p.media[0].url)&&(p.u===ME()||!U(p.u).priv)}
function remixStart(p){if(!rmxOk(p))return toast('Bu klip remixlenemiyor');haptic?.();openCamera('reel',{remix:{id:p.id,u:p.u,url:p.media[0].url}})}
/* kameradan gelen remix kaydı 15 dk içinde paylaşılırsa klibe bağlanır */
function rmxNow(){const r=S.rmx;return r&&Date.now()-r.t<15*60e3?{p:r.p,u:r.u}:null}
function rmxTag(p){return p.rmx?.u?`<button class="rmxtag" data-go="post" data-a="${esc(p.rmx.p)}">⧉ Remix · @${esc(handle(p.rmx.u))}</button><br>`:''}
