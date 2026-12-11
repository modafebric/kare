const C='kare-1d434aef';
const CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>c.match('./')).then(r=>r&&r.text()).then(h=>h&&c.addAll([...h.matchAll(/(?:src|href)="(app\.(?:js|css)\?v=\w+)"/g)].map(m=>'./'+m[1])))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Hız: sürümlü dosyalar (app.js?v=, app.css?v=) ve yazı tipleri önbellekten anında; sayfa ağdan gelir ama ağ yavaşsa 2.5 sn sonra önbellektekini gösterir */
const put=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp)).catch(()=>{})}return r};
const cacheFirst=q=>caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r)));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin!==location.origin){if((u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'))||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(cacheFirst(q));return}
 if(/[?&]v=\w+/.test(u.search)||/\.(png|webmanifest)$/.test(u.pathname)){e.respondWith(cacheFirst(q));return}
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
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};let url=d.link||'./';if(d.c)url='./#c-'+d.c;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const w=cs.find(c=>c.url.includes('/kare'));if(w){w.postMessage({kare:'open',url,c:d.c,p:d.p,u:d.u});return w.focus()}return self.clients.openWindow(url)}))});
