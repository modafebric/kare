/* ---------- ücretsiz bildirim sunucusu (Cloudflare Worker, push/) ----------
   Bildirim, mesaj ya da arama belgesi yazılınca sunucuya kısa bir haber gönderilir; sunucu belgeyi
   kendisi doğrulayıp alıcının telefonlarına gönderir. Sunucu adresi push.json'dan okunur. */
let PUSH_URL=null,PUSH_URL_P=null;
const pushUrl=()=>PUSH_URL_P||(PUSH_URL_P=fetch((NATIVE?'https://modafebric.github.io/kare/':'')+'push.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>PUSH_URL=/^https:\/\/[a-z0-9.-]+\/?$/.test(j?.url||'')?j.url.replace(/\/$/,''):null).catch(()=>null));
/* son gönderimlerin sonucu (tanılama için, yalnızca bu cihazda) */
const PLOG_K='kare-pushlog';
function plogAdd(o){try{const l=JSON.parse(localStorage.getItem(PLOG_K)||'[]');l.unshift({...o,at:Date.now()});localStorage.setItem(PLOG_K,JSON.stringify(l.slice(0,15)))}catch(e){}}
async function pushPing(body){let u=null;try{u=await pushUrl();if(!u)return plogAdd({b:body,r:{neden:'adres-yok'}});if(!S.api.idToken)return;const t=await S.api.idToken();if(!t)return plogAdd({b:body,r:{neden:'oturum-yok'}});
 const r=await fetch(u+'/n',{method:'POST',headers:{authorization:'Bearer '+t,'content-type':'application/json'},body:JSON.stringify(body),keepalive:true});
 const j=await r.json().catch(()=>({}));plogAdd({b:body,s:r.status,r:j});
 /* tanılama: mesaj bildiriminin sonucu (içerik yok, yalnızca neden) */
 try{if(body.t==='msg'&&window.Sentry&&!window.KARE_MOCK&&(window.__pdiag=(window.__pdiag||0)+1)<=4)Sentry.captureMessage('bildirim-sonucu: '+(j.neden||j.gonderilen||'?'),{level:'info',extra:{s:r.status,...j}})}catch(e){}}catch(e){plogAdd({b:body,r:{neden:'ag',hata:String(e?.message||e).slice(0,80)}})}}
const PLOG_TXT={ok:'Gönderildi',sohbette:'Alıcı sohbetteydi, bildirim gerekmedi','cihaz-yok':'Alıcının kayıtlı cihazı yok (bildirimleri açmamış)',engel:'Engel ya da sessize alma',sessiz:'Alıcı sohbeti sessize almış',saat:'Telefon saati yanlış',fcm:'Google reddetti','belge-yok':'Kayıt bulunamadı',tekrar:'Zaten gönderilmişti',acik:'Uygulama açık olduğu için telefon bildirimi gösterilmedi',tur:'Geçersiz istek',istek:'Geçersiz istek','adres-yok':'Sunucu adresi yok','oturum-yok':'Oturum yok',ag:'Sunucuya ulaşılamadı'};
function pushLogSheet(){let l=[];try{l=JSON.parse(localStorage.getItem(PLOG_K)||'[]')}catch(e){}
 const K={notif:'Bildirim',msg:'Mesaj',call:'Arama',test:'Deneme',react:'Mesaj tepkisi'};
 sheet('Bildirim kaydı',l.length?`<p class="hint">Bu cihazdan gönderilen son bildirimler ve sonuçları.</p>${l.map(x=>{const r=x.r||{};return `<div class="srow" style="align-items:flex-start;cursor:default"><div style="flex:1;min-width:0"><b>${K[x.b?.t]||'?'} · ${new Date(x.at).toLocaleTimeString('tr-TR')}</b><div class="mute small">${esc(PLOG_TXT[r.neden]||r.neden||('HTTP '+(x.s||'?')))}${r.cihaz?` · ${r.gonderilen||0}/${r.cihaz} cihaz`:''}${r.hata?` · ${esc(String(r.hata).slice(0,140))}`:''}</div></div></div>`}).join('')}`:'<p class="hint">Henüz kayıt yok. Birine mesaj atınca burada sonucu görünür.</p>')}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="wplog"]'))return;e.preventDefault();e.stopPropagation();pushLogSheet()},true);
const pushForegroundState=(voice,visible,now=Date.now())=>visible?{...(voice&&typeof voice==='object'?voice:{}),t:now,active:true}:null;
function pushApi(api){if(!api.idToken)return api;
 /* API imzaları p2-api.js ile aynı tutulmalı. Önceki sürüm notify/sendMsg/callCreate/react
    argümanlarını yanlış sırada okuyordu; Firestore yazılıyor ama push sunucusuna hiç haber gitmiyordu. */
 const wrap=(k,after)=>{const f=api[k];if(typeof f!=='function')return;api[k]=(...a)=>{let p;try{p=f(...a)}catch(e){throw e}Promise.resolve(p).then(r=>{try{const b=after(r,...a);if(b)pushPing(b)}catch(e){plogAdd({b:{t:k},r:{neden:'istemci-kancasi',hata:String(e?.message||e).slice(0,80)}})}},()=>{});return p}};
 /* notify(to,d) -> DocumentReference */
 wrap('notify',(ref,to)=>ref?.id&&typeof to==='string'?{t:'notif',to,id:ref.id}:null);
 /* sendMsg(cid,msg,extra,mid) -> message id */
 wrap('sendMsg',(mid,cid)=>typeof mid==='string'&&typeof cid==='string'?{t:'msg',c:cid,m:mid}:null);
 /* callCreate(data) -> call id */
 wrap('callCreate',id=>typeof id==='string'?{t:'call',id}:null);
 /* react(cid,mid,emoji) */
 wrap('react',(r,cid,mid,em)=>em&&typeof cid==='string'&&typeof mid==='string'?{t:'react',c:cid,m:mid}:null);
 /* Ön planda aynı olayı hem işletim sistemi push'ı hem uygulama içi bildirim olarak gösterme.
    setFg mevcut sesli-okuma tercihlerini korur; active yalnızca uygulamanın görünür olduğunu belirtir. */
 if(typeof api.setFg==='function'){
  const writeFg=api.setFg.bind(api);let voiceState=null,activeAt=0;
  api.setFg=v=>{voiceState=v&&typeof v==='object'?{...v}:null;const visible=document.visibilityState==='visible';if(!visible){activeAt=0;return writeFg(null)}activeAt=Date.now();return writeFg(pushForegroundState(voiceState,true,activeAt))};
  const syncForeground=()=>{if(!ME())return;const visible=document.visibilityState==='visible';if(!visible){if(activeAt){activeAt=0;writeFg(null).catch(()=>{})}return}const now=Date.now();if(now-activeAt<20000)return;activeAt=now;writeFg(pushForegroundState(voiceState,true,now)).catch(()=>{})};
  syncForeground();setInterval(syncForeground,10000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){activeAt=0;writeFg(null).catch(()=>{})}else{activeAt=0;syncForeground()}});
 }
 return api}

