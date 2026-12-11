/* ---------- Arkadaş daveti ----------
   Herkesin kendi davet bağlantısı var: .../kare/?ref=kullaniciadi
   Bağlantıyla gelen kişi kayıt olunca: davet edeni otomatik takip eder, hesabına "ref" yazılır (bir kez, sonradan değişmez),
   davet edene "davetinle Kare'ye katıldı" bildirimi gider. Ayarlar'da kaç kişiyi getirdiğin görünür. */
const REF_K='kare-ref';
(()=>{try{const u=new URL(location.href),r=(u.searchParams.get('ref')||'').toLowerCase().replace(/^@/,'');
 if(/^[a-z0-9._]{3,24}$/.test(r)){localStorage.setItem(REF_K,JSON.stringify({h:r,t:Date.now()}));u.searchParams.delete('ref');history.replaceState(history.state,'',u.pathname+(u.search||'')+u.hash)}}catch(e){}})();
function refStored(){try{const o=JSON.parse(localStorage.getItem(REF_K)||'null');if(!o||Date.now()-o.t>30*864e5)return null;return o}catch(e){return null}}
const inviteLink=()=>webBase().split('?')[0]+'?ref='+encodeURIComponent(S.me?.h||'');
function inviteBanner(){const r=refStored();if(!r||ME())return'';return `<div class="invb">🎉 <b>@${esc(r.h)}</b> seni Kare'ye davet etti</div>`}
function inviteRow(){return S.me?.h?srow(I.users||I.send,'Arkadaşlarını davet et','data-act="invite"',S.invN!=null?`<span class="sval">${S.invN} kişi</span>`:''):''}
async function inviteCount(){if(!S.api?.invitedBy||!ME())return;try{S.invN=(await S.api.invitedBy(ME())).length;if(cur.v==='settings')draw(true)}catch(e){}}
function inviteSheet(){const link=inviteLink(),msg=`Kare'de beni takip et 📸 Buradan katıl: ${link}`;
 const s=sheet('Arkadaşlarını davet et',`<div style="padding:4px 18px 18px;line-height:1.5">
  <p class="hint" style="margin:0 0 12px">Bu bağlantıyla katılan herkes seni otomatik takip eder, sana da haber gelir.</p>
  <div class="invl"><span>${esc(link.replace(/^https:\/\//,''))}</span><button class="btn" data-inv="copy">Kopyala</button></div>
  <div class="invbtns">${navigator.share?'<button class="btn pri" data-inv="share">Paylaş…</button>':''}<button class="btn" data-inv="wa">WhatsApp</button></div>
  <p class="hint" style="margin:14px 0 0" id="invn">${S.invN!=null?`Şimdiye kadar <b>${S.invN}</b> kişi senin davetinle katıldı.`:'Sayılıyor…'}</p></div>`);
 s.addEventListener('click',async e=>{const k=e.target.closest('[data-inv]')?.dataset.inv;if(!k)return;
  if(k==='copy'){try{await navigator.clipboard.writeText(link);toast('Bağlantı kopyalandı');haptic()}catch(_){toast(link)}}
  if(k==='share'){try{await navigator.share({title:'Kare',text:msg,url:link})}catch(_){}}
  if(k==='wa')openExt('https://wa.me/?text='+encodeURIComponent(msg))});
 inviteCount().then(()=>{const n=s.querySelector('#invn');if(n&&S.invN==null)n.remove();if(n&&S.invN!=null)n.innerHTML=`Şimdiye kadar <b>${S.invN}</b> kişi senin davetinle katıldı.`})}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="invite"]'))return;e.preventDefault();e.stopPropagation();inviteSheet()},true);
/* yeni hesap açıldıktan sonra daveti bir kez işle */
let REF_DONE=false;
setInterval(async()=>{if(REF_DONE||!ME()||!S.me?.h||!S.api?.uidByHandle)return;const r=refStored();if(!r){REF_DONE=true;return}
 REF_DONE=true;
 try{const newAcct=Date.now()-(+S.me.t||0)<3*864e5;if(!newAcct||S.me.ref||r.h===S.me.h){localStorage.removeItem(REF_K);return}
  const uid=await S.api.uidByHandle(r.h);if(!uid||uid===ME()){localStorage.removeItem(REF_K);return}
  await S.api.updateMe({ref:uid});S.me.ref=uid;
  await userFresh(uid,3000).catch(()=>{});if(!arr(S.me,'fol').includes(uid)&&typeof toggleFollow==='function')await toggleFollow(uid).catch(()=>{});
  S.api.notify(uid,{k:'join'}).catch(()=>{});
  localStorage.removeItem(REF_K);toast(`@${r.h} ile bağlandınız 🎉`)}
 catch(e){console.warn('KARE davet:',e);REF_DONE=false}},3000);
