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