/* ---------- web anlık bildirimleri (iPhone'da Ana Ekran'a eklenmiş Kare, Android/masaüstü tarayıcı) ---------- */
const webPushOk=()=>!NATIVE&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&location.protocol==='https:';
const wpKey=()=>'kare-wp-'+ME();
const webPushState=()=>!webPushOk()?'yok':Notification.permission==='granted'&&localStorage.getItem(wpKey())?'acik':Notification.permission==='denied'?'engelli':'kapali';
async function webPushEnable(silent){if(!webPushOk()||!ME())return;
 if(/iPhone|iPad/.test(navigator.userAgent)&&!MQ('(display-mode: standalone)').matches&&!navigator.standalone){if(!silent)toast('iPhone\'da bildirim için önce Safari\'de Paylaş → Ana Ekrana Ekle, sonra Kare\'yi ana ekrandan aç');return}
 try{const p=Notification.permission==='granted'?'granted':silent?'default':await Notification.requestPermission();if(p!=='granted'){if(!silent&&p==='denied')toast('Bildirim izni kapalı: Ayarlar → Bildirimler → Kare');return}
  /* Doğrudan web push (Firebase'siz): tarayıcının kendi aboneliği, bizim sunucumuzun VAPID anahtarıyla */
  const reg=await navigator.serviceWorker.ready;const key=await vapidKey();if(!key){if(!silent)toast('Bildirim sunucusuna ulaşılamadı, biraz sonra tekrar dene');return}
  let sub=await reg.pushManager.getSubscription();
  if(sub&&!sameKey(sub.options?.applicationServerKey,key)){try{await sub.unsubscribe()}catch(e){}sub=null} // eski Firebase aboneliğinden geçiş
  const opts={userVisibleOnly:true,applicationServerKey:key};
  /* AbortError (kod 20) = tarayıcı bildirim servisine kaydolamadı; çoğu zaman bir kez daha denemek düzeltir */
  if(!sub){try{sub=await reg.pushManager.subscribe(opts)}catch(e1){if(!wpAbort(e1))throw e1;await new Promise(r=>setTimeout(r,1500));sub=await reg.pushManager.subscribe(opts)}}
  const js=JSON.stringify(sub.toJSON());let old=null;try{old=localStorage.getItem(wpSubKey())}catch(e){}
  if(old&&old!==js)S.api.dropPushSub?.(old).catch(()=>{});
  if(old!==js||!silent||Date.now()-(+localStorage.getItem(wpSubKey()+'-t')||0)>864e5){const rk=await pushRk();await S.api.savePushSub(js,rk.h);try{localStorage.setItem(wpSubKey()+'-t',Date.now())}catch(e){}}
  S.pushSub=js;pushIdbSave(js).catch(()=>{});try{localStorage.setItem(wpSubKey(),js);localStorage.setItem(wpKey(),sub.endpoint.slice(-12))}catch(e){}
  if(!silent){toast('Bildirimler açıldı');haptic()}if(['settings','notif'].includes(cur.v))draw(true)}
 catch(e){console.warn('KARE web push:',e);if(!silent){if(wpAbort(e))return wpHelp(e);toast('Bildirimler açılamadı: '+String(e?.message||e?.code||e).slice(0,120))}}}
