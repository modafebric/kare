const C='kare-e79857f6';
const CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>c.match('./')).then(r=>r&&r.text()).then(h=>h&&c.addAll([...h.matchAll(/(?:src|href)="(app\.(?:js|css)\?v=\w+)"/g)].map(m=>'./'+m[1])))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Hız: sürümlü dosyalar (app.js?v=, app.css?v=) ve yazı tipleri önbellekten anında; sayfa ağdan gelir ama ağ yavaşsa 2.5 sn sonra önbellektekini gösterir */
const put=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp)).catch(()=>{})}return r};
const cacheFirst=q=>caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r)));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin!==location.origin){if((u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'))||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(cacheFirst(q));return}
 if(/[?&]v=\w+/.test(u.search)||/\.(png|webmanifest)$/.test(u.pathname)||u.pathname.includes('/vendor/')){e.respondWith(cacheFirst(q));return}
 e.respondWith(new Promise(res=>{let done=false;const fb=()=>caches.match(q).then(r=>r||caches.match('./'));
  const t=setTimeout(()=>fb().then(r=>{if(r&&!done){done=true;res(r)}}),2500);
  /* sayfa isteği (navigate) RequestInit ile kopyalanamaz: adresten yeni istek kur, yoksa her açılışta eski önbellek gösteriliyordu */
  fetch(new Request(q.url,{cache:'no-cache',credentials:'same-origin'})).then(r=>{put(q,r);if(!done){done=true;clearTimeout(t);res(r)}}).catch(()=>fb().then(r=>{if(!done){done=true;clearTimeout(t);res(r||Response.error())}}))}))});
/* anlık bildirimler (Firebase Cloud Messaging web push)
   Her push'ta mutlaka bir bildirim gösterilir (iOS bunu şart koşar); hata olursa sade bildirime düşülür. */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){try{d={notification:{body:e.data&&e.data.text()}}}catch(__){d={}}}
 const n=d.notification||{},x=d.data||{},link=(d.fcmOptions&&d.fcmOptions.link)||(d.fcm_options&&d.fcm_options.link)||x.link||'./';
 const grp=x.c||x.p||'';const opt={body:n.body||'',icon:n.icon||'icon-192.png',badge:'icon-192.png',tag:grp||('k'+Date.now()),data:{link,...x}};if(grp)opt.renotify=true;
 e.waitUntil(self.registration.showNotification(n.title||'Kare',opt).catch(()=>self.registration.showNotification(n.title||'Kare',{body:n.body||'Yeni bildirim',data:{link}})))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};let url=d.link||'./';if(d.c)url='./#c-'+d.c+(d.rcp?'~'+d.rcp:'');if(d.kc)url='./#kc-'+d.kc;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const w=cs.find(c=>c.url.includes('/kare'));if(w){w.postMessage({kare:'open',url,c:d.c,p:d.p,u:d.u,kc:d.kc,rcp:d.rcp});return w.focus()}return self.clients.openWindow(url)}))});
/* ---------- Bildirim aboneliğini kendi kendine onar ----------
   Tarayıcı aboneliği yenilediğinde ya da düşürdüğünde, uygulama açılmasa bile yeni abonelik alınıp sunucuya bildirilir. */
const kvGet=()=>new Promise(res=>{try{const r=indexedDB.open('kare-push',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onerror=()=>res(null);r.onsuccess=()=>{const db=r.result;try{const q=db.transaction('kv').objectStore('kv').get('me');q.onsuccess=()=>{res(q.result||null);db.close()};q.onerror=()=>{res(null);db.close()}}catch(e){res(null)}}}catch(e){res(null)}});
const kvPut=v=>new Promise(res=>{try{const r=indexedDB.open('kare-push',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onerror=()=>res();r.onsuccess=()=>{const db=r.result;const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,'me');t.oncomplete=()=>{db.close();res()};t.onerror=()=>{db.close();res()}}}catch(e){res()}});
const b64k=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');s+='==='.slice((s.length+3)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function pushHeal(newSub){const st=await kvGet();if(!st||!st.uid||!st.rk||!st.url)return;
 let sub=newSub;try{if(!sub)sub=await self.registration.pushManager.getSubscription();if(!sub&&st.key)sub=await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64k(st.key)})}catch(e){return}
 if(!sub)return;const js=JSON.stringify(sub.toJSON());if(js===st.sub)return;
 try{const r=await fetch(st.url+'/resub',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({uid:st.uid,rk:st.rk,old:st.sub,sub:js})});if(r.ok)await kvPut({...st,sub:js})}catch(e){}}
self.addEventListener('pushsubscriptionchange',e=>e.waitUntil(pushHeal(e.newSubscription||null)));
self.addEventListener('push',e=>e.waitUntil(new Promise(r=>setTimeout(r,50)).then(()=>pushHeal()).catch(()=>{})));
