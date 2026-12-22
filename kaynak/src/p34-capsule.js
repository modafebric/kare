/* ================= KARE KAPSÜL — Zaman Kapsülü =================
   Arayüz: GPT (PR #21). Veri, güvenlik, şifreleme, davet ve bildirim: Claude.
   - Anılar açılış anına kadar Firestore kurallarınca kimseye okunmaz (sahibi dahil; saat sunucudan).
   - Fotoğraf/video telefonda AES-256-GCM ile şifrelenip yüklenir; anahtar kilitli anı kaydındadır.
     Cloudinary'deki dosya bağlantısı sızsa bile içerik açılamaz.
   - Davet kodu yüksek rastgelelikli; sunucuda yalnızca SHA-256 özeti tutulur, 7 günde dolar.
   - Açılış anında bildirim sunucusu (zamanlanmış görev) tüm üyelere haber verir. */
(()=>{
 if(document.getElementById('kare-capsule-style'))return;
 const st=document.createElement('style');st.id='kare-capsule-style';st.textContent=`
 .kc-wrap{padding:4px 16px 22px}.kc-hero{border-radius:22px;padding:20px;background:linear-gradient(135deg,#24113f,#6335a8 58%,#b04b9a);color:#fff;margin:4px 0 18px;position:relative;overflow:hidden}
 .kc-hero:after{content:'✦';position:absolute;right:18px;top:6px;font-size:74px;opacity:.15}.kc-hero h2{font-size:22px;margin:0 0 7px}.kc-hero p{font-size:13px;line-height:1.5;margin:0;opacity:.86;max-width:270px}
 .kc-actions{display:flex;gap:8px;margin:14px 0}.kc-actions .btn{flex:1}.kc-list{display:grid;gap:10px}.kc-card{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid var(--line);border-radius:17px;background:var(--soft);text-align:left;width:100%;color:var(--ink)}
 .kc-icon{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,#ff6a2b,#e8365b);color:#fff;font-size:22px}.kc-icon.open{background:linear-gradient(135deg,#059669,#06b6d4)}.kc-card b{display:block;font-size:14px}.kc-card small{display:block;color:var(--mute);font-size:12px;margin-top:4px}.kc-empty{text-align:center;padding:25px 12px;color:var(--mute);font-size:13px}
 .kc-form{display:grid;gap:12px;padding:14px 16px 24px}.kc-form label{display:grid;gap:6px;font-size:13px;font-weight:650}.kc-form input,.kc-form textarea,.kc-form select{width:100%;border:1px solid var(--line);border-radius:12px;background:var(--soft);color:var(--ink);padding:12px;font:inherit;font-size:16px}.kc-note{font-size:12px;color:var(--mute);line-height:1.45}
 .kc-lock{padding:18px;text-align:center;border-radius:18px;background:var(--soft);margin:4px 16px 12px}.kc-lock strong{display:block;font-size:18px;margin:8px 0}.kc-cd{display:flex;justify-content:center;gap:8px;margin:12px 0 4px}.kc-cd span{min-width:52px;padding:8px 4px;border-radius:12px;background:var(--bg,#0000);border:1px solid var(--line)}.kc-cd b{display:block;font-size:20px;font-variant-numeric:tabular-nums}.kc-cd small{font-size:10px;color:var(--mute)}
 .kc-items{display:grid;gap:10px;padding:0 16px 20px}.kc-item{border:1px solid var(--line);border-radius:14px;padding:12px}.kc-item img,.kc-item video{width:100%;max-height:420px;object-fit:contain;background:#000;border-radius:10px;display:block}.kc-item p{margin:8px 0 0;font-size:14px;white-space:pre-wrap;word-break:break-word}.kc-item small{display:block;margin-top:6px}
 .kc-ph{display:grid;place-items:center;height:180px;border-radius:10px;background:var(--soft);color:var(--mute);font-size:13px;width:100%;border:0}.kc-top{display:flex;align-items:center;gap:8px;padding:10px 16px 8px}.kc-top h3{margin:0;font-size:17px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
 .kc-desc{padding:0 16px 8px;font-size:13px;color:var(--mute);line-height:1.45}.kc-mem{display:flex;align-items:center;gap:6px;padding:0 16px 10px;font-size:12px;color:var(--mute)}.kc-mem .avs{display:flex}.kc-mem .avs>*{margin-right:-8px;border:2px solid var(--bg,#fff);border-radius:50%}
 .kc-btns{display:flex;gap:8px;padding:0 16px 12px}.kc-btns .btn{flex:1}.kc-code{font:700 26px/1.2 ui-monospace,Menlo,monospace;letter-spacing:3px;text-align:center;padding:16px;border-radius:14px;background:var(--soft);margin:6px 0 12px;user-select:all}
 .kc-prog{height:4px;border-radius:2px;background:var(--line);overflow:hidden;margin:0 16px 10px}.kc-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff6a2b,#06b6d4);transition:width .2s}
 `;
 document.head.append(st);
})();
function kcApiReady(){return !!(S.api?.capsuleList&&S.api?.capsuleCreate&&S.api?.capsuleWatch&&S.api?.capsuleItem&&S.api?.capsuleJoinHash)}
function kcDate(t){return new Date(t).toLocaleString('tr-TR',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function kcEscDate(t){const d=new Date(t);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
function kcLeft(ms){ms=Math.max(0,ms);return{d:Math.floor(ms/864e5),h:Math.floor(ms%864e5/36e5),m:Math.floor(ms%36e5/6e4),s:Math.floor(ms%6e4/1e3)}}
function kcShortLeft(ms){const l=kcLeft(ms);return l.d?`${l.d} gün`:l.h?`${l.h} saat`:l.m?`${l.m} dakika`:'birazdan'}
const kcErr=e=>{const c=e?.code||'';toast(c==='permission-denied'?'Bu işlem için yetkin yok':c==='unavailable'||/network/i.test(e?.message||'')?'Bağlantı yok, tekrar dene':(e?.message&&!/^[a-z-]+\//.test(e.message)?e.message:'Bir şeyler ters gitti'))};

/* ---------- şifreleme ---------- */
const kcB64=u=>btoa(String.fromCharCode(...u)),kcUnB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const KC_PART=9_400_000; // ücretsiz Cloudinary'de ham dosya sınırı 10 MB: şifreli dosya parçalara bölünür
async function kcSeal(file,onp){
 const key=crypto.getRandomValues(new Uint8Array(32)),iv=crypto.getRandomValues(new Uint8Array(12));
 const ck=await crypto.subtle.importKey('raw',key,'AES-GCM',false,['encrypt']);
 const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},ck,await file.arrayBuffer()));
 const n=Math.ceil(ct.length/KC_PART);if(n>12)throw new Error('Dosya çok büyük');const parts=[];
 for(let i=0;i<n;i++){const b=new Blob([ct.subarray(i*KC_PART,(i+1)*KC_PART)],{type:'application/octet-stream'});
  const r=await uploadBlob(b,p=>onp&&onp((i+p)/n));parts.push(r.url)}
 return{parts,k:kcB64(key),iv:kcB64(iv),size:ct.length}}
const KC_URLS=new Map();
async function kcOpenMedia(it){
 if(KC_URLS.has(it.id))return KC_URLS.get(it.id);
 const bufs=await Promise.all((it.parts||[]).map(u=>{if(!okUrl(u))throw new Error('bad');return fetch(u).then(r=>{if(!r.ok)throw new Error('indirilemedi');return r.arrayBuffer()})}));
 const all=new Uint8Array(bufs.reduce((a,b)=>a+b.byteLength,0));let o=0;for(const b of bufs){all.set(new Uint8Array(b),o);o+=b.byteLength}
 const ck=await crypto.subtle.importKey('raw',kcUnB64(it.k),'AES-GCM',false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:kcUnB64(it.iv)},ck,all);
 const url=URL.createObjectURL(new Blob([pt],{type:it.mime||(it.type==='video'?'video/mp4':'image/jpeg')}));KC_URLS.set(it.id,url);return url}

/* ---------- davet kodu ---------- */
const KC_AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const kcNorm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const kcHash=async c=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('kare-kapsul:'+kcNorm(c))))].map(x=>x.toString(16).padStart(2,'0')).join('');
function kcNewCode(){const r=crypto.getRandomValues(new Uint8Array(12));return[...r].map(x=>KC_AB[x%32]).join('')}
const kcFmt=c=>c.match(/.{1,4}/g).join('-');
const kcLink=c=>webBase().split('?')[0]+'?kapsul='+c;
/* ?kapsul=KOD ile açılırsa: giriş yapılınca katılma ekranı */
(()=>{try{const u=new URL(location.href),c=kcNorm(u.searchParams.get('kapsul'));if(c.length<10)return;localStorage.setItem('kare-kc-join',c);localStorage.setItem('kare-kc-join-t',Date.now());u.searchParams.delete('kapsul');history.replaceState(history.state,'',u.pathname+(u.search||'')+u.hash)}catch(e){}
 /* yeni kullanıcı önce kayıt olabilir: kod 1 gün saklanır, giriş yapılınca katılma ekranı açılır */let n=0;const t=setInterval(()=>{if(++n>3600)return clearInterval(t);let c=null;try{c=localStorage.getItem('kare-kc-join')}catch(e){}if(!c||Date.now()-(+localStorage.getItem('kare-kc-join-t')||0)>864e5){try{localStorage.removeItem('kare-kc-join')}catch(e){}return clearInterval(t)}if(ME()&&S.me&&kcApiReady()&&typeof sheet==='function'){clearInterval(t);try{localStorage.removeItem('kare-kc-join')}catch(e){}kcJoinSheet(null,c)}},1000)})();