const wpSubKey=()=>'kare-wps-'+ME();
let VAPID_K=null;
async function vapidKey(){if(VAPID_K)return VAPID_K;try{const u=await pushUrl();if(!u)return null;const j=await (await fetch(u+'/vapid',{cache:'no-store'})).json();if(!j?.pub)return null;const s=j.pub.replace(/-/g,'+').replace(/_/g,'/');VAPID_K=Uint8Array.from(atob(s+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));return VAPID_K}catch(e){return null}}
const sameKey=(a,b)=>{if(!a||!b)return false;const x=new Uint8Array(a);if(x.length!==b.length)return false;for(let i=0;i<x.length;i++)if(x[i]!==b[i])return false;return true};
const wpAbort=e=>e?.name==='AbortError'||e?.code===20||/push service|Registration failed|AbortError/i.test(String(e?.message||e));
const KARE_APK='https://github.com/modafebric/kare/releases/download/android-son/Kare.apk';
const androidWeb=()=>!NATIVE&&/Android/.test(navigator.userAgent);
function wpHelp(err){const ua=navigator.userAgent,an=/Android/.test(ua),xi=/Redmi|Xiaomi|POCO|MIUI|HyperOS|\bM\d{4}[A-Z]\d*[A-Z]*\b|\b2\d{6,8}[A-Z]{1,3}\b/i.test(ua);
 const APK=KARE_APK;
 const apk=an?`<div style="margin:14px 0 4px;padding:12px;border-radius:14px;background:var(--soft,rgba(127,127,127,.12))"><b>En kolay çözüm: Kare uygulamasını kur</b><br>Uygulama, bildirimleri tarayıcı yerine telefonun kendi sistemiyle alır. İndirdikten sonra dosyayı aç, "Bilinmeyen kaynaklara izin ver" de ve kur.<br><button class="btn pri" style="width:100%;margin-top:10px" data-ext="${APK}">Kare uygulamasını indir (APK)</button></div>`:'';
 const how=navigator.brave?'Brave kullanıyorsun: Brave Ayarlar → Gizlilik ve güvenlik → <b>"Anlık mesajlar için Google hizmetlerini kullan"</b> seçeneğini aç, Brave\'i kapatıp aç ve tekrar dene.'
  :/SamsungBrowser|OPR\/|Opera|MiuiBrowser|XiaoMi\/|HuaweiBrowser|HeyTapBrowser|YaBrowser|UCBrowser/.test(ua)?'Bu tarayıcı bildirim sunucusuna bağlanamıyor. Kare\'yi <b>Chrome</b>\'da aç (kare-sosyal.web.app) ve bildirimleri oradan aç.'
  :xi?'Xiaomi/Redmi telefonlar Chrome\'un arka planda Google\'a bağlanmasını engelliyor. Şunları yap:<br>1. Ayarlar → Uygulamalar → Uygulamaları yönet → <b>Chrome</b> → <b>Otomatik başlatma: AÇ</b>, Pil tasarrufu: <b>Kısıtlama yok</b>.<br>2. Aynı yerden <b>Google Play hizmetleri</b> için de Otomatik başlatma: AÇ, Pil: Kısıtlama yok.<br>3. Chrome\'u son uygulamalardan kapat, tekrar aç ve "Tekrar dene"ye bas.'
  :an?'Telefon Google bildirim hizmetine bağlanamadı. Şunları dene:<br>1. Play Store\'da <b>Google Play Hizmetleri</b> ve <b>Chrome</b>\'u güncelle.<br>2. Ayarlar → Uygulamalar → Chrome → Pil: <b>Kısıtlanmamış</b>.<br>3. VPN ya da reklam engelleyici varsa kapat.<br>4. Chrome\'u kapatıp aç, tekrar dene.'
  :'Tarayıcı bildirim sunucusuna bağlanamadı. İnternetini kontrol et, tarayıcıyı kapatıp açıp tekrar dene.';
 const tech=esc(String(err?.name||'')+': '+String(err?.message||err||'').slice(0,140)+' · '+((ua.match(/(Chrome|Firefox|SamsungBrowser|EdgA|OPR)\/[\d.]+/)||[''])[0])+' · '+((ua.match(/Android [\d.]+;[^)]*/)||[''])[0]).slice(0,60));
 sheet('Bildirimler açılamadı',`<div style="padding:4px 18px 18px;line-height:1.5">${apk}${an?'<b>Ya da tarayıcıda düzelt:</b><br>':''}${how}<br><br><button class="btn" style="width:100%" data-wpretry>Tekrar dene</button><div style="margin-top:12px;font-size:11px;opacity:.55;word-break:break-word">${tech}</div></div>`).querySelector('[data-wpretry]').onclick=e=>{close(e.target.closest('.sheet'));webPushEnable()}}
