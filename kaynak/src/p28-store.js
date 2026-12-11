/* ---------- Mağaza (App Store / Play Store) hazırlığı ----------
   Dış bağlantılar, yerel (Capacitor) köprü, yönetici moderasyon paneli. */
/* dış sayfalar: uygulama içinde değil, tarayıcıda / sistem görüntüleyicisinde açılır */
function openExt(u){if(!/^https:\/\//.test(u))return;const B=window.Capacitor?.Plugins?.Browser;if(B?.open)B.open({url:u}).catch(()=>window.open(u,'_blank','noopener'));else window.open(u,'_blank','noopener')}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ext]');if(!a)return;e.preventDefault();e.stopPropagation();openExt(a.dataset.ext)},true);

/* ---------- moderasyon paneli ----------
   Yönetici, Gmail adresiyle belirlenir (kurallardaki isAdmin ile aynı liste). Şikâyetleri 24 saat içinde inceleyip
   içeriği kaldırır, hesabı askıya alır ya da yok sayar (App Store 1.2, Play kullanıcı içeriği politikası). */
const ADMIN_EMAILS=['bburakdemiral.0732@gmail.com','kingogoblin@gmail.com'];
const isAdminMe=()=>!!S.au?.email&&ADMIN_EMAILS.includes(String(S.au.email).toLowerCase());
const ADM={l:null,busy:0,open:0,f:'open',ctx:{}};
/* şikâyete içerik sahibini ve (mesajlarda) içeriğin kopyasını ekle: yönetici özel sohbetleri okuyamaz */
function reportCtx(k,id){try{
 if(k==='message'){const mid=String(id).split('/')[1],m=(typeof chatMsgs!=='undefined'?chatMsgs:[]).find(x=>x.id===mid);return m?{o:m.from||'',x:String(m.x||'').slice(0,500),url:String(m.url||'').slice(0,400)}:{}}
 if(k==='post'){const p=findP(id)||S.single?.[id];return p?.u?{o:p.u}:{}}
 if(k==='user')return{o:id};
}catch(e){}return{}}
async function admLoad(force){if(!isAdminMe()||ADM.busy||(ADM.l&&!force))return;ADM.busy=1;try{ADM.l=await S.api.listReports();ADM.open=ADM.l.filter(r=>!r.st).length;
 await Promise.all(ADM.l.filter(r=>!r.st).slice(0,40).map(admCtx))}catch(e){err(e);ADM.l=ADM.l||[]}finally{ADM.busy=0;if(['admin','settings'].includes(cur.v))draw(true)}}
async function admCtx(r){if(ADM.ctx[r.id])return;const c={};try{
 if(r.k==='post'){const p=findP(r.id)||await S.api.getPost(r.id);if(p){c.o=p.u;c.img=thumbOf?.(p)||'';c.x=p.cap||''}else c.gone=1}
 else if(r.k==='story'){const st=await S.api.getStory(r.id);if(st){c.o=st.u;c.img=st.url?poster?.(st.url)||st.url:'';c.x=st.x||''}else c.gone=1}
 else if(r.k==='comment'){const[pid,cid]=String(r.id).split('/');const cm=await S.api.getComment(pid,cid);if(cm){c.o=cm.u;c.x=cm.x||'';c.pid=pid;c.cid=cid}else c.gone=1}
 else if(r.k==='message'){c.o=r.o;c.x=r.x||'';c.img=r.url||''}
 else if(r.k==='user'){c.o=r.id}
 if(c.o)c.ban=await S.api.getBan(c.o).catch(()=>null);
}catch(e){c.err=1}ADM.ctx[r.id]=c}
const ADM_K={post:'Gönderi',story:'Hikâye',comment:'Yorum',message:'Mesaj',user:'Hesap'};
function vAdmin(){if(!isAdminMe())return'<div class="empty">Bu sayfa yalnızca yöneticiler içindir.</div>';admLoad();
 if(!ADM.l)return'<div class="empty"><i class="live-spin" style="border-color:var(--line);border-top-color:var(--ink)"></i></div>';
 const l=ADM.l.filter(r=>ADM.f==='open'?!r.st:!!r.st);
 return `<div class="adm">${typeof admStatsHTML==='function'?admStatsHTML():''}<div class="adm-tabs"><button class="${ADM.f==='open'?'on':''}" data-adm-f="open">Bekleyen (${ADM.open})</button><button class="${ADM.f==='done'?'on':''}" data-adm-f="done">İncelenen</button><button data-adm-refresh aria-label="Yenile">↻</button></div>
 <p class="hint" style="padding:0 16px">Şikâyetleri 24 saat içinde incele. Kaldırılan içerik geri gelmez; askıya alınan hesap yeni içerik paylaşamaz ve mesaj gönderemez.</p>
 ${l.length?l.map(r=>{const c=ADM.ctx[r.id]||{};if(!r.st&&!ADM.ctx[r.id])admCtx(r).then(()=>draw(true));const o=c.o;
  return `<div class="adm-r" data-rid="${esc(r.id)}"><div class="adm-h"><b>${ADM_K[r.k]||esc(r.k)}</b><span class="mute">${esc(r.why||'')}</span><small class="mute">${new Date(r.t||0).toLocaleString('tr-TR')}</small></div>
  ${c.gone?'<p class="mute">İçerik zaten silinmiş.</p>':''}${c.img?`<img class="adm-img" src="${esc(c.img)}" alt="" loading="lazy">`:''}${c.x?`<p class="adm-x">${esc(String(c.x).slice(0,400))}</p>`:''}
  ${o?`<button class="adm-u" data-go="user" data-a="${esc(o)}">${av(o,28,'no')}<span>@${esc(handle(o))}</span>${c.ban?'<b class="adm-ban">Askıda</b>':''}</button>`:''}
  ${r.st?`<p class="mute">Sonuç: ${esc({removed:'İçerik kaldırıldı',banned:'Hesap askıya alındı',dismissed:'Yok sayıldı',both:'Kaldırıldı ve askıya alındı'}[r.st]||r.st)}</p>`:`<div class="adm-a">${['post','story','comment'].includes(r.k)&&!c.gone?'<button class="btn red" data-adm="remove">İçeriği kaldır</button>':''}${o&&!c.ban?'<button class="btn red" data-adm="ban">Hesabı askıya al</button>':''}${o&&c.ban?'<button class="btn" data-adm="unban">Askıyı kaldır</button>':''}<button class="btn" data-adm="dismiss">Yok say</button></div>`}</div>`}).join(''):`<div class="empty">${ADM.f==='open'?'Bekleyen şikâyet yok 🎉':'Henüz incelenen şikâyet yok'}</div>`}</div>`}
async function admAct(rid,a){const r=ADM.l?.find(x=>x.id===rid),c=ADM.ctx[rid]||{};if(!r)return;
 try{if(a==='remove'){if(r.k==='post')await S.api.deletePost(r.id);else if(r.k==='story')await S.api.delStory(r.id);else if(r.k==='comment')await S.api.delComment(c.pid,c.cid);await S.api.setReport(rid,'removed');r.st='removed';toast('İçerik kaldırıldı')}
  else if(a==='ban'){await S.api.ban(c.o,r.why);c.ban={t:Date.now()};if(r.k==='user'||r.k==='message'){await S.api.setReport(rid,'banned');r.st='banned'}toast('Hesap askıya alındı')}
  else if(a==='unban'){await S.api.unban(c.o);c.ban=null;toast('Askı kaldırıldı')}
  else if(a==='dismiss'){await S.api.setReport(rid,'dismissed');r.st='dismissed'}
  ADM.open=ADM.l.filter(x=>!x.st).length;draw(true)}catch(e){err(e)}}
document.addEventListener('click',e=>{const f=e.target.closest('[data-adm-f]');if(f){ADM.f=f.dataset.admF;draw(true);return}
 if(e.target.closest('[data-adm-refresh]')){ADM.ctx={};admLoad(true);return}
 const b=e.target.closest('[data-adm]');if(!b)return;const rid=b.closest('[data-rid]')?.dataset.rid,a=b.dataset.adm;
 if(a==='remove'||a==='ban')return confirmSheet(a==='ban'?'Hesap askıya alınsın mı?':'İçerik kaldırılsın mı?',a==='ban'?'Bu kişi artık gönderi, yorum, hikâye, mesaj ve canlı yayın paylaşamaz.':'Bu işlem geri alınamaz.',a==='ban'?'Askıya al':'Kaldır',()=>admAct(rid,a));admAct(rid,a)});

/* askıya alınan hesap: girişte uyarı ekranı */
async function banCheck(){try{if(!S.api.getBan||!ME())return;const b=await S.api.getBan(ME());S.banned=!!b;if(b){cur={v:'banned'};draw()}}catch(e){}}
function vBanned(){return `<div class="gate"><div class="logo"><i></i>Kare</div><p><b style="color:var(--ink)">Hesabın askıya alındı.</b></p><p>Kullanım Koşulları'nı ihlal ettiği için hesabın yeni içerik paylaşamaz. Bunun bir hata olduğunu düşünüyorsan bize yaz.</p>
 <button class="btn big w" data-ext="https://modafebric.github.io/kare/kosullar.html">Kullanım Koşulları</button><div class="alt"><button data-act="logout">Çıkış yap</button></div></div>`}

/* ---------- yerel uygulama köprüsü (Capacitor: iOS / Android) ----------
   Web'de hiçbir şey yapmaz. Uygulama mağazadan kurulduğunda telefonun kendi paylaşma menüsü, titreşim,
   durum çubuğu, klavye, geri tuşu ve anlık bildirimler kullanılır. */
const NATIVE=!!window.Capacitor?.isNativePlatform?.();
const NP=()=>window.Capacitor?.Plugins||{};
if(NATIVE){document.documentElement.classList.add('native');
 /* paylaşma: telefonun kendi menüsü */
 try{const Sh=NP().Share;if(Sh)Object.defineProperty(navigator,'share',{configurable:true,value:d=>Sh.share({title:d?.title,text:d?.text,url:d?.url,dialogTitle:'Paylaş'})})}catch(e){}
 /* dış bağlantılar sistem tarayıcısında */
 window.open=(u=>{const B=NP().Browser;return(url,...a)=>{if(B&&/^https?:/.test(String(url))){B.open({url:String(url)});return null}return u(url,...a)}})(window.open.bind(window));
 /* durum çubuğu temaya uysun */
 const sb=()=>{const SB=NP().StatusBar;if(!SB)return;const dark=document.documentElement.classList.contains('dark')||(!document.documentElement.classList.contains('light')&&matchMedia('(prefers-color-scheme: dark)').matches);SB.setStyle({style:dark?'DARK':'LIGHT'}).catch(()=>{});if(window.Capacitor.getPlatform()==='android')SB.setBackgroundColor({color:dark?'#000000':'#ffffff'}).catch(()=>{})};
 sb();matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',sb);new MutationObserver(sb).observe(document.documentElement,{attributes:true,attributeFilter:['class','data-theme']});
 /* Android geri tuşu: açık sayfa / ekranı kapat, yoksa uygulama geçmişinde geri git, en sonda küçült */
 NP().App?.addListener?.('backButton',()=>{const sh=document.querySelector('.sheet:not(.out)');if(sh){sh.querySelector('[data-close],.shx')?.click()||close?.(sh);return}
  const lv=document.querySelector('.live-shell:not(.out) [data-live-close]');if(lv){lv.click();return}
  if(history.length>1&&cur?.v!=='home')history.back();else NP().App.minimizeApp?.()});
 /* açılış ekranını uygulama çizildikten sonra kaldır */
 setTimeout(()=>NP().SplashScreen?.hide?.().catch(()=>{}),400);
}

/* ---------- anlık bildirimler (yalnızca yerel uygulamada) ----------
   İzin istenir, cihaz belirteci users/{uid}/priv/push belgesine yazılır (yalnızca sahibi okuyabilir).
   Gönderimi sunucu fonksiyonu (functions/) yapar: yeni bildirim ya da mesaj gelince. */
let pushInit=false;
async function pushSetup(){if(!NATIVE||pushInit||!ME()||!S.api.savePushToken)return;const FM=NP().FirebaseMessaging;if(!FM)return;pushInit=true;
 const plat=window.Capacitor.getPlatform(),save=tok=>{if(!tok)return;S.pushTok=tok;S.api.savePushToken(tok,plat).catch(e=>console.warn('KARE push token:',e))};
 try{let p=await FM.checkPermissions();if(p.receive==='prompt'||p.receive==='prompt-with-rationale')p=await FM.requestPermissions();if(p.receive!=='granted'){pushInit=false;return}
  await FM.removeAllListeners?.();
  FM.addListener('tokenReceived',e=>save(e?.token));
  /* bildirime dokununca ilgili ekranı aç */
  FM.addListener('notificationActionPerformed',a=>{const d=a?.notification?.data||{};if(d.c)go('chat',d.c);else if(d.p)go('post',d.p);else if(d.u)go('user',d.u);else tab?.('notif')});
  const{token}=await FM.getToken();save(token)}catch(e){console.warn('KARE push setup:',e);pushInit=false}}
