/* ---------- Yeni sürüm gelince kendiliğinden yenile ----------
   iPhone ana ekran uygulaması arka plandan dönünce sayfayı yeniden yüklemez; eski kod bellekte kalır.
   Görünür olunca yayındaki sürümü kontrol et; farklıysa ve kullanıcı bir şey yazmıyor/çekmiyorsa sessizce yenile,
   meşgulse "Kare güncellendi · Yenile" göster. */
(()=>{const curV=()=>(document.querySelector('script[src*="app.js"]')?.src.match(/v=(\w+)/)||[])[1];let busy=false,lastChk=0;
 const idle=()=>!document.querySelector('.sheet:not(.out),.camwrap,.story,.live-shell,.callw')&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName));
 async function chk(){if(busy||!navigator.onLine||Date.now()-lastChk<20000)return;busy=true;lastChk=Date.now();
  try{const h=await (await fetch('./?vchk='+Date.now(),{cache:'no-store'})).text();const v=(h.match(/app\.js\?v=(\w+)/)||[])[1],c=curV();
   if(v&&c&&v!==c){if(idle()){try{const r=await navigator.serviceWorker?.getRegistration();await r?.update()}catch(_){}location.reload()}
    else{const t=$('#toast');if(t){t.innerHTML='Kare güncellendi ✨ <button id="tupd2">Yenile</button>';t.classList.add('on');$('#tupd2').onclick=()=>location.reload()}}}}catch(e){}
  busy=false}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(chk,800)});
 setTimeout(chk,6000);setInterval(()=>{if(document.visibilityState==='visible')chk()},5*60e3)})();
/* ---------- Profil fotoğrafını büyüt ----------
   Başkasının profilinde fotoğrafa dokun (hikâyesi yoksa) ya da her zaman basılı tut: büyük halini gösterir. */
function avZoom(uid){const p=U(uid);if(!okUrl(p.av)){toast('Profil fotoğrafı yok');return}haptic();
 const o=document.createElement('div');o.className='avzoom';o.setAttribute('role','dialog');o.setAttribute('aria-label','Profil fotoğrafı');
 o.innerHTML=`<div class="avz-in"><img src="${esc(tf(p.av,'c_fill,g_face,w_900,h_900,q_auto,f_auto'))}" alt=""><b>${esc(p.n||p.h)}</b><small>@${esc(p.h)}</small></div>`;
 const shut=()=>{o.classList.remove('on');setTimeout(()=>o.remove(),220);removeEventListener('keydown',esc_)};const esc_=e=>{if(e.key==='Escape')shut()};
 o.addEventListener('click',shut);addEventListener('keydown',esc_);document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-avz]');if(!b)return;e.preventDefault();e.stopPropagation();avZoom(b.dataset.avz)},true);
(()=>{let t=null,fired=false;const clear=()=>{clearTimeout(t);t=null};
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-avlp]');if(!b)return;fired=false;clear();t=setTimeout(()=>{fired=true;avZoom(b.dataset.avlp)},450)},true);
 ['pointerup','pointercancel','pointerleave','scroll'].forEach(k=>document.addEventListener(k,clear,true));
 document.addEventListener('click',e=>{if(fired&&e.target.closest('[data-avlp]')){e.preventDefault();e.stopPropagation();fired=false}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-avlp]'))e.preventDefault()},true)})();

/* ---------- Mesaj taslakları: yazıp gönderilmeyen mesaj sohbete geri dönünce yerinde durur ---------- */
const CD_K=cid=>'kare-cd-'+ME()+'-'+cid;
function chatDraft(cid){try{return localStorage.getItem(CD_K(cid))||''}catch(e){return ''}}
function chatDraftSet(cid,v){try{v=String(v||'').slice(0,1000);v.trim()?localStorage.setItem(CD_K(cid),v):localStorage.removeItem(CD_K(cid))}catch(e){}}
let CD_T=0;
document.addEventListener('input',e=>{if(e.target.id!=='cin'||cur.v!=='chat')return;const cid=cur.a,v=e.target.value;clearTimeout(CD_T);CD_T=setTimeout(()=>chatDraftSet(cid,v),250)});
document.addEventListener('submit',e=>{if(e.target.id==='cform'&&cur.v==='chat'){clearTimeout(CD_T);chatDraftSet(cur.a,'')}},true);
/* sohbet açıldığında taslağı geri koy (yalnızca kutu boşsa) */
new MutationObserver(()=>{const i=document.getElementById('cin');if(!i||cur.v!=='chat'||i.dataset.cd===cur.a)return;i.dataset.cd=cur.a;if(!i.value){const d=chatDraft(cur.a);if(d){i.value=d}}}).observe(document.body,{childList:true,subtree:true});