async function webPushDisable(){try{const js=S.pushSub||localStorage.getItem(wpSubKey());if(js)await S.api.dropPushSub?.(js);if(S.pushTok)await S.api.dropPushToken?.(S.pushTok);localStorage.removeItem(wpKey());localStorage.removeItem(wpSubKey());const reg=await navigator.serviceWorker.ready;(await reg.pushManager.getSubscription())?.unsubscribe();toast('Bildirimler kapatıldı');draw(true)}catch(e){}}
/* izin daha önce verildiyse belirteci sessizce tazele (belirteçler zamanla değişebilir) */
/* izin verilmişse bu cihazın belirtecini her açılışta, hesap değişince ve uygulamaya dönünce sunucuya yeniden yaz:
   belirteç değişse, hesap değişse ya da kayıt silinse bile cihaz bildirim almaya devam eder */
let WP_SYNC={u:null,t:0};
const wpSync=()=>{try{if(!ME()||!webPushOk()||Notification.permission!=='granted')return;const n=Date.now();if(WP_SYNC.u===ME()&&n-WP_SYNC.t<6*3600e3)return;WP_SYNC={u:ME(),t:n};webPushEnable(true)}catch(e){}};
setTimeout(wpSync,5000);setInterval(wpSync,30000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){WP_SYNC.t=0;setTimeout(wpSync,1500)}});
function pushRow(){if(NATIVE)return'';const st=webPushState();const apk=androidWeb()?srow(I.down||I.save||I.info,'Kare uygulamasını indir (Android)',`data-ext="${KARE_APK}"`,'<span class="sval">APK</span>'):'';if(st==='yok')return apk;
 return apk+srow(I.bell||I.heart||I.info,'Anlık bildirimler',st==='acik'?'data-act="wpoff"':'data-act="wpon"',`<span class="sval">${{acik:'Açık',kapali:'Kapalı',engelli:'İzin kapalı'}[st]}</span>`)
  +(st==='acik'?srow(I.send||I.bell||I.info,'Deneme bildirimi gönder','data-act="wptest"')+srow(I.bell||I.info,'Uygulama kapalıyken dene','data-act="wptestd"','<span class="sval">12 sn</span>'):'')+srow(I.info,'Bildirim kaydı','data-act="wplog"')}
