/* ---------- v6.3: multiple accounts (each signed in on its own Firebase app slot) ---------- */
const acctSlot=()=>+(ls.get('kare-slot')||0);
const accts=()=>ls.json('kare-accts',[]).filter(a=>a&&a.uid);
const saveAccts=l=>ls.set('kare-accts',JSON.stringify(l.slice(0,5)));
let authUnsub=null;
function bindAuth(){authUnsub&&authUnsub();authUnsub=S.api.onAuth(u=>{S.au=u;if(!u){stopAll();S.me=null;dropAcct(acctSlot());cur={v:'welcome'};return draw()}
 /* signed into an account that is already added in another slot: don't keep two sessions of it, go back to that one */
 const dup=accts().find(a=>a.uid===u.uid&&a.slot!==acctSlot());if(dup){const api=S.api;toast('Bu hesap zaten ekli');api.signOut().catch(()=>{}).finally(()=>{if(S.api===api)switchAcct(dup.slot)});return}
 afterAuth()})||null}
function rememberAcct(){if(!S.me||!S.au)return;const slot=acctSlot(),l=accts().filter(a=>a.slot!==slot&&a.uid!==S.au.uid);l.push({slot,uid:S.au.uid,h:S.me.h,n:S.me.n||'',av:S.me.av||''});l.sort((a,b)=>a.slot-b.slot);saveAccts(l)}
function dropAcct(slot){saveAccts(accts().filter(a=>a.slot!==slot))}
async function switchAcct(slot){if(window.KARE_MOCK)return toast('Bu önizlemede hesap değiştirilemez');if(slot===acctSlot())return;
 document.querySelectorAll('.sheet').forEach(close);stopAll();S.me=null;S.au=null;cur={v:'load'};draw();ls.set('kare-slot',slot);
 try{S.api=await firebaseApi(slot);bindAuth();haptic()}catch(e){err(e)}}
function freeSlot(){const used=new Set(accts().map(a=>a.slot));used.add(acctSlot());for(let i=1;i<6;i++)if(!used.has(i))return i;return -1}
async function addAcct(){if(accts().length>=5)return toast('En fazla 5 hesap ekleyebilirsin');const s=freeSlot();if(s<0)return toast('En fazla 5 hesap ekleyebilirsin');await switchAcct(s)}
async function logoutCurrent(){const cur0=acctSlot(),others=accts().filter(a=>a.slot!==cur0);if(S.pushTok)await S.api.dropPushToken?.(S.pushTok).catch(()=>{});pushInit=false;try{await S.api.signOut()}catch(e){return err(e)}dropAcct(cur0);if(others.length)switchAcct(others[0].slot)}
function acctSheet(){rememberAcct();const l=accts(),me=acctSlot();
 const s=sheet('',`<div class="accts">${l.map(a=>`<button class="acct" data-acct="${a.slot}">${S.users[a.uid]?av(a.uid,52,'no'):`<span class="fakeav">${esc((a.h||'?')[0].toUpperCase())}</span>`}<div class="tx"><b>${esc(a.h)}</b><small>${esc(a.n||'')}</small></div>${a.slot===me?`<span class="chk on">${I.check}</span>`:'<span class="chk"></span>'}</button>`).join('')}
  <button class="acct add" data-acct="new"><span class="addc2">${I.plus}</span><div class="tx"><b>Hesap ekle</b><small>Başka bir hesapla giriş yap ya da yeni hesap aç</small></div></button></div>
  <div class="menu" style="border-top:1px solid var(--line)"><button data-am="edit">${I.edit} Profili düzenle</button><button data-am="qr">${I.qr} QR kod</button><button data-am="set">${I.gear} Ayarlar</button></div>`,{pad:0});
 s.addEventListener('click',e=>{const a=e.target.closest('[data-acct]');if(a){const v=a.dataset.acct;if(v==='new')return addAcct();return switchAcct(+v)}
  const m=e.target.closest('[data-am]')?.dataset.am;if(!m)return;close(s);if(m==='edit')editProfile();if(m==='qr')qrSheet();if(m==='set')go('settings')})}
function acctBackBtn(){const l=accts().filter(a=>a.slot!==acctSlot());if(!l.length)return'';return `<div class="acback">${l.map(a=>`<button data-acct2="${a.slot}">← <b>@${esc(a.h)}</b> hesabına dön</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-acct2]');if(b){e.stopPropagation();switchAcct(+b.dataset.acct2)}},true);