/* bildirimden: #kc-<id> */
(()=>{const m=(location.hash||'').match(/^#kc-([A-Za-z0-9]{1,40})$/);if(!m)return;let n=0;const t=setInterval(()=>{if(++n>60)return clearInterval(t);if(ME()&&S.me&&kcApiReady()){clearInterval(t);history.replaceState(null,'',location.pathname+location.search);kcDetail(m[1])}},250)})();

/* ---------- ana ekran ---------- */
async function capsuleHome(){
 const s=sheet('KARE KAPSÜL',`<div class="kc-wrap"><div class="kc-hero"><h2>Anılarınız zamanı beklesin.</h2><p>Arkadaşlarınla fotoğraf, video ve notlar biriktir. Seçtiğiniz gün gelene kadar kimse — sen bile — içini göremez. O gün kapsülü birlikte açın.</p></div><div class="kc-actions"><button class="btn pri" data-kc-new>＋ Kapsül oluştur</button><button class="btn" data-kc-join>Davete katıl</button></div><div class="kc-list" id="kc-list"><div class="kc-empty">Kapsüller yükleniyor…</div></div></div>`);
 const list=s.querySelector('#kc-list');
 if(!kcApiReady()){list.innerHTML='<div class="kc-empty">Kapsül servisi şu an kullanılamıyor.</div>';return}
 let dead=false;
 const load=async()=>{try{const items=await S.api.capsuleList();if(dead||!s.isConnected)return;list.innerHTML=items.length?items.map(x=>{const lk=x.openAt>Date.now();return`<button class="kc-card" data-kc-open="${esc(x.id)}"><span class="kc-icon${lk?'':' open'}">${lk?'⌛':'🔓'}</span><span style="min-width:0"><b>${esc(x.title||'İsimsiz kapsül')}</b><small>${lk?'🔒 '+kcShortLeft(x.openAt-Date.now())+' sonra açılacak':'Açıldı · '+esc(kcDate(x.openAt))} · ${Number(x.count)||0} anı · ${Number(x.m)||1} kişi</small></span></button>`}).join(''):'<div class="kc-empty">Henüz kapsülün yok. İlk kapsülünü oluştur, arkadaşlarını davet et!</div>'}catch(e){if(!dead)list.innerHTML='<div class="kc-empty">Kapsüller yüklenemedi. <button class="btn" data-kc-retry>Tekrar dene</button></div>'}};
 await load();
 s.addEventListener('click',e=>{
  if(e.target.closest('[data-kc-new]'))return kcCreateSheet(load);
  if(e.target.closest('[data-kc-join]'))return kcJoinSheet(load);
  if(e.target.closest('[data-kc-retry]'))return load();
  const b=e.target.closest('[data-kc-open]');if(b)kcDetail(b.dataset.kcOpen,load)
 });
 const old=s.onclose;s.onclose=()=>{dead=true;old?.()};
}
async function kcCreateSheet(refresh,pre){
 const now=new Date(Date.now()+30*864e5),s=sheet('Yeni zaman kapsülü',`<form class="kc-form" id="kc-create"><label>Kapsülün adı<input name="title" maxlength="60" required placeholder="Örn. Lise son sınıf"></label><label>Kısa açıklama<textarea name="description" maxlength="240" rows="3" placeholder="Bu kapsülde neler biriktireceksiniz?"></textarea></label><label>Ne zaman açılsın?<select name="pre"><option value="7">1 hafta sonra</option><option value="30" selected>1 ay sonra</option><option value="182">6 ay sonra</option><option value="365">1 yıl sonra</option><option value="1825">5 yıl sonra</option><option value="x">Tarih seç…</option></select></label><label hidden id="kc-dt">Açılış tarihi<input name="openAt" type="datetime-local" min="${kcEscDate(Date.now()+864e5+6e5)}" value="${kcEscDate(now)}"></label><p class="kc-note">Açılış gününe kadar anılar kimseye görünmez — sana bile. Kilidi sunucu tutar, telefonun saatini değiştirmek işe yaramaz. Tarih sonradan değiştirilemez.</p><button class="btn pri big" type="submit">Kapsülü oluştur</button></form>`);
 const f=s.querySelector('form');
 if(pre){f.title.value=pre.title;f.description.value=pre.desc;f.pre.value='x';f.openAt.value=kcEscDate(pre.at);s.querySelector('#kc-dt').hidden=false}
 f.pre.addEventListener('change',()=>{s.querySelector('#kc-dt').hidden=f.pre.value!=='x'});
 f.addEventListener('submit',async e=>{e.preventDefault();if(!kcApiReady())return toast('Kapsül servisi şu an kullanılamıyor');const b=f.querySelector('button[type=submit]');
  try{const openAt=f.pre.value==='x'?new Date(f.openAt.value).getTime():Date.now()+(+f.pre.value)*864e5;
   if(!Number.isFinite(openAt)||openAt<Date.now()+864e5)throw new Error('Açılış en az 24 saat sonra olmalı.');if(openAt>Date.now()+3650*864e5)throw new Error('En fazla 10 yıl sonrası seçilebilir.');
   const title=f.title.value.trim();if(!title)throw new Error('Kapsüle bir ad ver.');
   b.disabled=true;b.textContent='Oluşturuluyor…';const id=await S.api.capsuleCreate({title,description:f.description.value.trim(),openAt});close(s);haptic?.();toast('Zaman kapsülün hazır ⌛');refresh?.();kcDetail(id,refresh,true)}catch(er){kcErr(er);b.disabled=false;b.textContent='Kapsülü oluştur'}
 });
}
async function kcJoinSheet(refresh,code){
 const s=sheet('Davete katıl',`<form class="kc-form" id="kc-join"><label>Davet kodu<input name="code" maxlength="40" autocomplete="off" autocapitalize="characters" spellcheck="false" required placeholder="XXXX-XXXX-XXXX" value="${code?esc(kcFmt(kcNorm(code))):''}"></label><p class="kc-note">Yalnızca güvendiğin kişilerden aldığın davet kodlarını kullan. Kodlar 7 gün geçerlidir.</p><button class="btn pri big" type="submit">Kapsüle katıl</button></form>`);
 s.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,b=f.querySelector('button');if(!kcApiReady())return toast('Kapsül servisi şu an kullanılamıyor');
  const c=kcNorm(f.code.value);if(c.length!==12)return toast('Kod 12 karakter olmalı');b.disabled=true;
  try{const id=await S.api.capsuleJoinHash(await kcHash(c));close(s);haptic?.();toast('Kapsüle katıldın 🎉');refresh?.();kcDetail(id,refresh)}catch(er){kcErr(er);b.disabled=false}});
}
async function kcInviteSheet(id,title){
 const code=kcNewCode(),link=kcLink(code);
 const s=sheet('Arkadaşını davet et',`<div style="padding:4px 18px 18px;line-height:1.5"><p class="kc-note" style="margin:0 0 4px">"${esc(title||'Kapsül')}" için davet kodu. 7 gün geçerli; kodu bilen herkes katılabilir, sadece güvendiğin kişilere gönder.</p><div class="kc-code" id="kc-code">Hazırlanıyor…</div><div class="invbtns">${navigator.share?'<button class="btn pri" data-ki="share" disabled>Paylaş…</button>':''}<button class="btn" data-ki="copy" disabled>Kopyala</button><button class="btn" data-ki="wa" disabled>WhatsApp</button></div></div>`);
 try{await S.api.capsuleInvite(id,await kcHash(code),Date.now()+7*864e5)}catch(e){kcErr(e);close(s);return}
 s.querySelector('#kc-code').textContent=kcFmt(code);s.querySelectorAll('[data-ki]').forEach(b=>b.disabled=false);
 const msg=`Kare'de "${title||'zaman kapsülü'}" kapsülüme katıl ⌛ Kod: ${kcFmt(code)}\n${link}`;
 s.addEventListener('click',async e=>{const k=e.target.closest('[data-ki]')?.dataset.ki;if(!k)return;
  if(k==='copy'){try{await navigator.clipboard.writeText(msg);toast('Davet kopyalandı');haptic?.()}catch(_){toast(kcFmt(code))}}
  if(k==='share'){try{await navigator.share({title:'Kare Kapsül',text:msg})}catch(_){}}
  if(k==='wa')openExt('https://wa.me/?text='+encodeURIComponent(msg))});
}

/* ---------- kapsül ---------- */
async function kcDetail(id,refresh,fresh){
 const s=sheet('Zaman kapsülü',`<div class="kc-top"><h3 id="kc-title">Yükleniyor…</h3><button class="ib" data-kc-more aria-label="Kapsül seçenekleri">⋯</button></div><div class="kc-desc" id="kc-desc" hidden></div><div class="kc-mem" id="kc-mem"></div><div id="kc-lock" class="kc-lock">Kapsül bilgileri yükleniyor…</div><div class="kc-btns"><button class="btn pri" data-kc-add hidden>📷 Anı ekle</button><button class="btn" data-kc-note hidden>✍️ Not yaz</button><button class="btn" data-kc-inv hidden>👥 Davet et</button></div><div class="kc-prog" id="kc-prog" hidden><i></i></div><div class="kc-items" id="kc-items"></div>`);
 if(!kcApiReady()){s.querySelector('#kc-lock').textContent='Kapsül servisi şu an kullanılamıyor.';return}
 let off=null,dead=false,cap=null,tick=null,shown='',busy=0;
 const $=q=>s.querySelector(q);
 const members=()=>S.api.capsuleMembers?.(id).then(l=>{if(dead)return;const ids=l.map(x=>x.uid).filter(Boolean);
  $('#kc-mem').innerHTML=`<span class="avs">${ids.slice(0,6).map(u=>av(u,24)).join('')}</span><span style="margin-left:12px">${ids.length} kişi</span>`}).catch(()=>{});
 const cdHTML=ms=>{const l=kcLeft(ms);return`<div class="kc-cd"><span><b>${l.d}</b><small>gün</small></span><span><b>${String(l.h).padStart(2,'0')}</b><small>saat</small></span><span><b>${String(l.m).padStart(2,'0')}</b><small>dakika</small></span><span><b>${String(l.s).padStart(2,'0')}</b><small>saniye</small></span></div>`};
 const itemHTML=it=>{const who=S.users?.[it.by]?.h?'@'+S.users[it.by].h:(it.nm||'Bir üye');
  const media=it.type==='note'?'':KC_URLS.has(it.id)?(it.type==='video'?`<video controls playsinline preload="metadata" src="${esc(KC_URLS.get(it.id))}"></video>`:`<img src="${esc(KC_URLS.get(it.id))}" alt="Kapsül anısı">`):it.type==='video'?`<button class="kc-ph" data-kc-vid="${esc(it.id)}">▶ Videoyu aç${it.size?' · '+Math.round(it.size/1048576)+' MB':''}</button>`:`<div class="kc-ph" data-kc-img="${esc(it.id)}">Açılıyor…</div>`;
  return`<article class="kc-item" data-kc-it="${esc(it.id)}">${media}${it.cap?`<p>${esc(it.cap)}</p>`:''}<small class="mute">${esc(who)} · ${esc(kcDate(it.t||Date.now()))}</small></article>`};
 const decrypt=async(it,el)=>{try{await kcOpenMedia(it);const art=el?.closest('.kc-item');if(!dead&&art?.isConnected)art.outerHTML=itemHTML(it)}catch(e){if(el?.isConnected)el.textContent='Anı açılamadı'}};
 let lastM=-1;const render=x=>{if(dead)return;cap=x;if(x.m!==lastM){lastM=x.m;members()}$('#kc-title').textContent=x.title||'Zaman kapsülü';const d=$('#kc-desc');d.hidden=!x.desc;d.textContent=x.desc||'';
  const locked=x.openAt>Date.now(),n=Number(x.n)||0;
  $('#kc-lock').innerHTML=locked?`🔒<strong>Kapsül kilitli</strong><span>${esc(kcDate(x.openAt))} tarihinde açılacak</span><span id="kc-countdown">${cdHTML(x.openAt-Date.now())}</span><p class="kc-note" style="margin:8px 0 0">${n?`İçinde <b>${n}</b> anı bekliyor. `:''}Açılana kadar anılar kimseye görünmez — sana bile. Şimdiden ekleyebilirsin.</p>`:`🔓<strong>Kapsül açıldı!</strong><span>${esc(kcDate(x.openAt))} · ${n} anı</span>`;
  $('[data-kc-add]').hidden=false;$('[data-kc-note]').hidden=false;$('[data-kc-inv]').hidden=!locked;
  const items=locked?[]:(x.items||[]),key=locked?'L':items.map(i=>i.id).join(',');
  if(key!==shown){shown=key;$('#kc-items').innerHTML=locked?'':items.length?items.map(itemHTML).join(''):(n?'<div class="kc-empty">Anılar yükleniyor…</div>':'<div class="kc-empty">Bu kapsüle hiç anı eklenmemiş.</div>');
   if(!locked)items.filter(i=>i.type==='image'&&!KC_URLS.has(i.id)).forEach(i=>decrypt(i,s.querySelector(`[data-kc-img="${CSS.escape(i.id)}"]`)))}
  if(locked&&!tick)tick=setInterval(()=>{if(!cap||dead)return;const cd=$('#kc-countdown');if(cap.openAt<=Date.now()){clearInterval(tick);tick=null;render({...cap,items:cap.items||[]});return}if(cd)cd.innerHTML=cdHTML(cap.openAt-Date.now())},1000);
 };
 off=S.api.capsuleWatch(id,render,e=>{if(dead)return;$('#kc-lock').textContent=e?.code==='permission-denied'||e?.code==='not-found'?'Bu kapsül silinmiş ya da artık üyesi değilsin.':'Kapsül açılamadı. Bağlantını kontrol et.';$('.kc-btns').hidden=true});
 if(fresh)setTimeout(()=>{if(!dead)toast('Arkadaşlarını davet etmek için 👥 Davet et')},800);
 const prog=p=>{const b=$('#kc-prog');b.hidden=p==null;b.firstElementChild.style.width=Math.round((p||0)*100)+'%'};
 const addFiles=async files=>{if(busy)return toast('Önceki anı yükleniyor…');busy=1;let ok=0;const list=files.slice(0,10);if(files.length>10)toast('Bir seferde en fazla 10 dosya; ilk 10 tanesi ekleniyor');
  try{for(let i=0;i<list.length;i++){let f=list[i];const vid=String(f.type).startsWith('video/');
   try{if(vid){if(tooBig(f)){toast('Video çok büyük, atlandı');continue}if(typeof fastVideo==='function')f=await fastVideo(f,p=>prog((i+p*.4)/list.length))}else f=await compress(f);
    if(f.size>12*KC_PART)throw new Error('Dosya çok büyük, atlandı');
    const r=await kcSeal(f,p=>prog((i+(vid?.4+p*.6:p))/list.length));
    await S.api.capsuleItem(id,{type:vid?'video':'image',parts:r.parts,k:r.k,iv:r.iv,mime:String(f.type||'').slice(0,60),size:r.size,cap:'',nm:String(S.me?.h||'').slice(0,40)});ok++}catch(er){kcErr(er)}}}
  finally{busy=0;prog(null)}
  if(ok){haptic?.();toast(cap?.openAt>Date.now()?`${ok} anı kapsüle kilitlendi 🔒`:`${ok} anı eklendi`)}};
 s.addEventListener('click',async e=>{
  if(e.target.closest('[data-kc-add]')){const files=await pick(true,'image/*,video/*');if(files?.length)addFiles([...files]);return}
  if(e.target.closest('[data-kc-note]'))return kcNoteSheet(id,cap);
  if(e.target.closest('[data-kc-inv]'))return kcInviteSheet(id,cap?.title);
  const v=e.target.closest('[data-kc-vid]');if(v){const it=cap?.items?.find(x=>x.id===v.dataset.kcVid);if(!it)return;v.textContent='Açılıyor…';v.disabled=true;
   try{const u=await kcOpenMedia(it);if(v.isConnected)v.outerHTML=`<video controls playsinline autoplay src="${esc(u)}"></video>`}catch(er){v.textContent='Video açılamadı';v.disabled=false}return}
  if(e.target.closest('[data-kc-more]')){const mine=cap?.owner===ME();menuSheet([cap?.openAt>Date.now()?{t:'Davet et',f:()=>kcInviteSheet(id,cap?.title)}:null,
   mine?{t:'Kapsülü sil',cls:'danger',f:()=>confirmSheet('Kapsül silinsin mi?','Kapsül ve içindeki tüm anılar herkes için kalıcı olarak silinir. Bu geri alınamaz.','Sil',async()=>{try{await S.api.capsuleDelete(id);close(s);toast('Kapsül silindi');refresh?.()}catch(er){kcErr(er)}})}
    :{t:'Kapsülden ayrıl',cls:'danger',f:()=>confirmSheet('Kapsülden ayrılsın mı?','Eklediğin anılar kapsülde kalır. Tekrar katılmak için yeni bir davet kodu gerekir.','Ayrıl',async()=>{try{await S.api.capsuleLeave(id);close(s);toast('Kapsülden ayrıldın');refresh?.()}catch(er){kcErr(er)}})}].filter(Boolean))}
 });
 const old=s.onclose;s.onclose=()=>{dead=true;if(tick)clearInterval(tick);off?.();old?.()};
}
function kcNoteSheet(id,cap){
 const s=sheet('Kapsüle not yaz',`<form class="kc-form"><label>Notun<textarea name="t" maxlength="1000" rows="6" required placeholder="${cap?.openAt>Date.now()?'Gelecekteki sana ve arkadaşlarına ne söylemek istersin?':'Bir anı yaz…'}"></textarea></label><p class="kc-note">${cap?.openAt>Date.now()?'Not kapsül açılana kadar kimseye görünmez.':''}</p><button class="btn pri big" type="submit">Kapsüle ekle</button></form>`);
 s.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,t=f.t.value.trim(),b=f.querySelector('button');if(!t)return;b.disabled=true;
  try{await S.api.capsuleItem(id,{type:'note',cap:t.slice(0,1000),nm:String(S.me?.h||'').slice(0,40)});close(s);haptic?.();toast(cap?.openAt>Date.now()?'Not kapsüle kilitlendi 🔒':'Not eklendi')}catch(er){kcErr(er);b.disabled=false}});
}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="capsule"]'))return;e.preventDefault();e.stopPropagation();capsuleHome()},true);

/* yılbaşı kartı: akışın üstünde, 3 Ocak'a kadar; kapatılırsa bir daha çıkmaz */
const KC_NY_END=new Date(2027,0,3).getTime(),KC_NY_OPEN=new Date(2028,0,1).getTime();
function kcNyHTML(){if(!S.me||Date.now()>KC_NY_END||ls.get(accountSettingKey('kare-yb27')))return'';
 return `<div class="kcny"><button class="kcny-m" data-kcny="go"><i>1 Oca<b>2028</b></i><span><b>Bir yıl sonrasına mesaj bırak</b><small>Arkadaşlarınla yılbaşı kapsülü kur</small></span></button><button class="kcny-x" data-kcny="x" aria-label="Kapat">${I.x}</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-kcny]');if(!b)return;e.preventDefault();e.stopPropagation();
 if(b.dataset.kcny==='x'){ls.set(accountSettingKey('kare-yb27'),'1');b.closest('.kcny').remove();return}
 kcCreateSheet(null,{title:'Yılbaşı kapsülü',desc:'Bir yıl sonraki bize mesajlar',at:KC_NY_OPEN})},true);