/* deneme: sunucu bu hesabın kayıtlı cihazlarına bildirim yollar, sonucu söyler */
async function pushTest(delay){try{const u=await pushUrl();if(!u)return toast('Bildirim sunucusu adresi bulunamadı');const t=await S.api.idToken?.();if(!t)return toast('Oturum bulunamadı');
 if(webPushState()==='acik')await webPushEnable(true);
 const r=await fetch(u+'/n',{method:'POST',headers:{authorization:'Bearer '+t,'content-type':'application/json'},body:JSON.stringify(delay?{t:'test',d:1}:{t:'test'})});const j=await r.json().catch(()=>({}));
 if(!r.ok)return toast('Sunucu hatası: '+(j.hata||r.status));
 if(j.neden==='gecikmeli')return sheet('Şimdi uygulamayı kapat',`<div style="padding:4px 18px 18px;line-height:1.5">12 saniye içinde ana ekrana dön ya da Kare'yi son uygulamalardan kaydırıp kapat.<br><br>Bildirim gelirse her şey çalışıyor demek ✅<br>Gelmezse telefonun Kare'yi arka planda engelliyor demektir: <b>iPhone</b>'da Ayarlar → Bildirimler → Kare açık mı, Odak/Rahatsız Etme kapalı mı bak. <b>Android</b>'de Chrome'un pil ayarını <b>Kısıtlanmamış</b> yap.</div>`);toast({ok:`Gönderildi (${j.gonderilen}/${j.cihaz} cihaz). Birkaç saniye içinde gelmeli.`,'cihaz-yok':'Bu hesapta kayıtlı cihaz yok. Bildirimleri kapatıp yeniden aç.',bekle:'Biraz bekleyip tekrar dene',fcm:'Gönderilemedi: '+(j.hata||'bilinmeyen hata')}[j.neden]||JSON.stringify(j))}
 catch(e){toast('Deneme başarısız: '+(e.message||e))}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-act="wptest"],[data-act="wptestd"]');if(!a)return;e.preventDefault();e.stopPropagation();pushTest(a.dataset.act==='wptestd')},true);
