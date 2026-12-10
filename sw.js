const C='kare-f291e2ac';
const CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>c.match('./')).then(r=>r&&r.text()).then(h=>h&&c.addAll([...h.matchAll(/(?:src|href)="(app\.(?:js|css)\?v=\w+)"/g)].map(m=>'./'+m[1])))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;if(u.origin!==location.origin){if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})));return}
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
/* anlık bildirimler (Firebase Cloud Messaging web push) */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={notification:{body:e.data&&e.data.text()}}}
 const n=d.notification||{},link=(d.fcmOptions&&d.fcmOptions.link)||(d.fcm_options&&d.fcm_options.link)||(d.data&&d.data.link)||'./';
 e.waitUntil(self.registration.showNotification(n.title||'Kare',{body:n.body||'',icon:n.icon||'icon-192.png',badge:'icon-192.png',tag:(d.data&&(d.data.c||d.data.p))||undefined,renotify:true,data:{link,...(d.data||{})}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};let url=d.link||'./';if(d.c)url='./#c-'+d.c;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const w=cs.find(c=>c.url.includes('/kare'));if(w){w.postMessage({kare:'open',url,c:d.c,p:d.p,u:d.u});return w.focus()}return self.clients.openWindow(url)}))});