/* ---------- Yönetici: Kare istatistikleri (Moderasyon paneli'nin üstünde) ---------- */
let ADS={d:null,busy:false,t:0};
function admStatsLoad(force){if(ADS.busy||!S.api?.stats||(!force&&ADS.d&&Date.now()-ADS.t<120000))return;ADS.busy=true;S.api.stats().then(d=>{ADS.d=d;ADS.t=Date.now()}).catch(()=>{}).finally(()=>{ADS.busy=false;if(cur.v==='admin')draw(true)})}
function admStatsHTML(){admStatsLoad();const d=ADS.d,v=x=>x==null?'–':typeof x==='string'?x:Number(x).toLocaleString('tr-TR');
 const box=(n,l,s)=>`<div class="ads-b"><b>${v(n)}</b><span>${l}</span>${s!=null?`<small>${s}</small>`:''}</div>`;
 return `<div class="ads"><div class="ads-h"><b>Kare istatistikleri</b><button data-ads-refresh aria-label="Yenile">${ADS.busy?'…':'↻'}</button></div>${d?`<div class="ads-g">
  ${box(d.users,'Toplam kullanıcı',d.new7!=null?`+${v(d.new7)} bu hafta`:null)}${box(d.new1,'Bugün katılan')}
  ${box(d.act1,'Son 24 saatte aktif')}${box(d.act7,'Son 7 günde aktif')}
  ${box(d.posts,'Toplam gönderi',d.posts7!=null?`+${v(d.posts7)} bu hafta`:null)}${box(d.posts1,'Bugün paylaşılan')}
  ${box(d.reels,'Toplam Reels')}${box(d.users&&d.act7!=null?Math.round(d.act7/d.users*100)+'%':null,'Haftalık aktiflik')}</div><p class="hint" style="margin:6px 0 0">${new Date(d.at).toLocaleTimeString('tr-TR')} itibarıyla</p>`:'<p class="hint">Yükleniyor…</p>'}</div>`}
document.addEventListener('click',e=>{if(!e.target.closest('[data-ads-refresh]'))return;e.preventDefault();e.stopPropagation();admStatsLoad(true);draw(true)},true);
/* ---------- Yeni kullanıcı: "Kare'ye başla" kontrol listesi (ana sayfada, ilk 7 gün) ----------
   Profil fotoğrafı, 3 kişiyi takip, bildirimler, ilk gönderi, arkadaş daveti. Hepsi bitince ya da kapatılınca kaybolur. */
const OBK=()=>'kare-ob-'+ME();
function onboardHTML(){try{if(!S.me||Date.now()-(+S.me.t||0)>7*864e5||localStorage.getItem(OBK()))return''}catch(e){return''}
 const myPosts=(typeof allKnownPosts==='function'?allKnownPosts():[]).some(p=>p.u===ME());
 let pushOn=true;try{pushOn=NATIVE||webPushState()==='acik'||webPushState()==='yok'}catch(e){}
 const st=[[okUrl(S.me.av),'Profil fotoğrafı ekle','data-act="edit"'],[arr(S.me,'fol').length>=3,'En az 3 kişiyi takip et','data-go="people" data-sugg="1"'],[pushOn,'Bildirimleri aç','data-act="wpon"'],[myPosts,'İlk gönderini paylaş','data-act="create"'],[S.invN>0,'Bir arkadaşını davet et','data-act="invite"']];
 const done=st.filter(x=>x[0]).length;if(done===st.length){try{localStorage.setItem(OBK(),'1')}catch(e){}return''}
 return `<div class="obc"><div class="obc-h"><b>Kare'ye başla</b><span>${done}/${st.length}</span><button class="pbn-x" data-act="obx" aria-label="Kapat">${I.x}</button></div><div class="obc-bar"><i style="width:${done/st.length*100}%"></i></div>
  ${st.map(([ok,t,a])=>`<button class="obc-r${ok?' ok':''}" ${ok?'disabled':a}><i>${ok?'✓':''}</i><span>${t}</span>${ok?'':I.fwd}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="obx"]'))return;e.preventDefault();e.stopPropagation();try{localStorage.setItem(OBK(),'1')}catch(_){}draw(true)},true);
setTimeout(()=>{if(ME()&&S.me&&Date.now()-(+S.me.t||0)<7*864e5)inviteCount()},6000);