document.addEventListener('click',e=>{const a=e.target.closest('[data-act="wpon"],[data-act="wpoff"]');if(!a)return;e.preventDefault();e.stopPropagation();a.dataset.act==='wpon'?webPushEnable():confirmSheet('Bildirimler kapatılsın mı?','Bu cihaza artık bildirim gelmez.','Kapat',webPushDisable)},true);
/* sohbetteyken bildirim gelmesin: açık ve görünür sohbeti sunucuya bildir (45 sn'de bir tazelenir, çıkınca silinir) */
let PRES={c:null,t:0};
setInterval(()=>{try{if(!ME()||!S.api?.setChatPresence)return;const c=cur?.v==='chat'&&document.visibilityState==='visible'?cur.a:null,n=Date.now();
 if(c!==PRES.c||(c&&n-PRES.t>45000)){PRES={c,t:n};S.api.setChatPresence(c).catch(()=>{})}}catch(e){}},2500);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&PRES.c&&S.api?.setChatPresence){PRES={c:null,t:Date.now()};S.api.setChatPresence(null).catch(()=>{})}});
/* ana sayfa kartı: bildirimleri kapalı olan herkese tek dokunuşla açma (iPhone Safari'de önce Ana Ekrana Ekle) */
const pbKey=()=>'kare-pb-'+ME();
/* Android uygulaması: kabuk (APK) eskiyse bir kez yeniden indirmesini söyle. Uygulamanın içeriği canlı siteden geldiği için normal güncellemeler kendiliğinden gelir. */
async function apkCheck(){if(!NATIVE||!/Android/.test(navigator.userAgent))return;try{const info=await NP().App?.getInfo?.();const b=+info?.build||0;const j=await fetch('https://modafebric.github.io/kare/apk.json',{cache:'no-store'}).then(r=>r.ok?r.json():{});if(j?.min&&b&&b<j.min){S.apkOld=true;if(cur?.v==='home')draw(true)}}catch(e){}}
setTimeout(apkCheck,4000);
function pushBanner(){if(NATIVE&&S.apkOld&&ME())return `<div class="pbn"><div class="pbn-i">${I.bell||'⬇️'}</div><div class="pbn-t"><b>Uygulamanın yeni sürümü var</b><span>Bir kez indirip üstüne kur, verilerin kaybolmaz.</span></div><button class="btn pri" data-ext="${KARE_APK}">İndir</button></div>`;
 if(NATIVE||!ME())return'';let st;try{st=webPushState()}catch(e){return''}
 if(androidWeb()&&st!=='acik'){if(Date.now()-(+(localStorage.getItem(pbKey())||0))<864e5)return'';
  return `<div class="pbn"><div class="pbn-i">${I.bell||'🔔'}</div><div class="pbn-t"><b>Kare uygulamasını indir</b><span>Bildirimler uygulamada daha sağlam çalışır. İndir → dosyayı aç → kur.</span></div><button class="btn pri" data-ext="${KARE_APK}">İndir</button><button class="pbn-x" data-act="pbx" aria-label="Kapat">${I.x}</button></div>`}
 const iosSafari=/iPhone|iPad/.test(navigator.userAgent)&&!MQ('(display-mode: standalone)').matches&&!navigator.standalone;
 if(st==='acik'||st==='engelli'||(st==='yok'&&!iosSafari))return'';
 const hid=+(localStorage.getItem(pbKey())||0);if(Date.now()-hid<3*864e5)return'';
 const txt=iosSafari?'Bildirim almak için Safari\'de <b>Paylaş</b> → <b>Ana Ekrana Ekle</b>\'ye dokun, sonra Kare\'yi ana ekrandan aç.':'Mesaj, beğeni ve takip bildirimlerini anında al.';
 return `<div class="pbn"><div class="pbn-i">${I.bell||'🔔'}</div><div class="pbn-t"><b>Bildirimleri aç</b><span>${txt}</span></div>${iosSafari?'':'<button class="btn pri" data-act="wpon">Aç</button>'}<button class="pbn-x" data-act="pbx" aria-label="Kapat">${I.x}</button></div>`}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="pbx"]'))return;e.preventDefault();e.stopPropagation();try{localStorage.setItem(pbKey(),Date.now())}catch(_){}draw(true)},true);
