/* ---------- ücretsiz bildirim sunucusu (Cloudflare Worker, push/) ----------
   Bildirim, mesaj ya da arama belgesi yazılınca sunucuya kısa bir haber gönderilir; sunucu belgeyi
   kendisi doğrulayıp alıcının telefonlarına gönderir. Sunucu adresi push.json'dan okunur. */
let PUSH_URL=null,PUSH_URL_P=null;
const pushUrl=()=>PUSH_URL_P||(PUSH_URL_P=fetch((NATIVE?'https://modafebric.github.io/kare/':'')+'push.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>PUSH_URL=/^https:\/\/[a-z0-9.-]+\/?$/.test(j?.url||'')?j.url.replace(/\/$/,''):null).catch(()=>null));
async function pushPing(body){try{const u=await pushUrl();if(!u||!S.api.idToken)return;const t=await S.api.idToken();if(!t)return;
 fetch(u+'/n',{method:'POST',headers:{authorization:'Bearer '+t,'content-type':'application/json'},body:JSON.stringify(body),keepalive:true}).catch(()=>{})}catch(e){}}
function pushApi(api){if(!api.idToken)return api;
 const wrap=(k,after)=>{const f=api[k];if(typeof f!=='function')return;api[k]=(...a)=>{const p=f(...a);Promise.resolve(p).then(r=>{try{const b=after(r,...a);if(b)pushPing(b)}catch(e){}},()=>{});return p}};
 wrap('notify',(ref,to)=>ref?.id&&to?{t:'notif',to,id:ref.id}:null);
 wrap('sendMsg',(mid,cid)=>typeof mid==='string'&&cid?{t:'msg',c:cid,m:mid}:null);
 wrap('callCreate',id=>typeof id==='string'?{t:'call',id}:null);
 return api}

/* ---------- web anlık bildirimleri (iPhone'da Ana Ekran'a eklenmiş Kare, Android/masaüstü tarayıcı) ---------- */
const webPushOk=()=>!NATIVE&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&location.protocol==='https:';
const wpKey=()=>'kare-wp-'+ME();
const webPushState=()=>!webPushOk()?'yok':Notification.permission==='granted'&&localStorage.getItem(wpKey())?'acik':Notification.permission==='denied'?'engelli':'kapali';
async function webPushEnable(silent){if(!webPushOk()||!ME())return;
 if(/iPhone|iPad/.test(navigator.userAgent)&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone){if(!silent)toast('iPhone\'da bildirim için önce Safari\'de Paylaş → Ana Ekrana Ekle, sonra Kare\'yi ana ekrandan aç');return}
 try{const p=Notification.permission==='granted'?'granted':silent?'default':await Notification.requestPermission();if(p!=='granted'){if(!silent&&p==='denied')toast('Bildirim izni kapalı: Ayarlar → Bildirimler → Kare');return}
  const reg=await navigator.serviceWorker.ready,tok=await S.api.webPushToken?.(reg);if(!tok){if(!silent)toast('Bu tarayıcı bildirimleri desteklemiyor');return}
  await S.api.savePushToken(tok,'web');S.pushTok=tok;try{localStorage.setItem(wpKey(),tok.slice(-12))}catch(e){}if(!silent){toast('Bildirimler açıldı');haptic()}if(['settings','notif'].includes(cur.v))draw(true)}
 catch(e){console.warn('KARE web push:',e);if(!silent)toast('Bildirimler açılamadı: '+String(e?.code||e?.message||e).slice(0,120))}}
async function webPushDisable(){try{if(S.pushTok)await S.api.dropPushToken?.(S.pushTok);localStorage.removeItem(wpKey());const reg=await navigator.serviceWorker.ready;(await reg.pushManager.getSubscription())?.unsubscribe();toast('Bildirimler kapatıldı');draw(true)}catch(e){}}
/* izin daha önce verildiyse belirteci sessizce tazele (belirteçler zamanla değişebilir) */
setTimeout(()=>{try{if(ME()&&webPushState()==='acik')webPushEnable(true)}catch(e){}},6000);
function pushRow(){if(NATIVE)return'';const st=webPushState();if(st==='yok')return'';
 return srow(I.bell||I.heart||I.info,'Anlık bildirimler',st==='acik'?'data-act="wpoff"':'data-act="wpon"',`<span class="sval">${{acik:'Açık',kapali:'Kapalı',engelli:'İzin kapalı'}[st]}</span>`)
  +(st==='acik'?srow(I.send||I.bell||I.info,'Deneme bildirimi gönder','data-act="wptest"'):'')}
/* deneme: sunucu bu hesabın kayıtlı cihazlarına bildirim yollar, sonucu söyler */
async function pushTest(){try{const u=await pushUrl();if(!u)return toast('Bildirim sunucusu adresi bulunamadı');const t=await S.api.idToken?.();if(!t)return toast('Oturum bulunamadı');
 if(webPushState()==='acik')await webPushEnable(true);
 const r=await fetch(u+'/n',{method:'POST',headers:{authorization:'Bearer '+t,'content-type':'application/json'},body:JSON.stringify({t:'test'})});const j=await r.json().catch(()=>({}));
 if(!r.ok)return toast('Sunucu hatası: '+(j.hata||r.status));
 toast({ok:`Gönderildi (${j.gonderilen}/${j.cihaz} cihaz). Birkaç saniye içinde gelmeli.`,'cihaz-yok':'Bu hesapta kayıtlı cihaz yok. Bildirimleri kapatıp yeniden aç.',bekle:'Biraz bekleyip tekrar dene',fcm:'Gönderilemedi: '+(j.hata||'bilinmeyen hata')}[j.neden]||JSON.stringify(j))}
 catch(e){toast('Deneme başarısız: '+(e.message||e))}}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="wptest"]'))return;e.preventDefault();e.stopPropagation();pushTest()},true);
document.addEventListener('click',e=>{const a=e.target.closest('[data-act="wpon"],[data-act="wpoff"]');if(!a)return;e.preventDefault();e.stopPropagation();a.dataset.act==='wpon'?webPushEnable():confirmSheet('Bildirimler kapatılsın mı?','Bu cihaza artık bildirim gelmez.','Kapat',webPushDisable)},true);
/* bildirime dokununca: açık uygulamaya servis çalışanından gelen haber ya da #c- bağlantısı */
const pushOpen=d=>{if(!d)return;if(d.c)go('chat',d.c);else if(d.p)go('post',d.p);else if(d.u)go('user',d.u);else tab?.('notif')};
try{navigator.serviceWorker?.addEventListener('message',ev=>{if(ev.data?.kare==='open'&&ME())pushOpen(ev.data)})}catch(e){}
(()=>{const m=(location.hash||'').match(/^#c-([A-Za-z0-9_-]{1,128})$/);if(!m)return;let n=0;const t=setInterval(()=>{if(++n>40)return clearInterval(t);if(ME()&&S.me&&typeof go==='function'){clearInterval(t);history.replaceState(null,'',location.pathname);go('chat',m[1])}},250)})();