/* bildirime dokununca: açık uygulamaya servis çalışanından gelen haber ya da #c- bağlantısı */
/* Bildirim başka bir hesaba geldiyse (aynı telefonda iki hesap): önce o hesaba geç, sonra ilgili ekranı aç */
const PEND_K='kare-pend-open';
const pushOpen=d=>{if(!d)return;if(d.rcp&&ME()&&d.rcp!==ME()){const a=accts().find(x=>x.uid===d.rcp);if(a){ls.set(PEND_K,JSON.stringify({...d,at:Date.now()}));toast('@'+a.h+' hesabına geçiliyor');switchAcct(a.slot);return}}
 if(d.kc&&typeof kcDetail==='function')return kcDetail(d.kc);if(d.c)go('chat',d.c);else if(d.p)go('post',d.p);else if(d.u)go('user',d.u);else tab?.('notif')};
try{navigator.serviceWorker?.addEventListener('message',ev=>{if(ev.data?.kare!=='open')return;if(ME())pushOpen(ev.data);else ls.set(PEND_K,JSON.stringify({...ev.data,at:Date.now()}))})}catch(e){}
setInterval(()=>{const p=ls.json(PEND_K,null);if(!p||!ME()||!S.me||typeof go!=='function')return;if(Date.now()-(p.at||0)>180e3){ls.set(PEND_K,'');return}
 if(p.rcp&&p.rcp!==ME()){if(p.sw)return;const a=accts().find(x=>x.uid===p.rcp);if(!a){ls.set(PEND_K,'');return}ls.set(PEND_K,JSON.stringify({...p,sw:1}));switchAcct(a.slot);return}ls.set(PEND_K,'');pushOpen({...p,rcp:''})},300);
(()=>{const m=(location.hash||'').match(/^#c-([A-Za-z0-9_-]{1,128})(?:~([A-Za-z0-9]{1,64}))?$/);if(!m)return;history.replaceState(null,'',location.pathname);ls.set(PEND_K,JSON.stringify({c:m[1],rcp:m[2]||'',at:Date.now()}))})();
/* Sentry: hatayı yaşayan hesabı yalnızca kullanıcı kimliğiyle işaretle (başka kişisel bilgi gönderilmez), sürümü ve uygulama türünü yaz */
let SENTRY_U;setInterval(()=>{try{if(!window.Sentry?.setUser)return;const u=ME()||null;if(u!==SENTRY_U){SENTRY_U=u;Sentry.setUser(u?{id:u}:null);Sentry.setTag?.('surum',(document.querySelector('script[src*="app.js"]')?.src.match(/v=(\w+)/)||[])[1]||'?');Sentry.setTag?.('uygulama',NATIVE?'android-apk':MQ('(display-mode: standalone)').matches||navigator.standalone?'ana-ekran':'tarayici')}}catch(e){}},4000);

/* ---------- Bildirim aboneliğini kendi kendine onarma ----------
   Tarayıcı aboneliği yenilerse (pushsubscriptionchange) ya da iptal ederse, servis çalışanı uygulama açılmadan
   yeni aboneliği alıp sunucuya bildirir. Kimlik için cihaza özel gizli anahtar (rk) kullanılır; sunucuda yalnızca özeti (SHA-256) saklanır. */
async function pushRk(){const k='kare-rk-'+ME();let rk=null;try{rk=localStorage.getItem(k)}catch(e){}
 if(!rk){const a=crypto.getRandomValues(new Uint8Array(24));rk=btoa(String.fromCharCode(...a)).replace(/[+/=]/g,c=>({'+':'-','/':'_','=':''}[c]));try{localStorage.setItem(k,rk)}catch(e){}}
 const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(rk)))].map(x=>x.toString(16).padStart(2,'0')).join('');return{rk,h}}
function pushIdb(){return new Promise((res,rej)=>{const r=indexedDB.open('kare-push',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function pushIdbSave(js){const u=await pushUrl();if(!u||!VAPID_K)return;const {rk}=await pushRk();const db=await pushIdb();
 await new Promise((res,rej)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put({uid:ME(),rk,sub:js,url:u,key:btoa(String.fromCharCode(...VAPID_K)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},'me');t.oncomplete=res;t.onerror=()=>rej(t.error)});db.close()}
