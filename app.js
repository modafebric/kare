/* bazı tarayıcılarda (gizli çerçeve, eski Firefox) matchMedia null dönebiliyor */
const MQ=q=>{try{return window.matchMedia&&window.matchMedia(q)||{matches:false}}catch(e){return{matches:false}}};
/* ===================== Kare v3 — çekirdek ===================== */
const CONFIG={
  firebase:{apiKey:"AIzaSyB60DquTubu3g2pwPq3fNNsY7V5o7zQm9A",authDomain:"kare-sosyal.web.app",projectId:"kare-burak-34e3b",storageBucket:"kare-burak-34e3b.firebasestorage.app",messagingSenderId:"299584379838",appId:"1:299584379838:web:d9b9b8bf03000e7d8577ef"},
  cloudinary:{cloud:"mxq13etu",preset:"ml_default"}
};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HP='<path d="M12 20.5S3 15 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 6-9 11.5-9 11.5z"/>';
const sv=(d,x='')=>`<svg class="i" viewBox="0 0 24 24"${x}>${d}</svg>`;
const I={
 heart:sv(HP),
 cm:sv('<path d="M20.5 12a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1-4.6A8.5 8.5 0 1 1 20.5 12z"/>'),
 send:sv('<path d="M21.5 3 10 14.5M21.5 3 15 21l-5-6.5L3 9.5z"/>'),
 save:sv('<path d="M19 21 12 15.5 5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z"/>'),
 dots:sv('<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>'),
 back:sv('<path d="M15 4 7 12l8 8"/>'),
 fwd:sv('<path d="m9 4 8 8-8 8"/>'),
 down:sv('<path d="m6 9 6 6 6-6"/>'),
 x:sv('<path d="M6 6l12 12M18 6 6 18"/>'),
 check:sv('<path d="m5 12 5 5 9-10"/>'),
 grid:sv('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>'),
 reel:sv('<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 7.5h2.2M4 12h2.2M4 16.5h2.2M17.8 7.5H20M17.8 12H20M17.8 16.5H20M10.2 9.2v5.6l4.6-2.8z"/>'),
 tag:sv('<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18a6.5 6.5 0 0 1 11 0"/>'),
 cam:sv('<path d="M3 8a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.8"/>'),
 img:sv('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>'),
 multi:'<svg class="multi" viewBox="0 0 24 24" fill="currentColor"><path d="M8 3h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 8v11a2 2 0 0 0 2 2h11v-2H5V8z"/></svg>',
 playS:'<svg class="multi" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
 play:sv('<path d="M7 4v16l13-8z" fill="currentColor"/>'),
 pause:sv('<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>'),
 plus:sv('<path d="M12 5v14M5 12h14"/>'),
 menu:sv('<path d="M3 6h18M3 12h18M3 18h18"/>'),
 note:sv('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
 mute:sv('<path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>'),
 vol:sv('<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
 star:sv('<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4l-5.5 2.9 1-6.2L3 9.7l6.2-.9z"/>'),
 edit:sv('<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>'),
 trash:sv('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
 lock:sv('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
 mic:sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
 eye:sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 eyeoff:sv('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
 arch:sv('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>'),
 ban:sv('<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>'),
 flag:sv('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
 moon:sv('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
 gear:sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
 link:sv('<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'),
 qr:sv('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>'),
 pin:sv('<path d="M12 17v5M9 3h6l-1 6 4 4H6l4-4z"/>'),
 reply:sv('<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v5"/>'),
 copy:sv('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
 undo:sv('<path d="M3 7v6h6M3 13a9 9 0 1 0 3-7.7L3 8"/>'),
 hash:sv('<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>'),
 place:sv('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
 crop:sv('<path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14"/>'),
 sliders:sv('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'),
 pen:sv('<path d="M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>'),
 text:sv('<path d="M4 7V4h16v3M9 20h6M12 4v16"/>'),
 smile:sv('<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>'),
 poll:sv('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'),
 quest:sv('<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
 at:sv('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.9 7.9"/>'),
 clock:sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'),
 users:sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>'),
 bell:sv('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
 bellOff:sv('<path d="M3 3l18 18M8.7 4.4A6 6 0 0 1 18 8c0 3 .5 5 1.2 6.4M17 17H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
 info:sv('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
 out:sv('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
 key:sv('<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2M17 6l3 3"/>'),
 filt:sv('<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>'),
 swap:sv('<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'),
 film:sv('<rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>')
};
const H=36e5,DAY=24*H;
const S={coCache:{},api:null,au:null,me:null,users:{},posts:[],older:[],olderDone:false,privPosts:{},privSubs:{},reels:[],saved:{},notifs:[],stories:[],chats:[],cf:[],seen:new Set(),viewed:new Set(),cache:{},hl:{},muted:true,single:{},feedMode:'fy',postsReady:false,tagPages:{},votes:{}};
/* ---------- kullanıcı önbelleği (5000+ kullanıcı) ----------
   Tüm kullanıcılar artık indirilmez. S.users bir önbellek: bilinmeyen biri istenince (U(id), S.users[id])
   25 ms içinde toplanıp 30'arlı gruplar halinde sunucudan getirilir, gelince ekran yenilenir. */
const USERS_RAW={},UQ=new Set(),UMISS=new Set(),UFLY=new Set(),FOLS={};let UQT=0;
const UID_OK=/^[A-Za-z0-9_-]{2,64}$/,USER_SKIP=new Set(['then','toJSON','constructor','length','valueOf','toString','hasOwnProperty','__proto__']);
S.users=new Proxy(USERS_RAW,{get(t,k){if(typeof k==='string'&&!(k in t))userNeed(k);return t[k]}});
function userNeed(id){if(!S.api?.getUsers||!S.au||USER_SKIP.has(id)||!UID_OK.test(id)||UMISS.has(id)||UFLY.has(id))return;UQ.add(id);if(!UQT)UQT=setTimeout(userFlush,25)}
function usersPut(l){const n=Date.now();(l||[]).forEach(u=>{if(u?.id){u._t=n;USERS_RAW[u.id]=u;UMISS.delete(u.id)}})}
/* bir kişinin profilini gerekirse sunucudan tazele (gizlilik gibi ayarlar değişmiş olabilir) */
async function userFresh(id,maxAge=30000){if(!id||id===ME()||!S.api?.getUsers)return USERS_RAW[id];const u=USERS_RAW[id];if(u&&Date.now()-(u._t||0)<maxAge)return u;try{const l=await S.api.getUsers([id]);usersPut(l);if(!l.length)UMISS.add(id);drawSoon()}catch(e){}return USERS_RAW[id]}
function usersReset(){Object.keys(USERS_RAW).forEach(k=>delete USERS_RAW[k]);UQ.clear();UMISS.clear();Object.keys(FOLS).forEach(k=>delete FOLS[k]);Object.keys(USRCH).forEach(k=>delete USRCH[k]);Object.keys(HANDLE_Q).forEach(k=>delete HANDLE_Q[k])}
async function userFlush(){UQT=0;const ids=[...UQ].filter(x=>!(x in USERS_RAW));UQ.clear();if(!ids.length)return;ids.forEach(x=>UFLY.add(x));
 try{const l=await S.api.getUsers(ids);const got=new Set(l.map(u=>u.id));usersPut(l);ids.forEach(x=>{if(!got.has(x))UMISS.add(x)});if(l.length){if(S.me&&typeof syncPrivSubs==='function')syncPrivSubs();drawSoon()}}
 catch(e){console.warn('KARE users:',e);ids.forEach(x=>UMISS.add(x));setTimeout(()=>ids.forEach(x=>UMISS.delete(x)),30000)}finally{ids.forEach(x=>UFLY.delete(x))}}
/* takipçiler artık sunucu sorgusuyla (fol array-contains), 2 dk önbellekli */
function folsNeed(id,force){if(!S.api?.followersOf||!id)return;const f=FOLS[id];if(f&&(f.busy||(!force&&Date.now()-f.t<120000)))return;FOLS[id]={l:f?.l||[],t:f?.t||0,busy:1};
 S.api.followersOf(id).then(l=>{usersPut(l);FOLS[id]={l:l.map(u=>u.id),t:Date.now()};okPrune(id,l);drawSoon()}).catch(e=>{console.warn('KARE followers:',e);FOLS[id]={l:f?.l||[],t:Date.now()}})}
function folCands(id){if(!S.api?.followersOf)return Object.keys(S.users);folsNeed(id);const c=new Set(FOLS[id]?.l||[]);if(S.me&&arr(S.me,'fol').includes(id))c.add(ME());return[...c]}
/* kişi arama: yüklü kişilerde anında + sunucuda kullanıcı adı önekiyle (gecikmeli) */
const USRCH={};let USRCH_T=0;
function userSearch(q,onMore){const f=fold(String(q||'').replace(/^@/,'')).trim();const local=Object.keys(USERS_RAW).filter(u=>fold((USERS_RAW[u].h||'')+' '+(USERS_RAW[u].n||'')).includes(f));
 const key=f.replace(/[^a-z0-9._]/g,'');if(key&&S.api?.searchUsers&&!USRCH[key]){clearTimeout(USRCH_T);USRCH_T=setTimeout(()=>{USRCH[key]=1;S.api.searchUsers(key).then(l=>{usersPut(l);if(l.length)(onMore||(()=>{const el=document.activeElement,pos=el?.selectionStart;draw(true,1);if(el?.id&&document.activeElement!==el){const q=document.getElementById(el.id);if(q){q.focus();try{q.setSelectionRange(pos,pos)}catch(e){}}}}))()}).catch(()=>{USRCH[key]=0})},220)}
 return local}
const HANDLE_Q={};
function handleNeed(h){if(!h||HANDLE_Q[h]||!S.api?.uidByHandle)return;HANDLE_Q[h]=1;S.api.uidByHandle(h).then(id=>{if(id){userNeed(id)}}).catch(()=>{HANDLE_Q[h]=0})}
async function uidOfHandle(h){const u=Object.keys(USERS_RAW).find(x=>USERS_RAW[x].h===h);if(u)return u;if(!S.api?.uidByHandle)return null;try{const id=await S.api.uidByHandle(h);if(id&&!USERS_RAW[id])usersPut(await S.api.getUsers([id]));return id}catch(e){return null}}
let cur={v:'load'},stack=[],ptab='grid';
const unsub=[];
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},json:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}};

/* theme */
function applyTheme(){const t=ls.get('kare-theme')||'';if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
 const dark=t==='dark'||(!t&&MQ('(prefers-color-scheme: dark)').matches);document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.setAttribute('content',dark?'#000000':'#ffffff'))}
applyTheme();MQ('(prefers-color-scheme: dark)').addEventListener?.('change',applyTheme);

/* relationships */
const ME=()=>S.au?.uid;
const U=id=>S.users[id]||{h:'kullanıcı',n:'',fol:[]};
const handle=id=>U(id).h||'kullanıcı';
/* resmi hesap rozeti (vf yalnızca sunucu tarafından yazılır; kurallar kullanıcının kendine vermesini engeller) */
/* ilk 100 kullanıcı rozeti (e100: kayıt sırası, sunucu yazar) */
const e100B=id=>{const n=+U(id).e100;return n>0&&n<=100?`<span class="e100" title="Kare'nin ilk 100 kullanıcısından">🏅 İlk 100 · #${n}</span>`:''};
const vfB=id=>U(id).vf===true?'<svg class="vf" viewBox="0 0 24 24" width="15" height="15" aria-label="Resmi hesap"><path fill="#3b82f6" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3 3.2.1z"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7.8 12.3l2.8 2.8 5.6-5.8"/></svg>':'';
const arr=(o,k)=>Array.isArray(o?.[k])?o[k]:[];
const approved=(u,by)=>!U(u).priv||arr(U(u),'ok').includes(by);
const isFol=u=>!!S.me&&arr(S.me,'fol').includes(u)&&approved(u,ME());
const pending=u=>!!S.me&&arr(S.me,'fol').includes(u)&&!approved(u,ME());
const followers=id=>folCands(id).filter(u=>u!==id&&arr(USERS_RAW[u],'fol').includes(id)&&approved(id,u));
const following=id=>arr(U(id),'fol').filter(u=>S.users[u]&&u!==id&&approved(u,id));
const blocked=u=>arr(S.me,'blk').includes(u);
const blockedMe=u=>arr(U(u),'blk').includes(ME());
const muted=u=>arr(S.me,'mut').includes(u);
const hidden=u=>u!==ME()&&(blocked(u)||blockedMe(u));
const canSee=u=>u===ME()||approved(u,ME());
const followsMe=u=>arr(U(u),'fol').includes(ME())&&approved(ME(),u);
const mutuals=u=>arr(S.me,'fol').filter(x=>x!==ME()&&x!==u&&isFol(x)&&arr(USERS_RAW[x],'fol').includes(u)&&approved(u,x));
const requests=()=>S.me?.priv?folCands(ME()).filter(u=>u!==ME()&&arr(USERS_RAW[u],'fol').includes(ME())&&!arr(S.me,'ok').includes(u)&&!(arr(S.me,'rej').includes(u)&&!reRequested(u))&&!blocked(u)):[];
/* a declined/removed person who sends a new request after that shows up again */
const reRequested=u=>{const t=S.me?.rejT?.[u];return!!t&&(S.notifs||[]).some(n=>n.k==='req'&&n.from===u&&n.t>t)};
/* search matching: Turkish-aware, ignores case and accents (İ/ı/I/i, ş/s, ğ/g, ü/u, ö/o, ç/c) */
const fold=x=>String(x||'').toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const hiddenWord=x=>{const hw=arr(S.me,'hw');if(!hw.length)return false;const t=String(x||'').toLocaleLowerCase('tr');return hw.some(w=>w&&t.includes(String(w).toLocaleLowerCase('tr')))};
const online=u=>{const p=U(u);if(arr(p,'rst').includes(ME()))return false;return p.as!==false&&S.me?.as!==false&&p.ls&&Date.now()-p.ls<6*60000};
const lastSeen=u=>{const p=U(u);if(arr(p,'rst').includes(ME()))return'';if(p.as===false||S.me?.as===false||!p.ls)return'';return online(u)?'Şu an aktif':Date.now()-p.ls<DAY?ago(p.ls,1)+' aktifti':''};

/* formatting */
const ago=(t,long)=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4));if(m<1)return'şimdi';if(m<60)return m+(long?' dakika önce':' dk');const h=Math.round(m/60);if(h<24)return h+(long?' saat önce':' sa');const d=Math.round(h/24);if(d<7)return d+(long?' gün önce':' g');if(d<60)return Math.round(d/7)+(long?' hafta önce':' hf');return new Date(t).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:d>300?'numeric':undefined})};
const nf=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+' Mn':n>=1e4?(n/1e3).toFixed(1).replace('.',',').replace(',0','')+' B':(n||0).toLocaleString('tr-TR');
const grad=id=>{let h=0;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))%360;return[`hsl(${h} 75% 58%)`,`hsl(${(h+40)%360} 70% 42%)`]};
const fmtT=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const num=(v,a,b,d)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};
const okCol=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff';
const okLink=u=>typeof u==='string'&&/^https:\/\/[^\s<>"']{3,200}$/i.test(u)?u:'';
const dayKey=t=>new Date(t).toISOString().slice(0,10);
let toastT;
function toast(m,undo,lbl){const t=$('#toast');t.innerHTML=esc(m)+(undo?' <button id="tundo">'+esc(lbl||'Geri al')+'</button>':'');t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),undo?4500:2400);if(undo)$('#tundo').onclick=()=>{t.classList.remove('on');undo()}}

/* text: mentions, hashtags */
const TAG_RE=/#([\p{L}\p{N}_]{2,30})/gu,MEN_RE=/@([a-z0-9._]{3,24})/g;
const mentions=x=>[...new Set((String(x||'').match(MEN_RE)||[]).map(m=>m.slice(1)))];
const hashtags=x=>[...new Set([...String(x||'').matchAll(TAG_RE)].map(m=>m[1].toLocaleLowerCase('tr')))].slice(0,30);
const rich=x=>esc(x).replace(MEN_RE,(m,h)=>`<button class="mt" data-mention="${h}">@${h}</button>`).replace(/(^|[^&\p{L}\p{N}_])#([\p{L}\p{N}_]{2,30})/gu,(m,pre,h)=>`${pre}<button class="mt" data-hashtag="${esc(h.toLocaleLowerCase('tr'))}">#${h}</button>`);
const byHandle=h=>{const u=Object.keys(USERS_RAW).find(x=>USERS_RAW[x].h===h);if(!u)handleNeed(h);return u};

/* media urls */
const okUrl=u=>typeof u==='string'&&(/^https:\/\/res\.cloudinary\.com\//.test(u)||/^blob:/.test(u)||/^data:image\//.test(u));
const TRIM_RE=/\/upload\/so_([\d.]+),eo_[\d.]+\//;
const tf=(u,t)=>okUrl(u)&&u.includes('/upload/')?u.replace(/\/upload\/((?:so_[\d.]+,eo_[\d.]+\/)?)/,'/upload/$1'+t+'/'):u;
const poster=u=>{if(!okUrl(u)||!u.includes('/upload/'))return '';const m=u.match(TRIM_RE),b=m?u.replace(m[0],'/upload/'):u;return b.replace('/upload/','/upload/so_'+(m?m[1]:'0')+',w_600,q_auto/').replace(/\.[a-z0-9]+$/i,'.jpg')};
const arCss=ar=>({'1:1':'1/1','4:5':'4/5','16:9':'16/9','9:16':'9/16'}[ar]||(/^\d+(\.\d+)?$/.test(String(ar))?String(Math.min(1.91,Math.max(.8,+ar))):'1/1'));
/* hız: ekranın gerçek genişliğine göre boyut (gereksiz büyük indirmez) + yüklenirken bulanık küçük önizleme (Instagram gibi boş kutu görünmez) */
const DPR=Math.min(3,window.devicePixelRatio||2),fitW=size=>{const w=Math.ceil(Math.min(innerWidth||400,600)*DPR/120)*120;return size>=600?Math.min(size,Math.max(480,w)):size};
const lqip=(u,crop)=>/^https:\/\/res\.cloudinary\.com\//.test(u)?tf(u,`${crop?crop+',':''}w_32,q_30,e_blur:300,f_auto`):'';
const imgTag=(u,size=1080,cls='gimg',f='',crop='')=>{if(!okUrl(u))return`<div class="${cls}" style="background:var(--soft)"></div>`;const lq=size>=300?lqip(u,crop):'';const st=(f?`filter:${f};`:'')+(lq?`background:var(--soft) url('${lq}') center/cover no-repeat;`:'');
 return`<img class="${cls}" src="${esc(tf(u,`${crop?crop+',':''}w_${fitW(size)},q_auto,f_auto`))}" loading="lazy" decoding="async" alt=""${st?` style="${esc(st)}"`:''} onload="this.classList.add('ld');this.style.backgroundImage='none'">`};
const thumb=(m,size=420,ar='1:1')=>m?(m.type==='video'?(okUrl(m.url)&&m.url.includes('/upload/')?`<img class="gimg" src="${esc(poster(m.url).replace('w_600',`c_fill,ar_${ar},w_${size}`))}" loading="lazy" alt="" onload="this.classList.add('ld')">`:`<video class="gimg" src="${esc(m.url)}" muted playsinline preload="metadata"></video>`):imgTag(m.url,size,'gimg','',`c_fill,ar_${ar}`)):'';
const thumbOf=p=>{const m=p?.media?.[0];return m?(m.type==='video'?poster(m.url):tf(m.url,'c_fill,ar_1:1,w_120,q_auto')):''};
const okF=f=>LEGACY_F.some(x=>x===f)?f:'';
const LEGACY_F=['','saturate(1.25) contrast(1.05) sepia(.12)','saturate(.85) hue-rotate(-8deg) brightness(1.05) contrast(1.05)','sepia(.28) contrast(1.1) brightness(.98) saturate(.9)','saturate(1.6) contrast(1.12)','contrast(.88) brightness(1.08) saturate(.85)','grayscale(1) contrast(1.15)'];

/* avatars */
function av(uid,s=32,ring){const p=U(uid),g=grad(uid),a=`<div class="av" style="width:${s}px;height:${s}px;font-size:${s*.4}px;background:linear-gradient(135deg,${g[0]},${g[1]})">${okUrl(p.av)?`<img src="${esc(tf(p.av,`c_fill,w_${Math.min(320,s*3)},h_${Math.min(320,s*3)},q_auto,f_auto`))}" alt="" loading="lazy" decoding="async">`:esc((p.h||'?')[0].toUpperCase())}</div>`;
 const r=ring===undefined?(liveStories(uid).length&&!hidden(uid)?(allSeen(uid)?'seen':hasGreen(uid)?'cf':''):'no'):ring;return `<span class="rg ${r}">${a}${online(uid)&&s<=56&&uid!==ME()&&ring!=='no'?'<i class="on-dot"></i>':''}</span>`}
const avOn=(uid,s)=>`<span class="rg no">${av(uid,s,'no').replace(/^<span class="rg no">|<\/span>$/g,'')}${online(uid)?'<i class="on-dot"></i>':''}</span>`;

/* stories helpers */
const liveStories=uid=>S.stories.filter(s=>s.u===uid&&Date.now()-s.t<DAY).sort((a,b)=>a.t-b.t);
const hasGreen=uid=>liveStories(uid).some(s=>s.gr??(s.cf&&!U(uid).priv));

function err(e){console.warn(e);const c=String(e&&(e.code||e.message)||'');if(/popup-closed-by-user|cancelled-popup-request/.test(c))return;/* kullanıcı Google penceresini kendisi kapattı: hata değil */try{if(window.Sentry&&!/network|unavailable|offline|kare\/filter|cancel|abort|too-many|recent-login|credential|wrong-password|not-found|already-in-use|popup-closed|cancelled-popup|popup-blocked/i.test(c))Sentry.captureException(e instanceof Error?e:new Error(c||'bilinmeyen hata'))}catch(_){}
 const m=c.includes('kare/filter')?'Bu metin topluluk kurallarına aykırı ifadeler içeriyor, düzenleyip tekrar dene':c.includes('requires-recent-login')?'Güvenlik için çıkış yapıp tekrar giriş yapman gerekiyor':c.includes('permission')?'Bu işlem için iznin yok':c.includes('network')||c.includes('unavailable')?'İnternet bağlantını kontrol et':c.includes('email-already')?'Bu e-posta ile zaten bir hesap var, giriş yap':c.includes('invalid-credential')||c.includes('wrong-password')||c.includes('user-not-found')?'E-posta veya şifre hatalı':c.includes('weak-password')?'Şifre en az 6 karakter olmalı':c.includes('too-many')?'Çok fazla deneme yaptın, biraz bekle':c.includes('popup')?'Google penceresi açılamadı, tekrar dene':c.includes('unauthorized-domain')?'Bu site adresi Firebase\'de yetkili değil':c.includes('File size')||c.includes('too large')?'Dosya çok büyük':'Bir sorun oldu, tekrar dene';toast(m)}

/* ---------- upload ---------- */
function loadImage(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src})}
async function fileImage(file){const u=URL.createObjectURL(file);try{return await loadImage(u)}finally{setTimeout(()=>URL.revokeObjectURL(u),30000)}}
/* Fotoğraf kalitesi korunur: 4K fotoğraf 4K yüklenir. Yalnızca yükleme sınırları (10 MB, 25 megapiksel) aşılırsa küçültülür.
   Sınırların altındaki JPEG/WebP hiç yeniden sıkıştırılmadan, olduğu gibi gider. */
const IMG_MAX_B=9.5e6,IMG_MAX_PX=24e6;
async function compress(file,max=8192){const im=await fileImage(file);
 if(/^image\/(jpeg|webp)$/i.test(file.type||'')&&file.size<=IMG_MAX_B&&im.width*im.height<=IMG_MAX_PX&&Math.max(im.width,im.height)<=max)return file;
 const k=Math.min(1,max/Math.max(im.width,im.height),Math.sqrt(IMG_MAX_PX/(im.width*im.height))),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 for(const q of [.93,.88,.82,.75]){const b=await canvasBlob(c,'image/jpeg',q);if(b.size<=IMG_MAX_B||q===.75)return b}}
const canvasBlob=(c,type='image/jpeg',q=.9)=>new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('canvas')),type,q));
async function upload(file,onp){
 /* video: önce telefonda hızlıca küçült (p30); ilerleme çubuğunun ilk %40'ı küçültme, kalanı yükleme */
 if(String(file?.type||'').startsWith('video/')&&!file.preprocessed&&typeof fastVideo==='function'){const vf=await fastVideo(file,p=>onp&&onp(p*.4));if(vf!==file){const o=onp;file=vf;onp=o&&(p=>o(.4+p*.6))}}
 if(S.api.upload)return S.api.upload(file,onp);
 const isImg=file.type?.startsWith('image/')&&file.type!=='image/png',body=new FormData();const uid0=`k${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`,f0=isImg&&!(file instanceof Blob&&file.preprocessed)?await compress(file):file,ext=(f0.type||'').split('/')[1]?.split(';')[0]||'bin';body.append('file',f0,`${uid0}.${ext}`);body.append('upload_preset',CONFIG.cloudinary.preset);body.append('public_id',uid0);
 return new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('POST',`https://api.cloudinary.com/v1_1/${encodeURIComponent(CONFIG.cloudinary.cloud)}/auto/upload`);
  x.upload.onprogress=e=>e.lengthComputable&&onp&&onp(e.loaded/e.total);
  x.onload=()=>{try{const j=JSON.parse(x.responseText);if(x.status>=300||!j.secure_url)return rej(new Error(j.error?.message||'upload'));res({url:j.secure_url,type:j.resource_type==='video'?(j.is_audio?'audio':'video'):'image',dur:j.duration||0,w:j.width||0,h:j.height||0})}catch(e){rej(e)}};
  x.onerror=()=>rej(new Error('network'));x.send(body)})}
const uploadBlob=(blob,onp)=>{blob.preprocessed=true;return upload(blob,onp)};
/* iPhone: a file input that is not in the page can be garbage-collected while the photo picker is open, so the chosen photo never arrives. Keep it attached until it answers. */
let PICK_I=null;
function pick(multi,accept='image/*,video/*',capture){return new Promise(res=>{PICK_I?.remove();const i=document.createElement('input');PICK_I=i;i.type='file';i.accept=accept;i.multiple=!!multi;if(capture)i.setAttribute('capture',capture);i.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';i.setAttribute('aria-hidden','true');i.tabIndex=-1;let done=false;const fin=fs=>{if(done)return;done=true;try{if(typeof prepVideo==='function')fs.forEach(f=>prepVideo(f))}catch(_){}res(fs);setTimeout(()=>{i.remove();if(PICK_I===i)PICK_I=null},1000)};i.addEventListener('change',()=>fin([...(i.files||[])]));i.addEventListener('input',()=>{if(i.files?.length)fin([...i.files])});i.addEventListener('cancel',()=>fin([]));document.body.appendChild(i);i.click()})}

/* ---------- photo pipeline: adjustments baked into pixels ---------- */
const ADJ=[['b','Parlaklık'],['c','Kontrast'],['s','Doygunluk'],['w','Sıcaklık'],['f','Solgunluk'],['h','Vurgular'],['v','Vinyet'],['sh','Netlik']];
const FILTERS=[['Normal',{}],['Gün',{w:.25,s:.15,c:.08,b:.04}],['Kış',{w:-.3,s:-.1,b:.06,c:.05}],['Film',{f:.35,s:-.15,w:.15,c:.1,v:.25}],['Canlı',{s:.45,c:.18}],['Mat',{f:.5,c:-.12,b:.08}],['Altın',{w:.45,s:.1,h:-.15,v:.2}],['Okyanus',{w:-.45,s:.15,c:.1}],['Siyah',{g:1,c:.2}],['Gümüş',{g:1,f:.35,b:.08}],['Gece',{b:-.12,c:.25,s:-.2,w:-.2,v:.45}],['Pastel',{f:.3,s:-.25,b:.12,w:.1}]];
function applyAdj(ctx,w,h,p){const keys=Object.keys(p).filter(k=>p[k]);if(!keys.length)return;const d=ctx.getImageData(0,0,w,h),a=d.data;
 const b=(p.b||0)*70,c=1+(p.c||0),s=1+(p.s||0),wm=(p.w||0)*30,f=(p.f||0)*.35,hl=(p.h||0),g=p.g||0,v=(p.v||0),cx=w/2,cy=h/2,md=cx*cx+cy*cy;
 for(let y=0;y<h;y++){const dy=(y-cy)*(y-cy);for(let x=0;x<w;x++){const i=(y*w+x)*4;let r=a[i],gg=a[i+1],bb=a[i+2];
  r+=b;gg+=b;bb+=b;
  if(hl){const l=(r+gg+bb)/765;if(l>.5){const k=hl*(l-.5)*80;r+=k;gg+=k;bb+=k}}
  r=(r-128)*c+128;gg=(gg-128)*c+128;bb=(bb-128)*c+128;
  const y0=.299*r+.587*gg+.114*bb;r=y0+(r-y0)*s;gg=y0+(gg-y0)*s;bb=y0+(bb-y0)*s;
  if(g){const y1=.299*r+.587*gg+.114*bb;r=r+(y1-r)*g;gg=gg+(y1-gg)*g;bb=bb+(y1-bb)*g}
  r+=wm;bb-=wm;
  if(f){r=r*(1-f)+128*f;gg=gg*(1-f)+128*f;bb=bb*(1-f)+128*f}
  if(v){const k=1-v*((x-cx)*(x-cx)+dy)/md;r*=k;gg*=k;bb*=k}
  a[i]=r;a[i+1]=gg;a[i+2]=bb}}
 if(p.sh){sharpen(d,w,h,p.sh)}
 ctx.putImageData(d,0,0)}
function sharpen(d,w,h,amt){const a=d.data,src=new Uint8ClampedArray(a),k=amt*.6;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;for(let ch=0;ch<3;ch++){const v=src[i+ch]*(1+4*k)-k*(src[i+ch-4]+src[i+ch+4]+src[i+ch-w*4]+src[i+ch+w*4]);a[i+ch]=v}}}
const mergeAdj=(a,b)=>{const o={...a};for(const k in b)o[k]=(o[k]||0)+b[k];return o};
/* crop state: {z: zoom>=1, x,y: pan offsets as fraction of overflow (-1..1)} */
function cropRect(iw,ih,ar,cs){const fr=ar,ir=iw/ih;let sw,sh;if(ir>fr){sh=ih;sw=ih*fr}else{sw=iw;sh=iw/fr}sw/=cs.z;sh/=cs.z;const sx=(iw-sw)/2*(1+cs.x),sy=(ih-sh)/2*(1+cs.y);return[Math.max(0,sx),Math.max(0,sy),sw,sh]}
function renderPhoto(im,ar,cs,adj,W){const H2=Math.round(W/ar),c=document.createElement('canvas');c.width=W;c.height=H2;const x=c.getContext('2d',{willReadFrequently:true});const [sx,sy,sw,sh]=cropRect(im.naturalWidth||im.width,im.naturalHeight||im.height,ar,cs);x.drawImage(im,sx,sy,sw,sh,0,0,W,H2);applyAdj(x,W,H2,adj);return c}

/* ---------- içerik filtresi (App Store 1.2 / Play UGC) ----------
   Herkese açık metinler (açıklama, yorum, biyografi, ad, not, canlı yorum, hikâye yazısı) gönderilmeden önce denetlenir. */
const BAD_STEMS=['orospu','siktir','sikerim','sikeyim','yarrak','amcik','aminak','aminako','pezevenk','kahpe','ibne','gavat','kaltak','serefsiz','fuck','motherf','bitch','nigger','nigga','faggot','cunt'];
const BAD_TOKENS=['amk','aq','oc','anani','anasini','anaskm'];
function textFold(x){return String(x||'').toLocaleLowerCase('tr').replace(/[çğıöşü0-9@$]/g,c=>({'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','0':'o','1':'i','3':'e','4':'a','@':'a','$':'s'}[c]||c)).replace(/([a-z])\1{2,}/g,'$1')}
function badText(x){if(!x)return false;const t=textFold(x).split(/[^a-z]+/).filter(Boolean);
 return t.some(w=>BAD_TOKENS.includes(w)||BAD_STEMS.some(b=>w.startsWith(b)))||BAD_STEMS.some(b=>b.length>=6&&textFold(x).replace(/[^a-z]/g,'').includes(b))}
function filterApi(api){const chk=(...xs)=>{for(const x of xs)if(typeof x==='string'&&badText(x))throw Object.assign(new Error('kare/filter'),{code:'kare/filter'})};
 const wrap=(k,pick)=>{const f=api[k];if(typeof f!=='function')return;api[k]=(...a)=>{try{chk(...pick(...a))}catch(e){return Promise.reject(e)}return f(...a)}};
 wrap('createPost',d=>[d?.cap,d?.loc]);wrap('updatePost',(id,p)=>[p?.cap,p?.loc]);wrap('addComment',(pid,c)=>[c?.x]);wrap('editComment',(pid,cid,x)=>[typeof x==='string'?x:x?.x]);
 wrap('updateMe',p=>[p?.n,p?.bio,p?.note?.x,typeof p?.note==='string'?p.note:'']);wrap('liveComment',(id,c)=>[c?.x]);wrap('liveCreate',d=>[d?.title]);
 wrap('addStory',d=>[d?.x,d?.cap,...(Array.isArray(d?.tx)?d.tx.map(t=>t?.x||t?.t):[])]);return api}
/* paylaşılan bağlantılar her zaman herkese açık web adresini gösterir (mağaza uygulamasında location capacitor://localhost olur) */
function webBase(){return /^https?:$/.test(location.protocol)&&!window.Capacitor?.isNativePlatform?.()?location.href.split('#')[0]:'https://kare-sosyal.web.app/'}

/* gizli hesap: artık takip etmeyenleri onaylı listesinden çıkar; tekrar takip ederse yeniden istek gerekir */
let OKP=0;function okPrune(id,l){if(id!==ME()||!S.me?.priv||l.length>=1000||Date.now()-OKP<60000)return;const f=new Set(l.map(u=>u.id)),ok=arr(S.me,'ok'),keep=ok.filter(x=>f.has(x));if(keep.length===ok.length)return;OKP=Date.now();S.me.ok=keep;S.api.updateMe({ok:keep}).catch(()=>{})}

/* ===================== Firebase veri katmanı ===================== */
/* perf: realtime callbacks run inside SNAP; soft draws requested there are coalesced into one draw per frame
   (startup used to do ~25 full feed renders as each listener delivered its first snapshot) */
let SNAP=0,drawQ=0;
function drawSoon(){if(!drawQ)drawQ=requestAnimationFrame(()=>{drawQ=0;draw(true)})}
function snapBatch(api){if(typeof filterApi==='function')filterApi(api);if(typeof pushApi==='function')pushApi(api);for(const k of Object.keys(api))if(/^watch/.test(k)&&typeof api[k]==='function'){const f=api[k];api[k]=(...a)=>f(...a.map(x=>typeof x==='function'?(...v)=>{SNAP++;try{return x(...v)}finally{SNAP--}}:x))}return api}
/* 5000+ kullanıcı: akış ve reels canlı dinlenmez (her beğeni/gönderi herkese okuma demekti).
   Açılışta bir kez yüklenir; dakikada bir yalnızca yeni gönderiler sorulur; 5 dk'da bir ya da öne gelince tam yenilenir.
   Beğeni/yorum/düzenlemeden sonra yalnızca o gönderi yeniden okunur (POLLS.patch). */
const POLLS=new Set();
let FB_MODS=null;const FB_APPS={};
async function firebaseApi(slot=0){
 const B=new URL('vendor/firebase/',document.baseURI).href;/* Firebase SDK kendi sunucumuzdan (vendor/) */
 FB_MODS=FB_MODS||await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);const [{initializeApp},A,F]=FB_MODS;
 const app=FB_APPS[slot]||(FB_APPS[slot]=slot?initializeApp(CONFIG.firebase,'acct'+slot):initializeApp(CONFIG.firebase)),auth=A.getAuth(app);auth.languageCode='tr';const db=F.getFirestore(app);
 const {collection:col,doc,onSnapshot:on,query:q,where:w,orderBy:ob,limit:lim,limitToLast:limL,startAfter,getDocs,getDoc,setDoc,addDoc,updateDoc,deleteDoc,writeBatch,arrayUnion,arrayRemove,increment,deleteField,documentId,startAt,endAt}=F;
 const list=s=>s.docs.map(d=>({id:d.id,...d.data()})),uid=()=>auth.currentUser.uid;
 const pollPosts=(field,n,cb,er)=>{let items=[],dead=false,top=0,full=0;const P={};
  const fullLoad=async()=>{try{const l=list(await getDocs(q(col(db,'posts'),w(field,'>',0),ob(field,'desc'),lim(n))));if(dead)return;items=l;top=l[0]?.[field]||top;full=Date.now();cb(items)}catch(e){er?er(e):console.warn(e)}};
  const inc=async()=>{if(dead||document.visibilityState!=='visible')return;if(Date.now()-full>900000)return fullLoad();try{const l=list(await getDocs(q(col(db,'posts'),w(field,'>',top),ob(field,'desc'),lim(20))));if(!l.length||dead)return;const ids=new Set(l.map(x=>x.id));items=[...l,...items.filter(x=>!ids.has(x.id))].slice(0,n+40);top=l[0][field];cb(items)}catch(e){console.warn('KARE feed poll:',e)}};
  P.full=fullLoad;P.inc=inc;P.patch=(id,d)=>{const i=items.findIndex(x=>x.id===id);if(i<0&&!d)return;if(!d){items.splice(i,1)}else if(i>=0){items[i]={id,...d}}else return;cb(items.slice())};
  POLLS.add(P);fullLoad();const T=setInterval(inc,60000),vis=()=>{if(document.visibilityState==='visible')inc()};document.addEventListener('visibilitychange',vis);
  return()=>{dead=true;clearInterval(T);document.removeEventListener('visibilitychange',vis);POLLS.delete(P)}};
 const touchPost=async id=>{if(!id||!POLLS.size)return;try{const d=await getDoc(doc(db,'posts',id));POLLS.forEach(P=>P.patch(id,d.exists()?d.data():null))}catch(e){}};
 const batchRun=async(ops)=>{for(let i=0;i<ops.length;i+=400){const b=writeBatch(db);ops.slice(i,i+400).forEach(f=>f(b));await b.commit()}};
 return snapBatch({
  /* auth */
  onAuth:cb=>A.onAuthStateChanged(auth,cb),
  signUp:(e,p)=>A.createUserWithEmailAndPassword(auth,e,p),
  signIn:(e,p)=>A.signInWithEmailAndPassword(auth,e,p),
  google:()=>{const pr=new A.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});return A.signInWithPopup(auth,pr)},
  sendVerify:()=>A.sendEmailVerification(auth.currentUser),
  reload:async()=>{await A.reload(auth.currentUser);if(auth.currentUser.emailVerified)await auth.currentUser.getIdToken(true);return auth.currentUser},
  reset:e=>A.sendPasswordResetEmail(auth,e),
  signOut:()=>A.signOut(auth),
  deleteAuth:()=>auth.currentUser.delete(),
  /* users */
  watchUsers:(cb,er)=>on(col(db,'users'),s=>cb(list(s)),er),
  /* 5000+ kullanıcı: tüm kullanıcılar indirilmez; yalnızca kendi belgen canlı, diğerleri ihtiyaç anında toplu */
  refreshFeed:()=>Promise.all([...POLLS].map(P=>P.full())),
  watchUser:(id,cb,er)=>{let u0=null,pl={},r=0;const emit=()=>{if(r===3)cb(u0?{...u0,...pl}:null)};
   const a=on(doc(db,'users',id),d=>{if(!d.exists()&&d.metadata?.fromCache){er&&er(Object.assign(new Error('offline'),{code:'unavailable'}));return}u0=d.exists()?{id:d.id,...d.data()}:null;if(u0)u0.__pubPv=['mut','fav','hw','dis','rej','rejT'].filter(k=>k in u0);r|=1;emit()},er);if(id!==uid()){r|=2;return a}
   const b=on(doc(db,'users',id,'priv','lists'),d=>{pl=d.exists()?d.data():{};r|=2;emit()},()=>{r|=2;emit()});return()=>{a();b()}},
  getUsers:async ids=>{const out=[];for(let i=0;i<ids.length;i+=30){const s=await getDocs(q(col(db,'users'),w(documentId(),'in',ids.slice(i,i+30))));out.push(...list(s))}return out},
  /* yönetici istatistikleri: belgeleri indirmeden sunucuda sayar (her sayım 1 okuma kadar) */
  stats:async()=>{const N=Date.now(),D=864e5,C=x=>F.getCountFromServer(x).then(s=>s.data().count).catch(()=>null),U=col(db,'users'),P=col(db,'posts');
   const [users,new1,new7,act1,act7,posts,posts1,posts7,reels]=await Promise.all([C(U),C(q(U,w('t','>=',N-D))),C(q(U,w('t','>=',N-7*D))),C(q(U,w('ls','>=',N-D))),C(q(U,w('ls','>=',N-7*D))),C(P),C(q(P,w('t','>=',N-D))),C(q(P,w('t','>=',N-7*D))),C(q(P,w('kind','==','reel')))]);
   return {users,new1,new7,act1,act7,posts,posts1,posts7,reels,at:N}},
  /* Salla ve bul: kaba bölge kodu + kısa ömürlü kayıt */
  shakePut:d=>setDoc(doc(db,'shakes',uid()),d),
  shakeFind:async cells=>list(await getDocs(q(col(db,'shakes'),w('g','in',cells.slice(0,10)),lim(60)))),
  shakeDel:()=>deleteDoc(doc(db,'shakes',uid())),
  /* ---------- Zaman kapsülü ----------
     Kilit sunucuda: anılar açılış anına kadar kurallarca kimseye okunmaz (sahibi dahil, sunucu saatiyle).
     Medya telefonda şifrelenir; anahtarı kilitli anı kaydındadır. Davet kodunun yalnızca SHA-256 özeti saklanır. */
  notifsSince:async since=>list(await getDocs(q(col(db,'users',uid(),'notifs'),w('t','>=',since),ob('t','desc'),lim(1500)))),
  capsuleCreate:async({title,description,openAt})=>{const me=uid(),r=doc(col(db,'capsules')),t=Date.now(),b=writeBatch(db);
   b.set(r,{owner:me,title:String(title).slice(0,60),desc:String(description||'').slice(0,240),openAt:Math.round(openAt),t,n:0,m:1});
   b.set(doc(db,'capsules',r.id,'members',me),{uid:me,t,role:'owner'});b.set(doc(db,'users',me,'caps',r.id),{t});await b.commit();return r.id},
  capsuleList:async()=>{const me=uid(),ids=list(await getDocs(q(col(db,'users',me,'caps'),lim(100))));
   const out=await Promise.all(ids.map(x=>getDoc(doc(db,'capsules',x.id)).then(d=>d.exists()?{id:d.id,...d.data(),count:d.data().n||0}:(deleteDoc(doc(db,'users',me,'caps',x.id)).catch(()=>{}),null)).catch(e=>{if(e?.code==='permission-denied')deleteDoc(doc(db,'users',me,'caps',x.id)).catch(()=>{});return null})));
   return out.filter(Boolean).sort((a,b)=>(a.openAt<=Date.now())-(b.openAt<=Date.now())||a.openAt-b.openAt)},
  capsuleWatch:(id,cb,er)=>{let cap=null,items=[],uI=null,tm=null,dead=false,retry=null;
   const emit=()=>{if(!dead&&cap)cb({...cap,items,locked:cap.openAt>Date.now()})};
   const sub=()=>{if(uI||dead)return;uI=on(q(col(db,'capsules',id,'items'),ob('t','asc'),lim(300)),s=>{items=list(s);emit()},e=>{uI=null;/* telefon saati sunucudan ileride olabilir: biraz sonra yeniden dene */if(e?.code==='permission-denied'&&!dead)retry=setTimeout(sub,15000);else er?.(e)})};
   const uC=on(doc(db,'capsules',id),d=>{if(!d.exists()){cap=null;er?.(Object.assign(new Error('Kapsül bulunamadı'),{code:'not-found'}));return}cap={id:d.id,...d.data()};
    clearTimeout(tm);const left=cap.openAt-Date.now();if(left<=0)sub();else if(left<2147e6)tm=setTimeout(()=>{sub();emit()},left+1500);emit()},e=>er?.(e));
   return()=>{dead=true;clearTimeout(tm);clearTimeout(retry);uC();uI&&uI()}},
  capsuleMembers:async id=>list(await getDocs(q(col(db,'capsules',id,'members'),lim(60)))),
  capsuleInvite:async(id,hash,exp)=>{await setDoc(doc(db,'capsInv',hash),{c:id,by:uid(),exp,t:Date.now()})},
  capsuleJoinHash:async hash=>{const me=uid(),s=await getDoc(doc(db,'capsInv',hash));if(!s.exists())throw new Error('Davet kodu geçersiz.');const v=s.data();
   if(v.exp<Date.now())throw new Error('Bu davetin süresi dolmuş. Arkadaşından yeni kod iste.');
   const m=await getDoc(doc(db,'capsules',v.c,'members',me)).catch(()=>null);if(m?.exists()){await setDoc(doc(db,'users',me,'caps',v.c),{t:Date.now()});return v.c}
   const t=Date.now(),b=writeBatch(db);b.set(doc(db,'capsules',v.c,'members',me),{uid:me,t,inv:hash});b.update(doc(db,'capsules',v.c),{m:increment(1)});b.set(doc(db,'users',me,'caps',v.c),{t});await b.commit();return v.c},
  capsuleItem:async(id,data)=>{const b=writeBatch(db);b.set(doc(col(db,'capsules',id,'items')),{...data,by:uid(),t:Date.now()});b.update(doc(db,'capsules',id),{n:increment(1)});await b.commit()},
  capsuleLeave:async id=>{const me=uid(),b=writeBatch(db);b.delete(doc(db,'capsules',id,'members',me));b.update(doc(db,'capsules',id),{m:increment(-1)});b.delete(doc(db,'users',me,'caps',id));await b.commit()},
  capsuleDelete:async id=>{const me=uid();await deleteDoc(doc(db,'capsules',id));await deleteDoc(doc(db,'users',me,'caps',id)).catch(()=>{})},
  invitedBy:async id=>list(await getDocs(q(col(db,'users'),w('ref','==',id),lim(500)))),
  followersOf:async id=>list(await getDocs(q(col(db,'users'),w('fol','array-contains',id),lim(1000)))),
  searchUsers:async p=>p?list(await getDocs(q(col(db,'users'),ob('h'),startAt(p),endAt(p+'\uf8ff'),lim(25)))):[],
  recentUsers:async n=>list(await getDocs(q(col(db,'users'),ob('t','desc'),lim(n||30)))),
  uidByHandle:async h=>{const d=await getDoc(doc(db,'handles',h));return d.exists()?d.data().uid:null},
  handleTaken:async h=>(await getDoc(doc(db,'handles',h))).exists(),
  createProfile:async d=>{const b=writeBatch(db);b.set(doc(db,'handles',d.h),{uid:uid()});b.set(doc(db,'users',uid()),d);await b.commit()},
  changeHandle:async(oldH,newH)=>{const b=writeBatch(db);b.set(doc(db,'handles',newH),{uid:uid()});b.update(doc(db,'users',uid()),{h:newH});if(oldH)b.delete(doc(db,'handles',oldH));await b.commit()},
  /* only-me lists live in users/{uid}/priv/lists (rule: owner only); any public copy is removed on the next write */
  updateMe:async p=>{const PV=['mut','fav','hw','dis','rej','rejT'],pub={},pv={};for(const k of Object.keys(p)){if(PV.includes(k)){pv[k]=p[k];pub[k]=deleteField()}else pub[k]=p[k]}const b=writeBatch(db);b.update(doc(db,'users',uid()),pub);if(Object.keys(pv).length)b.set(doc(db,'users',uid(),'priv','lists'),pv,{merge:true});await b.commit()},
  getCF:async()=>{const s=await getDoc(doc(db,'users',uid(),'priv','cf'));return s.exists()?(s.data().list||[]):[]},
  setCF:l=>setDoc(doc(db,'users',uid(),'priv','cf'),{list:l}),
  /* posts */
  watchPosts:(cb,er)=>pollPosts('pt',40,cb,er),
  morePosts:async after=>list(await getDocs(q(col(db,'posts'),w('pt','>',0),ob('pt','desc'),startAfter(after),lim(30)))),
  watchReels:(cb,er)=>pollPosts('rt',60,cb,er),
  watchUserPosts:(u,cb,er)=>on(q(col(db,'posts'),w('u','==',u)),s=>cb(list(s)),er),
  userPosts:async u=>list(await getDocs(q(col(db,'posts'),w('u','==',u)))),
 coPosts:async u=>list(await getDocs(q(col(db,'posts'),w('co','==',u),w('coOk','==',true),w('pub','==',true)))),
  tagPosts:async t=>list(await getDocs(q(col(db,'posts'),w('pub','==',true),w('tags','array-contains',t),lim(200)))),
  placePosts:async l=>list(await getDocs(q(col(db,'posts'),w('pub','==',true),w('loc','==',l),lim(200)))),
  getPost:async id=>{const s=await getDoc(doc(db,'posts',id));return s.exists()?{id,...s.data()}:null},
  createPost:d=>addDoc(col(db,'posts'),{...d,u:uid(),likes:[],cc:0}).then(r=>{setTimeout(()=>POLLS.forEach(P=>P.inc()),300);return r.id}),
  updatePost:(id,p)=>updateDoc(doc(db,'posts',id),p).then(()=>{touchPost(id)}),
  batchPosts:items=>batchRun(items.map(([id,p])=>b=>b.update(doc(db,'posts',id),p))),
  deletePost:id=>deleteDoc(doc(db,'posts',id)).then(()=>{POLLS.forEach(P=>P.patch(id,null))}),
  like:(id,y)=>updateDoc(doc(db,'posts',id),{likes:y?arrayUnion(uid()):arrayRemove(uid())}).then(()=>{touchPost(id)}),
  /* comments */
  watchComments:(pid,cb,er)=>on(q(col(db,'posts',pid,'comments'),ob('t','asc'),limL(200)),s=>cb(list(s)),er),
  addComment:async(pid,c)=>{const r=doc(col(db,'posts',pid,'comments')),b=writeBatch(db);b.set(r,{...c,u:uid(),likes:[]});b.update(doc(db,'posts',pid),{cc:increment(1),lc:r.id});await b.commit();touchPost(pid);return r.id},
  delComment:async(pid,cid)=>{const b=writeBatch(db);b.delete(doc(db,'posts',pid,'comments',cid));b.update(doc(db,'posts',pid),{cc:increment(-1),lc:cid});await b.commit();touchPost(pid)},
  likeComment:(pid,cid,y)=>updateDoc(doc(db,'posts',pid,'comments',cid),{likes:y?arrayUnion(uid()):arrayRemove(uid())}),
  /* saved, notifs, reports */
  watchSaved:cb=>on(col(db,'users',uid(),'saved'),s=>cb(list(s))),
  setSaved:(pid,y)=>y?setDoc(doc(db,'users',uid(),'saved',pid),{t:Date.now()}):deleteDoc(doc(db,'users',uid(),'saved',pid)),
  watchNotifs:cb=>on(q(col(db,'users',uid(),'notifs'),ob('t','desc'),lim(150)),s=>cb(list(s))),
  notify:(to,d)=>addDoc(col(db,'users',to,'notifs'),{...d,from:uid(),t:Date.now()}),
  report:d=>addDoc(col(db,'reports'),{...d,from:uid(),t:Date.now()}),
  /* moderasyon (yalnızca yönetici; kurallar isAdmin ile korur) */
  listReports:async()=>list(await getDocs(q(col(db,'reports'),ob('t','desc'),lim(150)))),
  setReport:(id,st)=>updateDoc(doc(db,'reports',id),{st,by:uid(),at:Date.now()}),
  getStory:async id=>{const s=await getDoc(doc(db,'stories',id));return s.exists()?{id,...s.data()}:null},
  getComment:async(pid,cid)=>{const s=await getDoc(doc(db,'posts',pid,'comments',cid));return s.exists()?{id:cid,...s.data()}:null},
  savePushToken:(tok,plat)=>setDoc(doc(db,'users',uid(),'priv','push'),{tokens:arrayUnion(String(tok).slice(0,400)),plat:String(plat||'').slice(0,10),t:Date.now()},{merge:true}),
  setFg:v=>!auth.currentUser?Promise.resolve():setDoc(doc(db,'users',uid(),'priv','push'),{fg:v||deleteField()},{merge:true}),
  setChatPresence:c=>setDoc(doc(db,'users',uid(),'priv','push'),{in:c?{c:String(c).slice(0,128),t:Date.now()}:deleteField()},{merge:true}),
  savePushSub:(sub,rkh)=>setDoc(doc(db,'users',uid(),'priv','push'),{subs:arrayUnion(String(sub).slice(0,1000)),...(rkh?{rks:arrayUnion(String(rkh).slice(0,64))}:{}),plat:'webpush',t:Date.now()},{merge:true}),
  dropPushSub:sub=>updateDoc(doc(db,'users',uid(),'priv','push'),{subs:arrayRemove(String(sub))}),
  dropPushToken:tok=>updateDoc(doc(db,'users',uid(),'priv','push'),{tokens:arrayRemove(tok)}),
  idToken:()=>auth.currentUser?auth.currentUser.getIdToken():Promise.resolve(null),
  /* web anlık bildirim (Ana Ekran'a eklenmiş Kare / tarayıcı): Firebase Cloud Messaging belirteci */
  webPushToken:async reg=>{const M=await import(B+'firebase-messaging.js');if(!(await M.isSupported()))return null;return M.getToken(M.getMessaging(app),{serviceWorkerRegistration:reg})},
  getBan:async id=>{const s=await getDoc(doc(db,'bans',id));return s.exists()?s.data():null},
  ban:(id,why)=>setDoc(doc(db,'bans',id),{t:Date.now(),by:uid(),why:String(why||'').slice(0,200)}),
  unban:id=>deleteDoc(doc(db,'bans',id)),
  /* stories */
  /* hikâyeler: yalnızca takip ettiklerin + sen (eskiden herkesin herkese açık hikâyesi); 15'li gruplar */
  watchStories:(days,cb,people)=>{const ids=[...new Set((people||[]).filter(x=>typeof x==='string'&&x))].slice(0,300),chunks=[];for(let i=0;i<ids.length;i+=30)chunks.push(ids.slice(i,i+30));
   /* her gün ayrı sorgu: tek 'in' + eşitlikler, bileşik indeks gerekmez */
   const qs=[...chunks.flatMap(c=>(days||[]).map(d=>q(col(db,'stories'),w('cf','==',false),w('u','in',c),w('day','==',d)))),q(col(db,'stories'),w('aud','array-contains',uid())),q(col(db,'stories'),w('u','==',uid()))];
   const parts=qs.map(()=>[]),f=()=>{const m=new Map();parts.flat().forEach(s=>m.set(s.id,s));cb([...m.values()])};
   const us=qs.map((qq,i)=>on(qq,s=>{parts[i]=list(s);f()},e=>console.warn(e)));return()=>us.forEach(x=>x())},
  addStory:d=>addDoc(col(db,'stories'),{...d,u:uid()}),
  delStory:id=>deleteDoc(doc(db,'stories',id)),
  addView:sid=>setDoc(doc(db,'stories',sid,'views',uid()),{t:Date.now()}),
  views:async sid=>list(await getDocs(col(db,'stories',sid,'views'))),
  vote:(sid,o)=>setDoc(doc(db,'stories',sid,'votes',uid()),{o,t:Date.now()}),
  votes:async sid=>list(await getDocs(col(db,'stories',sid,'votes'))),
  answer:(sid,x)=>setDoc(doc(db,'stories',sid,'answers',uid()),{x,t:Date.now()}),
  answers:async sid=>list(await getDocs(col(db,'stories',sid,'answers'))),
  /* highlights */
  highlights:async u=>list(await getDocs(q(col(db,'highlights'),w('u','==',u)))),
  addHighlight:d=>addDoc(col(db,'highlights'),{...d,u:uid()}),
  updateHighlight:(id,p)=>updateDoc(doc(db,'highlights',id),p),
 delHighlight:id=>deleteDoc(doc(db,'highlights',id)),
  /* chats */
  watchChats:(cb,er)=>on(q(col(db,'chats'),w('m','array-contains',uid())),s=>cb(list(s)),er||(e=>console.warn(e))),
  watchMsgs:(cid,cb,er)=>on(q(col(db,'chats',cid,'msgs'),ob('t','asc'),limL(500)),s=>cb(list(s)),er),
  sendMsg:async(cid,m,msg,extra={},mid)=>{if(extra.by){try{const ex=await getDoc(doc(db,'chats',cid));if(ex.exists()){const{by,...rest}=extra;extra=rest}}catch(e){}}await setDoc(doc(db,'chats',cid),{m,...extra,t:msg.t,last:{x:msg.x||'',k:msg.k,from:uid(),t:msg.t},seen:{[uid()]:msg.t},acc:{[uid()]:true}},{merge:true});/* sabit kimlik: onay kaybolup tekrar denenirse aynı belge yeniden yazılır, kopya oluşmaz */if(mid){await setDoc(doc(db,'chats',cid,'msgs',mid),{...msg,from:uid()});return mid}return (await addDoc(col(db,'chats',cid,'msgs'),{...msg,from:uid()})).id},
  newGroup:async(m,name)=>{const r=doc(col(db,'chats')),t=Date.now();await setDoc(r,{m,g:true,adm:uid(),by:uid(),name,t,last:{x:'Grup oluşturuldu',k:'sys',from:uid(),t},seen:{[uid()]:t},acc:{[uid()]:true}});return r.id},
  setMembers:(cid,m)=>updateDoc(doc(db,'chats',cid),{m}),
  renameGroup:(cid,name)=>updateDoc(doc(db,'chats',cid),{name}),
  chatFlag2:(cid,k,v)=>updateDoc(doc(db,'chats',cid),{[k]:v===null?deleteField():v}),
 chatFlag:(cid,k,v)=>updateDoc(doc(db,'chats',cid),{[k+'.'+uid()]:v===null?deleteField():v}),
  seen:(cid,t)=>updateDoc(doc(db,'chats',cid),{['seen.'+uid()]:t}),
  typing:cid=>updateDoc(doc(db,'chats',cid),{['ty.'+uid()]:Date.now()}),
  editMsg:(cid,mid,x)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{x,ed:Date.now()}),
 setSavedCol:(pid,c)=>setDoc(doc(db,'users',uid(),'saved',pid),{c},{merge:true}),
 callCreate:async d=>{const r=doc(col(db,'calls'));await setDoc(r,{...d,from:uid(),t:Date.now()});return r.id},
 callUpdate:(id,p)=>updateDoc(doc(db,'calls',id),p),
 callWatch:(id,cb)=>on(doc(db,'calls',id),s=>cb(s.exists()?{id:s.id,...s.data()}:null),()=>{}),
 callCand:(id,side,c)=>addDoc(col(db,'calls',id,side),c),
 /* canlı yayın (p24): liveRooms/{id} + viewers/{uid}/{hostIce|viewerIce}, signals/{uid}, comments, hearts/{uid} */
 liveCreate:async d=>(await addDoc(col(db,'liveRooms'),d)).id,
 liveUpdate:(id,p)=>updateDoc(doc(db,'liveRooms',id),p),
 liveWatch:(id,cb)=>on(doc(db,'liveRooms',id),s=>cb(s.exists()?{id:s.id,...s.data()}:null),()=>cb(null)),
 liveList:cb=>on(q(col(db,'liveRooms'),w('state','==','live'),w('visibility','==','public'),lim(50)),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>cb([])),
 liveJoin:id=>setDoc(doc(db,'liveRooms',id,'viewers',uid()),{uid:uid(),state:'joined',joinedAt:Date.now(),lastSeen:Date.now()}),
 liveSeen:id=>setDoc(doc(db,'liveRooms',id,'viewers',uid()),{lastSeen:Date.now()},{merge:true}),
 liveLeave:(id,u)=>setDoc(doc(db,'liveRooms',id,'viewers',u),{uid:u,state:'left',lastSeen:Date.now()},{merge:true}),
 liveWatchViewers:(id,cb)=>on(col(db,'liveRooms',id,'viewers'),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>cb([])),
 liveSignal:(id,u,d,replace)=>replace?setDoc(doc(db,'liveRooms',id,'signals',u),d):setDoc(doc(db,'liveRooms',id,'signals',u),d,{merge:true}),
 liveWatchSignal:(id,u,cb)=>on(doc(db,'liveRooms',id,'signals',u),s=>cb(s.exists()?s.data():null),()=>{}),
 liveIce:(id,u,side,c)=>addDoc(col(db,'liveRooms',id,'viewers',u,side==='host'?'hostIce':'viewerIce'),{...c,t:Date.now()}),
 liveWatchIce:(id,u,side,cb)=>on(q(col(db,'liveRooms',id,'viewers',u,side==='host'?'hostIce':'viewerIce'),ob('t')),s=>cb(s.docs.map(d=>{const{t,...c}=d.data();return c})),()=>{}),
 liveComment:(id,c)=>setDoc(doc(db,'liveRooms',id,'comments',uid()+'_'+Math.floor(c.t/2000)),c),
 liveWatchComments:(id,cb)=>on(q(col(db,'liveRooms',id,'comments'),ob('t'),limL(80)),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>cb([])),
 liveWatchHearts:(id,cb)=>on(col(db,'liveRooms',id,'hearts'),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>{}),
 liveHeart:id=>setDoc(doc(db,'liveRooms',id,'hearts',uid()),{t:Date.now()}),
 callCands:(id,side,cb)=>on(col(db,'calls',id,side),s=>s.docChanges().forEach(ch=>ch.type==='added'&&cb(ch.doc.data())),()=>{}),
 watchIncoming:cb=>on(q(col(db,'calls'),w('to','==',uid()),w('st','==','ring')),s=>cb(list(s)),e=>console.warn(e)),
 viewOnce:(cid,mid)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{['vw.'+uid()]:increment(1)}),
 stripMsg:(cid,mid)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{url:''}),
 pollVote:(cid,mid,i)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{['pv.'+uid()]:i==null?deleteField():i}),react:(cid,mid,e)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{['re.'+uid()]:e||deleteField()}),
  unsend:(cid,mid)=>deleteDoc(doc(db,'chats',cid,'msgs',mid)),
  /* account deletion */
  deleteAccount:async(h)=>{const me=uid();const ps=list(await getDocs(q(col(db,'posts'),w('u','==',me))));const st=list(await getDocs(q(col(db,'stories'),w('u','==',me))));const hl=list(await getDocs(q(col(db,'highlights'),w('u','==',me))));
   await batchRun([...ps.map(p=>b=>b.delete(doc(db,'posts',p.id))),...st.map(s=>b=>b.delete(doc(db,'stories',s.id))),...hl.map(x=>b=>b.delete(doc(db,'highlights',x.id))),b=>b.delete(doc(db,'users',me,'priv','lists')),b=>b.delete(doc(db,'users',me)),...(h?[b=>b.delete(doc(db,'handles',h))]:[])]);
   await auth.currentUser.delete()}
 })}

/* ===================== Yönlendirme ve ekranlar ===================== */
function go(v,a){stack.push({...cur,y:scrollY,pt:ptab,ry:$('#reels')?.scrollTop||0});if(v==='user')ptab='grid';nav(()=>{cur={v,a}},'fwd',0)}
function back(){const p=stack.pop()||{v:'home'};if(p.pt)ptab=p.pt;nav(()=>{cur=p},'back',p.y||0);if(p.ry&&$('#reels'))$('#reels').scrollTop=p.ry}
function tab(t){if(cur.v===t&&!stack.length){if(t==='explore'&&(cur.q||cur.focus)){cur.q='';cur.focus=false;document.activeElement?.blur?.();return draw()}scrollTo({top:0,behavior:'smooth'});return}stack=[];if(t==='notif'){S.nprev=+ls.get('kare-nseen')||0;ls.set('kare-nseen',Date.now())}if(t==='explore')S.exVisit=(S.exVisit||0)+1;if(t==='reels')S.rVisit=(S.rVisit||0)+1;haptic();nav(()=>{cur={v:t}},'',0)}
const chatReq=c=>!c.g&&c.by&&c.by!==ME()&&!(c.acc&&c.acc[ME()])&&(!isFol(arr(c,'m').find(x=>x!==ME()))||arr(S.me,'rst').includes(arr(c,'m').find(x=>x!==ME())));
const unreadChats=()=>S.chats.filter(c=>c.last&&c.last.from!==ME()&&(c.seen?.[ME()]||0)<c.last.t&&!c.mu?.[ME()]&&!chatReq(c)&&!((c.hid?.[ME()]||0)>=c.last.t)).length;
const AUTHV=['load','setup','welcome','signup','verify','reset','profile'];
const TITLES={admin:'Moderasyon',notif:'Bildirimler',reqs:'Takip istekleri',post:'Gönderiler',settings:'Ayarlar ve etkinlik',cf:'Yakın Arkadaşlar',blocked:'Engellenenler',mutedv:'Sessize alınanlar',hw:'Gizli kelimeler',archive:'Arşiv',liked:'Beğendiklerin',about:'Hakkında',privacy:'Hesap gizliliği'};

function draw(soft,force){
 if(soft&&!force&&SNAP){drawSoon();return}if(drawQ){cancelAnimationFrame(drawQ);drawQ=0}
 if(rec&&!(cur.v==='chat'&&cur.a===rec.cid))stopRec(false);
 if(soft&&!force){const a=document.activeElement;if(a&&a.matches('input,textarea')&&$('#main').contains(a)){S.pend=1;return}}
 S.pend=0;const v=cur.v,y=scrollY,authed=!AUTHV.includes(v);
 if(v!=='chat'&&chatFor&&!stack.some(s=>s.v==='chat'&&s.a===chatFor)){vanishSweep(chatFor);chatSub&&chatSub();chatSub=null;chatFor=null;chatMsgs=[];S.chatStart=null}
 $('#tabs').style.display=authed?'':'none';document.body.classList.toggle('notabs',v==='chat'||!authed);document.body.classList.toggle('dark-tabs',v==='reels');
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===v||(b.dataset.tab==='me'&&v==='me')));
 if(S.me)$('#meTab').innerHTML=av(ME(),27,'no');
 const bk=`<button class="ib back" data-back aria-label="Geri">${I.back}</button>`,nn=S.notifs.filter(n=>n.t>(+ls.get('kare-nseen')||0)&&n.k!=='req'&&S.users[n.from]&&!hidden(n.from)).length+requests().length,uc=unreadChats()+reqChats().length;{const dt=$('#dmTab');if(dt)dt.dataset.n=uc?(uc>9?'9+':uc):''}
 const ci=v==='chat'?chatInfo(cur.a):null;
 const hd={
  home:`<div class="logo"><i></i>Kare</div><div class="sp"></div><button class="ib" data-act="voice" aria-label="Kare Asistan (sesli komut)">${VA_IC}</button><button class="ib" data-tab="explore" aria-label="Ara ve keşfet">${I.search||'<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg>'}</button><button class="ib badge" data-tab="notif" aria-label="Bildirimler">${I.heart}${nn?`<b>${nn>9?'9+':nn}</b>`:''}</button>`,
  people:`${bk}<h1>${esc(cur.a?.t||'')}</h1>`,
  dms:`${stack.length?bk:''}<h1>${stack.length?esc(S.me?.h||'Mesajlar'):'Mesajlar'}</h1><div class="sp"></div><button class="ib" data-act="newdm" aria-label="Yeni mesaj">${I.edit}</button>`,
  me:`<button class="h1btn" data-act="acctinfo"><h1>${S.me?.priv?'🔒 ':''}${esc(S.me?.h||'')}</h1>${I.down.replace('class="i"','class="i" style="width:18px;height:18px;margin-left:2px"')}${accts().length>1?'<i class="dot" style="margin-left:4px"></i>':''}</button><div class="sp"></div><button class="ib" data-act="create" aria-label="Oluştur">${I.plus}</button><button class="ib" data-go="settings" aria-label="Ayarlar">${I.menu}</button>`,
  user:`${bk}<h1>${U(cur.a).priv?'🔒 ':''}${esc(handle(cur.a))}${vfB(cur.a)}</h1><div class="sp"></div><button class="ib" data-act="umenu" aria-label="Seçenekler">${I.dots}</button>`,
  tag:`${bk}<h1>#${esc(cur.a)}</h1>`,place:`${bk}<h1>${esc(cur.a)}</h1>`,
  chat:ci?`${bk}<button data-act="chatinfo" class="chathd">${ci.g?groupAv(ci,32):avOn(ci.other,32)}<div><b>${esc(ci.g?ci.name||'Grup':U(ci.other).n||handle(ci.other))}</b><small class="${!ci.g&&online(ci.other)&&lastSeen(ci.other)?'onl':''}">${ci.g?ci.m.length+' üye':esc(online(ci.other)&&lastSeen(ci.other)?'çevrimiçi':lastSeen(ci.other)||handle(ci.other))}</small></div></button>${!ci.g?`<button class="ib" data-call="audio" aria-label="Sesli arama">${CALLI.phone}</button><button class="ib" data-call="video" aria-label="Görüntülü arama">${CALLI.video}</button>`:''}`:''
 };
 const showH=!['explore','reels','load'].includes(v);$('#hdr').style.display=showH?'':'none';$('#hdr').innerHTML=hd[v]||(TITLES[v]?`${bk}<h1>${TITLES[v]}</h1>`:'<div class="logo"><i></i>Kare</div>');
 const V={load:()=>'<div class="splash"><div class="logo"><i></i>Kare</div></div>',setup:vSetup,welcome:vWelcome,signup:vSignup,verify:vVerify,reset:vReset,profile:vProfileSetup,
  home:vHome,explore:vExplore,tag:vTag,place:vPlace,reels:vReels,notif:vNotif,reqs:vReqs,me:()=>vProfile(ME()),user:()=>vProfile(cur.a),post:vPost,people:vPeople,
  dms:vDms,chat:vChat,settings:vSettings,privacy:vPrivacy,cf:vCF,blocked:vBlocked,mutedv:vMuted,hw:vHW,archive:vArchive,liked:vLiked,about:vAbout,admin:vAdmin,banned:vBanned};
 const m=$('#main'),sameV=soft&&S.lastV===v+'|'+JSON.stringify(cur.a??'');S.lastV=v+'|'+JSON.stringify(cur.a??'');if(sameV)morph(m,(V[v]||vHome)());else m.innerHTML=(V[v]||vHome)();
 if(!soft&&S.dir&&S.vt)S.dir='';if(!soft&&S.dir){m.classList.remove('slide-fwd','slide-back');void m.offsetWidth;m.classList.add(S.dir==='back'?'slide-back':'slide-fwd');S.dir=''}
 bindCar();observeMedia();if(v==='reels')bindReels();if(v==='home')bindMore();if(v==='explore')bindExploreMore();
 if(v==='chat'){S.chatSig=chatSig(ci);if(!sameV){scrollTo(0,document.body.scrollHeight);S.chatStick=Date.now()+4000}}else if(soft&&!sameV)scrollTo(0,y);
 if(S.openC)renderComments();
}

/* ---------- auth ---------- */
const validE=e=>/^[a-z0-9._%+-]{1,64}@gmail\.com$/.test(e);
function vSetup(){return `<div class="gate"><div class="logo"><i></i>Kare</div><p>Uygulama yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.</p><button class="btn pri big w" onclick="location.reload()">Yenile</button></div>`}
const gIcon='<svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function vWelcome(){return acctBackBtn()+`<div class="gate"><div class="logo"><i></i>Kare</div><div class="khero" aria-hidden="true"><b><i></i><span>dün akşam</span></b><b><i></i><span>bugün</span></b><b><i></i><span>yazın</span></b></div><h1 class="ktag">Arkadaşlarınla, sadece sizin için.</h1>${inviteBanner()}<p>Fotoğraf, klip, hikâye ve mesaj. Reklam yok.</p>
 <button class="gbtn" data-act="google">${gIcon} Google ile devam et</button><div class="or">veya</div>
 <form id="fIn"><label class="fld"><span>Gmail adresi</span><input id="ie" type="email" inputmode="email" autocapitalize="none" autocomplete="username" placeholder="ornek@gmail.com" required></label>
 <label class="fld pw"><span>Şifre</span><input id="ip" type="password" autocomplete="current-password" required><button type="button" class="ib" data-act="showpw" aria-label="Şifreyi göster">${I.eye}</button></label><button class="btn pri big w">Giriş yap</button></form>
 <div class="alt"><button data-go-auth="reset">Şifreni mi unuttun?</button></div>
 <div class="alt">Hesabın yok mu? <button data-go-auth="signup">Kaydol</button></div>${a2hsBtn()}</div>`}
function vSignup(){return `<div class="gate"><div class="logo"><i></i>Kare</div>${inviteBanner()}<p>Gmail adresinle kaydol. Adresine bir doğrulama bağlantısı göndereceğiz.</p>
 <button class="gbtn" data-act="google">${gIcon} Google ile kaydol</button><div class="or">veya</div>
 <form id="fUp"><label class="fld"><span>Gmail adresi</span><input id="ue" type="email" inputmode="email" autocapitalize="none" autocomplete="email" placeholder="ornek@gmail.com" required></label>
 <label class="fld pw"><span>Şifre (en az 6 karakter)</span><input id="up" type="password" autocomplete="new-password" minlength="6" required><button type="button" class="ib" data-act="showpw" aria-label="Şifreyi göster">${I.eye}</button></label><label class="tos"><input type="checkbox" id="utos"><span><a href="https://modafebric.github.io/kare/kosullar.html" target="_blank" rel="noopener">Kullanım Koşulları</a>'nı ve <a href="https://modafebric.github.io/kare/gizlilik.html" target="_blank" rel="noopener">Gizlilik Politikası</a>'nı okudum, kabul ediyorum. Kare'de taciz, nefret söylemi, cinsel ve şiddet içeren içeriğe sıfır tolerans vardır.</span></label><div class="err" id="uerr"></div><button class="btn pri big w">Kaydol</button></form>
 <div class="alt">Hesabın var mı? <button data-go-auth="welcome">Giriş yap</button></div>${a2hsBtn()}</div>`}
function vVerify(){return `<div class="gate"><div class="logo"><i></i>Kare</div><p><b style="color:var(--ink)">${esc(S.au?.email||'')}</b> adresine bir doğrulama bağlantısı gönderdik. Gmail'ini aç, bağlantıya dokun, sonra buraya dön.</p>
 <button class="btn pri big w" data-act="verified">Doğruladım, devam et</button><button class="btn big w" data-act="resend">Bağlantıyı tekrar gönder</button>
 <p class="hint" style="text-align:center;margin-top:14px">Göremiyorsan “Spam” ve “Promosyonlar” klasörlerine bak.</p><div class="alt"><button data-act="logout">Farklı hesapla giriş yap</button></div></div>`}
function vReset(){return `<div class="gate"><div class="logo"><i></i>Kare</div><p>Gmail adresini yaz, şifre sıfırlama bağlantısı gönderelim.</p><form id="fRs"><label class="fld"><span>Gmail adresi</span><input id="re" type="email" inputmode="email" autocapitalize="none" required></label><button class="btn pri big w">Bağlantı gönder</button></form><div class="alt"><button data-go-auth="welcome">Girişe dön</button></div></div>`}
let pAv=null;
function vProfileSetup(){return `<div class="gate"><div class="logo"><i></i>Kare</div><p>Son adım: profilini oluştur.</p><form id="fPr">
 <div style="text-align:center;margin-bottom:16px"><button type="button" id="pav" aria-label="Profil fotoğrafı seç" style="position:relative;display:inline-block"><div class="av" style="width:88px;height:88px;background:var(--soft);color:var(--mute)">${I.cam}</div><span class="plus">+</span></button></div>
 <label class="fld"><span>Kullanıcı adı</span><input id="ph" maxlength="24" autocapitalize="none" autocomplete="off" placeholder="ornek: burak.d" required></label><div class="hint" id="phh">Küçük harf, rakam, nokta ve alt çizgi kullanabilirsin.</div>
 <label class="fld"><span>Adın</span><input id="pn" maxlength="30" placeholder="Ad Soyad" autocomplete="name"></label><div class="err" id="perr"></div><button class="btn pri big w">Başla</button></form></div>`}

/* ---------- feed ---------- */
function allKnownPosts(){const m=new Map();[...S.posts,...S.older,...Object.values(S.privPosts).flat(),...S.reels].forEach(p=>m.set(p.id,p));return[...m.values()]}
const visiblePost=p=>!p.arc&&!hidden(p.u)&&canSee(p.u);
function affinity(){if(S._aff&&S._affT>Date.now()-30000)return S._aff;const a={};for(const p of allKnownPosts())if(arr(p,'likes').includes(ME()))a[p.u]=(a[p.u]||0)+1;for(const c of S.chats)if(!c.g)for(const u of arr(c,'m'))if(u!==ME())a[u]=(a[u]||0)+2;S._aff=a;S._affT=Date.now();return a}
function score(p,aff){const age=(Date.now()-p.t)/H,eng=Math.log1p(arr(p,'likes').length)*.35+Math.log1p(p.cc||0)*.5,rel=p.u===ME()?1.3:isFol(p.u)?1.6+Math.min(1,(aff[p.u]||0)*.1):.7;return Math.exp(-age/40)*(1+eng)*rel}
function feedPosts0(){const all=allKnownPosts().filter(p=>!S.hide?.has(p.id)).filter(p=>p.kind!=='reel'||p.u===ME()||isFol(p.u)).filter(visiblePost).filter(p=>!muted(p.u)||p.u===ME());
 if(S.feedMode==='fl')return all.filter(p=>p.u===ME()||isFol(p.u)).sort((a,b)=>b.t-a.t);
 if(S.feedMode==='fav'){const f=favs();return all.filter(p=>f.includes(p.u)).sort((a,b)=>b.t-a.t)}
 /* Gemini ile planlandı: yeni gelen gönderiler (S.fresh) kendi aralarında en yeniden eskiye, hepsinin önünde; geri kalanı puana göre */
 const aff=affinity(),fr=S.fresh||new Set(),sc=new Map(all.map(p=>[p.id,score(p,aff)]));return all.sort((a,b)=>{const fa=fr.has(a.id),fb=fr.has(b.id);if(fa&&fb)return b.t-a.t;if(fa!==fb)return fb-fa;return sc.get(b.id)-sc.get(a.id)})}
function syncPrivSubs(){
 const want=new Set([ME(),...arr(S.me,'fol').filter(u=>S.users[u]?.priv&&approved(u,ME()))]);
 for(const u of Object.keys(S.privSubs))if(!want.has(u)){S.privSubs[u]();delete S.privSubs[u];delete S.privPosts[u]}
 for(const u of want)if(!S.privSubs[u])S.privSubs[u]=S.api.watchUserPosts(u,l=>{S.privPosts[u]=l;if(u===ME())migrate(l);draw(true)},e=>console.warn(e));
}
let migrated=false;
function migrate(l){if(migrated)return;migrated=true;const pv=!!S.me?.priv;const items=l.filter(p=>p.pt===undefined||p.pub===undefined||p.tags===undefined).map(p=>{const pt=pv||p.arc?0:p.t;return[p.id,{pt,rt:pt&&p.kind==='reel'?p.t:0,pub:pt>0,tags:hashtags(p.cap)}]});if(items.length)S.api.batchPosts(items).catch(e=>console.warn(e))}
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=MQ('(display-mode: standalone)').matches||navigator.standalone;
function storyRow(){
 const ids=[...new Set(S.stories.filter(s=>s.u!==ME()&&Date.now()-s.t<DAY&&S.users[s.u]&&!hidden(s.u)&&!muted(s.u)).map(s=>s.u))].sort((a,b)=>allSeen(a)-allSeen(b)||(liveStories(b).at(-1)?.t||0)-(liveStories(a).at(-1)?.t||0));
 const mine=liveStories(ME()).length;
 return `<div class="stories"><button class="st" data-act="${mine?'mystory':'addstory'}"><span style="position:relative;display:inline-block">${av(ME(),64,mine?(hasGreen(ME())?'cf':''):'no')}${mine?'<span class="plus" data-act="addstory">+</span>':'<span class="plus">+</span>'}</span><span>Hikâyen</span></button>`+
 ids.map(u=>`<button class="st" data-story="${esc(u)}">${av(u,64)}<span>${esc(handle(u))}</span></button>`).join('')+'</div>'}
function likeLine(p){const L=arr(p,'likes').filter(u=>!(USERS_RAW[u]?hidden(u):blocked(u))),n=L.length,own=p.u===ME();if(p.hl&&!own)return n?'<b>Diğerleri</b> beğendi':'';if(!n)return'İlk beğenen sen ol';const fr=L.filter(u=>isFol(u)),f=fr[0]||L.find(u=>u!==ME()&&USERS_RAW[u])||L[0];return n===1?`<b>${esc(handle(f))}</b> beğendi`:`<span class="lkav">${L.filter(u=>USERS_RAW[u]).slice(0,3).map(u=>av(u,18,'no')).join('')}</span><b>${esc(handle(f))}</b> ve <b>diğer ${(n-1).toLocaleString('tr-TR')} kişi</b> beğendi`}
function mediaHTML(p){const f=okF(p.f),ar=arCss(p.ar||(p.kind==='reel'?'4:5':'1:1'));
 return (p.media||[]).filter(m=>okUrl(m.url)).map((m,i)=>{const tags=arr(p,'pp').filter(t=>t.i===i&&S.users[t.u]);return `<div class="slide" style="aspect-ratio:${ar}">${m.type==='video'?`<video data-v src="${esc(tf(m.url,'c_limit,w_1080,q_auto'))}" ${poster(m.url)?`poster="${esc(poster(m.url))}"`:''} muted playsinline loop preload="${poster(m.url)?'none':'metadata'}"></video>`:imgTag(m.url,1080,'gimg',f,p.ar&&!/^\d/.test(p.ar)?`c_fill,ar_${p.ar}`:'')}${tags.length?`<div class="ptags">${tags.map(t=>`<button class="ptag" data-go="user" data-a="${esc(t.u)}" style="left:${num(t.x,5,95,50)}%;top:${num(t.y,5,95,50)}%">${esc(handle(t.u))}</button>`).join('')}</div><span class="tagic">${I.tag}</span>`:''}${p.alt&&i===0?`<span class="sr">${esc(p.alt)}</span>`:''}</div>`}).join('')}
function postHTML(p,opts={}){
 const RP=reposted(p.id),L=arr(p,'likes').includes(ME()),long=p.cap&&p.cap.length>125,n=(p.media||[]).length,hasV=(p.media||[]).some(m=>m.type==='video'),own=p.u===ME(),fol=isFol(p.u),TX=!n;
 const sub=[p.mu?`<small class="mtag" data-audio="${esc(p.id)}">${I.note.replace('class="i"','class="i" style="width:12px;height:12px"')} ${esc(p.mu.n)}${p.mu.ar?' · '+esc(p.mu.ar):''}</small>`:'',p.loc?`<small><button class="lnk2" data-place="${esc(p.loc)}">${esc(p.loc)}</button></small>`:'',!own&&!fol&&!opts.noSugg?'<small class="mute">Senin için önerildi</small>':''].filter(Boolean).join('');
 return `<article class="post" data-id="${esc(p.id)}"${p.mu||hasV?' data-snd="1"':''}>${p._by?`<div class="rph">${I.repost}<button data-go="user" data-a="${esc(p._by)}"><b>${esc(handle(p._by))}</b></button> yeniden paylaştı</div>`:''}
 <div class="ph"><button data-go="user" data-a="${esc(p.u)}">${av(p.u,34)}</button><div class="who"><button data-go="user" data-a="${esc(p.u)}"><b>${esc(handle(p.u))}</b>${vfB(p.u)}</button>${p.co&&p.coOk&&S.users[p.co]?` ve <button data-go="user" data-a="${esc(p.co)}"><b>${esc(handle(p.co))}</b></button>`:''}${!own&&!fol&&!pending(p.u)?` · <button class="fl" data-follow="${esc(p.u)}">Takip et</button>`:''}<span class="tm"> · ${ago(p.t)}</span>${sub}</div><button class="ib" data-act="pmenu" aria-label="Seçenekler">${I.dots}</button></div>
 ${p.co===ME()&&!p.coOk?`<div class="cobar">${av(p.u,28,'no')}<span><b>${esc(handle(p.u))}</b> seni bu gönderide ortak çalışan olmaya davet etti. Kabul edersen gönderi senin profilinde de görünür.</span><div><button class="btn sm" data-corej>Reddet</button><button class="btn sm pri" data-coacc>Kabul et</button></div></div>`:''}${TX?`<div class="txm" data-dbl><div class="txt">${rich(p.cap||'')}</div><div class="pop"><svg viewBox="0 0 24 24">${HP}</svg></div></div>`:`<div class="media" data-dbl><div class="car">${mediaHTML(p)}</div>${n>1?`<span class="cnt">1/${n}</span>`:''}${p.mu||hasV?`<button class="mbtn" data-snd aria-label="Ses">${S.muted||S.playing!==p.id?I.mute:I.vol}</button>`:''}<div class="pop"><svg viewBox="0 0 24 24">${HP}</svg></div></div>`}
 <div class="acts"><button class="ib ${L?'liked':''}" data-like aria-label="Beğen">${I.heart}</button>${!p.hl||own?`<small data-act="likers">${arr(p,'likes').length||''}</small>`:''}${p.nc?'':`<button class="ib" data-cm aria-label="Yorumlar">${I.cm}</button><small data-cm>${p.cc||''}</small>`}${own||!U(p.u).priv?`<button class="ib rpb ${RP?'on':''}" data-act="repost" aria-label="Yeniden paylaş">${I.repost}</button>`:''}<button class="ib" data-act="sharepost" aria-label="Gönder">${I.send}</button>${n>1?`<div class="dots">${p.media.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}<button class="ib sv ${S.saved[p.id]?'saved':''}" data-save aria-label="Kaydet">${I.save}</button></div>
 <div class="pb">${likeLine(p)?`<p><button data-act="likers" style="text-align:left">${likeLine(p)}</button></p>`:''}
 ${p.cap&&!TX?`<p><button data-go="user" data-a="${esc(p.u)}"><b>${esc(handle(p.u))}</b></button> <span class="cp">${rich(long?p.cap.slice(0,120)+'…':p.cap)}</span>${long?' <button class="mute" data-act="expand">devamı</button>':''}</p>`:''}
 ${p.nc?'<p class="mute small">Yorumlar kapatıldı.</p>':p.cc?`<button class="lnk" data-cm>${p.cc>1?p.cc+' yorumun tümünü gör':'1 yorumu gör'}</button>`:''}
 ${p.nc?'':`<form class="addc" data-addc>${av(ME(),24,'no')}<input placeholder="Yorum ekle…" aria-label="Yorum ekle" maxlength="500"><span class="qe">${['❤️','🙌','🔥','😍'].map(e=>`<button type="button" data-qe="${e}">${e}</button>`).join('')}</span><button>Paylaş</button></form>`}
 <div class="when">${ago(p.t,1)}${p.arc?' · Arşivde':''}</div></div></article>`}
const followBtn=(u,cls='')=>{const pv=U(u).priv;return isFol(u)?`<button class="btn ${cls}" data-follow="${esc(u)}">Takiptesin</button>`:pending(u)?`<button class="btn ${cls}" data-follow="${esc(u)}">İstek gönderildi</button>`:`<button class="btn pri ${cls}" data-follow="${esc(u)}">${followsMe(u)&&!pv?'Geri takip et':'Takip et'}</button>`};
function suggHTML(){const s=Object.keys(S.users).filter(u=>u!==ME()&&!isFol(u)&&!pending(u)&&!hidden(u)&&!arr(S.me,'dis').includes(u)).sort((a,b)=>(followsMe(b)-followsMe(a))||(mutuals(b).length-mutuals(a).length)||((USERS_RAW[b]?.t||0)-(USERS_RAW[a]?.t||0))).slice(0,15);if(!s.length)return'';
 return `<section class="sugg"><h4>Senin için öneriler <button data-go="people" data-sugg="1">Tümünü gör</button></h4><div class="srow">${s.map(u=>{const mu=mutuals(u);return `<div class="scard"><button class="sx" data-dis="${esc(u)}" aria-label="Kaldır">${I.x}</button><button data-go="user" data-a="${esc(u)}">${av(u,76,'no')}</button><b>${U(u).priv?'🔒 ':''}${esc(handle(u))}</b><small>${followsMe(u)?'Seni takip ediyor':mu.length?esc(handle(mu[0]))+(mu.length>1?' ve '+(mu.length-1)+' kişi':'')+' takip ediyor':'Kare\'de yeni'}</small>${followBtn(u,'w')}</div>`}).join('')}</div></section>`}
/* "Ana ekrana ekle" düğmesi (giriş/kayıt ekranında): Android/masaüstünde tarayıcının kurulum penceresi, iPhone'da adım adım anlatım */
let A2HS_EV=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();A2HS_EV=e});addEventListener('appinstalled',()=>{A2HS_EV=null;toast?.('Kare ana ekrana eklendi 🎉')});
const IN_APP=/TikTok|musical_ly|Bytedance|BytedanceWebview|Instagram|FBAN|FBAV|Snapchat|Twitter|LinkedInApp/i.test(navigator.userAgent);
function a2hsBtn(){if(standalone||window.Capacitor?.isNativePlatform?.())return'';return `<button class="btn big w a2hs" data-act="a2hs"><img src="icon-192.png" alt="" width="26" height="26"> Ana ekrana ekle</button>`}
async function a2hs(){
 if(A2HS_EV){const e=A2HS_EV;try{await e.prompt();const c=await e.userChoice;if(c?.outcome==='accepted')A2HS_EV=null}catch(_){}return}
 if(isIOS&&!IN_APP&&!a2hs.detay)return a2hsOk();a2hs.detay=false;
 const st=(n,t)=>`<div class="a2st"><span>${n}</span><div>${t}</div></div>`,url=location.origin+location.pathname;
 const and=/Android/.test(navigator.userAgent);
 const body=IN_APP?st(1,'Bu sayfa uygulama içi tarayıcıda açık; buradan ana ekrana eklenemiyor.')+st(2,`Sağ üstteki <b>•••</b> menüsünden <b>${isIOS?'Safari\'de aç':'Tarayıcıda aç'}</b>’a dokun.`)+st(3,'Açılan sayfada bu düğmeye tekrar bas.')+`<button class="btn pri big w" data-a2copy style="margin-top:12px">Bağlantıyı kopyala</button>`
  :isIOS?st(1,'Safari’de alttaki <b>Paylaş</b> düğmesine dokun <span style="font-size:18px">⬆︎</span> <small>(yeni iPhone’larda önce <b>•••</b>)</small>')+st(2,'Listeden <b>Ana Ekrana Ekle</b>’yi seç.')+st(3,'<b>Web Uygulaması Olarak Aç</b> açık kalsın, <b>Ekle</b>’ye dokun.')+st(4,'Kare’yi artık ana ekrandaki simgeden aç: tam ekran çalışır, bildirim de alırsın.')
  :and?st(1,'Chrome’da sağ üstteki <b>⋮</b> menüsüne dokun.')+st(2,'<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>’yi seç.')+st(3,'<b>Ekle / Yükle</b>’ye dokun, Kare ana ekranında belirir.')
  :st(1,'Adres çubuğunun sağındaki <b>yükle</b> simgesine (⊕) tıkla.')+st(2,'<b>Yükle</b>’ye tıkla; Kare kendi penceresinde açılır.');
 const s=sheet('Kare’yi ana ekrana ekle',`<div style="padding:4px 18px 18px">${body}</div>`);
 s?.addEventListener?.('click',async ev=>{if(!ev.target.closest('[data-a2copy]'))return;try{await navigator.clipboard.writeText(url);toast('Bağlantı kopyalandı')}catch(_){toast(url)}})}
/* iPhone: Safari'nin menü düğmesini gösteren zıplayan ok (iOS 26+: adres kutusundaki ☰ menü; eski sürümler: alttaki Paylaş; iPad: sağ üst) */
function a2hsOk(){document.querySelector('.a2ok')?.remove();const v=+((navigator.userAgent.match(/Version\/(\d+)/)||[])[1]||0),ipad=/iPad/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));
 const yeni=v>=26,x=ipad?'calc(100% - 92px)':yeni?'24%':'50%',ust=ipad;
 const ne=yeni?'<b>☰</b> menüye dokun → <b>Paylaş</b> → <b>Ana Ekrana Ekle</b>':'<b>Paylaş ⬆︎</b> düğmesine dokun → <b>Ana Ekrana Ekle</b>';
 const o=document.createElement('div');o.className='a2ok'+(ust?' ust':'');o.innerHTML=`<div class="a2kart"><img src="icon-192.png" alt="" width="44" height="44"><div><b>Kare'yi ana ekrana ekle</b><p>${ust?'Yukarıdaki':'Aşağıdaki'} ${ne}</p><button data-a2d>Adım adım göster</button></div></div><div class="a2ok-ok" style="left:${x}"><svg viewBox="0 0 24 24" width="54" height="54"><path d="M12 3v15m0 0-6-6m6 6 6-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
 o.addEventListener('click',e=>{if(e.target.closest('[data-a2d]')){a2hs.detay=true;o.remove();return a2hs()}o.classList.add('out');setTimeout(()=>o.remove(),250)});document.body.appendChild(o);haptic?.()}
function instHTML(){if(!isIOS||standalone||ls.get('kare-inst'))return'';return `<div class="inst"><img src="apple-touch-icon.png" alt="" width="40" height="40"><div style="flex:1"><b>Kare'yi ana ekrana ekle</b>Safari'de <b style="display:inline">Paylaş</b> → <b style="display:inline">Ana Ekrana Ekle</b></div><button class="ib" data-act="instx" aria-label="Kapat">${I.x}</button></div>`}
function skelPosts(n=2){return Array.from({length:n},()=>`<div class="post"><div class="ph"><div class="sk" style="width:34px;height:34px;border-radius:50%"></div><div class="sk" style="width:140px;height:12px;border-radius:6px"></div></div><div class="sk" style="aspect-ratio:1"></div><div style="padding:12px 14px"><div class="sk" style="width:60%;height:12px;border-radius:6px"></div></div></div>`).join('')}
function greetHTML(){const hr=new Date().getHours(),g=hr<5?'İyi geceler':hr<12?'Günaydın':hr<18?'İyi günler':hr<22?'İyi akşamlar':'İyi geceler',n=String(S.me?.n||S.me?.h||'').split(' ')[0];
 const d=new Date().toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'});const nu=S.notifs?.filter?.(x=>!x.r&&x.t>(S.me?.nr||0)).length||0;
 return feedSeg()+`<div class="greet"><small>${esc(d)}</small><h2>${esc(g)}${n?`, <em>${esc(n)}</em>`:''}<i class="gsq"></i></h2></div>`+txComposer()+kcNyHTML()}
function vHome(){
 const list=feedPosts();let h='<div id="ptr" class="ptr"><i></i></div>'+greetHTML()+onboardHTML()+pushBanner()+liveStrip()+storyRow()+instHTML();
 if(S.newPill)h+=`<button class="newpill" data-act="totop">${I.fwd.replace('class="i"','class="i" style="transform:rotate(-90deg);width:16px;height:16px"')} Yeni gönderiler</button>`;
 if(!S.postsReady)return h+skelPosts(2);
 if(!list.length&&S.feedMode==='fav')return h+`<div class="empty">${I.star}<b>${favs().length?'Favorilerinden gönderi yok':'Favori listen boş'}</b>Favorilere eklediğin kişilerin gönderileri burada, en yeniden eskiye görünür.<br><button class="btn pri" style="margin-top:14px" data-act="favedit">Favorileri düzenle</button></div>`;
 if(!list.length)return h+(S.feedMode==='fl'?`<div class="empty">${I.users}<b>Takip ettiklerinden gönderi yok</b>Kişileri takip et ya da “Senin için” akışına geç.<br><button class="btn pri" style="margin-top:14px" data-act="fymode">Senin için</button></div>`:'')+suggHTML()+(S.feedMode==='fy'?`<div class="empty">${I.cam}<b>Henüz paylaşım yok</b>İlk fotoğrafı sen paylaş, arkadaşlarına uygulamanın linkini gönder.<br><button class="btn pri" style="margin-top:14px" data-act="create">Paylaş</button></div>`:'');
 const caught=list.findIndex(p=>(p.u===ME()||isFol(p.u))&&Date.now()-p.t>3*DAY),win=list.slice(0,S.feedN=Math.max(S.feedN||0,12));/* perf: render the feed in windows of 12 posts; #more grows it while scrolling */
 return h+win.map((p,i)=>(i===caught&&S.feedMode==='fy'&&i>0?`<div class="caught">${I.check}<b>Hepsini gördün</b><small>Son 3 günün tüm yeni gönderilerini gördün</small></div>`:'')+postHTML(p,{noSugg:S.feedMode==='fl'})+(i===2?suggHTML():'')).join('')+(list.length<3?suggHTML():'')+(S.olderDone&&list.length<=win.length?`<p class="empty" style="padding:30px">Hepsi bu kadar ✓</p>`:`<div id="more" class="more">${skelPosts(1)}</div>`)}
let moreIO=null;
function bindMore(){const el=$('#more');if(!el)return;moreIO&&moreIO.disconnect();moreIO=new IntersectionObserver(es=>{if(es[0].isIntersecting)loadMore()},{rootMargin:'800px'});moreIO.observe(el)}
async function loadMore(){if(S.postsReady&&feedPosts().length>(S.feedN||12)){S.feedN=(S.feedN||12)+12;return draw(true)}if(S.loadingMore||S.olderDone||!S.postsReady)return;const all=[...S.posts,...S.older];if(!all.length){S.olderDone=true;return draw(true)}S.loadingMore=true;const last=Math.min(...all.map(p=>p.pt||Infinity));
 try{const l=await S.api.morePosts(last);S.older.push(...l.filter(p=>!S.posts.some(x=>x.id===p.id)));if(l.length<30)S.olderDone=true}catch(e){console.warn(e);S.olderDone=true}S.loadingMore=false;draw(true)}

/* ---------- Hesaba özel cihaz ayarları ---------- */
const accountSettingKey=k=>`kare-account:${ME()}:${k}`;
function migrateAccountSettings(){
 const uid=ME();if(!uid)return;
 const done='kare-account-settings-v1:'+uid,owner='kare-account-settings-v1-owner';
 if(ls.get(done))return;
 if(!ls.get(owner)){
  ['kare-recent','kare-feed','kare-use','kare-limit'].forEach(k=>{const v=ls.get(k);if(v!==null)ls.set(accountSettingKey(k),v)});
  try{
   const old=Object.keys(localStorage).filter(k=>/^kare-limit-(?:x|shown)-/.test(k));
   old.forEach(k=>{const v=ls.get(k);if(v!==null)ls.set(accountSettingKey(k),v);localStorage.removeItem(k)});
   ['kare-recent','kare-feed','kare-use','kare-limit'].forEach(k=>localStorage.removeItem(k));
  }catch(e){}
  ls.set(owner,uid);
 }
 ls.set(done,'1');
}

/* ---------- explore & search ---------- */
function engagement(p){return(arr(p,'likes').length+(p.cc||0)*2+1)/Math.pow((Date.now()-p.t)/H+2,1.2)}
function vExplore(){
 const q=(cur.q||'').trim(),ql=q.toLocaleLowerCase('tr'),st=cur.st||'acc';let body;
 const searchBar=`<div class="search"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="q" type="search" placeholder="Ara" value="${esc(q)}" autocomplete="off" enterkeyhint="search"></label>${q||cur.focus?`<button class="cancel" data-act="qclear">Vazgeç</button>`:''}</div>`;
 if(q){const tabs=`<div class="stabs">${[['acc','Hesaplar'],['tag','Etiketler'],['loc','Yerler']].map(([k,t])=>`<button class="${st===k?'on':''}" data-st="${k}">${t}</button>`).join('')}</div>`;
  if(st==='acc'){const qf=fold(ql.replace(/^@/,''));const r=userSearch(ql).filter(u=>!blockedMe(u)&&!UMISS.has(u)).sort((a,b)=>(isFol(b)-isFol(a))||(fold(U(b).h).startsWith(qf)-fold(U(a).h).startsWith(qf))).slice(0,60);
   body=r.length?`<div class="ul">${r.map(u=>`<div class="srres"><button data-go="user" data-a="${esc(u)}" data-recent="u:${esc(u)}">${av(u,48)}<div class="tx"><b>${U(u).priv?'🔒 ':''}${esc(handle(u))}</b><small>${esc(U(u).n||'')}${isFol(u)?' · Takip ediliyor':mutuals(u).length?' · '+esc(handle(mutuals(u)[0]))+' takip ediyor':''}</small></div></button>${u!==ME()&&!isFol(u)&&!blocked(u)?followBtn(u,'sm'):''}</div>`).join('')}</div>`:`<div class="empty">“${esc(q)}” için hesap bulunamadı.</div>`}
  else if(st==='tag'){const counts={};allKnownPosts().filter(p=>p.pub!==false&&visiblePost(p)).forEach(p=>arr(p,'tags').forEach(t=>counts[t]=(counts[t]||0)+1));const key=ql.replace(/^#/,'');const r=Object.keys(counts).filter(t=>fold(t).includes(fold(key))).sort((a,b)=>counts[b]-counts[a]);if(key&&!r.includes(key))r.unshift(key);
   body=`<div class="ul">${r.map(t=>`<button data-hashtag="${esc(t)}" data-recent="t:${esc(t)}"><span class="hic">${I.hash}</span><div class="tx"><b>#${esc(t)}</b><small>${counts[t]?counts[t]+' gönderi':'Etiketi aç'}</small></div></button>`).join('')}</div>`}
  else{const counts={};allKnownPosts().filter(p=>p.loc&&visiblePost(p)).forEach(p=>counts[p.loc]=(counts[p.loc]||0)+1);const r=Object.keys(counts).filter(l=>fold(l).includes(fold(ql))).sort((a,b)=>counts[b]-counts[a]);
   body=r.length?`<div class="ul">${r.map(l=>`<button data-place="${esc(l)}" data-recent="l:${esc(l)}"><span class="hic">${I.place}</span><div class="tx"><b>${esc(l)}</b><small>${counts[l]} gönderi</small></div></button>`).join('')}</div>`:`<div class="empty">“${esc(q)}” için yer bulunamadı.</div>`}
  return searchBar+tabs+body}
 if(cur.focus){const rec=ls.json(accountSettingKey('kare-recent'),[]);return searchBar+(rec.length?`<div class="sechd"><b>Son aramalar</b><button data-act="recclear">Tümünü temizle</button></div><div class="ul">${rec.map(r=>{const [k,v]=[r.slice(0,1),r.slice(2)];return k==='u'&&S.users[v]?`<div><button data-go="user" data-a="${esc(v)}" style="display:flex;gap:12px;align-items:center;flex:1;text-align:left">${av(v,48)}<div class="tx"><b>${esc(handle(v))}</b><small>${esc(U(v).n||'')}</small></div></button><button class="ib" data-recdel="${esc(r)}" aria-label="Kaldır">${I.x}</button></div>`:k==='t'?`<div><button data-hashtag="${esc(v)}" style="display:flex;gap:12px;align-items:center;flex:1;text-align:left"><span class="hic">${I.hash}</span><div class="tx"><b>#${esc(v)}</b></div></button><button class="ib" data-recdel="${esc(r)}" aria-label="Kaldır">${I.x}</button></div>`:k==='l'?`<div><button data-place="${esc(v)}" style="display:flex;gap:12px;align-items:center;flex:1;text-align:left"><span class="hic">${I.place}</span><div class="tx"><b>${esc(v)}</b></div></button><button class="ib" data-recdel="${esc(r)}" aria-label="Kaldır">${I.x}</button></div>`:''}).join('')}</div>`:'<div class="empty">Son araman yok.</div>')}
 const ps=exploreRanked(allKnownPosts().filter(p=>p.pt>0&&visiblePost(p)&&p.u!==ME()&&exploreFilter(p)&&!(S.hide&&S.hide.has(p.id))));
 body=exploreChips()+(ps.length?gridHTML(ps,true)+(S.olderDone?'':`<div id="exmore" class="exmore"><i></i></div>`):`<div class="empty">${I.img}<b>${cur.cat?'Bu kategoride gönderi yok':'Keşfedilecek gönderi henüz yok'}</b>${cur.cat?'':'Yeni kişileri takip et, paylaştıkları burada görünsün.'}</div>`+(cur.cat?'':suggHTML()));
 return searchBar+body}
function gridHTML(ps,explore,ar='1:1',pins){return `<div class="grid${explore?' ex':''}${ar==='9:16'?' rl':ar==='3:4'?' tall':''}">${ps.map((p,i)=>{const big=explore&&(i%10===2||i%10===5);return `<button class="${big?'big':''}" data-go="post" data-a="${esc(p.id)}" aria-label="Gönderi">${p.media?.length?thumb(p.media[0],big?800:420,big?'1:2':ar):`<span class="gtx">${esc((p.cap||'').slice(0,110))}</span>`}${pins&&p.top?`<span class="gpin">${I.pin}</span>`:''}${p.kind==='reel'&&ar!=='9:16'?I.playS:p.media?.length>1?I.multi:''}${ar==='9:16'?`<span class="vc">${I.play.replace('class="i"','class="i" style="width:14px;height:14px"')} ${arr(p,'likes').length}</span>`:''}</button>`}).join('')}</div>`}
function tagHeader(title,sub,ic,list){return `<div class="taghd"><div class="tagbig">${list[0]?thumb(list[0].media?.[0],300):`<span>${ic}</span>`}</div><div><b>${title}</b><small>${sub}</small></div></div>`}
function vTag(){const t=cur.a,pg=S.tagPages['t:'+t];if(!pg){S.tagPages['t:'+t]={loading:1};S.api.tagPosts(t).then(l=>{S.tagPages['t:'+t]={l};if(cur.v==='tag')draw(true)}).catch(e=>{console.warn(e);S.tagPages['t:'+t]={l:allKnownPosts().filter(p=>arr(p,'tags').includes(t))};draw(true)})}
 const l=(pg?.l||[]).filter(visiblePost),top=[...l].sort((a,b)=>engagement(b)-engagement(a)),rec=[...l].sort((a,b)=>b.t-a.t),mode=cur.tm||'top';
 return tagHeader('#'+esc(t),pg?.loading?'Yükleniyor…':l.length+' gönderi',I.hash,top)+`<div class="ptabs"><button class="${mode==='top'?'on':''}" data-tm="top">En iyiler</button><button class="${mode==='rec'?'on':''}" data-tm="rec">En yeniler</button></div>`+(pg?.loading?'<div class="grid">'+'<div class="sk" style="aspect-ratio:1"></div>'.repeat(9)+'</div>':l.length?gridHTML(mode==='top'?top:rec):`<div class="empty">Bu etiketle henüz gönderi yok.</div>`)}
function vPlace(){const t=cur.a,pg=S.tagPages['l:'+t];if(!pg){S.tagPages['l:'+t]={loading:1};S.api.placePosts(t).then(l=>{S.tagPages['l:'+t]={l};if(cur.v==='place')draw(true)}).catch(e=>{S.tagPages['l:'+t]={l:allKnownPosts().filter(p=>p.loc===t)};draw(true)})}
 const l=(pg?.l||[]).filter(visiblePost).sort((a,b)=>b.t-a.t);return tagHeader(esc(t),pg?.loading?'Yükleniyor…':l.length+' gönderi',I.place,l)+(pg?.loading?'':l.length?gridHTML(l):`<div class="empty">Bu konumda gönderi yok.</div>`)}

/* ---------- reels ---------- */
function vReels(){
 const rs=S.reels.filter(p=>!p.arc&&!hidden(p.u)&&!muted(p.u)&&(S.reelMode!=='fl'||p.u===ME()||isFol(p.u))).filter(p=>p.u===ME()||!U(p.u).priv||isFol(p.u));const rsOrd=reelsRanked(rs);
 if(!rsOrd.length)return `<div class="reels" style="display:grid;place-items:center;text-align:center;color:#fff;padding:30px;position:relative">${S.reelMode==='fl'?reelTop():''}<div>${I.reel.replace('class="i"','class="i" style="width:56px;height:56px;margin:0 auto 12px;stroke-width:1.2"')}<b style="font-size:20px;display:block;margin-bottom:6px">${S.reelMode==='fl'?'Takip ettiklerinden klip yok':'Henüz klip yok'}</b><span style="color:#aaa">${S.reelMode==='fl'?'“Senin için” akışına geç ya da ilk videoyu sen paylaş.':'İlk videoyu sen paylaş.'}</span><br><button class="btn pri" style="margin-top:14px" data-act="newreel">Klip paylaş</button></div></div>`;
 return `<div class="reels" id="reels">${rsOrd.map(p=>{const L=arr(p,'likes').includes(ME()),v=(p.media||[]).find(m=>m.type==='video');if(!v||!okUrl(v.url))return'';
  return `<section class="reel" data-id="${esc(p.id)}"><video data-rv src="${esc(tf(v.url,'c_limit,w_1080,q_auto,vc_auto'))}" ${poster(v.url)?`poster="${esc(poster(v.url))}"`:''} playsinline ${S.rauto?'':'loop'} muted preload="metadata"></video>
  <div class="mute-ind"><span>${I.mute}</span></div><div class="pop"><svg viewBox="0 0 24 24">${HP}</svg></div><div class="rprog"><i></i></div>
  ${reelTop()}
  <div class="rside"><button class="ib ${L?'liked':''}" data-like aria-label="Beğen">${I.heart}</button><span>${p.hl&&p.u!==ME()?'':nf(arr(p,'likes').length)}</span>${p.nc?'':`<button class="ib" data-cm aria-label="Yorumlar">${I.cm}</button><span>${nf(p.cc||0)}</span>`}${p.u===ME()||!U(p.u).priv?`<button class="ib rpb ${reposted(p.id)?'on':''}" data-act="repost" aria-label="Yeniden paylaş">${I.repost}</button>`:''}<button class="ib" data-act="sharepost" aria-label="Gönder">${I.send}</button><button class="ib ${S.saved[p.id]?'saved':''}" data-save aria-label="Kaydet">${I.save}</button><button class="ib" data-act="pmenu" aria-label="Seçenekler">${I.dots}</button><span class="rdisc">${av(p.u,30,'no')}</span></div>
  <div class="rbot"><div class="u"><button data-go="user" data-a="${esc(p.u)}" style="display:flex;align-items:center;gap:8px;color:#fff">${av(p.u,32,'no')}<b>${esc(handle(p.u))}</b></button>${p.u!==ME()&&!isFol(p.u)&&!pending(p.u)?`<button class="btn" data-follow="${esc(p.u)}">Takip et</button>`:''}</div>${rmxTag(p)}${p.cap?`<p class="rcap" data-act="rcap">${rich(p.cap)}</p>`:''}<small class="mtag" data-audio="${esc(p.id)}">${I.note.replace('class="i"','class="i" style="width:13px;height:13px"')} <span class="marq" data-audio="${esc(p.id)}"><span>${p.mu?esc(p.mu.n)+(p.mu.ar?' · '+esc(p.mu.ar):''):esc(handle(p.u))+' · Orijinal ses'}</span></span></small></div><div class="rseek"><span class="rtime"></span></div></section>`}).join('')}</div>`}

/* ---------- notifications ---------- */
const NT={wave:'sana el salladı 👋',remix:'klibini remixledi 🎬',join:'davetinle Kare\'ye katıldı 🎉',like:'gönderini beğendi.',comment:'yorum yaptı:',reply:'yorumuna yanıt verdi:',clike:'yorumunu beğendi.',follow:'seni takip etmeye başladı.',req:'seni takip etmek istiyor.',acc:'takip isteğini kabul etti.',mention:'senden bahsetti:',tag:'seni bir gönderide etiketledi.',slike:'hikâyeni beğendi.',repost:'gönderini yeniden paylaştı.',collab:'seni bir gönderide ortak çalışan olmaya davet etti.',coacc:'ortak gönderi davetini kabul etti.',smention:'hikâyesinde senden bahsetti.',ans:'hikâyendeki sorunu yanıtladı:'};
const NTP={like:'gönderini beğendi.',clike:'yorumunu beğendi.',slike:'hikâyeni beğendi.',repost:'gönderini yeniden paylaştı.',collab:'seni bir gönderide ortak çalışan olmaya davet etti.',coacc:'ortak gönderi davetini kabul etti.',follow:'seni takip etmeye başladı.'};
function groupNotifs(list){const out=[],map={};for(const n of list){const g=['like','clike','slike','follow'].includes(n.k)?n.k+'|'+(n.p||'')+'|'+(Date.now()-n.t<DAY?'d':Date.now()-n.t<7*DAY?'w':'m'):null;if(g&&map[g]){if(!map[g].us.includes(n.from))map[g].us.push(n.from);continue}const e={...n,us:[n.from]};if(g)map[g]=e;out.push(e)}return out}
function vNotif(){const seen0=S.nprev??(+ls.get('kare-nseen')||0);ls.set('kare-nseen',Date.now());const raw=S.notifs.filter(x=>S.users[x.from]&&!hidden(x.from)&&x.k!=='req'),rq=requests(),n=groupNotifs(raw);
 const head=rq.length?`<button class="reqrow" data-go="reqs"><span class="stack2">${rq.slice(0,2).map(u=>av(u,36,'no')).join('')}</span><div class="tx" style="flex:1"><b>Takip istekleri</b><small style="color:var(--mute);display:block">${esc(handle(rq[0]))}${rq.length>1?' + '+(rq.length-1)+' kişi':''}</small></div><i class="dot"></i>${I.fwd}</button>`:'';
 if(!n.length)return head+`<div class="empty">${I.heart}<b>Henüz bildirim yok</b>Biri gönderini beğendiğinde, yorum yaptığında ya da seni takip ettiğinde burada görünür.</div>`;
 const row=x=>{const us=x.us.filter(u=>S.users[u]),who=`<b>${esc(handle(us[0]))}</b>${us.length===2?` ve <b>${esc(handle(us[1]))}</b>`:us.length>2?`, <b>${esc(handle(us[1]))}</b> ve diğer ${us.length-2} kişi`:''}`;
  const right=x.k==='follow'||x.k==='acc'||x.k==='join'||x.k==='wave'?(us.length===1?followBtn(us[0]):''):x.p&&okUrl(x.th)?`<button data-go="post" data-a="${esc(x.p)}" aria-label="Gönderi"><img class="th" src="${esc(x.th)}" alt="" loading="lazy" decoding="async"></button>`:x.p?`<button class="btn" data-go="post" data-a="${esc(x.p)}">Gör</button>`:'';
  return `<div class="nrow${x.t>seen0?' new':''}"><button data-go="user" data-a="${esc(us[0])}">${us.length>1?`<span class="stack2">${av(us[0],34,'no')}${av(us[1],34,'no')}</span>`:av(us[0],44)}</button><div class="tx" ${x.p?`data-go="post" data-a="${esc(x.p)}"`:`data-go="user" data-a="${esc(us[0])}"`}>${who} ${NT[x.k]||''} ${x.x?`<span>${esc(String(x.x).slice(0,80))}</span>`:''} <span class="mute">${ago(x.t)}</span></div>${right}</div>`};
 const secs=[['Bugün',0,DAY],['Bu hafta',DAY,7*DAY],['Bu ay',7*DAY,30*DAY],['Daha önce',30*DAY,1e15]];
 return head+secs.map(([t,a,b])=>{const l=n.filter(x=>Date.now()-x.t>=a&&Date.now()-x.t<b);return l.length?`<p class="sec">${t}</p><div class="ul">${l.map(row).join('')}</div>`:''}).join('')+(rq.length?'':'')+suggHTML()}
function vReqs(){const rq=requests();return rq.length?`<div class="ul">${rq.map(u=>`<div><button data-go="user" data-a="${esc(u)}">${av(u,48,'no')}</button><div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}</small></div><button class="btn pri" data-acc="${esc(u)}">Onayla</button><button class="btn" data-rej="${esc(u)}">Sil</button></div>`).join('')}</div>`:'<div class="empty"><b>Bekleyen istek yok</b></div>'}

/* ---------- profile ---------- */
function taggedFor(uid){const known=allKnownPosts().concat(Object.values(S.single).filter(x=>x&&!x.gone)).filter((p,i,a)=>a.findIndex(y=>y.id===p.id)===i);let l=known.filter(p=>arr(p,'pu').includes(uid)&&visiblePost(p));
 if(uid===ME())for(const n of S.notifs)if(n.k==='tag'&&n.p&&!(n.p in S.single)&&!known.some(p=>p.id===n.p)){S.single[n.p]=null;S.api.getPost(n.p).then(x=>{S.single[n.p]=x||{gone:1};draw(true)}).catch(()=>{})}
 return l.sort((a,b)=>b.t-a.t)}
function vProfile(uid){if(uid&&uid!==ME())userFresh(uid,30000);
 if(!USERS_RAW[uid]&&!UMISS.has(uid)&&S.api?.getUsers&&UID_OK.test(String(uid))){userNeed(uid);return skelPosts(1)}if(!S.users[uid]||blockedMe(uid))return`<div class="empty"><b>Kullanıcı bulunamadı</b>Bu hesap kullanılamıyor.</div>`;
 const p=U(uid),mine=uid===ME(),fs=followers(uid).filter(u=>!hidden(u)),fg=following(uid).filter(u=>!hidden(u)),see=canSee(uid),st=liveStories(uid).length&&see&&!blocked(uid),hl=S.hl[uid]||[];
 const live=S.privPosts[uid],c0=live||S.cache[uid];if(see&&!S.coCache[uid]){S.coCache[uid]=[];S.api.coPosts?.(uid).then(l=>{S.coCache[uid]=l.filter(x=>x.u!==uid);if(l.length)draw(true)}).catch(()=>{})}const c=c0?[...c0,...(S.coCache[uid]||[]).filter(x=>!c0.some(y=>y.id===x.id))]:c0;
 if(see&&!c&&!blocked(uid))loadUser(uid);else if(see&&!S.hl[uid])loadHl(uid);
 const vis=(c||[]).filter(x=>!x.arc).sort((a,b)=>(b.top||0)-(a.top||0)||b.t-a.t),posts=vis.filter(x=>x.kind!=='reel'&&x.media?.length),reels=vis.filter(x=>x.kind==='reel'),txs=vis.filter(x=>x.kind!=='reel'&&!x.media?.length);
 if(mine&&ptab==='saved')Object.keys(S.saved).forEach(id=>needPost(id,'me'));const svd=allKnownPosts().concat(Object.values(S.single).filter(Boolean)).filter((x,i,a)=>S.saved[x.id]&&!x.gone&&a.findIndex(y=>y.id===x.id)===i).sort((a,b)=>(S.saved[b.id].t||0)-(S.saved[a.id].t||0));
 const mu=mine?[]:mutuals(uid),lk=okLink(p.link);
 const top=`<div class="prof"><div class="pr1"><button ${st?`data-story="${esc(uid)}"`:mine?'data-act="addstory"':`data-avz="${esc(uid)}"`} data-avlp="${esc(uid)}" aria-label="${st?'Hikâye':'Profil fotoğrafı'}" style="position:relative">${av(uid,86,st?undefined:'no')}${mine?`<span class="plus" ${st?'data-act="addstory"':''} style="width:26px;height:26px">+</span>`:''}${(mine||canSeeNote(uid))&&noteOf(uid)?`<span class="nbub pnb" data-pnb="${esc(uid)}">${esc(noteOf(uid).x)}</span>`:''}</button><div class="pr1r"><b class="pname">${esc(p.n||p.h)}${vfB(uid)}</b>${e100B(uid)}<div class="nums"><div><b>${see&&c?nf(vis.length):'–'}</b><span>gönderi</span></div><button data-act="fs" data-u="${esc(uid)}"><b>${nf(fs.length)}</b><span>takipçi</span></button><button data-act="fg" data-u="${esc(uid)}"><b>${nf(fg.length)}</b><span>takip</span></button></div></div></div>
 <div class="bio">${p.cat?`<span class="mute">${esc(p.cat)}</span>`:''}${mine&&!p.bio?'<button class="mute" data-act="edit">Biyografi ekle</button>':rich(p.bio||'')}${lk?(()=>{const ls2=userLinks(p);return ls2.length>1?`<button class="blink" data-links="${esc(uid)}">${I.link.replace('class="i"','class="i" style="width:14px;height:14px"')} ${esc(lk.replace(/^https:\/\/(www\.)?/,'').slice(0,32))} ve ${ls2.length-1} diğer</button>`:`<a class="blink" href="${esc(lk)}" target="_blank" rel="noopener nofollow">${I.link.replace('class="i"','class="i" style="width:14px;height:14px"')} ${esc(lk.replace(/^https:\/\/(www\.)?/,'').slice(0,40))}</a>`})():''}</div>
 ${mu.length?`<button class="mutual" data-act="fs" data-u="${esc(uid)}"><span class="stack2">${mu.slice(0,2).map(u=>av(u,20,'no')).join('')}</span><span><b>${esc(handle(mu[0]))}</b>${mu.length>1?` ve diğer ${mu.length-1} kişi`:''} takip ediyor</span></button>`:''}
 ${!mine&&followsMe(uid)?'<p class="mute small" style="margin:6px 0 0">Seni takip ediyor</p>':''}
 <div class="pbtn">${mine?`<button class="btn" data-act="edit">Profili düzenle</button><button class="btn" data-act="shareprof">Profili paylaş</button><button class="btn ico" data-act="qr" aria-label="QR kod">${I.qr}</button>`:blocked(uid)?`<button class="btn pri" data-unblock="${esc(uid)}">Engeli kaldır</button>`:`${see&&liveRoomFor(uid)?`<button class="btn pri" data-live-view="${esc(liveRoomFor(uid).id)}">🔴 Canlı yayına katıl</button>`:'' }${followBtn(uid)}<button class="btn" data-go="chat" data-a="${esc(cidOf(uid))}">Mesaj</button><button class="btn ico" data-act="similar" data-u="${esc(uid)}" aria-label="Benzer hesaplar">${I.users}</button>`}</div></div>`;
 if(blocked(uid))return top+`<div class="lock">${I.ban}<b>Bu hesabı engelledin</b>Gönderilerini görmek için engeli kaldır.</div>`;
 if(!see)return top+`<div class="lock">${I.lock}<b>Bu hesap gizli</b>Fotoğraf ve videolarını görmek için takip et.</div>`;
 if(S.colSel&&!colNames().includes(S.colSel))S.colSel=null;
 const shown=ptab==='tx'?txs:ptab==='reels'?reels:ptab==='saved'&&mine?svd.filter(x=>!S.colSel||S.saved[x.id]?.c===S.colSel):ptab==='rp'?repostsFor(uid):ptab==='tagged'?taggedFor(uid):posts;
 const empty={grid:mine?`${I.cam}<b>Paylaşımlarını burada gör</b>İlk fotoğrafını ya da videonu paylaş.<br><button class="btn pri" style="margin-top:14px" data-act="create">Paylaş</button>`:`${I.cam}<b>Henüz gönderi yok</b>`,reels:`${I.reel}<b>Klip yok</b>`,saved:`${I.save}<b>Kaydedilenler</b>Kaydettiğin gönderiler burada, sadece sana görünür.`,rp:`${I.repost}<b>${mine?'Yeniden paylaştıkların':'Yeniden paylaşım yok'}</b>${mine?'Bir gönderideki ↻ simgesine dokunarak takipçilerinle paylaşabilirsin.':''}`,tx:`${TXI}<b>${mine?'Yazıların':'Henüz yazı yok'}</b>${mine?'Ana sayfadaki “Ne düşünüyorsun?” kutusundan yazı paylaşabilirsin.':''}`,tagged:`${I.tag}<b>${mine?'Etiketlendiğin fotoğraflar':'Etiketlendiği fotoğraf yok'}</b>${mine?'Birisi seni etiketlediğinde burada görünür.':''}`};
 return top+`<div class="hl">${mine?`<button data-act="newhl"><div class="c"><div>${I.plus}</div></div><span>Yeni</span></button>`:''}${hl.map(h=>`<button data-hl="${esc(h.id)}" data-u="${esc(uid)}"><div class="c">${thumb(h.cover||h.items?.[0],200)}</div><span>${esc(h.title)}</span></button>`).join('')}</div>
 <div class="ptabs sticky"><button class="${ptab==='grid'?'on':''}" data-pt="grid" aria-label="Gönderiler">${I.grid}</button><button class="${ptab==='reels'?'on':''}" data-pt="reels" aria-label="Klipler">${I.reel}</button><button class="${ptab==='tx'?'on':''}" data-pt="tx" aria-label="Yazılar">${TXI}</button>${mine?`<button class="${ptab==='saved'?'on':''}" data-pt="saved" aria-label="Kaydedilenler">${I.save}</button>`:''}<button class="${ptab==='rp'?'on':''}" data-pt="rp" aria-label="Yeniden paylaşılanlar">${I.repost}</button><button class="${ptab==='tagged'?'on':''}" data-pt="tagged" aria-label="Etiketlenenler">${I.tag}</button></div>
 ${!c&&ptab!=='saved'?'<div class="grid tall">'+'<div class="sk" style="aspect-ratio:3/4"></div>'.repeat(9)+'</div>':shown.length?ptab==='tx'?'<div class="txlist">'+shown.map(x=>postHTML(x,{noSugg:1})).join('')+'</div>':(ptab==='saved'&&mine?colChips():'')+gridHTML(shown,false,ptab==='reels'?'9:16':'3:4',ptab==='grid'):`<div class="empty">${empty[ptab]||empty.grid}</div>`}`}
async function loadUser(uid){if(S.loading?.[uid])return;(S.loading||(S.loading={}))[uid]=1;try{S.cache[uid]=await S.api.userPosts(uid)}catch(e){S.cache[uid]=[];console.warn(e)}await loadHl(uid,true);delete S.loading[uid];draw(true)}
async function loadHl(uid,quiet){if(S.hlLoading?.[uid])return;(S.hlLoading||(S.hlLoading={}))[uid]=1;try{S.hl[uid]=(await S.api.highlights(uid)).sort((a,b)=>(a.t||0)-(b.t||0))}catch(e){S.hl[uid]=[]}delete S.hlLoading[uid];if(!quiet)draw(true)}
const findP=id=>allKnownPosts().find(x=>x.id===id)||(S.single[id]&&!S.single[id].gone?S.single[id]:null)||Object.values(S.cache).flat().find(x=>x.id===id)||Object.values(S.tagPages).flatMap(x=>x.l||[]).find(x=>x.id===id);
function vPost(){const p=findP(cur.a);if(!p){if(!(cur.a in S.single)){S.single[cur.a]=null;S.api.getPost(cur.a).then(x=>{S.single[cur.a]=x||{gone:1};if(cur.v==='post')draw(true)}).catch(()=>{S.single[cur.a]={gone:1};draw(true)})}return skelPosts(1)}
 if(p.gone||hidden(p.u)||!canSee(p.u)||(p.arc&&p.u!==ME()))return'<div class="empty"><b>Bu gönderi kullanılamıyor</b>Silinmiş ya da gizli bir hesaba ait olabilir.</div>';
 const more=(S.privPosts[p.u]||S.cache[p.u]||allKnownPosts().filter(x=>x.u===p.u)).filter(x=>x.id!==p.id&&!x.arc).slice(0,9);
 return postHTML(p,{noSugg:true})+(more.length?`<p class="sec">${esc(handle(p.u))} kullanıcısından daha fazlası</p>${gridHTML(more)}`:'')}
function vPeople(){const a=cur.a;if(a.sugg)return vSugg();const q=(a.q||'').toLocaleLowerCase('tr');const l=a.l.filter(u=>S.users[u]&&!hidden(u)&&(!q||fold((U(u).h||'')+' '+(U(u).n||'')).includes(fold(q))));
 return `${a.l.length>6?`<div class="search" style="position:static"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="pq" type="search" placeholder="Ara" value="${esc(a.q||'')}" autocomplete="off"></label></div>`:''}`+(l.length?`<div class="ul">${l.map(u=>`<div><button data-go="user" data-a="${esc(u)}">${av(u,48)}</button><div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}</small></div>${a.own&&S.me.priv?`<button class="btn" data-rmf="${esc(u)}">Çıkar</button>`:u!==ME()?followBtn(u):''}</div>`).join('')}</div>`:'<div class="empty">Kimse yok.</div>')}
function vSugg(){const s=Object.keys(S.users).filter(u=>u!==ME()&&!isFol(u)&&!pending(u)&&!hidden(u)).sort((a,b)=>(mutuals(b).length-mutuals(a).length)||((USERS_RAW[b]?.t||0)-(USERS_RAW[a]?.t||0)));
 return s.length?`<div class="ul">${s.map(u=>{const mu=mutuals(u);return `<div><button data-go="user" data-a="${esc(u)}">${av(u,48)}</button><div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}${mu.length?' · '+esc(handle(mu[0]))+' takip ediyor':followsMe(u)?' · Seni takip ediyor':''}</small></div>${followBtn(u)}</div>`}).join('')}</div>`:'<div class="empty">Şu an öneri yok.</div>'}

/* ---------- settings ---------- */
const srow=(ic,t,attrs,right='')=>`<button class="srow" ${attrs}><span class="sic">${ic}</span><span class="st1">${t}</span>${right}<span class="chev">${I.fwd}</span></button>`;
const tgl=(on,attr)=>`<button class="tgl${on?' on':''}" ${attr} role="switch" aria-checked="${on}"><i></i></button>`;
function vSettings(){const th=ls.get('kare-theme')||'';const mine=S.privPosts[ME()]||[];
 return `<div class="sgroup"><p class="sgt">Hesabın</p>${srow(av(ME(),28,'no'),'Profili düzenle','data-act="edit"',`<span class="sval">${esc(S.me?.h||'')}</span>`)}${srow(I.key,'Şifre','data-act="pwreset"','<span class="sval">Sıfırlama bağlantısı</span>')}</div>
 <div class="sgroup"><p class="sgt">Kare'yi nasıl kullanıyorsun</p>${srow(I.save,'Kaydedilenler','data-act="gosaved"')}${srow(I.arch,'Arşiv','data-go="archive" data-a="posts"')+srow(I.lock,'Zaman kapsülleri','data-act="capsule"')+srow(I.star,'İstatistikler','data-act="insights"')}${srow(I.heart,'Beğendiklerin','data-go="liked"')}${srow(I.clock,'Zaman yönetimi','data-act="timemgmt"',`<span class="sval">${fmtMin(usage()[todayKey()]||0)}</span>`)}</div>
 <div class="sgroup"><p class="sgt">İçeriğini kimler görebilir</p>${srow(I.lock,'Hesap gizliliği','data-go="privacy"',`<span class="sval">${S.me?.priv?'Gizli':'Herkese açık'}</span>`)}${srow(I.star,'Yakın Arkadaşlar','data-go="cf"',`<span class="sval">${S.cf.length}</span>`)}${srow(I.reply,'Hızlı yanıtlar','data-act="qrset"',`<span class="sval">${qrList().length}</span>`)}${srow(I.ban,'Engellenenler','data-go="blocked"',`<span class="sval">${arr(S.me,'blk').length}</span>`)}</div>
 <div class="sgroup"><p class="sgt">Başkaları seninle nasıl etkileşim kurabilir</p>${srow(I.bellOff,'Sessize alınan hesaplar','data-go="mutedv"',`<span class="sval">${arr(S.me,'mut').length}</span>`)}${srow(I.eyeoff,'Gizli kelimeler','data-go="hw"',`<span class="sval">${arr(S.me,'hw').length}</span>`)}<div class="srow"><span class="sic">${I.clock}</span><span class="st1">Etkinlik durumu<small>Kapalıysa ne zaman aktif olduğunu kimse görmez, sen de başkalarınınkini göremezsin.</small></span>${tgl(S.me?.as!==false,'data-act="tgas"')}</div></div>
 <div class="sgroup"><p class="sgt">Uygulama</p>${srow(I.moon,'Görünüm','data-act="theme"',`<span class="sval">${th==='light'?'Açık':th==='dark'?'Koyu':'Sistem'}</span>`)}${srow(I.qr,'QR kod','data-act="qr"')}${inviteRow()}${srow(I.link,'Uygulama bağlantısını kopyala','data-act="sharelink"')}${pushRow()}${isAdminMe()?srow(I.lock||I.info,'Moderasyon paneli','data-go="admin"',`<span class="sval">${ADM.open||''}</span>`):''}${srow(I.info,'Hakkında','data-go="about"')}${srow(I.doc||I.info,'Kullanım Koşulları','data-ext="https://modafebric.github.io/kare/kosullar.html"')}${srow(I.lock||I.info,'Gizlilik Politikası','data-ext="https://modafebric.github.io/kare/gizlilik.html"')}</div>
 <div class="sgroup"><button class="srow red" data-act="logout"><span class="sic">${I.out}</span><span class="st1">Çıkış yap</span></button><button class="srow red" data-act="delacct"><span class="sic">${I.trash}</span><span class="st1">Hesabı sil</span></button></div>`}
function vPrivacy(){return `<div class="sgroup"><div class="srow"><span class="sic">${I.lock}</span><span class="st1">Gizli hesap<small>Hesabın gizliyken sadece onayladığın kişiler fotoğraf ve videolarını görebilir. Profil fotoğrafın, adın ve biyografin herkese açık kalır.</small></span>${tgl(S.me?.priv,'data-act="tgpriv"')}</div></div>${S.me?.priv&&requests().length?srow(I.users,'Takip istekleri','data-go="reqs"',`<span class="sval">${requests().length}</span>`):''}`}
function vCF(){const q=(cur.q2||'').toLocaleLowerCase('tr');const others=[...new Set([...S.cf,...following(ME()),...followers(ME()),...(q?userSearch(q):[])])].filter(u=>u!==ME()&&!hidden(u)&&S.users[u]).sort((a,b)=>S.cf.includes(b)-S.cf.includes(a)||(isFol(b)-isFol(a)));const l=others.filter(u=>!q||(U(u).h+' '+(U(u).n||'')).toLocaleLowerCase('tr').includes(q));
 return `<div class="note">Yakın arkadaşlarına özel paylaştığın hikâyeleri sadece bu listedekiler görür. Listede olduklarını bilmezler. <b>${S.cf.length} kişi</b></div><div class="search" style="position:static"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="cfq" type="search" placeholder="Ara" value="${esc(cur.q2||'')}" autocomplete="off"></label></div><div class="ul">${l.map(u=>`<button data-cft="${esc(u)}">${av(u,48,'no')}<div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}</small></div><span class="chk${S.cf.includes(u)?' on g':''}">${I.check}</span></button>`).join('')||'<div class="empty">Henüz başka kullanıcı yok.</div>'}</div>`}
function vBlocked(){const l=arr(S.me,'blk').filter(u=>S.users[u]);return l.length?`<div class="note">Engellediğin kişiler seni bulamaz, sana mesaj ya da yorum gönderemez. Engellendiklerine dair bildirim almazlar.</div><div class="ul">${l.map(u=>`<div>${av(u,48,'no')}<div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}</small></div><button class="btn" data-unblock="${esc(u)}">Engeli kaldır</button></div>`).join('')}</div>`:`<div class="empty">${I.ban}<b>Engellenen kimse yok</b></div>`}
function vMuted(){const l=arr(S.me,'mut').filter(u=>S.users[u]);return l.length?`<div class="note">Sessize aldığın kişilerin gönderi ve hikâyeleri akışında görünmez. Bunu bilmezler.</div><div class="ul">${l.map(u=>`<div>${av(u,48,'no')}<div class="tx"><b>${esc(handle(u))}</b></div><button class="btn" data-unmute="${esc(u)}">Sesi aç</button></div>`).join('')}</div>`:`<div class="empty">${I.bellOff}<b>Sessize alınan kimse yok</b>Bir profilin ⋯ menüsünden sessize alabilirsin.</div>`}
function vHW(){const l=arr(S.me,'hw');return `<div class="note">Bu kelimeleri içeren yorumlar ve mesaj istekleri sana gösterilmez.</div><form id="hwf" class="edbar" style="padding:0 16px"><input id="hwi" maxlength="30" placeholder="Kelime ya da ifade ekle"><button class="btn pri">Ekle</button></form><div class="chips">${l.map(w=>`<span class="chip">${esc(w)}<button data-hwdel="${esc(w)}" aria-label="Kaldır">${I.x}</button></span>`).join('')||'<p class="mute" style="padding:0 16px">Henüz kelime eklemedin.</p>'}</div>`}
function vArchive(){const t=cur.a||'posts';const mine=(S.privPosts[ME()]||[]).filter(p=>p.arc).sort((a,b)=>b.t-a.t),st=S.stories.filter(s=>s.u===ME()).sort((a,b)=>b.t-a.t);
 return `<div class="ptabs"><button class="${t==='posts'?'on':''}" data-arct="posts">Gönderiler</button><button class="${t==='stories'?'on':''}" data-arct="stories">Hikâyeler</button></div>`+
 (t==='posts'?(mine.length?`<div class="note">Arşivlediğin gönderileri sadece sen görürsün. Gönderinin ⋯ menüsünden “Profilde göster” ile geri alabilirsin.</div>${gridHTML(mine)}`:`<div class="empty">${I.arch}<b>Arşiv boş</b>Bir gönderinin ⋯ menüsünden “Arşivle”yi seçersen burada saklanır.</div>`)
 :(st.length?`<div class="pick" style="padding:2px">${st.map(x=>`<button data-sarc="${esc(x.id)}">${thumb(x,300,'9:16')}<span class="pdate">${new Date(x.t).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</span></button>`).join('')}</div>`:`<div class="empty">${I.clock}<b>Hikâye arşivin boş</b>Paylaştığın hikâyeler 24 saat sonra burada kalır.</div>`))}
function vLiked(){const l=allKnownPosts().filter(p=>arr(p,'likes').includes(ME())&&visiblePost(p)).sort((a,b)=>b.t-a.t);return l.length?gridHTML(l):`<div class="empty">${I.heart}<b>Henüz beğendiğin gönderi yok</b></div>`}
function vAbout(){return `<div class="empty" style="padding-top:40px"><img src="icon-192.png" alt="" width="84" height="84" style="border-radius:20px;margin-bottom:12px"><b>Kare</b>Sürüm 18.4<br><br><span style="font-size:13px">Fotoğraflar, videolar ve müzikler Cloudinary'de, hesap ve mesajlar Google Firebase'de saklanır. Mesajları sadece sohbetteki kişiler okuyabilir.</span></div>
 <div class="sgroup" style="margin-top:8px"><p class="sgt">Açık kaynak lisanslar</p><div style="padding:4px 16px 18px;font-size:13px;line-height:1.6;color:var(--mute)">
 Kare aşağıdaki açık kaynak yazılımları ve yazı tiplerini lisanslarına uygun olarak kullanır:<br>
 • <b>Firebase JavaScript SDK</b> — Apache Lisansı 2.0 (Google LLC)<br>
 • <b>mediabunny</b> — Mozilla Kamu Lisansı 2.0 (Vanilagy); değiştirilmemiş kaynak: <a href="lib/mediabunny.mjs" target="_blank" rel="noopener">lib/mediabunny.mjs</a>, lisans: <a href="lib/LICENSE" target="_blank" rel="noopener">lib/LICENSE</a><br>
 • <b>Sentry JavaScript SDK</b> — MIT Lisansı (Functional Software, Inc.)<br>
 • <b>Capacitor</b> (Android/iOS uygulaması) — MIT Lisansı (Ionic)<br>
 • <b>Inter, Bricolage Grotesque, Fraunces</b> yazı tipleri — SIL Open Font Lisansı 1.1 (Google Fonts)<br>
 Simgeler ve arayüz tasarımı Kare'ye aittir. Kare; Instagram, Meta, TikTok veya başka bir şirketle bağlantılı değildir.</div></div>`}

/* ---------- messages ---------- */
const cidOf=o=>[ME(),o].sort().join('_');
function chatInfo(cid){const c=S.chats.find(x=>x.id===cid);if(c)return{id:cid,c,g:!!c.g,m:arr(c,'m'),name:c.name,adm:c.adm,other:c.g?null:arr(c,'m').find(x=>x!==ME()),req:chatReq(c)};const m=String(cid).split('_');return{id:cid,c:null,g:false,m,other:m.find(x=>x!==ME())||m[0],req:false}}
const groupAv=(ci,s)=>{const o=ci.m.filter(x=>x!==ME()).slice(0,2);return o.length<2?av(o[0]||ME(),s,'no'):`<span class="gav" style="width:${s+6}px;height:${s+6}px">${av(o[0],s*.72,'no')}${av(o[1],s*.72,'no')}</span>`};
function msgPreview(l,g){const who=g&&l.from!==ME()&&l.k!=='sys'?esc(handle(l.from))+': ':l.from===ME()&&l.k!=='sys'?'Sen: ':'';const t=l.k==='img'?'📷 Fotoğraf':l.k==='video'?'🎬 Video':l.k==='voice'?'🎤 Sesli mesaj':l.k==='poll'?'📊 '+esc(String(l.x||'Anket').slice(0,36)):l.k==='post'?'Bir gönderi paylaştı':l.k==='story'?'Hikâyeye yanıt verdi':l.k==='call'?'📞 '+esc(l.x||'Arama'):esc(String(l.x||'').slice(0,40));return who+t}
function vDms(){const t=cur.a||'inbox',all=S.chats.filter(c=>c.last&&!((c.hid?.[ME()]||0)>=c.last.t)&&(c.g||S.users[arr(c,'m').find(x=>x!==ME())])&&!(!c.g&&hidden(arr(c,'m').find(x=>x!==ME())))),reqs=all.filter(c=>chatReq(c)&&!hiddenWord(c.last?.x)),inbox=all.filter(c=>!chatReq(c));
 const list=(t==='req'?reqs:inbox).sort((a,b)=>(chatPinned(b)?1:0)-(chatPinned(a)?1:0)||(b.last?.t||0)-(a.last?.t||0)),q=(cur.q3||'').toLocaleLowerCase('tr');
 const people=[...new Set([...inbox.filter(c=>!c.g).map(c=>arr(c,'m').find(x=>x!==ME())),...following(ME())])].filter(u=>S.users[u]&&!hidden(u)).sort((a,b)=>online(b)-online(a)).slice(0,20);
 const lf=S.dmf==='un'?list.filter(c=>c.last.from!==ME()&&(c.seen?.[ME()]||0)<c.last.t):S.dmf==='g'?list.filter(c=>c.g):list;
 const shown=q?lf.filter(c=>{const ci=chatInfo(c.id);return(ci.g?ci.name||'':U(ci.other).h+' '+(U(ci.other).n||'')).toLocaleLowerCase('tr').includes(q)}):lf;
 const msgResults=q.length>=2?kareOfflineSearch(q).filter(r=>{const ch=S.chats.find(x=>x.id===r.cid);return ch&&(t==='req'?chatReq(ch):!chatReq(ch))}).slice(0,12):[];
 return `<div class="search" style="position:static"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="dq" type="search" placeholder="Ara" value="${esc(cur.q3||'')}" autocomplete="off"></label></div>`+
 (msgResults.length?`<div class="koff-results"><div class="sechd"><b>Mesajlarda eşleşenler</b><small>${msgResults.length} sonuç</small></div>${msgResults.map(r=>`<button class="koff-result" data-koff-msg="${esc(r.cid)}" data-msgid="${esc(r.msg.id||'')}" data-msgtime="${r.msg.t||0}"><span class="sic">${I.search}</span><span class="tx"><b>${esc(r.name)}</b><small>${esc(String(r.msg.x||'').slice(0,100))}</small></span><small>${ago(r.msg.t)}</small></button>`).join('')}</div>`:'')+
 (t==='inbox'?notesRow(people)+reqRow()+dmChips(list):'')+
 `<div class="sechd"><b>${t==='req'?'Mesaj istekleri':'Mesajlar'}</b>${t==='req'?'<button data-dmt="inbox">Gelen kutusu</button>':`<button data-dmt="req">İstekler${reqs.length?' ('+reqs.length+')':''}</button>`}</div>`+
 (t==='req'?'<p class="note" style="margin-top:0">Takip etmediğin kişilerin mesajları burada. Sen kabul edene kadar mesajı gördüğünü bilmezler.</p>':'')+
 (q&&!shown.length&&msgResults.length?'':shown.length?`<div class="ul">${shown.map(c=>{const ci=chatInfo(c.id),l=c.last,un=l.from!==ME()&&(c.seen?.[ME()]||0)<l.t;const ty=Object.entries(c.ty||{}).some(([u,v])=>u!==ME()&&v>Date.now()-6000);
  return`<button data-go="chat" data-a="${esc(c.id)}">${ci.g?groupAv(ci,50):avOn(ci.other,56)}<div class="tx"><b style="font-weight:${un?700:500}">${esc(ci.g?ci.name||'Grup':U(ci.other).n||handle(ci.other))}</b><small style="${un?'color:var(--ink);font-weight:600':''}">${ty?'<span style="color:var(--blue)">yazıyor…</span>':chatDraft(c.id)?`<span style="color:#e11d48">Taslak:</span> ${esc(chatDraft(c.id).slice(0,40))}`:msgPreview(l,ci.g)} · ${ago(l.t)}</small></div>${chatPinned(c)?`<span class="mute">${I.pin.replace('class="i"','class="i" style="width:16px;height:16px"')}</span>`:''}${c.mu?.[ME()]?`<span class="mute">${I.bellOff.replace('class="i"','class="i" style="width:16px;height:16px"')}</span>`:''}${un?'<i class="dot"></i>':''}</button>`}).join('')}</div>`:`<div class="empty">${t==='req'?'Mesaj isteğin yok.':`${I.send}<b>Mesajların</b>Arkadaşlarına özel fotoğraf ve mesaj gönder.<br><button class="btn pri" style="margin-top:14px" data-act="newdm">Mesaj gönder</button>`}</div>`)}
let chatSub=null,chatMsgs=[],chatFor=null,tyT=0,replyTo=null;
function chatSeenNow(cid){const l=chatMsgs.at(-1),ci=chatInfo(cid);if(chatSub&&chatFor===cid&&cur.v==='chat'&&cur.a===cid&&document.visibilityState==='visible'&&l&&l.from!==ME()&&!ci.req&&(ci.c?.seen?.[ME()]||0)<l.t)S.api.seen(cid,l.t).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(chatFor)chatSeenNow(chatFor)});
function openChat(cid){if(chatFor===cid){chatSeenNow(cid);return}if(chatFor)vanishSweep(chatFor);chatSub&&chatSub();chatSub=null;chatMsgs=kareOfflineMessages(cid).slice();chatFor=cid;replyTo=null;S.chatStart=null;
 const start=()=>{chatSub=S.api.watchMsgs(cid,m=>{chatMsgs=m;kareOfflineSaveMessages(cid,m);if(cur.v==='chat'&&cur.a===cid){renderChat();chatSeenNow(cid)}},e=>{console.warn(e);chatSub=null;if(chatFor===cid){chatFor=null;setTimeout(()=>{if(cur.v==='chat'&&cur.a===cid&&!chatFor)openChat(cid)},2000)}})};
 if(S.chats.some(c=>c.id===cid))start();else S.chatStart=start}
function vChat(){const ci=chatInfo(cur.a);openChat(cur.a);const o=ci.other,blk=!ci.g&&(blocked(o)||blockedMe(o));
 const head=ci.g?`<div class="chead">${groupAv(ci,80)}<b>${esc(ci.name||'Grup')}</b><small>${ci.m.map(handle).map(esc).join(', ')}</small></div>`:`<div class="chead">${av(o,96,'no')}<b>${esc(U(o).n||handle(o))}</b><small>${esc(handle(o))} · Kare</small><small>${nf(followers(o).length)} takipçi · ${nf((S.cache[o]||S.privPosts[o]||allKnownPosts().filter(x=>x.u===o)).filter(x=>!x.arc).length)} gönderi</small>${mutuals(o).length?`<small>${esc(handle(mutuals(o)[0]))}${mutuals(o).length>1?' ve diğer '+(mutuals(o).length-1)+' kişi':''} takip ediyor</small>`:''}<button class="btn" style="margin-top:10px" data-go="user" data-a="${esc(o)}">Profili gör</button></div>`;
 const reqBar=ci.req?`<div class="reqbar"><p><b>${esc(handle(o))}</b> sana mesaj göndermek istiyor. Kabul edersen mesajları gördüğünü bilecek.</p><div><button class="btn" data-act="reqblock" style="color:var(--red)">Engelle</button><button class="btn" data-act="reqdel">Sil</button><button class="btn pri" data-act="reqacc">Kabul et</button></div></div>`:'';
 const vanBar=vanishOn(ci.c)?`<div class="vanbar">👻 Kaybolan mesaj modu açık · görülen mesajlar sohbetten çıkınca kaybolur <button data-act="vanoff">Kapat</button></div>`:'';const sendNote=!ci.g&&o&&!followsMe(o)&&!ci.c?.acc?.[o]&&(!ci.c||ci.c.by===ME())&&!blk?`<p class="note sendnote">${esc(handle(o))} seni takip etmediği için mesajın ona <b>mesaj isteği</b> olarak gidecek. Kabul edene kadar gelen kutusunun “İstekler” bölümünde bekler.</p>`:'';
 return head+sendNote+vanBar+`<div class="chat th-${esc(chatTheme(ci.c))}" id="chat">${chatBody()}</div><div class="cbar" id="cbar">${blk?'<div class="note" style="margin:0;text-align:center">Bu kişiyle mesajlaşamazsın.</div>':ci.req?reqBar:barHTML()}</div>`}
const rpText=m=>String(m.x||{img:'📷 Fotoğraf',video:'🎬 Video',voice:'🎤 Sesli mesaj',post:'Gönderi',story:'Hikâye'}[m.k]||'');
function rpHTML(){return replyTo?`<div class="rpbar"><div><b>${replyTo.from===ME()?'Kendine':esc(handle(replyTo.from))} yanıt veriyorsun</b><span>${esc(rpText(replyTo).slice(0,60))}</span></div><button type="button" class="ib" data-act="rpcancel" aria-label="Vazgeç">${I.x}</button></div>`:''}
/* update only the reply strip so the text field (and the iOS keyboard) survive */
function paintReply(){const b=$('#cbar');if(!b||!b.querySelector('#cform'))return;if(!b.querySelector('#cin')){b.innerHTML=barHTML();return}b.querySelector('.rpbar')?.remove();if(replyTo)b.insertAdjacentHTML('afterbegin',rpHTML())}
function barHTML(){const rp=rpHTML();
 return rp+(rec?`<form id="cform"><button type="button" class="ib" data-act="reccancel" aria-label="Vazgeç" style="width:38px;height:38px">${I.trash}</button><div class="rec" id="recslide"><i></i><span id="rect">0:00</span><span class="slh">‹ İptal için kaydır · bırakınca gönderilir</span></div><button type="button" class="send" data-act="recsend">Gönder</button></form>`
 :`<form id="cform"><button type="button" class="ib camb" data-act="dmcam" aria-label="Kamera">${I.cam}</button><input id="cin" placeholder="Mesaj…" autocomplete="off" maxlength="1000" enterkeyhint="send"><button type="button" class="ib" data-act="recstart" aria-label="Sesli mesaj" style="width:36px;height:36px">${I.mic}</button><button type="button" class="ib" data-act="dmimg" aria-label="Galeri" style="width:36px;height:36px">${I.img}</button><button class="send">Gönder</button></form>`)}
function chatBody(){const ci=chatInfo(cur.a),c=ci.c,hid=c?.hid?.[ME()]||0;let last=0,prev=null;const msgs=[...chatMsgs,...pendingFor(cur.a)].filter(m=>m.t>hid&&!hidden(m.from)&&!(c&&vanishHide(m,c))),lm=msgs.filter(m=>m.from===ME()).at(-1);
 const html=msgs.map((m,idx)=>{if(m.k==='call'){last=m.t;return `<div class="callmsg" data-k="${esc(m.from+'_'+m.t)}"><span class="cmi ${/Cevapsız/.test(m.x||'')?'miss':''}">${m.ct==='video'?CALLI.video:CALLI.phone}</span><div><b>${esc(m.x||'Arama')}</b><small>${new Date(m.t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</small></div><button class="btn sm" data-call="${m.ct==='video'?'video':'audio'}">Tekrar ara</button></div>`}if(m.k==='sys'){last=m.t;return `<div class="sysmsg" data-k="${esc(m.from+'_'+m.t)}">${m.from===ME()?'Sen':esc(handle(m.from))} ${esc(String(m.x||'').charAt(0).toLocaleLowerCase('tr')+String(m.x||'').slice(1))}</div>`}const gap=m.t-last>H;last=m.t;const me=m.from===ME(),next=msgs[idx+1],tail=!next||next.from!==m.from||next.t-m.t>H;let b;
  const quote=(m.rp?`<div class="quote">${m.rp.from===ME()?'Sen':esc(handle(m.rp.from))}: ${esc(String(m.rp.x||'').slice(0,60))}</div>`:'')+(m.nq?`<div class="quote">${me?'Notuna yanıt verdin':'Notuna yanıt verdi'}: ${esc(String(m.nq).slice(0,60))}</div>`:'');
  if(m.vo&&!m.local)b=voBubble(m,me,c||{m:[ME(),ci.other]});
  else if(m.local&&m.k==='voice')b=`<div class="bub vb me upl" data-mid="${esc(m.id)}">${I.play}<span class="wv"></span><span>${fmtT(num(m.dur,0,600,0))}</span></div>`;
  else if(m.local)b=`<div class="bub pic me upl" data-mid="${esc(m.id)}">${m.k==='video'?`<video src="${esc(m.url)}" muted playsinline preload="metadata"></video>`:`<img src="${esc(m.url)}" alt="" loading="lazy" decoding="async">`}${m.failed?'':`<span class="uprog"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle cx="18" cy="18" r="15" class="p" style="stroke-dashoffset:${94.2*(1-(m.prog||0))}"/></svg></span>`}</div>`;
  else if(m.k==='img'&&okUrl(m.url))b=`<div class="bub pic ${me?'me':''}" data-mid="${esc(m.id)}" data-view="${esc(m.url)}">${imgTag(m.url,600,'','','c_limit')}</div>`;
  else if(m.k==='video'&&okUrl(m.url))b=`<div class="bub pic ${me?'me':''}" data-mid="${esc(m.id)}"><video src="${esc(tf(m.url,'q_auto'))}" ${poster(m.url)?`poster="${esc(poster(m.url))}"`:''} playsinline controls preload="metadata"></video></div>`;
  else if(m.k==='voice'&&okUrl(m.url))b=`<button class="bub vb ${me?'me':''}" data-mid="${esc(m.id)}" data-play="${esc(m.url)}">${vAu.dataset.src===m.url&&!vAu.paused?I.pause:I.play}<span class="wv"></span><span>${fmtT(num(m.dur,0,600,0))}</span></button>`;
  else if(m.k==='poll')b=pollBubble(m,me);
  else if(m.k==='post'&&(()=>{const p=findP(m.p);if(!p&&!(m.p in S.single))needPost(m.p,'chat');return p?.gone||S.single[m.p]?.gone||(p&&p.u&&!visiblePost(p))})())b=`<div class="bub gonep ${me?'me':''}" data-mid="${esc(m.id)}">${I.eyeoff.replace('class="i"','class="i" style="width:16px;height:16px"')} Bu gönderi artık kullanılamıyor</div>`;
  else if(m.k==='post'){const p=findP(m.p);b=`<button class="bub card" data-mid="${esc(m.id)}" data-go="post" data-a="${esc(m.p)}"><div class="cardh">${p?av(p.u,24,'no')+'<b>'+esc(handle(p.u))+'</b>':'<b>Gönderi</b>'}</div>${p?thumb(p.media?.[0],440):'<div class="sk" style="aspect-ratio:1"></div>'}${p?.cap?`<div class="cardc">${esc(p.cap.slice(0,80))}</div>`:''}</button>`}
  else if(m.k==='story')b=`<div class="msgstory" data-mid="${esc(m.id)}">${okUrl(m.url)?`<img src="${esc(tf(m.url,'c_fill,ar_9:16,w_200'))}" alt="" loading="lazy" decoding="async">`:''}<small>${me?'Hikâyesine yanıt verdin':'Hikâyene yanıt verdi'}</small><div class="bub ${me?'me':''}">${esc(m.x)}</div></div>`;
  else b=`<div class="bub ${me?'me':''}${/^\p{Extended_Pictographic}{1,3}$/u.test(m.x||'')?' big':''}" data-mid="${esc(m.id)}">${esc(m.x)}</div>`+(m.ed?'<small class="edl">Düzenlendi</small>':'');
  if(m.pending||m.failed)b=b.replace(/class="(bub|msgstory)/,'class="$1 '+(m.failed?'fail':'pend'));if(m.failed)b+=`<button class="failtx" data-retry="${esc(m.id)}">${I.info||'!'} Gönderilemedi · Tekrar dene</button>`;
  const rx=Object.entries(m.re||{}).filter(([u,e])=>typeof e==='string'&&e.length<9).map(([,e])=>e);
  const snd=ci.g&&!me&&prev!==m.from?`<div class="snd">${esc(handle(m.from))}</div>`:'';prev=m.from;
  return (gap?`<div class="tm">${new Date(m.t).toLocaleString('tr-TR',{weekday:Date.now()-m.t>DAY?'short':undefined,hour:'2-digit',minute:'2-digit'})}</div>`:'')+snd+`<div class="msgw ${me?'me':'th'}" data-k="${esc(m.from+'_'+m.t)}">${!me&&ci.g?`<span class="mav">${tail?av(m.from,26,'no'):''}</span>`:''}<div class="mcol">${quote}${b}${rx.length?`<span class="rx">${[...new Set(rx)].map(esc).join('')}${rx.length>1?' '+rx.length:''}</span>`:''}</div></div>`}).join('');
 const others=ci.m.filter(x=>x!==ME()),seenBy=lm&&c?others.filter(o=>(c.seen?.[o]||0)>=lm.t):[];
 const typing=c&&others.filter(o=>(c.ty?.[o]||0)>Date.now()-6000);
 return html+(lm&&msgs.at(-1)?.from===ME()?`<div class="seen">${seenBy.length?(ci.g?(seenBy.length===others.length?'Herkes gördü':seenBy.map(handle).map(esc).join(', ')+' gördü'):'Görüldü '+ago(c.seen[others[0]])):lm.failed?'':lm.pending?'Gönderiliyor…':'Gönderildi'}</div>`:'')+(typing&&typing.length?`<div class="msgw th">${ci.g?`<span class="mav">${av(typing[0],26,'no')}</span>`:''}<div class="bub typing"><i></i><i></i><i></i></div></div>`:'')}
/* header, member list and vanish bar live outside #chat: a change there (made by the other person too) needs a full redraw */
const chatSig=ci=>[ci.g?ci.name||'':'',ci.m.join(),vanishOn(ci.c)].join('|');
function renderChat(){const el=$('#chat');if(!el)return;el.className='chat th-'+chatTheme(chatInfo(cur.a).c);const atBottom=innerHeight+scrollY>=document.body.scrollHeight-140,h0=document.body.scrollHeight;morph(el,chatBody());if(atBottom&&document.body.scrollHeight!==h0||atBottom&&S.toBottom){S.toBottom=0;scrollTo(0,document.body.scrollHeight)}}
setInterval(()=>{if(cur.v==='chat'&&Object.entries(S.chats.find(x=>x.id===cur.a)?.ty||{}).some(([u,v])=>u!==ME()&&v>Date.now()-9000))renderChat()},2500);

/* ===================== Sayfalar, yorumlar, oluşturma ===================== */
function sheet(title,body,o={}){const s=document.createElement('div');s.className='sheet'+(o.full?' full':'');s.innerHTML=`<div class="card">${o.full?'':'<div class="grab"></div>'}${title!==''?`<h3>${o.left||''}<span>${title}</span>${o.nx||`<button class="ib" data-x aria-label="Kapat">${I.x}</button>`}</h3>`:''}<div class="cbody" style="${o.pad===0?'padding:0':''}">${body}</div>${o.foot||''}</div>`;
 s.addEventListener('click',e=>{if(e.target===s||e.target.closest('[data-x]')){if(o.confirmClose&&!confirm2(s))return;close(s)}});
 if(!o.full)bindSwipeClose(s);document.body.appendChild(s);document.body.classList.add('noscroll');return s}
function close(s){if(s.classList.contains('out'))return;s.classList.add('out');setTimeout(()=>s.remove(),280);if(S.openC?.s===s){S.openC.un&&S.openC.un();S.openC=null}s.onclose&&s.onclose();if(!document.querySelector('.sheet:not(.out),.camwrap,.story:not(.out)'))document.body.classList.remove('noscroll')}
function confirm2(s){if(s._ok)return true;confirmSheet('Değişiklikler silinsin mi?','Şimdi çıkarsan düzenlemelerin kaybolur.','Sil',()=>{s._ok=true;close(s)});return false}
function bindSwipeClose(s){const card=s.querySelector('.card');let y0=null,dy=0;card.addEventListener('touchstart',e=>{const b=s.querySelector('.cbody');if(b&&b.scrollTop>0&&!e.target.closest('.grab,h3'))return;y0=e.touches[0].clientY;dy=0},{passive:true});
 card.addEventListener('touchmove',e=>{if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0)card.style.transform=`translateY(${dy}px)`},{passive:true});
 card.addEventListener('touchend',()=>{if(y0===null)return;card.style.transform='';if(dy>110)close(s);y0=null})}
function confirmSheet(title,text,yes,fn,danger=true){const c=sheet('',`<div style="padding:24px 20px 10px;text-align:center"><b style="font-size:18px">${title}</b><p style="color:var(--mute);margin:8px 0 0">${text}</p></div><div class="menu"><button class="${danger?'red':'blue'}" data-y>${yes}</button><button data-x>İptal</button></div>`,{pad:0});c.querySelector('[data-y]').onclick=()=>{close(c);fn()}}
function menuSheet(items){const s=sheet('',`<div class="menu">${items.map((it,i)=>it?`<button class="${it.cls||''}" data-mi="${i}">${it.ic||''}${it.t}</button>`:'').join('')}<button data-x>İptal</button></div>`,{pad:0});s.addEventListener('click',e=>{const b=e.target.closest('[data-mi]');if(!b)return;close(s);items[+b.dataset.mi].f()});return s}

/* mention / hashtag autocomplete for a textarea/input */
function bindAuto(inp,box){const run=()=>{const v=inp.value.slice(0,inp.selectionStart),m=v.match(/(^|\s)([@#])([\p{L}\p{N}._]{0,30})$/u);if(!m){box.innerHTML='';return}const [,,k,qq]=m,ql=qq.toLocaleLowerCase('tr');let items=[];
  if(k==='@')items=userSearch(ql,()=>document.activeElement?.dispatchEvent(new Event('input',{bubbles:true}))).filter(u=>u!==ME()&&!hidden(u)&&(U(u).h+' '+(U(u).n||'')).toLocaleLowerCase('tr').includes(ql)).sort((a,b)=>isFol(b)-isFol(a)).slice(0,6).map(u=>({v:'@'+U(u).h,h:`${av(u,30,'no')}<div class="tx"><b>${esc(U(u).h)}</b><small>${esc(U(u).n||'')}</small></div>`}));
  else{const c={};allKnownPosts().forEach(p=>arr(p,'tags').forEach(t=>c[t]=(c[t]||0)+1));items=Object.keys(c).filter(t=>t.startsWith(ql)).sort((a,b)=>c[b]-c[a]).slice(0,6).map(t=>({v:'#'+t,h:`<span class="hic sm">${I.hash}</span><div class="tx"><b>#${esc(t)}</b><small>${c[t]} gönderi</small></div>`}))}
  box.innerHTML=items.length?`<div class="ac">${items.map(x=>`<button type="button" data-acv="${esc(x.v)}">${x.h}</button>`).join('')}</div>`:''};
 inp.addEventListener('input',run);inp.addEventListener('click',run);
 box.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-acv]');if(!b)return;e.preventDefault();const pos=inp.selectionStart,v=inp.value,start=v.slice(0,pos).replace(/[@#][\p{L}\p{N}._]{0,30}$/u,'');inp.value=start+b.dataset.acv+' '+v.slice(pos);const np=(start+b.dataset.acv+' ').length;inp.setSelectionRange(np,np);box.innerHTML='';inp.focus()})}

/* ---------- comments ---------- */
function comments(pid){const p=findP(pid);if(p?.nc&&p.u!==ME())return toast('Yorumlar kapatıldı');
 const s=sheet('Yorumlar','<div class="empty">Yükleniyor…</div>',{foot:`<div class="qrow">${['❤️','🙌','🔥','👏','😢','😍','😮','😂'].map(e=>`<button type="button" data-cqe="${e}">${e}</button>`).join('')}<button type="button" class="emop" data-emopick="#sc" aria-label="Diğer emojiler">${I.plus}</button></div><div id="rpl"></div><div id="cac"></div><form class="addc cin" style="padding:8px 16px 10px;margin:0">${av(ME(),34,'no')}<input id="sc" placeholder="${esc(handle(p?.u||ME()))} için yorum ekle…" maxlength="500" enterkeyhint="send"><button>Paylaş</button></form>`});
 S.openC={s,pid,list:[],re:null,open:new Set()};S.openC.un=S.api.watchComments(pid,l=>{if(S.openC?.s!==s)return;S.openC.list=l;renderComments()},e=>err(e));
 const inp=s.querySelector('#sc');bindAuto(inp,s.querySelector('#cac'));
 s.addEventListener('click',e=>{const t=e.target,c=x=>t.closest(x);
  if(c('[data-cqe]')){inp.value+=c('[data-cqe]').dataset.cqe;inp.focus();return}
  if(c('[data-rep]')){const [id,u]=c('[data-rep]').dataset.rep.split('|');S.openC.re={id,u};s.querySelector('#rpl').innerHTML=`<div class="replying">${esc(handle(u))} kullanıcısına yanıt veriyorsun <button data-unrep aria-label="Vazgeç">${I.x}</button></div>`;inp.value='@'+handle(u)+' ';inp.focus();return}
  if(c('[data-unrep]')){S.openC.re=null;s.querySelector('#rpl').innerHTML='';return}
  if(c('[data-more]')){const id=c('[data-more]').dataset.more;S.openC.open.has(id)?S.openC.open.delete(id):S.openC.open.add(id);return renderComments()}
  if(c('[data-clk]')){const cm=S.openC.list.find(x=>x.id===c('[data-clk]').dataset.clk);if(!cm)return;const y=!arr(cm,'likes').includes(ME());cm.likes=y?[...arr(cm,'likes'),ME()]:arr(cm,'likes').filter(x=>x!==ME());renderComments();S.api.likeComment(pid,cm.id,y).catch(err);if(y&&cm.u!==ME())S.api.notify(cm.u,{k:'clike',p:pid,x:cm.x.slice(0,60),th:thumbOf(p)}).catch(()=>{});return}
  if(c('[data-cmenu]')){const cm=S.openC.list.find(x=>x.id===c('[data-cmenu]').dataset.cmenu);if(!cm)return;const own=cm.u===ME(),po=p?.u===ME();
   menuSheet([po&&!cm.re?{t:p.pin===cm.id?'Sabitlemeyi kaldır':'Yorumu sabitle',ic:I.pin,f:()=>S.api.updatePost(pid,{pin:p.pin===cm.id?'':cm.id}).then(()=>{p.pin=p.pin===cm.id?'':cm.id;renderComments();toast(p.pin?'Yorum sabitlendi':'Sabitleme kaldırıldı')},err)}:null,
    {t:'Kopyala',ic:I.copy,f:()=>navigator.clipboard?.writeText(cm.x).then(()=>toast('Kopyalandı'),()=>{})},
    own||po?{t:'Sil',ic:I.trash,cls:'red',f:async()=>{try{const reps=cm.re?[]:S.openC.list.filter(x=>x.re===cm.id&&(po||x.u===ME()));await S.api.delComment(pid,cm.id);for(const r of reps)await S.api.delComment(pid,r.id).catch(()=>{});toast('Yorum silindi')}catch(e){err(e)}}}:null,
    !own?{t:'Şikâyet et',ic:I.flag,cls:'red',f:()=>reportSheet('comment',pid+'/'+cm.id)}:null]);return}
  if(c('[data-go]')){close(s);const g=c('[data-go]');g.dataset.a===ME()?tab('me'):go('user',g.dataset.a);return}
  if(c('[data-mention]')){close(s);uidOfHandle(c('[data-mention]').dataset.mention).then(u=>{if(u)u===ME()?tab('me'):go('user',u);else toast('Kullanıcı bulunamadı')});return}
  if(c('[data-hashtag]')){close(s);go('tag',c('[data-hashtag]').dataset.hashtag)}});
 s.querySelector('form').onsubmit=async e=>{e.preventDefault();const x=inp.value.trim();if(!x)return;inp.value='';const re=S.openC.re;S.openC.re=null;s.querySelector('#rpl').innerHTML='';if(re)S.openC.open.add(re.id);if(!await addComment(pid,x,re)&&!inp.value)inp.value=x};
 setTimeout(()=>inp.focus(),350)}
function renderComments(){const o=S.openC;if(!o||!document.body.contains(o.s))return;const p=findP(o.pid),own=p?.u===ME();
 const rstd=arr(U(p?.u),'rst'),list=o.list.filter(c=>!hidden(c.u)&&!(own&&c.u!==ME()&&hiddenWord(c.x))&&!(rstd.includes(c.u)&&c.u!==ME()&&!own)),kids=id=>list.filter(c=>c.re===id);
 const ids=new Set(o.list.map(c=>c.id));let top=list.filter(c=>!c.re||!ids.has(c.re));/* üst yorumu silinmiş yanıtlar kaybolmasın */const srt=o.sort||'pop',score=c=>arr(c,'likes').length*3+kids(c.id).length*2;top.sort((a,b)=>(b.id===p?.pin)-(a.id===p?.pin)||(srt==='new'?b.t-a.t:(score(b)-score(a))||(b.u===ME())-(a.u===ME())||a.t-b.t));
 const row=(c,rep)=>{const L=arr(c,'likes').includes(ME()),n=arr(c,'likes').length,ks=rep?[]:kids(c.id);
  return `<div class="cr${rep?' rep':''}${own&&rstd.includes(c.u)?' rstd':''}"><button data-go="user" data-a="${esc(c.u)}">${av(c.u,rep?28:36)}</button><div class="bd">${c.id===p?.pin?`<small class="pinned">${I.pin.replace('class="i"','class="i" style="width:12px;height:12px"')} ${esc(handle(p.u))} tarafından sabitlendi</small>`:''}<p><button data-go="user" data-a="${esc(c.u)}"><b>${esc(handle(c.u))}</b></button>${c.u===p?.u?' <span class="auth">Yazar</span>':''} <span class="mute small">${ago(c.t)}</span></p><p>${rich(c.x)}</p><small>${n?`<span>${n} beğenme</span>`:''}<button data-rep="${esc(rep||c.id)}|${esc(c.u)}">Yanıtla</button><button data-cmenu="${esc(c.id)}" aria-label="Seçenekler">${I.dots.replace('class="i"','class="i" style="width:16px;height:16px"')}</button></small>
  ${ks.length?`<button class="more-r" data-more="${esc(c.id)}"><i></i>${o.open.has(c.id)?'Yanıtları gizle':`Diğer ${ks.length} yanıtı gör`}</button>`:''}</div><button class="lkc ${L?'liked':''}" data-clk="${esc(c.id)}" aria-label="Yorumu beğen">${I.heart}${n?`<span>${n}</span>`:''}</button></div>${!rep&&o.open.has(c.id)?ks.map(k=>row(k,c.id)).join(''):''}`};
 o.s.querySelector('.cbody').innerHTML=(top.length>1?`<div class="csort">${[['pop','Popüler'],['new','En yeni']].map(([k,t])=>`<button class="${srt===k?'on':''}" data-csort="${k}">${t}</button>`).join('')}</div>`:'')+(p?.cap?`<div class="cr capr">${av(p.u,36)}<div class="bd"><p><b>${esc(handle(p.u))}</b> <span class="mute small">${ago(p.t)}</span></p><p>${rich(p.cap)}</p></div></div>`:'')+
 (top.map(c=>row(c)).join('')||'<div class="empty"><b>Henüz yorum yok</b>Sohbeti başlat.</div>')}
async function addComment(pid,x,re){const p=findP(pid);if(p&&blockedMe(p.u))return toast('Bu gönderiye yorum yapamazsın');if(p?.nc)return toast('Yorumlar kapatıldı');
 try{await S.api.addComment(pid,{x:x.slice(0,500),t:Date.now(),...(re?{re:re.id}:{})});if(p&&!S.openC)p.cc=(p.cc||0)+1;
 const th=thumbOf(p),sent=new Set([ME()]);if(re&&!sent.has(re.u)){sent.add(re.u);S.api.notify(re.u,{k:'reply',p:pid,x:x.slice(0,80),th}).catch(()=>{})}
 if(p&&!sent.has(p.u)){sent.add(p.u);S.api.notify(p.u,{k:'comment',p:pid,x:x.slice(0,80),th}).catch(()=>{})}
 Promise.all(mentions(x).slice(0,20).map(uidOfHandle)).then(l=>l.filter(u=>u&&!sent.has(u)).forEach(u=>{sent.add(u);S.api.notify(u,{k:'mention',p:pid,x:x.slice(0,80),th}).catch(()=>{})}));if(!S.openC){toast('Yorumun paylaşıldı');draw(true)}return true}catch(e){err(e)}}

/* ---------- music ---------- */
function fileMusicSheet(){return new Promise(async done=>{const [f]=await pick(false,'audio/*');if(!f)return done(null);if(tooBig(f)){toast('Dosya çok büyük');return done(null)}
 const url=URL.createObjectURL(f),pv=new Audio(url);await new Promise(r=>{pv.onloadedmetadata=r;pv.onerror=r;setTimeout(r,4000)});const dur=isFinite(pv.duration)?pv.duration:30,max=Math.max(0,Math.floor(dur-15));let st=0,len=15,tm;
 const base=f.name.replace(/\.[^.]+$/,'').slice(0,60),sp=base.split(' - ');
 const s=sheet('Müzik ekle',`<div class="mhead">${I.note}<div><input id="mn" maxlength="60" value="${esc(sp[1]||base)}" aria-label="Şarkı adı" placeholder="Şarkı adı"><input id="ma" maxlength="40" value="${esc(sp[1]?sp[0]:'')}" aria-label="Sanatçı" placeholder="Sanatçı"></div></div>
 <div class="seg" style="margin-top:12px">${[15,30].map(x=>`<button data-len="${x}" class="${x===len?'on':''}">${x} sn</button>`).join('')}</div>
 <label class="fld"><span>Başlangıç: <b id="mst">0:00</b></span><input type="range" id="mr" min="0" max="${max}" value="0" step="1"${max?'':' disabled'}></label><div class="wave"><i id="mwin" style="left:0;width:${Math.min(100,len/dur*100)}%"></i></div><span class="hint">Toplam süre ${fmtT(dur)}. Kaydırarak en sevdiğin kısmı seç.</span>
 <button class="btn w" id="mpv">▶︎ Dinle</button><button class="btn pri big w" id="mok">Müziği ekle</button>`);
 const stop=()=>{pv.pause();clearTimeout(tm);const b=s.querySelector('#mpv');if(b)b.textContent='▶︎ Dinle'};let fin=false;
 const win=()=>{const w=s.querySelector('#mwin');w.style.left=(st/dur*100)+'%';w.style.width=Math.min(100,len/dur*100)+'%'};
 s.onclose=()=>{stop();if(!fin){fin=true;URL.revokeObjectURL(url);done(null)}};
 s.querySelector('#mr').oninput=e=>{st=+e.target.value;s.querySelector('#mst').textContent=fmtT(st);win();if(!pv.paused)pv.currentTime=st};
 s.addEventListener('click',e=>{const b=e.target.closest('[data-len]');if(b){len=+b.dataset.len;s.querySelectorAll('[data-len]').forEach(x=>x.classList.toggle('on',x===b));win()}});
 s.querySelector('#mpv').onclick=()=>{if(!pv.paused)return stop();pv.currentTime=st;pv.play().catch(()=>{});s.querySelector('#mpv').textContent='■ Durdur';tm=setTimeout(stop,len*1000)};
 s.querySelector('#mok').onclick=()=>{stop();fin=true;done({file:f,start:st,len,n:s.querySelector('#mn').value.trim()||'Şarkı',ar:s.querySelector('#ma').value.trim()});close(s);URL.revokeObjectURL(url)}})}
async function uploadMusic(m,onp){if(!m)return null;if(m.remote)return{url:m.remote,n:String(m.n||'').slice(0,60),ar:String(m.ar||'').slice(0,40),st:m.start||0,len:m.len||15,...(m.cv?{cv:m.cv}:{})};const r=await upload(m.file,onp);let u=r.url;if(u.includes('/upload/'))u=u.replace('/upload/',`/upload/so_${m.start},du_${m.len||30}/`).replace(/\.[a-z0-9]+$/i,'.mp3');return{url:u,n:m.n.slice(0,60),ar:(m.ar||'').slice(0,40)}}
const mrow=m=>`${I.note}<span>${m?esc(m.n)+(m.ar?' · '+esc(m.ar):''):'Müzik ekle'}</span>${m?'<b class="mute">Değiştir</b>':I.fwd}`;

/* ---------- create menu ---------- */
function createMenu(){menuSheet([{t:'Gönderi',ic:I.grid,f:newPost},{t:'Klip',ic:I.reel,f:newReel},{t:'Hikâye',ic:I.plus,f:()=>addStory()},{t:'Öne çıkan hikâye',ic:I.star,f:newHighlight},{t:'Zaman kapsülü',ic:I.lock,f:()=>capsuleHome()},{t:'Canlı yayın',ic:I.cam||I.plus,f:()=>liveStart()}])}
const visFor=(t,kind)=>S.me?.priv?{pt:0,rt:0,pub:false}:{pt:t,rt:kind==='reel'?t:0,pub:true};

/* ---------- post editor: crop → edit → share ---------- */
async function newPost(pre,draft){const files=pre||await pick(true);if(!files.length)return;if(files.length>20)toast('En fazla 20 dosya seçebilirsin, ilk 20\'si alındı');const fs=files.slice(0,20);if(fs.some(f=>tooBig(f)))return toast('Bir dosya çok büyük (en fazla 95 MB)');
 const items=[];for(const f of fs){const isV=f.type.startsWith('video/'),url=URL.createObjectURL(f);let im=null;if(!isV){try{im=await loadImage(url)}catch(e){URL.revokeObjectURL(url);toast('Bir fotoğraf açılamadı');continue}}items.push({f,isV,url,im,cs:{z:1,x:0,y:0},adj:{},fi:0})}
 if(!items.length)return;const first=items.find(x=>x.im);
 const E={items,i:0,step:0,arKey:first?(first.im.width/first.im.height<.95?'4:5':'1:1'):'4:5',tags:[],mu:null,opts:{hl:false,nc:false,alt:''}};
 if(draft?.state){const st=draft.state;E.draftId=draft.id;E.co=st.co||null;E.arKey=st.arKey||E.arKey;E.cap=st.cap;E.loc=st.loc;E.opts={...E.opts,...(st.opts||{})};E.tags=st.tags||[];(st.items||[]).forEach((x,j)=>{if(items[j])Object.assign(items[j],{cs:x.cs||items[j].cs,adj:x.adj||{},fi:x.fi||0})})}
 const arVal=()=>E.arKey==='o'?Math.min(1.91,Math.max(.8,first?first.im.width/first.im.height:1)):E.arKey==='4:5'?.8:1;
 const s=sheet('','<div id="ped"></div>',{full:true,pad:0});s.onclose=()=>items.forEach(x=>URL.revokeObjectURL(x.url));
 const R=()=>{const it=E.items[E.i],ar=arVal();const hdr=(t,nx)=>`<div class="edhd"><button class="ib" data-ed="${E.step?'prev':'close'}" aria-label="${E.step?'Geri':'Kapat'}">${E.step?I.back:I.x}</button><b>${t}</b><button class="nx" data-ed="${E.step===2?'share':'next'}">${nx}</button></div>`;
  let h='';
  if(E.step===0){h=hdr('Yeni gönderi','İleri')+`<div class="frame" id="frame" style="aspect-ratio:${ar}">${it.isV?`<video src="${it.url}" muted playsinline autoplay loop></video>`:`<img id="fimg" src="${it.url}" alt="" draggable="false">`}<div class="gridov"></div></div>
   <div class="edtools"><div class="seg sm">${[['1:1','1:1'],['4:5','4:5'],['o','Orijinal']].map(([k,t])=>`<button data-ar="${k}" class="${E.arKey===k?'on':''}">${t}</button>`).join('')}</div>${it.isV?'':`<label class="zoom">${I.crop}<input type="range" id="zm" min="1" max="3" step=".01" value="${it.cs.z}"></label>`}</div>
   <div class="strip">${E.items.map((x,j)=>`<button data-sel="${j}" class="${j===E.i?'on':''}">${x.isV?`<video src="${x.url}" muted></video>`:`<img src="${x.url}" alt="">`}<span>${j+1}</span></button>`).join('')}<button data-ed="add" class="addm" aria-label="Ekle">${I.plus}</button></div>
   ${E.items.length>1?`<div class="edtools"><button class="btn sm" data-ed="left" ${E.i?'':'disabled'}>← Sola al</button><button class="btn sm" data-ed="del" style="color:var(--red)">Kaldır</button><button class="btn sm" data-ed="right" ${E.i<E.items.length-1?'':'disabled'}>Sağa al →</button></div>`:''}
   <p class="hint" style="text-align:center">Fotoğrafı parmağınla kaydırarak konumlandır.</p>`}
  else if(E.step===1){h=hdr('Düzenle','İleri')+`<div class="frame stick" style="aspect-ratio:${ar}">${it.isV?`<video src="${it.url}" muted playsinline autoplay loop></video>`:'<canvas id="pcv"></canvas>'}</div>
   ${E.items.length>1?`<div class="dots static">${E.items.map((_,j)=>`<i class="${j===E.i?'on':''}" data-sel="${j}"></i>`).join('')}</div>`:''}
   ${it.isV?'<p class="hint" style="text-align:center;margin-top:14px">Videolarda filtre yok. Kaydırarak diğer dosyalara geçebilirsin.</p>':`<div class="seg sm" style="margin:12px 16px">${[['f','Filtre'],['a','Düzenle']].map(([k,t])=>`<button data-et="${k}" class="${(E.et||'f')===k?'on':''}">${t}</button>`).join('')}</div>
   ${(E.et||'f')==='f'?`<div class="filt" id="filts">${FILTERS.map(([n],j)=>`<button data-fi="${j}" class="${it.fi===j?'on':''}"><canvas width="76" height="${Math.round(76/ar)}"></canvas>${n}</button>`).join('')}</div>`:
   `<div class="adjs">${ADJ.map(([k,t])=>`<label><span>${t}<b id="av-${k}">${Math.round((it.adj[k]||0)*100)}</b></span><input type="range" data-adj="${k}" min="${['v','sh'].includes(k)?0:-1}" max="1" step=".02" value="${it.adj[k]||0}"></label>`).join('')}<button class="btn sm" data-ed="reset">Sıfırla</button></div>`}`}
   ${E.items.length>1?`<div class="edtools"><button class="btn sm" data-sel="${Math.max(0,E.i-1)}" ${E.i?'':'disabled'}>← Önceki</button><span class="mute">${E.i+1}/${E.items.length}</span><button class="btn sm" data-sel="${Math.min(E.items.length-1,E.i+1)}" ${E.i<E.items.length-1?'':'disabled'}>Sonraki →</button></div>`:''}`}
  else{const t0=E.items[0];h=hdr('Yeni gönderi','Paylaş')+`<div class="share1"><div class="sthumb">${t0.isV?`<video src="${t0.url}" muted></video>`:`<canvas id="tcv"></canvas>`}${E.items.length>1?I.multi:''}</div><div style="flex:1;position:relative"><textarea id="ncap" rows="5" maxlength="2200" placeholder="Açıklama yaz… #etiket ve @kişi ekleyebilirsin">${esc(E.cap||'')}</textarea><div id="nac"></div></div></div>
   <div class="slist">
    <button class="srow" data-ed="tag"><span class="sic">${I.tag}</span><span class="st1">Kişileri etiketle</span><span class="sval">${E.tags.length?E.tags.map(t=>esc(handle(t.u))).join(', '):''}</span><span class="chev">${I.fwd}</span></button>
    <button class="srow" data-ed="co"><span class="sic">${I.users}</span><span class="st1">Ortak çalışan davet et<small>Kabul ederse gönderi onun profilinde de görünür</small></span><span class="sval">${E.co?esc(handle(E.co)):''}</span><span class="chev">${I.fwd}</span></button>
    <label class="srow"><span class="sic">${I.place}</span><input id="nloc" maxlength="60" placeholder="Konum ekle" value="${esc(E.loc||'')}" list="locs"><datalist id="locs">${[...new Set(allKnownPosts().map(p=>p.loc).filter(Boolean))].slice(0,30).map(l=>`<option value="${esc(l)}">`).join('')}</datalist></label>
    <button class="srow" data-ed="music"><span class="sic">${I.note}</span><span class="st1">${E.mu?esc(E.mu.n)+(E.mu.ar?' · '+esc(E.mu.ar):''):'Müzik ekle'}</span><span class="chev">${I.fwd}</span></button>
    <div class="srow"><span class="sic">${I.plus}</span><span class="st1">Hikâyene de ekle<small>Paylaşınca gönderi hikâyende de görünsün</small></span>${tgl(!!E.opts.toStory,'data-opt="toStory"')}</div><div class="srow"><span class="sic">${I.heart}</span><span class="st1">Beğeni sayısını gizle<small>Beğeni sayısını sadece sen görürsün.</small></span>${tgl(E.opts.hl,'data-opt="hl"')}</div>
    <div class="srow"><span class="sic">${I.cm}</span><span class="st1">Yorumları kapat</span>${tgl(E.opts.nc,'data-opt="nc"')}</div>
    <label class="srow"><span class="sic">${I.eye}</span><input id="nalt" maxlength="200" placeholder="Alternatif metin (görme engelliler için açıklama)" value="${esc(E.opts.alt)}"></label>
   </div><div class="prog" style="margin:12px 16px"><i></i></div><p class="hint" id="pmsg" style="text-align:center"></p>`}
  s.querySelector('#ped').innerHTML=h;
  if(E.step===0&&!it.isV)bindCrop(s,it,ar);
  if(E.step===1&&!it.isV){paintPreview(s,it,ar);if((E.et||'f')==='f')paintFilterThumbs(s,it,ar)}
  if(E.step===2){const t0=E.items[0],tc=s.querySelector('#tcv');if(tc){const c=renderPhoto(t0.im,arVal(),t0.cs,mergeAdj(FILTERS[t0.fi][1],t0.adj),160);tc.width=c.width;tc.height=c.height;tc.getContext('2d').drawImage(c,0,0)}bindAuto(s.querySelector('#ncap'),s.querySelector('#nac'))}};
 const keep=()=>{const c=s.querySelector('#ncap');if(c)E.cap=c.value;const l=s.querySelector('#nloc');if(l)E.loc=l.value;const a=s.querySelector('#nalt');if(a)E.opts.alt=a.value};
 s.addEventListener('click',async e=>{const t=e.target,c=x=>t.closest(x);const it=E.items[E.i];
  const ed=c('[data-ed]')?.dataset.ed;keep();
  if(ed==='close')return menuSheet([{t:E.draftId?'Taslağı güncelle':'Taslak olarak kaydet',ic:I.edit,f:async()=>{await saveDraft(E);close(s)}},{t:'Sil',ic:I.trash,cls:'red',f:async()=>{if(E.draftId)await DB.del(E.draftId).then(syncDrafts,()=>{});close(s)}}]);
  if(ed==='prev'){E.step--;return R()}
  if(ed==='next'){E.step++;if(E.step===1){E.i=E.items.findIndex(x=>!x.isV);if(E.i<0)E.i=0}return R()}
  if(ed==='add'){const more=await pick(true);for(const f of more.slice(0,20-E.items.length)){const isV=f.type.startsWith('video/'),url=URL.createObjectURL(f);let im=null;if(!isV){try{im=await loadImage(url)}catch(x){URL.revokeObjectURL(url);continue}}E.items.push({f,isV,url,im,cs:{z:1,x:0,y:0},adj:{},fi:0})}return R()}
  if(ed==='left'&&E.i>0){E.tags.forEach(t=>t.i=t.i===E.i?E.i-1:t.i===E.i-1?E.i:t.i);[E.items[E.i-1],E.items[E.i]]=[E.items[E.i],E.items[E.i-1]];E.i--;return R()}
  if(ed==='right'&&E.i<E.items.length-1){E.tags.forEach(t=>t.i=t.i===E.i?E.i+1:t.i===E.i+1?E.i:t.i);[E.items[E.i+1],E.items[E.i]]=[E.items[E.i],E.items[E.i+1]];E.i++;return R()}
  if(ed==='del'){URL.revokeObjectURL(it.url);E.items.splice(E.i,1);E.tags=E.tags.filter(x=>x.i!==E.i).map(x=>({...x,i:x.i>E.i?x.i-1:x.i}));if(!E.items.length)return close(s);E.i=Math.min(E.i,E.items.length-1);return R()}
  if(ed==='reset'){it.adj={};return R()}
  if(ed==='music'){const m=await musicSheet();if(m){E.mu=m;R()}return}
  if(ed==='tag')return tagPeople(E,arVal(),R);
  if(ed==='co'){if(E.co){E.co=null;return R()}return pickUser('Ortak çalışan davet et',u=>{E.co=u;R()},[ME()])}
  if(c('[data-sel]')){E.i=+c('[data-sel]').dataset.sel;return R()}
  if(c('[data-ar]')){E.arKey=c('[data-ar]').dataset.ar;E.items.forEach(x=>x.cs={z:1,x:0,y:0});return R()}
  if(c('[data-et]')){E.et=c('[data-et]').dataset.et;return R()}
  if(c('[data-fi]')){it.fi=+c('[data-fi]').dataset.fi;s.querySelectorAll('[data-fi]').forEach(b=>b.classList.toggle('on',+b.dataset.fi===it.fi));return paintPreview(s,it,arVal())}
  if(c('[data-opt]')){const k=c('[data-opt]').dataset.opt;E.opts[k]=!E.opts[k];return R()}
  if(ed==='share'){const b=c('[data-ed]');if(b.disabled)return;b.disabled=true;const msg=s.querySelector('#pmsg'),bar=s.querySelector('.prog i');
   try{const media=[],n=E.items.length+(E.mu?1:0),ar=arVal();
    for(let j=0;j<E.items.length;j++){const x=E.items[j];msg.textContent=`Yükleniyor ${j+1}/${n}`;const onp=f=>bar.style.width=((j+f)/n*100)+'%';
     if(x.isV){const r=await upload(x.f,onp);media.push({url:r.url,type:'video'})}
     else{const cv=renderPhoto(x.im,ar,x.cs,mergeAdj(FILTERS[x.fi][1],x.adj),photoOutW(x.im,ar,x.cs)),blob=await jpegFit(cv);const r=await uploadBlob(blob,onp);media.push({url:r.url,type:'image'})}}
    if(E.mu)msg.textContent='Müzik yükleniyor…';const m=await uploadMusic(E.mu);const cap=(E.cap||'').trim().slice(0,2200),t2=Date.now();
    const arKey=E.arKey==='o'?String(Math.round(ar*100)/100):E.arKey;
    const id=await S.api.createPost({kind:'post',media,f:'',cap,loc:(E.loc||'').trim().slice(0,60),t:t2,...visFor(t2,'post'),tags:hashtags(cap),ar:arKey,pp:E.tags.slice(0,20),pu:[...new Set(E.tags.map(x=>x.u))],alt:E.opts.alt.slice(0,200),hl:E.opts.hl,nc:E.opts.nc,...(m?{mu:m}:{}),...(E.co&&!S.me?.priv?{co:E.co,coOk:false}:{})});if(E.co&&!S.me?.priv)S.api.notify(E.co,{k:'collab',p:id,th:thumbOf({media})}).catch(()=>{});
    notifyNew(cap,id,media[0],E.tags.map(x=>x.u));s._ok=true;close(s);tab('home');if(E.opts.toStory)setTimeout(()=>shareToStory({id,u:ME(),media,cap,t:t2,kind:'post'}),650);if(E.draftId)DB.del(E.draftId).then(syncDrafts,()=>{});toast('Gönderin paylaşıldı')}
   catch(er){err(er);b.disabled=false;msg.textContent=''}}});
 s.addEventListener('input',e=>{const k=e.target.dataset.adj;if(k){const it=E.items[E.i];it.adj[k]=+e.target.value;s.querySelector('#av-'+k).textContent=Math.round(it.adj[k]*100);schedPreview(s,it,arVal())}
  if(e.target.id==='zm'){const it=E.items[E.i];it.cs.z=+e.target.value;placeCrop(s,it,arVal())}});
 R()}
function placeCrop(s,it,ar){const fr=s.querySelector('#frame'),im=s.querySelector('#fimg');if(!fr||!im)return;const fw=fr.clientWidth,fh=fw/ar,ir=it.im.width/it.im.height;let w,h;if(ir>ar){h=fh;w=fh*ir}else{w=fw;h=fw/ir}w*=it.cs.z;h*=it.cs.z;const ox=w-fw,oy=h-fh;
 im.style.width=w+'px';im.style.height=h+'px';im.style.left=(-ox/2*(1+it.cs.x))+'px';im.style.top=(-oy/2*(1+it.cs.y))+'px';it._o=[ox,oy]}
function bindCrop(s,it,ar){const fr=s.querySelector('#frame');placeCrop(s,it,ar);let p0=null,pts=new Map(),d0=0,z0=1;
 fr.addEventListener('pointerdown',e=>{fr.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=it.cs.z}else p0=[e.clientX,e.clientY,it.cs.x,it.cs.y];fr.classList.add('drag')});
 fr.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);it.cs.z=Math.min(3,Math.max(1,z0*d/d0));const z=s.querySelector('#zm');if(z)z.value=it.cs.z;placeCrop(s,it,ar);return}
  if(!p0)return;const [ox,oy]=it._o||[0,0];if(ox>0)it.cs.x=Math.max(-1,Math.min(1,p0[2]-(e.clientX-p0[0])/(ox/2)));if(oy>0)it.cs.y=Math.max(-1,Math.min(1,p0[3]-(e.clientY-p0[1])/(oy/2)));placeCrop(s,it,ar)});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)p0=null;if(!pts.size)fr.classList.remove('drag')};fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up)}
let pvRaf=0;
function schedPreview(s,it,ar){cancelAnimationFrame(pvRaf);pvRaf=requestAnimationFrame(()=>paintPreview(s,it,ar))}
function paintPreview(s,it,ar){const cv=s.querySelector('#pcv');if(!cv||!it.im)return;const W=Math.min(720,Math.round(cv.parentElement.clientWidth*Math.min(2,devicePixelRatio||1)))||540;const c=renderPhoto(it.im,ar,it.cs,mergeAdj(FILTERS[it.fi][1],it.adj),W);cv.width=c.width;cv.height=c.height;cv.getContext('2d').drawImage(c,0,0)}
function paintFilterThumbs(s,it,ar){const base=renderPhoto(it.im,ar,it.cs,it.adj,76);s.querySelectorAll('#filts canvas').forEach((cv,j)=>{const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(base,0,0,cv.width,cv.height);applyAdj(x,cv.width,cv.height,FILTERS[j][1])})}
function tagPeople(E,ar,R){let i=E.items.findIndex(x=>!x.isV);if(i<0)return toast('Videolarda kişi etiketlenemez');const it=E.items[i];
 const s=sheet('Kişileri etiketle',`<p class="hint" style="text-align:center;margin:0 0 8px">Fotoğrafta kişinin olduğu yere dokun.</p><div class="frame" id="tgf" style="aspect-ratio:${ar};border-radius:10px"><canvas id="tgc"></canvas><div class="ptags show" id="tgl"></div></div><div id="tgs"></div>`,{nx:'<button class="nx" data-x>Bitti</button>'});
 const c=renderPhoto(it.im,ar,it.cs,mergeAdj(FILTERS[it.fi][1],it.adj),600),cv=s.querySelector('#tgc');cv.width=c.width;cv.height=c.height;cv.getContext('2d').drawImage(c,0,0);
 const paint=()=>{s.querySelector('#tgl').innerHTML=E.tags.filter(t=>t.i===i).map(t=>`<button class="ptag" data-untag="${esc(t.u)}" style="left:${t.x}%;top:${t.y}%">${esc(handle(t.u))} ✕</button>`).join('')};paint();
 s.querySelector('#tgf').addEventListener('click',e=>{const un=e.target.closest('[data-untag]');if(un){E.tags=E.tags.filter(t=>!(t.u===un.dataset.untag&&t.i===i));return paint()}
  const r=e.currentTarget.getBoundingClientRect(),x=Math.round((e.clientX-r.left)/r.width*100),y=Math.round((e.clientY-r.top)/r.height*100);
  pickUser('Kimi etiketlemek istiyorsun?',u=>{if(E.tags.some(t=>t.u===u&&t.i===i))return;E.tags.push({u,x,y,i});paint()})});
 s.onclose=R}
function pickUser(title,fn,exclude=[]){const s=sheet(title,`<div class="search" style="position:static;padding:0 0 8px"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="puq" type="search" placeholder="Ara" autocomplete="off"></label></div><div class="ul" id="pul" style="margin:0 -16px"></div>`);
 const paint=()=>{const q=s.querySelector('#puq').value.toLocaleLowerCase('tr');s.querySelector('#pul').innerHTML=userSearch(q,()=>paint()).filter(u=>u!==ME()&&!hidden(u)&&!exclude.includes(u)&&(U(u).h+' '+(U(u).n||'')).toLocaleLowerCase('tr').includes(q)).sort((a,b)=>isFol(b)-isFol(a)).slice(0,40).map(u=>`<button data-pu="${esc(u)}">${av(u,44,'no')}<div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}</small></div></button>`).join('')||'<div class="empty">Kimse bulunamadı.</div>'};
 paint();s.querySelector('#puq').oninput=paint;setTimeout(()=>s.querySelector('#puq').focus(),300);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-pu]');if(!b)return;close(s);fn(b.dataset.pu)})}
function notifyNew(cap,pid,m,tagged=[]){const th=m?(m.type==='video'?poster(m.url):tf(m.url,'c_fill,ar_1:1,w_120,q_auto')):'';const sent=new Set([ME()]);
 tagged.filter(u=>!sent.has(u)&&!hidden(u)).forEach(u=>{sent.add(u);S.api.notify(u,{k:'tag',p:pid,th}).catch(()=>{})});
 Promise.all(mentions(cap).slice(0,20).map(uidOfHandle)).then(l=>l.filter(u=>u&&!sent.has(u)&&!hidden(u)).forEach(u=>{sent.add(u);S.api.notify(u,{k:'mention',p:pid,x:cap.slice(0,80),th}).catch(()=>{})}))}

/* ---------- reels ---------- */
async function newReel(pre,mu0){let fs=pre?[pre]:await pick(true,'image/*,video/*');if(!fs?.length)return;
 /* tek video: kırpmalı klasik düzenleyici; birden çok klip ya da fotoğraf: çok klipli düzenleyici (p26) */
 if(fs.length>1||!mcIsVideo(fs[0]))return newReelMulti(fs,mu0);const file=fs[0];if(tooBig(file))return toast('Video çok büyük (en fazla 95 MB)');const RX=pre?rmxNow():null;const u=URL.createObjectURL(file);let mu=mu0||null;const o={hl:false,nc:false};
 const s=sheet(RX?'Remix · @'+esc(handle(RX.u)):'Yeni Klipler',`<div class="share1"><div class="sthumb tall"><video src="${u}" muted playsinline autoplay loop></video></div><div style="flex:1;position:relative"><textarea id="ncap" rows="6" maxlength="2200" placeholder="Açıklama yaz… #etiket ve @kişi ekleyebilirsin"></textarea><div id="nac"></div></div></div><div id="trimbox"></div>
 <div class="slist" style="margin:12px -16px 0"><button class="srow" data-addmu><span class="sic">${I.note}</span><span class="st1" id="mut">Müzik ekle</span><span class="chev">${I.fwd}</span></button><p class="hint" style="padding:0 16px">Müzik eklersen videonun kendi sesi kapanır.</p>
 <div class="srow"><span class="sic">${I.heart}</span><span class="st1">Beğeni sayısını gizle</span>${tgl(false,'data-ro="hl"')}</div><div class="srow"><span class="sic">${I.cm}</span><span class="st1">Yorumları kapat</span>${tgl(false,'data-ro="nc"')}</div></div>
 <div class="prog"><i></i></div><button class="btn pri big w" data-share>Paylaş</button>`);
 bindAuto(s.querySelector('#ncap'),s.querySelector('#nac'));const TR=trimUI(s.querySelector('#trimbox'),u,s.querySelector('.sthumb video'));s.onclose=()=>{TR.dispose?.();URL.revokeObjectURL(u)};if(mu)s.querySelector('#mut').textContent=mu.n+(mu.ar?' · '+mu.ar:'');
 s.addEventListener('click',async e=>{const r0=e.target.closest('[data-ro]');if(r0){const k=r0.dataset.ro;o[k]=!o[k];r0.classList.toggle('on',o[k]);return}
  if(e.target.closest('[data-addmu]')){const m=await musicSheet();if(m){mu=m;s.querySelector('#mut').textContent=m.n+(m.ar?' · '+m.ar:'')}return}
  const sh=e.target.closest('[data-share]');if(!sh||sh.disabled)return;sh.disabled=true;const bar=s.querySelector('.prog i');
  try{sh.textContent='Video yükleniyor…';const r=await upload(file,f=>{bar.style.width=f*100*(mu?.85:1)+'%';sh.textContent='Yükleniyor %'+Math.round(f*100)});if(r.type!=='video')throw new Error('video');if(mu)sh.textContent='Müzik yükleniyor…';const m=await uploadMusic(mu);const cap=s.querySelector('#ncap').value.trim().slice(0,2200),t2=Date.now();
   const vurl=trimUrl(r.url,TR);const id=await S.api.createPost({kind:'reel',media:[{url:vurl,type:'video'}],f:'',cap,loc:'',t:t2,...visFor(t2,'reel'),tags:hashtags(cap),ar:'9:16',pp:[],pu:[],alt:'',hl:o.hl,nc:o.nc,...(m?{mu:m}:{}),...(RX?{rmx:RX}:{})});notifyNew(cap,id,{url:vurl,type:'video'});if(RX){S.rmx=null;if(RX.u!==ME())S.api.notify(RX.u,{k:'remix',p:id}).catch(()=>{})}close(s);tab(S.me.priv?'me':'reels');toast('Klip paylaşıldı')}
  catch(er){err(er);sh.disabled=false;sh.textContent='Paylaş'}})}

/* ===================== Hikâyeler: düzenleyici ve izleyici ===================== */
S.seenIds=new Set(ls.json('kare-seen',[]));
const allSeen=uid=>{const l=liveStories(uid);return l.length>0&&l.every(s=>S.seenIds.has(s.id))};
function markSeen(id){if(S.seenIds.has(id))return;S.seenIds.add(id);const keep=new Set(S.stories.map(s=>s.id));ls.set('kare-seen',JSON.stringify([...S.seenIds].filter(x=>keep.has(x)).slice(-500)))}
const FONTS=[['Klasik','800 {s}px Inter, system-ui, sans-serif','Inter,system-ui,sans-serif','font-weight:800;font-style:normal;'],['Zarif','italic 700 {s}px Fraunces, Georgia, serif','Fraunces,Georgia,serif','font-weight:700;font-style:italic;'],['Daktilo','700 {s}px "Space Mono", ui-monospace, monospace','"Space Mono",ui-monospace,Menlo,monospace','font-weight:700;font-style:normal;'],['Neon','800 {s}px Inter, system-ui, sans-serif','Inter,system-ui,sans-serif','font-weight:800;font-style:normal;'],
 ['Güçlü','400 {s}px Anton, Impact, sans-serif','Anton,Impact,sans-serif','font-weight:400;font-style:normal;',1],['Poster','400 {s}px "Bebas Neue", Impact, sans-serif','"Bebas Neue",Impact,sans-serif','font-weight:400;font-style:normal;',1],['El Yazısı','400 {s}px Pacifico, cursive','Pacifico,cursive','font-weight:400;font-style:normal;'],['Fırça','400 {s}px "Caveat Brush", cursive','"Caveat Brush",cursive','font-weight:400;font-style:normal;'],
 ['Romantik','700 {s}px "Dancing Script", cursive','"Dancing Script",cursive','font-weight:700;font-style:normal;'],['Edebi','italic 800 {s}px "Playfair Display", serif','"Playfair Display",Georgia,serif','font-weight:800;font-style:italic;'],['Retro','400 {s}px Righteous, sans-serif','Righteous,sans-serif','font-weight:400;font-style:normal;'],['Balon','400 {s}px Bungee, sans-serif','Bungee,sans-serif','font-weight:400;font-style:normal;']];
const SCOLS=['#ffffff','#111111','#ff3047','#ff8a00','#ffd60a','#1fc05a','#1f6bff','#8e5cff','#ff5fa2','#00d1c1','#7cd94a','#a0522d','#ff7f6b','#ffe7a3','#b5e3ff','#c9a0ff','#8a8a8a','#3a2a1a'];
const EMO=['😍','🔥','😂','❤️','✨','🎉','👍','😎','🥳','💯','📍','🎵','🌙','☀️','💪','🙏','😭','🤩','🫶','👀','💥','🌸','🍕','⚽'];
const contrast=c=>{const h=okCol(c).slice(1),r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return(r*299+g*587+b*114)/1000>150?'#111111':'#ffffff'};
const tbg=c=>contrast(c)==='#111111'?'rgba(0,0,0,.6)':'rgba(255,255,255,.8)';
function ovItemHTML(o,i,edit){const x=num(o.x,0,100,50),y=num(o.y,0,100,50),s=num(o.s,2,60,8),rot=num(o.r,-180,180,0),st=`left:${x}%;top:${y}%;--s:${s};transform:translate(-50%,-50%) rotate(${rot}deg)`,di=edit?` data-oi="${i}"`:'';
 if(o.k==='t'){const f=num(o.f,0,FONTS.length-1,0),c=okCol(o.c),bg=o.bg===true?1:num(o.bg,0,2,0),ta=o.a==='l'?'left':o.a==='r'?'right':'center';return `<div class="ovt f${f}${bg?' bg':''}"${di} style="${st};font-size:calc(var(--s)*1cqw);text-align:${ta};${bg===1?`background:${c};color:${contrast(c)}`:bg===2?`background:${tbg(c)};color:${c}`:`color:${c}`}">${esc(String(o.v||'').slice(0,200))}</div>`}
 if(o.k==='e')return `<div class="ove"${di} style="${st};font-size:calc(var(--s)*1cqw)">${esc(String(o.v||'').slice(0,8))}</div>`;
 if(o.k==='poll'){const v=S.votes[o.sid],tot=v?v.c[0]+v.c[1]:0,pc=j=>tot?Math.round(v.c[j]/tot*100):0;return `<div class="stk poll"${di} style="${st}"><b>${esc(String(o.q||'').slice(0,80))}</b><div class="popts">${[0,1].map(j=>`<button data-vote="${j}" class="${v&&v.mine===j?'mine':''}">${v?`<i style="width:${pc(j)}%"></i>`:''}<span>${esc(String(o.o?.[j]||'').slice(0,24))}</span>${v?`<em>${pc(j)}%</em>`:''}</button>`).join('')}</div></div>`}
 if(o.k==='quiz'){const v=S.votes[o.sid],opts=(o.o||[]).slice(0,4),tot=v?v.c.reduce((a,b)=>a+b,0):0,pc=j=>tot?Math.round(v.c[j]/tot*100):0,ans=num(o.a,0,3,0);return `<div class="stk quiz${v?' done':''}${v&&v.mine!==null&&v.mine!==ans?' wrong':''}"${di} style="${st}"><b>${esc(String(o.q||'Test').slice(0,80))}</b>${opts.map((t,j)=>`<button data-vote="${j}" class="qopt${v&&j===ans?' ok':''}${v&&v.mine===j&&j!==ans?' no':''}"><span class="ql">${v?(j===ans?'✓':v.mine===j?'✕':'ABCD'[j]):'ABCD'[j]}</span><span class="qt">${esc(String(t).slice(0,30))}</span>${v?`<em>${pc(j)}%</em>`:''}</button>`).join('')}</div>`}
 if(o.k==='sld'){const v=S.votes[o.sid],avg=v&&v.l?.length?Math.round(v.l.reduce((a,x)=>a+(+x.o||0),0)/v.l.length):null,mine=v?.mine;return `<div class="stk sld"${di} style="${st}"><b>${esc(String(o.q||'').slice(0,80))}</b><div class="sltrack" data-sld><i class="slfill" style="width:${mine??0}%"></i>${avg!==null?`<span class="slavg" style="left:${avg}%">${av(o.u||ME(),18,'no')}</span>`:''}<span class="slknob" style="left:${mine??0}%">${esc(String(o.e||'😍').slice(0,4))}</span></div>${avg!==null?`<small>Ortalama %${avg} · ${v.l.length} kişi</small>`:''}</div>`}
 if(o.k==='cd'){const at=+o.at||0;return `<div class="stk cdown"${di} style="${st}"><b>${esc(String(o.q||'Geri sayım').slice(0,40))}</b><div class="cdv" data-cd="${at}">${cdText(at)}</div><small>${at?new Date(at).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):''}</small></div>`}
 if(o.k==='add')return `<div class="stk addy"${di} style="${st}"><span class="adt">Senin sıran</span><b>${esc(String(o.q||'').slice(0,80))}</b><button class="addb" data-addy>${I.plus} Ekle</button></div>`;
 if(o.k==='q')return `<div class="stk qbox\"${di} style="${st}"><div class="qh">${av(o.u||ME(),26,'no')}</div><b>${esc(String(o.q||'Bana bir soru sor').slice(0,80))}</b><button class="qin" data-qask>Bir şey yaz…</button></div>`;
 if(o.k==='men')return `<button class="stk chipk"${di} data-smen="${esc(o.u)}" style="${st}">@${esc(handle(o.u)).toUpperCase()}</button>`;
 if(o.k==='link'){const u=okLink(o.url);return u?`<a class="stk chipk lnkc"${di} ${edit?'':`href="${esc(u)}" target="_blank" rel="noopener nofollow"`} style="${st}">${I.link.replace('class="i"','class="i" style="width:16px;height:16px"')} ${esc(u.replace(/^https:\/\/(www\.)?/,'').split('/')[0].toUpperCase().slice(0,30))}</a>`:''}
 if(o.k==='post'){const p=findP(o.p);return `<button class="stk postc"${di} data-spost="${esc(o.p)}" style="${st}"><span class="pch">${p?av(p.u,22,'no')+esc(handle(p.u)):'Gönderi'}</span>${p?thumb(p.media?.[0],400):'<div class="sk" style="aspect-ratio:1"></div>'}</button>`}
 return ''}
const ovLayer=(ov,edit)=>Array.isArray(ov)&&ov.length?ov.slice(0,20).map((o,i)=>ovItemHTML(o,i,edit)).join(''):'';

/* ---------- editor ---------- */
async function addStory(preset){loadStoryFonts();let file=preset?.file||null;const bgp=preset&&!preset.file?preset:null;if(!preset){[file]=await pick(false);if(!file)return;if(tooBig(file))return toast('Dosya çok büyük')}
 const isV=file?file.type.startsWith('video/'):false,url=file?URL.createObjectURL(file):null;let im=null;if(file&&!isV){try{im=await loadImage(url)}catch(e){if(url)URL.revokeObjectURL(url);return toast('Fotoğraf açılamadı')}}
 const E={ov:preset?.ov||[],strokes:[],mode:'',col:'#ffffff',font:0,bg:false,pen:6,mu:null,sel:-1};
 const s=sheet('',`<div class="sedit"><div class="sted" id="sted">${bgp?`<div class="pbg" style="background:${bgp.bg}"></div>`:isV?`<video src="${url}" muted playsinline autoplay loop></video>`:`<img src="${url}" alt="">`}<canvas id="drw"></canvas><div class="ovl edit" id="ovl"></div><div class="trash" id="trash">${I.trash}</div>
  <div class="stop2"><button class="ib" data-se="close" aria-label="Kapat">${I.x}</button><span class="sp"></span><button class="ib" data-se="text" aria-label="Yazı">${I.text}</button><button class="ib" data-se="stk" aria-label="Çıkartma">${I.smile}</button><button class="ib" data-se="draw" aria-label="Çiz">${I.pen}</button><button class="ib" data-se="music" aria-label="Müzik">${I.note}</button><button class="ib" data-se="save" aria-label="Telefona kaydet"><svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg></button></div>
  <div class="dbar" id="dbar"></div><div class="mtagS" id="mtagS"></div></div>
  <div class="sbot"><button class="sbtn" data-se="post" data-cf="0"><span>${av(ME(),26,'no')}</span>Hikâyen</button><button class="sbtn cf" data-se="post" data-cf="1"><span class="star">★</span>Yakın Arkadaşlar</button></div><div class="prog" style="margin:0 16px"><i></i></div>${ROT_HTML('Hikâyeni düzenlemek için telefonunu dik tut')}</div>`,{full:true,pad:0});
 const onRs=()=>requestAnimationFrame(()=>{if(box.isConnected&&box.clientWidth)fit()});addEventListener('resize',onRs);
 s.onclose=()=>{url&&URL.revokeObjectURL(url);edAudio(null);removeEventListener('resize',onRs)};if(preset?.mu){E.mu=preset.mu;setTimeout(()=>edAudio(E.mu),400)}if(preset?.text)setTimeout(()=>s.querySelector('[data-se=text]')?.click(),350);
 const box=s.querySelector('#sted'),lay=s.querySelector('#ovl'),dc=s.querySelector('#drw'),trash=s.querySelector('#trash');
 const fit=()=>{const r=box.getBoundingClientRect();dc.width=Math.round(r.width*2);dc.height=Math.round(r.height*2);redraw()};
 const redraw=()=>{const x=dc.getContext('2d');x.clearRect(0,0,dc.width,dc.height);x.lineCap='round';x.lineJoin='round';for(const st of E.strokes){x.strokeStyle=st.c;x.lineWidth=st.w*dc.width/360;if(st.neon){x.shadowColor=st.c;x.shadowBlur=12}else x.shadowBlur=0;x.beginPath();st.p.forEach(([px,py],k)=>{const X=px*dc.width,Y=py*dc.height;k?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}};
 const paint=()=>{lay.innerHTML=ovLayer(E.ov,true);if(E.sel>=0&&lay.children[E.sel])lay.children[E.sel].classList.add('sel');s.querySelector('#mtagS').innerHTML=E.mu?musChip(E.mu,true):''};
 requestAnimationFrame(()=>{fit();paint()});
 const dbar=()=>{const d=s.querySelector('#dbar');if(E.mode!=='draw'){d.innerHTML='';box.classList.remove('drawing');return}box.classList.add('drawing');
  d.innerHTML=`<div class="cols">${SCOLS.map(c=>`<button data-pc="${c}" class="${c===E.col?'on':''}" style="background:${c}" aria-label="Renk"></button>`).join('')}</div><input type="range" id="pw" min="2" max="24" value="${E.pen}" aria-label="Kalem kalınlığı"><div class="drow"><button class="btn sm" data-se="neon">${E.neon?'Neon ✓':'Neon'}</button><button class="btn sm" data-se="undo">Geri al</button><button class="btn sm pri" data-se="done">Bitti</button></div>`};
 /* drawing */
 let stroke=null;
 dc.addEventListener('pointerdown',e=>{if(E.mode!=='draw')return;dc.setPointerCapture(e.pointerId);const r=dc.getBoundingClientRect();stroke={c:E.col,w:E.pen,neon:!!E.neon,p:[[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]]};E.strokes.push(stroke)});
 dc.addEventListener('pointermove',e=>{if(!stroke)return;const r=dc.getBoundingClientRect();stroke.p.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);redraw()});
 dc.addEventListener('pointerup',()=>stroke=null);dc.addEventListener('pointercancel',()=>stroke=null);
 /* move / pinch / rotate overlay items — two fingers anywhere on the canvas resize & rotate the selected item */
 const pts=new Map();let g0=null,g0p=null;const elOf=i=>lay.querySelector(`[data-oi="${i}"]`);
 const startPinch=()=>{const [a,b]=[...pts.values()],o=E.ov[g0.i];g0={i:g0.i,pinch:1,moved:true,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),s:o.s||8,r:o.r||0,mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2,ox:o.x,oy:o.y}};
 const pick1=i=>{if(E.sel===i)return;E.sel=i;lay.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));elOf(i)?.classList.add('sel')};
 box.addEventListener('pointerdown',e=>{if(E.mode==='draw'||e.target.closest('.stop2,.dbar,.tmodal'))return;const el=e.target.closest('[data-oi]');
  if(!g0){let i=el?+el.dataset.oi:-1;
   if(i<0){if(e.pointerType==='mouse'||!E.ov.length)return;if(!g0p||g0p.id===e.pointerId){g0p={id:e.pointerId,p:[e.clientX,e.clientY]};return}
    const mx=(g0p.p[0]+e.clientX)/2,my=(g0p.p[1]+e.clientY)/2,hit=document.elementFromPoint(mx,my)?.closest?.('[data-oi]');
    if(hit)i=+hit.dataset.oi;else if(E.sel>=0&&E.ov[E.sel])i=E.sel;else{let bd=1e9;lay.querySelectorAll('[data-oi]').forEach(x=>{const q=x.getBoundingClientRect(),d=Math.hypot(q.left+q.width/2-mx,q.top+q.height/2-my);if(d<bd){bd=d;i=+x.dataset.oi}})}
    if(i<0)return;e.preventDefault();pick1(i);pts.set(g0p.id,g0p.p);pts.set(e.pointerId,[e.clientX,e.clientY]);try{box.setPointerCapture(e.pointerId);box.setPointerCapture(g0p.id)}catch(_){}g0={i};g0p=null;startPinch();return}e.preventDefault();pick1(i);const o=E.ov[i];pts.set(e.pointerId,[e.clientX,e.clientY]);try{box.setPointerCapture(e.pointerId)}catch(_){}
   g0={i,x0:e.clientX,y0:e.clientY,ox:o.x,oy:o.y,t:el?Date.now():0,moved:!el};return}
  if(pts.size>=2)return;e.preventDefault();pts.set(e.pointerId,[e.clientX,e.clientY]);try{box.setPointerCapture(e.pointerId)}catch(_){}startPinch()});
 box.addEventListener('pointermove',e=>{if(g0p?.id===e.pointerId)g0p.p=[e.clientX,e.clientY];if(!pts.has(e.pointerId)||!g0)return;pts.set(e.pointerId,[e.clientX,e.clientY]);const o=E.ov[g0.i],el=elOf(g0.i);if(!o||!el)return;const r=box.getBoundingClientRect();
  if(g0.pinch){if(pts.size<2)return;const [a,b]=[...pts.values()];o.s=Math.min(60,Math.max(2,g0.s*Math.hypot(a[0]-b[0],a[1]-b[1])/g0.d));let rr=g0.r+(Math.atan2(b[1]-a[1],b[0]-a[0])-g0.ang)*180/Math.PI;const sn=Math.round(rr/90)*90;if(Math.abs(rr-sn)<5)rr=sn;o.r=Math.round(rr);
   o.x=num(g0.ox+((a[0]+b[0])/2-g0.mx)/r.width*100,2,98,50);o.y=num(g0.oy+((a[1]+b[1])/2-g0.my)/r.height*100,2,98,50);el.style.setProperty('--s',o.s);el.style.left=o.x+'%';el.style.top=o.y+'%';el.style.transform=`translate(-50%,-50%) rotate(${o.r}deg)`;box.classList.add('moving');return}
  if(!g0.moved&&Math.hypot(e.clientX-g0.x0,e.clientY-g0.y0)<6)return;if(!g0.moved){g0.moved=true;box.classList.add('moving')}
  let nx=g0.ox+(e.clientX-g0.x0)/r.width*100;const snap=Math.abs(nx-50)<1.6;if(snap)nx=50;if(snap!==box.classList.contains('gx')){box.classList.toggle('gx',snap);if(snap)haptic()}
  o.x=num(nx,2,98,50);o.y=num(g0.oy+(e.clientY-g0.y0)/r.height*100,2,98,50);el.style.left=o.x+'%';el.style.top=o.y+'%';
  const over=o.y>88;trash.classList.add('on');if(over!==trash.classList.contains('hot')){trash.classList.toggle('hot',over);el.classList.toggle('dying',over);if(over)haptic()}});
 const up=e=>{if(g0p?.id===e.pointerId)g0p=null;if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
  if(pts.size===1&&g0?.pinch){const [p]=[...pts.values()],o=E.ov[g0.i];g0={i:g0.i,x0:p[0],y0:p[1],ox:o.x,oy:o.y,t:0,moved:true};return}
  if(pts.size)return;box.classList.remove('moving','gx');trash.classList.remove('on');const o=g0&&E.ov[g0.i];
  if(o&&o.y>88&&trash.classList.contains('hot')){const el=elOf(g0.i);trash.classList.remove('hot');const k=g0.i;g0=null;if(el){el.classList.add('gone');setTimeout(()=>{E.ov.splice(k,1);E.sel=-1;paint()},160)}else{E.ov.splice(k,1);E.sel=-1;paint()}return}
  trash.classList.remove('hot');
  if(g0&&g0.t&&!g0.moved&&Date.now()-g0.t<300&&o?.k==='t'){const i=g0.i;g0=null;return textModal(E.ov[i],v=>{if(v)Object.assign(E.ov[i],v);else E.ov.splice(i,1);paint()})}g0=null};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  const textModal=(o,done)=>{loadStoryFonts();const m=document.createElement('div');m.className='tmodal';
  let f=num(o?.f??E.font??0,0,FONTS.length-1,0),bg=o?(o.bg===true?1:num(o.bg,0,2,0)):(E.bg===true?1:num(E.bg,0,2,0)),col=o?.c||E.col,sz=num(o?.s??E.tsz??9,3,30,9),al=o?.a||E.al||'c';
  const AL={c:'<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M5 18h14"/></svg>',l:'<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',r:'<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M10 12h10M6 18h14"/></svg>'};
  m.innerHTML=`<div class="tmtop"><button type="button" class="tmb" data-tm="al" aria-label="Hizalama"></button><button type="button" class="tmb" data-tm="bg" aria-label="Arka plan"><b>A</b></button><span class="sp"></span><button type="button" class="tmdone" data-tm="ok">Bitti</button></div>
  <div class="tmmid"><div class="tmsz" id="tsz" aria-label="Yazı boyutu"><i></i></div><textarea id="tmi" rows="1" maxlength="200" autocapitalize="sentences">${esc(o?.v||'')}</textarea></div>
  <div class="tmbot"><div class="tmfonts" id="tmf">${FONTS.map(([n],j)=>`<button type="button" data-tf="${j}" class="f${j}">${n}</button>`).join('')}</div><div class="cols tmcols">${SCOLS.map(c=>`<button type="button" data-tc="${c}" style="background:${c}" aria-label="Renk"></button>`).join('')}</div></div>`;
  const ta=m.querySelector('#tmi'),knob=m.querySelector('#tsz i');
  const ap=()=>{ta.className='f'+f+(bg?' bg':'');ta.style.textAlign=al==='l'?'left':al==='r'?'right':'center';ta.style.fontSize=`calc(${sz} * 0.92vw)`;
   ta.style.color=bg===1?contrast(col):col;ta.style.background=bg===1?col:bg===2?tbg(col):'transparent';ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight+2,innerHeight*.42)+'px';
   m.querySelector('[data-tm=al]').innerHTML=AL[al];m.querySelector('[data-tm=bg]').className='tmb bg'+bg;
   m.querySelectorAll('[data-tf]').forEach(b=>b.classList.toggle('on',+b.dataset.tf===f));m.querySelectorAll('[data-tc]').forEach(b=>b.classList.toggle('on',b.dataset.tc===col));
   knob.style.top=(100-(sz-3)/27*100)+'%';E.font=f;E.bg=bg;E.col=col;E.tsz=sz;E.al=al};
  let finished=false;const fin=()=>{if(finished)return;finished=true;const v=ta.value.trim();ta.blur();m.classList.add('out');setTimeout(()=>m.remove(),180);done(v?{k:'t',v,f,bg,c:col,a:al,x:o?.x??50,y:o?.y??42,s:sz,r:o?.r??0}:null)};
  m.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-tf],[data-tc],[data-tm]');if(b){e.preventDefault();haptic();
    if(b.dataset.tf!==undefined){f=+b.dataset.tf;b.scrollIntoView({inline:'center',behavior:'smooth',block:'nearest'})}
    else if(b.dataset.tc)col=b.dataset.tc;else if(b.dataset.tm==='al')al={c:'l',l:'r',r:'c'}[al];else if(b.dataset.tm==='bg')bg=(bg+1)%3;else if(b.dataset.tm==='ok')return fin();
    return ap()}
   if(e.target===m||e.target.classList.contains('tmmid')){e.preventDefault();fin()}});
  m.addEventListener('click',e=>{const b=e.target.closest('[data-tm=ok]');if(b)fin()});
  const sl=m.querySelector('#tsz');let sd=false;const setSz=y=>{const r=sl.getBoundingClientRect();sz=Math.round((3+(1-Math.min(1,Math.max(0,(y-r.top)/r.height)))*27)*2)/2;ap()};
  sl.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();sd=true;try{sl.setPointerCapture(e.pointerId)}catch(_){}sl.classList.add('on');setSz(e.clientY)});sl.addEventListener('pointermove',e=>{if(sd)setSz(e.clientY)});
  ['pointerup','pointercancel'].forEach(t=>sl.addEventListener(t,()=>{sd=false;sl.classList.remove('on')}));
  ta.addEventListener('input',ap);s.querySelector('.sedit').appendChild(m);ap();ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);setTimeout(()=>m.querySelector('.tmfonts .on')?.scrollIntoView({inline:'center',block:'nearest'}),60)};
 s.addEventListener('click',async e=>{const t=e.target,se=t.closest('[data-se]')?.dataset.se;
  if(t.closest('[data-pc]')){E.col=t.closest('[data-pc]').dataset.pc;return dbar()}
  if(se==='close'){const quit=()=>{close(s);preset?.back&&preset.back()};return E.ov.length||E.strokes.length?confirmSheet('Hikâye silinsin mi?','Düzenlemelerin kaybolacak.','Sil',quit):quit()}
  if(se==='text')return textModal(null,v=>{if(v){E.ov.push(v);E.sel=E.ov.length-1;paint()}});
  if(se==='draw'){E.mode=E.mode==='draw'?'':'draw';return dbar()}
  if(se==='done'){E.mode='';return dbar()}
  if(se==='undo'){E.strokes.pop();return redraw()}
  if(se==='neon'){E.neon=!E.neon;return dbar()}
  if(se==='music'){edAudio(null);const m=await musicSheet();if(m){E.mu=m;paint()}if(E.mu)edAudio(E.mu);return}
  if(se==='mudel'){E.mu=null;edAudio(null);paint();return}
  if(se==='stk')return stickerSheet(E,paint);
  /* Instagram gibi: hikâyeyi yazı, çıkartma ve çizimle birlikte telefona kaydet */
  if(se==='save'){const sb=t.closest('[data-se]');if(sb.disabled)return;sb.disabled=true;try{let blob,name;
    if(bgp||!isV){const W=1080,H2=1920,c=document.createElement('canvas');c.width=W;c.height=H2;const x=c.getContext('2d');const flat=E.ov.filter(o=>['t','e'].includes(o.k));
     if(bgp){const gr=x.createLinearGradient(0,0,W,H2);(bgp.cols||['#ff5a36','#e0246b']).forEach((cc,j,a)=>gr.addColorStop(j/(a.length-1||1),cc));x.fillStyle=gr;x.fillRect(0,0,W,H2)}
     else{const r=Math.max(W/im.width,H2/im.height),w=im.width*r,h=im.height*r;x.fillStyle='#000';x.fillRect(0,0,W,H2);x.drawImage(im,(W-w)/2,(H2-h)/2,w,h)}
     await fontsReady(flat);if(E.strokes.length)x.drawImage(dc,0,0,W,H2);drawOverlays(x,W,H2,flat);blob=await canvasBlob(c,'image/jpeg',.92);name='kare-hikaye-'+Date.now()+'.jpg'}
    else{blob=file;name='kare-hikaye-'+Date.now()+'.'+((file.type||'').includes('mp4')?'mp4':(file.type||'').includes('quicktime')?'mov':'webm')}
    await saveToDevice(blob,name);haptic()}catch(e){if(e?.name!=='AbortError')toast('Kaydedilemedi')}finally{sb.disabled=false}return}
  if(se==='post'){const cf=t.closest('[data-se]').dataset.cf==='1';if(cf&&!S.cf.length)return confirmSheet('Yakın arkadaş listen boş','Önce listene kişi eklemen gerekiyor.','Listeyi düzenle',()=>{close(s);go('cf')},false);
   s.querySelectorAll('[data-se=post]').forEach(b=>b.disabled=true);const bar=s.querySelector('.prog i');
   try{const t2=Date.now(),restricted=cf||!!S.me.priv,aud=cf?S.cf:arr(S.me,'ok');let main,dr='';
    const inter=E.ov.filter(o=>!['t','e'].includes(o.k)),flat=E.ov.filter(o=>['t','e'].includes(o.k));
    if(bgp||!isV){const W=1080,H2=1920,c=document.createElement('canvas');c.width=W;c.height=H2;const x=c.getContext('2d');
     if(bgp){const gr=x.createLinearGradient(0,0,W,H2);(bgp.cols||['#ff5a36','#e0246b']).forEach((cc,j,a)=>gr.addColorStop(j/(a.length-1||1),cc));x.fillStyle=gr;x.fillRect(0,0,W,H2)}
     else{const r=Math.max(W/im.width,H2/im.height),w=im.width*r,h=im.height*r;x.fillStyle='#000';x.fillRect(0,0,W,H2);x.drawImage(im,(W-w)/2,(H2-h)/2,w,h)}
     await fontsReady(flat);if(E.strokes.length)x.drawImage(dc,0,0,W,H2);drawOverlays(x,W,H2,flat);
     main=await uploadBlob(await canvasBlob(c,'image/jpeg',.9),f=>bar.style.width=f*90+'%')}
    else{main=await upload(file,f=>bar.style.width=f*80+'%');if(E.strokes.length){const pc=document.createElement('canvas');pc.width=720;pc.height=1280;pc.getContext('2d').drawImage(dc,0,0,720,1280);const r=await uploadBlob(await canvasBlob(pc,'image/png'));dr=r.url}}
    const m=await uploadMusic(E.mu);bar.style.width='100%';
    const st=inter.map(o=>({k:o.k,x:Math.round(o.x*10)/10,y:Math.round(o.y*10)/10,s:Math.round((o.s||8)*10)/10,r:o.r||0,...(o.q?{q:o.q}:{}),...(o.o?{o:o.o}:{}),...(o.a!==undefined?{a:o.a}:{}),...(o.e?{e:o.e}:{}),...(o.at?{at:o.at}:{}),...(o.u?{u:o.u}:{}),...(o.url?{url:o.url}:{}),...(o.p?{p:o.p}:{})}));
    const ov=isV&&!bgp?flat.map(o=>({k:o.k,v:o.v,x:o.x,y:o.y,s:o.s,r:o.r||0,c:o.c||'#ffffff',f:o.f||0,bg:o.bg===true?1:num(o.bg,0,2,0),a:o.a||'c'})):[];
    const sid=(await S.api.addStory({url:main.url,type:isV&&!bgp?'video':'image',dur:Math.min(60,main.dur||0),t:t2,day:dayKey(t2),cf:restricted,gr:cf,aud:restricted?aud.slice(0,500):[],ov,st,...(dr?{dr}:{}),...(m?{mu:m}:{})}))?.id;
    st.filter(o=>o.k==='men'&&o.u&&o.u!==ME()).forEach(o=>S.api.notify(o.u,{k:'smention',th:tf(main.url,'c_fill,ar_1:1,w_120')}).catch(()=>{}));
    s._ok=true;close(s);toast(cf?'Yakın arkadaşlarınla paylaşıldı':'Hikâyen paylaşıldı')}
   catch(er){err(er);s.querySelectorAll('[data-se=post]').forEach(b=>b.disabled=false)}}});
 s.addEventListener('input',e=>{if(e.target.id==='pw')E.pen=+e.target.value})}
function drawOverlays(x,W,H2,ov){for(const o of ov){const px=o.x/100*W,py=o.y/100*H2,fs=(o.s||8)/100*W;x.save();x.translate(px,py);x.rotate((o.r||0)*Math.PI/180);x.textAlign='center';x.textBaseline='middle';
 if(o.k==='e'){x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.fillText(o.v,0,0)}
 else{const f=num(o.f,0,FONTS.length-1,0),bg=o.bg===true?1:num(o.bg,0,2,0),txt=FONTS[f][4]?String(o.v).toLocaleUpperCase('tr'):String(o.v);x.font=FONTS[f][1].replace('{s}',Math.round(fs));const lines=wrapText(x,txt,W*.86),lh=fs*1.2,h=lines.length*lh,w=Math.max(...lines.map(l=>x.measureText(l).width)),ax=o.a==='l'?-w/2:o.a==='r'?w/2:0;x.textAlign=o.a==='l'?'left':o.a==='r'?'right':'center';
  if(bg){x.fillStyle=bg===1?okCol(o.c):tbg(o.c);roundRect(x,-w/2-fs*.35,-h/2-fs*.2,w+fs*.7,h+fs*.4,fs*.3);x.fill();x.fillStyle=bg===1?contrast(o.c):okCol(o.c)}else{x.fillStyle=okCol(o.c);x.shadowColor=f===3?okCol(o.c):'rgba(0,0,0,.45)';x.shadowBlur=f===3?fs*.6:fs*.18}
  lines.forEach((l,i)=>x.fillText(l,ax,-h/2+lh*(i+.5)))}x.restore()}}
function wrapText(x,t,max){const out=[];for(const para of t.split('\n')){let line='';for(const w of para.split(' ')){const tryL=line?line+' '+w:w;if(x.measureText(tryL).width>max&&line){out.push(line);line=w}else line=tryL}out.push(line)}return out}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cdText(at){const d=Math.max(0,at-Date.now());if(!at)return'—';if(!d)return'Bitti 🎉';const D=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60,s2=Math.floor(d/1e3)%60,p=n=>String(n).padStart(2,'0');return(D?`<span>${D}</span><small>gün</small> `:'')+`<span>${p(h)}</span>:<span>${p(m)}</span>:<span>${p(s2)}</span>`}
setInterval(()=>document.querySelectorAll('[data-cd]').forEach(el=>{el.innerHTML=cdText(+el.dataset.cd)}),1000);
function stickerForm2(k,E,paint){const EM=['😍','🔥','😂','😮','😢','👏','💯','❤️','🤩','😎'];
 const f=k==='quiz'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" placeholder="Bir soru sor…"></label><p class="hint">Doğru cevabı seçmek için yanındaki daireye dokun.</p>${[0,1,2,3].map(j=>`<div class="qform"><button type="button" class="chk${j===0?' on g':''}" data-qa="${j}">${I.check}</button><input id="qo${j}" maxlength="30" placeholder="${j<2?'Seçenek '+'ABCD'[j]:'Seçenek '+'ABCD'[j]+' (isteğe bağlı)'}"></div>`).join('')}`
  :k==='sld'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" placeholder="Ne kadar seviyorsun?"></label><p class="sec" style="padding:6px 0">Emoji</p><div class="emrow">${EM.map((e,j)=>`<button type="button" data-sem="${e}" class="${j?'':'on'}">${e}</button>`).join('')}</div>`
  :k==='cd'?`<label class="fld"><span>Başlık</span><input id="sq" maxlength="40" placeholder="Doğum günüm 🎂"></label><label class="fld"><span>Bitiş zamanı</span><input id="sat" type="datetime-local"></label>`
  :`<label class="fld"><span>Ne paylaşılsın?</span><input id="sq" maxlength="80" placeholder="Bugünkü manzaran 🌅"></label><p class="hint">Hikâyeni görenler “Ekle”ye dokunarak aynı konuda kendi hikâyelerini paylaşabilir.</p>`;
 const m=sheet({quiz:'Test',sld:'Emoji kaydırıcı',cd:'Geri sayım',add:'Senin sıran'}[k],f+'<button class="btn pri big w" data-ok>Ekle</button>');let ans=0,em=EM[0];
 if(k==='cd'){const d=new Date(Date.now()+864e5);d.setMinutes(0,0,0);const p=n=>String(n).padStart(2,'0');m.querySelector('#sat').value=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:00`}
 m.addEventListener('click',e=>{const a=e.target.closest('[data-qa]');if(a){ans=+a.dataset.qa;m.querySelectorAll('[data-qa]').forEach(x=>x.classList.toggle('on',x===a));m.querySelectorAll('[data-qa]').forEach(x=>x.classList.toggle('g',x===a))}const se=e.target.closest('[data-sem]');if(se){em=se.dataset.sem;m.querySelectorAll('[data-sem]').forEach(x=>x.classList.toggle('on',x===se))}});
 setTimeout(()=>m.querySelector('#sq')?.focus(),300);
 m.querySelector('[data-ok]').onclick=()=>{const q=m.querySelector('#sq').value.trim();
  if(k==='quiz'){const o=[0,1,2,3].map(j=>m.querySelector('#qo'+j).value.trim());const keep=o.map((t,j)=>[t,j]).filter(([t])=>t);if(keep.length<2)return toast('En az 2 seçenek yaz');if(!o[ans])return toast('Doğru cevap boş olamaz');E.ov.push({k:'quiz',q:q||'Test',o:keep.map(x=>x[0]),a:keep.findIndex(x=>x[1]===ans),x:50,y:55,s:8})}
  else if(k==='sld')E.ov.push({k:'sld',q,e:em,u:ME(),x:50,y:55,s:8});
  else if(k==='cd'){const at=new Date(m.querySelector('#sat').value).getTime();if(!at||at<Date.now())return toast('Gelecekte bir zaman seç');E.ov.push({k:'cd',q:q||'Geri sayım',at,x:50,y:55,s:8})}
  else{if(!q)return toast('Bir konu yaz');E.ov.push({k:'add',q,x:50,y:62,s:8})}
  close(m);paint()}}
function stickerSheet(E,paint){const s=sheet('Çıkartmalar',`<div class="stkgrid"><button data-sk="poll">${I.poll} Anket</button><button data-sk="q">${I.quest} Sorular</button><button data-sk="men">${I.at} Bahset</button><button data-sk="link">${I.link} Bağlantı</button><button data-sk="quiz">✅ Test</button><button data-sk="sld">😍 Emoji kaydırıcı</button><button data-sk="cd">⏳ Geri sayım</button><button data-sk="add">🔁 Senin sıran</button></div>${emojiGridHTML()}`);s.classList.add('emosheet');bindEmojiGrid(s,()=>{});
 s.addEventListener('click',e=>{const b=e.target.closest('[data-emo],[data-sk]');if(!b)return;
  if(b.dataset.emo){close(s);E.ov.push({k:'e',v:b.dataset.emo,x:50,y:50,s:18});return paint()}
  const k=b.dataset.sk;close(s);
  if(['poll','quiz','sld'].includes(k)&&E.ov.some(o=>['poll','quiz','sld'].includes(o.k)))return toast('Bir hikâyede tek bir anket, test ya da kaydırıcı olabilir');
  if(k==='quiz'||k==='sld'||k==='cd'||k==='add')return stickerForm2(k,E,paint);
  if(k==='men')return pickUser('Kimden bahsetmek istiyorsun?',u=>{E.ov.push({k:'men',u,x:50,y:60,s:8});paint()});
  const f=k==='poll'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" placeholder="Bir soru sor…"></label><label class="fld"><span>1. seçenek</span><input id="so1" maxlength="24" value="Evet"></label><label class="fld"><span>2. seçenek</span><input id="so2" maxlength="24" value="Hayır"></label>`:k==='q'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" value="Bana bir soru sor"></label>`:`<label class="fld"><span>Bağlantı (https://…)</span><input id="sl" type="url" inputmode="url" autocapitalize="none" placeholder="https://"></label>`;
  const m=sheet(k==='poll'?'Anket':k==='q'?'Soru kutusu':'Bağlantı',f+'<button class="btn pri big w" data-ok>Ekle</button>');
  m.querySelector('[data-ok]').onclick=()=>{if(k==='poll'){const q=m.querySelector('#sq').value.trim(),a=m.querySelector('#so1').value.trim()||'Evet',b2=m.querySelector('#so2').value.trim()||'Hayır';E.ov.push({k:'poll',q,o:[a,b2],x:50,y:55,s:8})}
   else if(k==='q')E.ov.push({k:'q',q:m.querySelector('#sq').value.trim()||'Bana bir soru sor',u:ME(),x:50,y:55,s:8});
   else{const u=okLink(m.querySelector('#sl').value.trim());if(!u)return toast('Bağlantı https:// ile başlamalı');E.ov.push({k:'link',url:u,x:50,y:70,s:8})}close(m);paint()}})}

/* ---------- viewer ---------- */
let SV=null;
function storyQueue(start){const users=[...new Set(S.stories.filter(s=>s.u!==ME()&&Date.now()-s.t<DAY&&S.users[s.u]&&!hidden(s.u)&&!muted(s.u)).map(s=>s.u))].sort((a,b)=>allSeen(a)-allSeen(b)||(liveStories(b).at(-1)?.t||0)-(liveStories(a).at(-1)?.t||0));const i=users.indexOf(start);return i<0?[start]:users.slice(i)}
function openStory(uid,hl,single){loadStoryFonts();const hlRef=hl||null;
 let list;if(hl)list=[{u:uid,hl:1,items:hl.items.map((x,i)=>({...x,id:x.sid||hl.id+'_'+i,u:uid}))}];
 else if(single)list=[{u:uid,hl:1,items:[single]}];
 else list=(uid===ME()?[uid]:storyQueue(uid)).map(u=>({u,items:liveStories(u)}));
 list=list.filter(x=>x.items.length);if(!list.length)return;
 const el=document.createElement('div');el.className='story';el.innerHTML='<div class="sw"></div>';document.body.appendChild(el);document.body.classList.add('noscroll');
 const g0=list[0],firstUnseen=g0.hl?0:Math.max(0,g0.items.findIndex(s=>!S.seenIds.has(s.id)));
 SV={hlRef,el,list,ui:0,i:g0.u===ME()?0:firstUnseen,t0:performance.now(),e:0,paused:false};showSeg();
 let p0=null;el.addEventListener('pointerdown',e=>{if(e.target.closest('input,button,form,a,.stk'))return;p0={x:e.clientX,y:e.clientY,t:performance.now()};pause(true)});
 el.addEventListener('pointermove',e=>{if(!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y,sw=el.querySelector('.sw');
  if(!p0.ax){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;p0.ax=Math.abs(dx)>Math.abs(dy)?'x':'y'}
  if(p0.ax==='y'){if(dy>0)sw.style.transform=`translateY(${dy*.6}px) scale(${1-Math.min(.15,dy/2000)})`;return}
  const W=innerWidth,edge=(dx<0&&SV.ui>=SV.list.length-1)||(dx>0&&SV.ui<=0),pr=Math.min(1,Math.abs(dx)/W)*(edge?.35:1);
  sw.style.transition='none';sw.style.transformOrigin=dx<0?'100% 50%':'0 50%';sw.style.transform=`translateX(${Math.sign(dx)*pr*W}px) rotateY(${(dx<0?85:-85)*pr}deg)`;sw.style.filter=`brightness(${1-pr*.45})`;p0.lx=e.clientX;p0.lt=performance.now()});
 el.addEventListener('pointerup',e=>{if(!SV||!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y,dt=performance.now()-p0.t,ax=p0.ax,vel=p0.lt?(e.clientX-p0.lx)/Math.max(8,performance.now()-p0.lt):0;p0=null;const sw=el.querySelector('.sw');
  if(ax==='x'){const W=innerWidth,d=dx<0?1:-1,nx=SV.ui+d,ok=nx>=0&&nx<SV.list.length,go=Math.abs(dx)>W*.28||(Math.abs(dx)>30&&Math.abs(vel)>.45&&Math.sign(vel)===Math.sign(dx));
   const cur0=sw.style.transform;sw.style.filter='';
   if(go&&ok){const a=sw.animate([{transform:cur0,filter:sw.style.filter||'brightness(1)'},{transform:`translateX(${-d*W}px) rotateY(${d*85}deg)`,filter:'brightness(.5)'}],{duration:Math.max(120,260*(1-Math.abs(dx)/W)),easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'});
    a.onfinish=()=>{a.cancel();sw.style.transform='';sw.style.transformOrigin='';sw.style.transition='';pause(false);jumpUser(d);haptic()};return}
   if(go&&!ok&&d>0){sw.style.transform='';return closeStory()}
   sw.animate([{transform:cur0},{transform:'none'}],{duration:320,easing:'cubic-bezier(.32,.72,0,1)'});sw.style.transform='';sw.style.transformOrigin='';sw.style.transition='';pause(false);return}
  sw.style.transform='';
  if(dy>100&&Math.abs(dy)>Math.abs(dx))return closeStory();if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)){pause(false);return jumpUser(dx<0?1:-1)}
  pause(false);if(dt<250)e.clientX<innerWidth/3?step(-1):step(1)});
 // iOS cancels the pointer on system gestures (Control Center, home bar): don't leave the story paused/half-swiped
 el.addEventListener('pointercancel',()=>{if(!SV||!p0)return;p0=null;const sw=el.querySelector('.sw');sw.style.transform='';sw.style.transformOrigin='';sw.style.transition='';sw.style.filter='';pause(false)});
 requestAnimationFrame(tick)}
document.addEventListener('visibilitychange',()=>{if(!SV)return;if(document.hidden){pause(true);SV.bg=true}else if(SV.bg){SV.bg=false;pause(false)}});
function pause(y){if(!SV)return;if(y&&!SV.paused){SV.paused=true;SV.e=performance.now()-SV.t0;SV.el.querySelector('.sw>video')?.pause();mus.pause()}else if(!y&&SV.paused&&!SV.hold){SV.paused=false;SV.t0=performance.now()-SV.e;SV.el.querySelector('.sw>video')?.play().catch(()=>{});if(SV.cur?.mu)mus.play().catch(()=>{})}}
function segDur(it){return it.type==='video'?Math.max(3,Math.min(60,it.dur||15))*1000:it.st?.length?8000:5500}
function jumpUser(d){const n=SV.ui+d;if(n<0||n>=SV.list.length)return closeStory();SV.ui=n;const g=SV.list[n];SV.i=g.hl?0:Math.max(0,g.items.findIndex(s=>!S.seenIds.has(s.id)));showSeg();const sw=SV.el.querySelector('.sw');sw.classList.remove('cubeL','cubeR');void sw.offsetWidth;sw.classList.add(d>0?'cubeL':'cubeR')}
async function loadVotes(it){const p=(it.st||[]).find(o=>['poll','quiz','sld'].includes(o.k));if(!p)return;try{const l=await S.api.votes(it.id),c=[0,0,0,0];let mine=null;l.forEach(v=>{if(v.o>=0&&v.o<=3&&p.k!=='sld')c[v.o]++;if(v.id===ME())mine=v.o});if(mine!==null||it.u===ME()){S.votes[it.id]={c,mine,l};if(SV?.cur===it)paintStk(it)}}catch(e){}}
function paintStk(it){const box=SV?.el.querySelector('.ovl.ovst');if(!box)return;(it.st||[]).forEach(o=>{if(o.k==='post'&&o.p&&!findP(o.p)&&!(o.p in S.single)){S.single[o.p]=null;S.api.getPost(o.p).then(x=>{S.single[o.p]=x||{gone:1};if(SV?.cur===it)paintStk(it)}).catch(()=>{S.single[o.p]={gone:1}})}});box.innerHTML=ovLayer((it.st||[]).map(o=>({...o,sid:it.id,u:o.k==='q'?it.u:o.u})))}
function showSeg(){const g=SV.list[SV.ui],it=g.items[SV.i];if(!it)return closeStory();const u=g.u,mine=u===ME();SV.cur=it;
 if(!g.hl){markSeen(it.id);if(!mine&&!S.viewed.has(it.id)){S.viewed.add(it.id);S.api.addView(it.id).catch(()=>{})}}
 const media=it.type==='video'?`<video src="${esc(tf(it.url,'q_auto'))}" playsinline autoplay ${it.mu||S.sMute?'muted':''}></video>`:`<img src="${esc(tf(it.url,'c_limit,w_1080,q_auto,f_auto'))}" alt="">`;
 SV.el.querySelector('.sw').innerHTML=`${okUrl(it.url)?media:''}${okUrl(it.dr)?`<img class="drl" src="${esc(it.dr)}" alt="">`:''}<div class="ovl">${ovLayer(it.ov)}</div><div class="ovl ovst"></div>${it.mu?`<div class="vmus">${musChip(it.mu)}</div>`:''}<div class="bars">${g.items.map((_,j)=>`<div><i style="width:${j<SV.i?100:0}%"></i></div>`).join('')}</div>
 <div class="stop"><button data-sgo="${esc(u)}" class="sgo">${av(u,32,'no')}<div><b>${esc(handle(u))}</b> <small>${ago(it.t)}</small> ${it.gr??(it.cf&&!U(u).priv)?'<span class="cfb">★</span>':''}${it.mu?`<small class="mtag">♪ ${esc(it.mu.n)}${it.mu.ar?' · '+esc(it.mu.ar):''}</small>`:''}</div></button><span class="sp"></span>${it.mu||it.type==='video'?`<button class="ib" data-smute aria-label="Ses">${S.sMute?I.mute:I.vol}</button>`:''}<button class="ib" data-smenu aria-label="Seçenekler">${I.dots}</button><button class="ib" data-sx aria-label="Kapat">${I.x}</button></div>
 ${mine&&!g.hl?`<button class="vw" data-views>${I.eye} Etkinlik</button>`:!mine?`<div class="qrx" id="qrx">${['😂','😮','😍','😢','👏','🔥','🎉','💯'].map(e=>`<button data-qrx="${e}">${e}</button>`).join('')}</div><form class="srep"><input placeholder="Mesaj gönder…" maxlength="500" enterkeyhint="send"><button type="button" class="ib" data-slk aria-label="Beğen">${I.heart}</button><button class="ib" aria-label="Gönder">${I.send}</button></form>`:''}`;
 paintStk(it);loadVotes(it);
 const v=SV.el.querySelector('.sw>video');if(v)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});
 if(it.mu&&muOk(it.mu.url)){mus.dataset.p='';mus.muted=!!S.sMute;playMu(it.mu,'s'+it.id)}else mus.pause();
 const f=SV.el.querySelector('.srep');
 if(f){const inp=f.querySelector('input'),q=SV.el.querySelector('#qrx');inp.onfocus=()=>{SV.hold=true;pause(true);q.classList.add('on')};inp.onblur=()=>{setTimeout(()=>{q.classList.remove('on');if(SV){SV.hold=false;pause(false)}},150)};
  f.onsubmit=e=>{e.preventDefault();const x=inp.value.trim();if(!x)return;sendDM(u,{k:'story',x:x.slice(0,500),url:it.url});inp.value='';inp.blur();toast('Mesaj gönderildi')};
  f.querySelector('[data-slk]').onclick=e=>{const b=e.currentTarget;if(b.classList.contains('liked'))return;b.classList.add('liked');S.api.notify(u,{k:'slike',th:tf(it.url,'c_fill,ar_1:1,w_120')}).catch(()=>{})}}
 SV.t0=performance.now();SV.e=0;SV.paused=false;SV.hold=false}
function step(d){SV.i+=d;const g=SV.list[SV.ui];if(SV.i>=g.items.length){SV.ui++;SV.i=0;if(SV.ui>=SV.list.length)return closeStory();const n=SV.list[SV.ui];SV.i=n.hl?0:Math.max(0,n.items.findIndex(s=>!S.seenIds.has(s.id)))}else if(SV.i<0){if(SV.ui>0){SV.ui--;SV.i=SV.list[SV.ui].items.length-1}else SV.i=0}showSeg()}
function tick(){if(!SV)return;const e=SV.paused?SV.e:performance.now()-SV.t0,d=segDur(SV.cur||{}),b=SV.el.querySelectorAll('.bars i')[SV.i];if(b)b.style.width=Math.min(100,e/d*100)+'%';if(e>=d)step(1);requestAnimationFrame(tick)}
function closeStory(){if(!SV)return;{const el=SV.el;el.classList.add('out');setTimeout(()=>el.remove(),240)}SV=null;mus.pause();mus.muted=false;if(!document.querySelector('.sheet:not(.out)'))document.body.classList.remove('noscroll');draw(true)}
function storySheet(html,title){pause(true);SV.hold=true;const s=sheet(title,html);s.style.zIndex=70;s.onclose=()=>{if(SV){SV.hold=false;pause(false)}};return s}
document.addEventListener('click',async e=>{if(!SV||!e.target.closest('.story'))return;const t=e.target,c=x=>t.closest(x),it=SV.cur,g=SV.list[SV.ui],u=g.u;
 if(c('[data-sx]'))return closeStory();
 if(c('[data-sgo]')){closeStory();return u===ME()?tab('me'):go('user',u)}
 if(c('[data-smen]')){const m=c('[data-smen]').dataset.smen;closeStory();return m===ME()?tab('me'):go('user',m)}
 if(c('[data-spost]')){const p=c('[data-spost]').dataset.spost;closeStory();return go('post',p)}
 if(c('[data-qrx]')){const em=c('[data-qrx]').dataset.qrx;sendDM(u,{k:'story',x:em,url:it.url});const fx=document.createElement('div');fx.className='burst';fx.textContent=em;SV.el.appendChild(fx);setTimeout(()=>fx.remove(),900);SV.el.querySelector('.srep input')?.blur();return}
 if(c('[data-vote]')){if(u===ME()||S.votes[it.id])return;const o=+c('[data-vote]').dataset.vote;haptic();try{await S.api.vote(it.id,o);await loadVotes(it);if(!S.votes[it.id]){const cc=[0,0,0,0];cc[o]=1;S.votes[it.id]={c:cc,mine:o,l:[{id:ME(),o}]};paintStk(it)}const qz=(it.st||[]).find(x=>x.k==='quiz');if(qz)toast(o===num(qz.a,0,3,0)?'Doğru cevap! 🎉':'Yanlış cevap 😅')}catch(er){err(er)}return}
 if(c('[data-addy]')){const ad=(it.st||[]).find(x=>x.k==='add');closeStory();return openCamera('story',{ov:[{k:'add',q:ad?.q||'',x:50,y:72,s:8}]})}
 if(c('[data-qask]')){if(u===ME())return showActivity(it);const s=storySheet(`<label class="fld"><span>${esc((it.st||[]).find(o=>o.k==='q')?.q||'Soru')}</span><textarea id="qa" rows="3" maxlength="200" placeholder="Yanıtını yaz…"></textarea></label><button class="btn pri big w" data-ok>Gönder</button>`,'Yanıtla');setTimeout(()=>s.querySelector('#qa').focus(),300);
  s.querySelector('[data-ok]').onclick=async()=>{const x=s.querySelector('#qa').value.trim();if(!x)return;try{await S.api.answer(it.id,x);S.api.notify(u,{k:'ans',x:x.slice(0,80),th:tf(it.url,'c_fill,ar_1:1,w_120')}).catch(()=>{});close(s);toast('Yanıtın gönderildi')}catch(er){err(er)}};return}
 if(c('[data-views]'))return showActivity(it);
 if(c('[data-smenu]')){pause(true);SV.hold=true;const items=u===ME()&&g.hl&&SV.hlRef?[{t:'Öne çıkanı düzenle',ic:I.edit,f:()=>{const h=SV.hlRef;closeStory();hlEdit(u,h)}}]:u===ME()&&!g.hl?[{t:'Etkinlik',ic:I.eye,f:()=>showActivity(it)},{t:'Öne çıkanlara ekle',ic:I.star,f:()=>addToHighlight(it)},{t:'Fotoğrafı kaydet',ic:I.arch,f:()=>{window.open(tf(it.url,'fl_attachment'),'_blank')}},{t:'Sil',ic:I.trash,cls:'red',f:()=>confirmSheet('Hikâye silinsin mi?','','Sil',()=>{S.api.delStory(it.id).then(()=>toast('Hikâye silindi'),err);closeStory()})}]
  :[u!==ME()?{t:muted(u)?'Sesi aç':'Sessize al',ic:I.bellOff,f:()=>toggleMute(u)}:null,u!==ME()?{t:'Şikâyet et',ic:I.flag,cls:'red',f:()=>reportSheet('story',it.id)}:null,{t:'Profile git',ic:I.users,f:()=>{closeStory();u===ME()?tab('me'):go('user',u)}}];
  const m=menuSheet(items);m.style.zIndex=70;m.onclose=()=>{if(SV){SV.hold=false;pause(false)}}}});
async function showActivity(it){const s=storySheet('<div class="empty">Yükleniyor…</div>','Etkinlik');try{const [vw,vt,an]=await Promise.all([S.api.views(it.id),(it.st||[]).some(o=>['poll','quiz','sld'].includes(o.k))?S.api.votes(it.id):[],(it.st||[]).some(o=>o.k==='q')?S.api.answers(it.id):[]]);
 {const miss=[...new Set([...vw,...vt,...an].map(x=>x.id))].filter(x=>UID_OK.test(x)&&!(x in USERS_RAW));if(miss.length&&S.api.getUsers)try{usersPut(await S.api.getUsers(miss))}catch(_){}}
 const poll=(it.st||[]).find(o=>o.k==='poll'),quiz=(it.st||[]).find(o=>o.k==='quiz'),sld=(it.st||[]).find(o=>o.k==='sld');const vl=vw.filter(x=>S.users[x.id]).sort((a,b)=>b.t-a.t);
 s.querySelector('.cbody').innerHTML=(quiz?`<p class="sec" style="padding:4px 0">Test: ${esc(quiz.q||'')}</p>${(quiz.o||[]).map((t,j)=>`<div class="pres"><b>${j===num(quiz.a,0,3,0)?'✓ ':''}${esc(t)}</b> · ${vt.filter(v=>v.o===j).length} kişi<div class="stack2">${vt.filter(v=>v.o===j&&S.users[v.id]).slice(0,8).map(v=>av(v.id,24,'no')).join('')}</div></div>`).join('')}`:'')+(sld?`<p class="sec" style="padding:4px 0">${esc(sld.e||'😍')} ${esc(sld.q||'Kaydırıcı')} · ortalama %${vt.length?Math.round(vt.reduce((a,v)=>a+(+v.o||0),0)/vt.length):0}</p><div class="ul" style="margin:0 -16px">${vt.filter(v=>S.users[v.id]).sort((a,b)=>b.o-a.o).map(v=>`<div>${av(v.id,32,'no')}<div class="tx"><b>${esc(handle(v.id))}</b></div><span class="slres"><i style="width:${+v.o||0}%"></i></span><b>%${+v.o||0}</b></div>`).join('')}</div>`:'')+(poll?`<p class="sec" style="padding:4px 0">Anket: ${esc(poll.q||'')}</p>${[0,1].map(j=>`<div class="pres"><b>${esc(poll.o?.[j]||'')}</b> · ${vt.filter(v=>v.o===j).length} oy<div class="stack2">${vt.filter(v=>v.o===j&&S.users[v.id]).slice(0,8).map(v=>av(v.id,24,'no')).join('')}</div></div>`).join('')}`:'')+
 (an.length?`<p class="sec" style="padding:12px 0 4px">Yanıtlar (${an.length})</p><div class="ul" style="margin:0 -16px">${an.filter(a=>S.users[a.id]).map(a=>`<div>${av(a.id,40,'no')}<div class="tx"><b>${esc(handle(a.id))}</b><small style="color:var(--ink)">${esc(a.x)}</small></div><button class="btn sm" data-ansrep="${esc(a.id)}|${esc(a.x)}">Yanıtla</button></div>`).join('')}</div>`:'')+
 `<p class="sec" style="padding:12px 0 4px">${I.eye.replace('class="i"','class="i" style="display:inline;width:18px;height:18px;vertical-align:-3px"')} ${vl.length} kişi gördü</p>`+(vl.length?`<div class="ul" style="margin:0 -16px">${vl.map(x=>`<div>${av(x.id,40,'no')}<div class="tx"><b>${esc(handle(x.id))}</b><small>${ago(x.t)}</small></div>${arr(it,'likers').includes(x.id)?'<span style="color:var(--red)">♥</span>':''}<button class="ib" data-go2="${esc(cidOf(x.id))}" aria-label="Mesaj">${I.send}</button></div>`).join('')}</div>`:'<p class="mute">Henüz kimse görmedi.</p>');
 s.addEventListener('click',e=>{const b=e.target.closest('[data-go2]');if(b){close(s);closeStory();go('chat',b.dataset.go2)}const r=e.target.closest('[data-ansrep]');if(r){const ar=r.dataset.ansrep,k=ar.indexOf('|'),uid=ar.slice(0,k),x=ar.slice(k+1);close(s);closeStory();go('chat',cidOf(uid));setTimeout(()=>{const i=$('#cin');if(i){i.value='“'+x.slice(0,60)+'” → ';i.focus()}},400)}})}catch(e){s.querySelector('.cbody').innerHTML='<div class="empty">Yüklenemedi.</div>'}}

/* ---------- highlights ---------- */
async function addToHighlight(it){if(!S.hl[ME()])await loadHl(ME(),true);if(!SV)return;const mine=S.hl[ME()]||[];const s=storySheet(`<div class="ul" style="margin:0 -16px"><button data-nh>${`<span class="hic">${I.plus}</span>`}<div class="tx"><b>Yeni öne çıkan</b></div></button>${mine.map(h=>`<button data-hid="${esc(h.id)}"><span class="hlc">${thumb(h.cover||h.items?.[0],120)}</span><div class="tx"><b>${esc(h.title)}</b><small>${(h.items||[]).length} hikâye</small></div></button>`).join('')}</div>`,'Öne çıkanlara ekle');
 const item={sid:it.id,url:it.url,type:it.type,t:it.t,...(it.mu?{mu:it.mu}:{}),...(it.ov?.length?{ov:it.ov}:{}),...(it.st?.length?{st:it.st}:{}),...(it.dr?{dr:it.dr}:{})};
 s.addEventListener('click',async e=>{if(e.target.closest('[data-nh]')){close(s);const t=await promptSheet('Öne çıkan adı','Örn: Tatil',16);if(!t)return;try{await S.api.addHighlight({title:t,items:[item],t:Date.now()});delete S.hl[ME()];loadHl(ME());toast('Öne çıkanlara eklendi')}catch(er){err(er)}return}
  const b=e.target.closest('[data-hid]');if(!b)return;const h=mine.find(x=>x.id===b.dataset.hid);close(s);try{await S.api.updateHighlight(h.id,{items:[...(h.items||[]),item].slice(-100)});delete S.hl[ME()];loadHl(ME());toast(h.title+' öne çıkanına eklendi')}catch(er){err(er)}})}
function promptSheet(title,ph,max=60,val=''){return new Promise(res=>{const s=sheet(title,`<input class="pin1" id="pi" maxlength="${max}" placeholder="${esc(ph)}" value="${esc(val)}"><button class="btn pri big w" data-ok>Tamam</button>`);let done=false;s.onclose=()=>{if(!done)res(null)};setTimeout(()=>s.querySelector('#pi').focus(),300);
 s.querySelector('[data-ok]').onclick=()=>{done=true;const v=s.querySelector('#pi').value.trim();close(s);res(v||null)};s.querySelector('#pi').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();s.querySelector('[data-ok]').click()}})})}
async function newHighlight(){const mine=S.stories.filter(s=>s.u===ME()).sort((a,b)=>b.t-a.t);if(!mine.length)return toast('Önce bir hikâye paylaş, sonra öne çıkanlara ekleyebilirsin');const sel=[];
 const s=sheet('Yeni öne çıkan',`<label class="fld"><span>Başlık</span><input id="ht" maxlength="16" placeholder="Örn: Tatil"></label><span class="hint">Hikâyeleri seç. İlk seçtiğin kapak olur.</span><div class="pick">${mine.map(x=>`<button data-sid="${esc(x.id)}">${thumb(x,300,'9:16')}<span class="pdate">${new Date(x.t).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</span><b class="pn"></b></button>`).join('')}</div>`,{nx:'<button class="nx" data-ok>Ekle</button>'});
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-sid]');if(b){const id=b.dataset.sid,k=sel.indexOf(id);k<0?sel.push(id):sel.splice(k,1);s.querySelectorAll('[data-sid]').forEach(x=>{const n=sel.indexOf(x.dataset.sid);x.classList.toggle('on',n>=0);x.querySelector('.pn').textContent=n>=0?n+1:''});return}
  const ok=e.target.closest('[data-ok]');if(!ok||ok.disabled)return;if(!sel.length)return toast('En az bir hikâye seç');const title=s.querySelector('#ht').value.trim()||'Öne çıkan';ok.disabled=true;
  try{const items=sel.map(id=>mine.find(x=>x.id===id)).map(x=>({sid:x.id,url:x.url,type:x.type,t:x.t,...(x.mu?{mu:x.mu}:{}),...(x.ov?.length?{ov:x.ov}:{}),...(x.st?.length?{st:x.st}:{}),...(x.dr?{dr:x.dr}:{})}));await S.api.addHighlight({title:title.slice(0,16),cover:items[0],items,t:Date.now()});close(s);delete S.hl[ME()];loadHl(ME());toast('Öne çıkanlara eklendi')}catch(er){err(er);ok.disabled=false}})}

/* emoji slider interaction in the story viewer */
document.addEventListener('pointerdown',e=>{const tr=e.target.closest('.story [data-sld]');if(!tr||!SV)return;const it=SV.cur,g=SV.list[SV.ui];if(g.u===ME()||S.votes[it.id])return;e.preventDefault();e.stopPropagation();pause(true);SV.hold=true;
 const knob=tr.querySelector('.slknob'),fill=tr.querySelector('.slfill');let v=0;const set=x=>{const r=tr.getBoundingClientRect();v=Math.round(Math.min(1,Math.max(0,(x-r.left)/r.width))*100);knob.style.left=v+'%';fill.style.width=v+'%';knob.style.transform=`translate(-50%,-50%) scale(${1+v/120})`};set(e.clientX);try{tr.setPointerCapture(e.pointerId)}catch(_){}
 const mv=ev=>set(ev.clientX),up=async()=>{tr.removeEventListener('pointermove',mv);tr.removeEventListener('pointerup',up);tr.removeEventListener('pointercancel',up);SV.hold=false;pause(false);haptic();
  try{await S.api.vote(it.id,v);await loadVotes(it);if(!S.votes[it.id]){S.votes[it.id]={c:[0,0,0,0],mine:v,l:[{id:ME(),o:v}]};paintStk(it)}}catch(er){err(er)}};
 tr.addEventListener('pointermove',mv);tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up)},true);

/* ===================== Medya, mesajlar, eylemler ===================== */
const mus=new Audio();mus.loop=true;const vAu=new Audio();
function setSound(pid){const p=findP(pid);S.playing=pid;document.querySelectorAll('.post video[data-v]').forEach(v=>{const a=v.closest('.post');v.muted=S.muted||a.dataset.id!==pid||!!p?.mu});
 if(p?.mu&&!S.muted&&muOk(p.mu.url))playMu(p.mu,pid);else{mus.pause();mus.dataset.p=''}
 document.querySelectorAll('.post .mbtn').forEach(b=>b.innerHTML=!S.muted&&b.closest('.post').dataset.id===pid?I.vol:I.mute)}
const observedPosts=new Set();
const pio=new IntersectionObserver(es=>{for(const e of es){const a=e.target,v=a.querySelectorAll('video[data-v]');
 if(e.isIntersecting){v.forEach(x=>x.play().catch(()=>{}));if(!S.muted&&a.dataset.snd)setSound(a.dataset.id)}else{v.forEach(x=>x.pause());if(S.playing===a.dataset.id){mus.pause();S.playing=null}}}},{threshold:.6});
function observeMedia(){const current=new Set(document.querySelectorAll('.post'));for(const a of observedPosts)if(!document.contains(a)){pio.unobserve(a);observedPosts.delete(a)}for(const a of current)if(!observedPosts.has(a)){observedPosts.add(a);pio.observe(a)}}
let rio=null;
function bindReels(){const box=$('#reels');if(!box)return;
 if(!rio||rio.root!==box){rio&&rio.disconnect();rio=new IntersectionObserver(es=>es.forEach(e=>{const r=e.target,v=r.querySelector('video'),p=S.reels.find(x=>x.id===r.dataset.id);if(!v)return;if(e.isIntersecting){const fresh=box._cur!==r;box._cur=r;v.muted=S.muted||!!p?.mu;if(fresh)v.currentTime=0;v.play().catch(()=>{if(!v.muted){v.muted=true;v.play().catch(()=>{})}});if(fresh)reelSeen(r.dataset.id);if(fresh){/* hız: sıradaki iki reels'i şimdiden indirmeye başla, kaydırınca anında oynasın */let nx=r;for(let k=0;k<2;k++){nx=nx?.nextElementSibling;const nv=nx?.querySelector?.('video');if(nv&&nv.preload!=='auto'){nv.preload='auto';try{nv.load()}catch(_){}}}}if(fresh){if(p?.mu&&!S.muted&&muOk(p.mu.url)){mus.dataset.p='';playMu(p.mu,'r'+p.id)}else mus.pause()}}else v.pause()}),{root:box,threshold:.7})}
 box.querySelectorAll('.reel').forEach(r=>{if(!r._ob){r._ob=1;rio.observe(r)}const v=r.querySelector('video'),bar=r.querySelector('.rprog i');if(!v||v._tu)return;v._tu=1;v.addEventListener('timeupdate',()=>{if(v.duration&&!r.classList.contains('seeking'))bar.style.width=(v.currentTime/v.duration*100)+'%'})});reelsExtra(box);reelKick(box)}
/* Klipler açılınca ekrandaki ilk klip oynamıyordu: gözlemci yalnızca görünürlük DEĞİŞİNCE tetikleniyor; sekmeye geri dönünce ya da ilk oynatma reddedilince ilk klip duruk kalıyordu */
function reelKick(box){requestAnimationFrame(()=>{if(!box.isConnected||document.visibilityState!=='visible')return;const rs=box.querySelectorAll('.reel');if(!rs.length)return;const i=Math.max(0,Math.min(rs.length-1,Math.round(box.scrollTop/(box.clientHeight||1)))),r=rs[i],v=r.querySelector('video');if(!v)return;rs.forEach(o=>{if(o!==r){const ov=o.querySelector('video');ov&&!ov.paused&&ov.pause()}});if(box._cur!==r){box._cur=r;try{v.currentTime=0}catch(e){}reelSeen(r.dataset.id)}if(v.paused){const p=S.reels.find(x=>x.id===r.dataset.id);v.muted=S.muted||!!p?.mu;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}})}
function carSync(c,show){const i=Math.round(c.scrollLeft/c.clientWidth),a=c.closest('.post');if(!a)return;a.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',i===j));const n=a.querySelector('.cnt');if(n){n.textContent=(i+1)+'/'+c.children.length;if(show){n.classList.add('show');clearTimeout(n._t);n._t=setTimeout(()=>n.classList.remove('show'),1500)}}}
function bindCar(){document.querySelectorAll('.car').forEach(c=>{if(c._b){if(c.scrollLeft>0)carSync(c);return}c._b=1;c.addEventListener('scroll',()=>carSync(c,1),{passive:true})})}

/* ---------- chat actions ---------- */
function takeReply(cid){if(!replyTo||cur.v!=='chat'||cur.a!==cid)return null;const r={id:replyTo.id,x:rpText(replyTo).slice(0,80),from:replyTo.from};replyTo=null;paintReply();return r}
async function sendTo(cid,msg,ob0){const ci=chatInfo(cid);if(vanishOn(ci.c)&&msg.k!=='sys')msg.vm=1;if(!ci.g&&(blocked(ci.other)||blockedMe(ci.other))){if(ob0)outboxFail(ob0,{code:'permission-denied'});else toast('Bu kişiyle mesajlaşamazsın');return}
 /* tekrar denemede (ob0) ilk zaman damgası korunur; yeni mesajlar ve iletilenler her zaman şimdiki zamanı alır */
 msg.t=ob0&&ob0.t>0?ob0.t:Date.now();
 if(ob0){ob0.t=msg.t;ob0.pending=1;ob0.failed=0}
 const rp0=ob0?ob0.rp:msg.k==='sys'?null:takeReply(cid);if(rp0)msg.rp=rp0;
 const ob=ob0||outboxAdd(cid,msg);
 /* If a previous attempt reached Firestore but its acknowledgement was lost, don't send the same visible message twice. */
 const already=!!ob0&&chatMsgs.some(m=>m.from===ME()&&m.t===msg.t&&m.k===msg.k&&(msg.k==='t'||msg.k==='sys'?m.x===msg.x:m.url===msg.url));
 if(already){outboxDone(ob);return true}
 ob.mid=ob.mid||`${ME()}_${msg.t}_${Math.random().toString(36).slice(2,8)}`;
 try{await S.api.sendMsg(cid,ci.g?ci.m:[ME(),ci.other].sort(),{...msg},ci.c?{}:{by:ME()},ob.mid);outboxDone(ob);if(!chatSub&&chatFor===cid){const f=S.chatStart;S.chatStart=null;f?f():(chatFor=null,cur.v==='chat'&&cur.a===cid&&openChat(cid))}return true}catch(e){outboxFail(ob,e);return false}}
const sendDM=(u,msg)=>sendTo(cidOf(u),msg);
let rec=null,recT=null,recBusy=false;
async function startRec(hold){if(rec||recBusy)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Bu tarayıcı ses kaydını desteklemiyor');
 let st=null;const cid=cur.a;recBusy=true;S.recLock=0;
 try{st=await navigator.mediaDevices.getUserMedia({audio:true});recBusy=false;if(S.recLock===2||cur.v!=='chat'||cur.a!==cid||!$('#cbar')){S.recLock=0;st.getTracks().forEach(t=>t.stop());return}const mt=MediaRecorder.isTypeSupported?.('audio/mp4')?'audio/mp4':MediaRecorder.isTypeSupported?.('audio/webm')?'audio/webm':'';const mr=new MediaRecorder(st,mt?{mimeType:mt}:undefined),ch=[];
  mr.ondataavailable=e=>e.data.size&&ch.push(e.data);rec={mr,st,ch,t0:Date.now(),mt:mr.mimeType||mt||'audio/mp4',cid};mr.onerror=()=>{st.getTracks().forEach(t=>t.stop());if(rec?.mr===mr)rec=null;clearInterval(recT);toast('Ses kaydı sırasında hata oluştu')};mr.start();$('#cbar').innerHTML=barHTML();if(S.recLock===1){S.recLock=0;recLockUI()}
  recT=setInterval(()=>{const el=$('#rect');if(el&&rec)el.textContent=fmtT((Date.now()-rec.t0)/1000);if(rec&&Date.now()-rec.t0>180000)stopRec(true)},250)}catch(e){recBusy=false;st&&st.getTracks().forEach(t=>t.stop());toast('Mikrofon izni gerekiyor')}}
/* mic was tapped (not held): keep recording until Gönder / trash */
function recLockUI(){if(!rec)return;rec.locked=true;const h=$('#recslide .slh');if(h)h.textContent='Kaydediliyor · bitince Gönder’e dokun'}
function stopRec(send){if(!rec)return;const r=rec;rec=null;clearInterval(recT);const cid=r.cid||cur.a;
 r.mr.onstop=async()=>{r.st.getTracks().forEach(t=>t.stop());if(!send)return;const dur=(Date.now()-r.t0)/1000;if(dur<1)return toast('Çok kısa');
  const blob=new Blob(r.ch,{type:r.mt});if(blob.size<500)return toast('Ses kaydedilemedi, mikrofon iznini kontrol et');const f=new File([blob],'ses.'+(r.mt.includes('webm')?'webm':'m4a'),{type:r.mt.split(';')[0]});sendVoice(f,Math.round(dur),cid)};
 try{r.mr.stop()}catch(e){r.st.getTracks().forEach(t=>t.stop());toast('Ses kaydı durdurulamadı')}const b=$('#cbar');if(b)b.innerHTML=barHTML()}
function playVoice(url){if(vAu.dataset.src===url&&!vAu.paused){vAu.pause();return renderChat()}vAu.src=url;vAu.dataset.src=url;vAu.play().catch(()=>toast('Ses çalınamadı'));vAu.onended=vAu.onpause=()=>renderChat();renderChat()}
async function sendMedia(files,cid=cur.a,vo=0,retry=null){for(const f of files.slice(0,10)){if(tooBig(f)){toast('Dosya çok büyük (en fazla 95 MB)');continue}const isV=f.type.startsWith('video/'),loc=URL.createObjectURL(f);
  const oldUrl=retry?.local&&typeof retry.url==='string'&&retry.url.startsWith('blob:')?retry.url:null;const ob=retry||outboxAdd(cid,{k:isV?'video':'img',url:loc,x:'',t:Date.now(),...(vo?{vo}:{}),...((r=>r?{rp:r}:{})(takeReply(cid)))});ob.url=loc;ob.local=1;if(oldUrl&&oldUrl!==loc)URL.revokeObjectURL(oldUrl);ob.file=f;ob.prog=.02;ob.pending=1;ob.failed=0;S.toBottom=1;if(cur.v==='chat'&&cur.a===cid)renderChat();let lt=0;
  try{const r=await upload(f,p=>{ob.prog=Math.max(.02,Math.min(.97,p));const n=Date.now();if(n-lt>120&&cur.v==='chat'&&cur.a===cid){lt=n;renderChat()}});ob.prog=1;await sendTo(cid,{k:isV?'video':'img',url:r.url,x:'',...(vo?{vo}:{}),...(ob.t?{t:ob.t}:{})},ob)}catch(e){outboxFail(ob,e)}}}
function msgMenu(mid){const m=chatMsgs.find(x=>x.id===mid);if(!m)return;const mine=m.from===ME();
 const s=sheet('',`<div class="rxbar">${['❤️','😂','😮','😢','😡','👍'].map(e=>`<button data-rx="${e}" class="${m.re?.[ME()]===e?'on':''}">${e}</button>`).join('')}<button data-rxp class="rxp" aria-label="Diğer emojiler">${I.plus}</button></div><div class="menu">
  <button data-mm="rp">${I.reply} Yanıtla</button>${['t','img','video','post','voice'].includes(m.k)&&!m.vo&&(m.x||m.url||m.p)?`<button data-mm="fw">${I.fwd} İlet</button>`:''}${m.x?`<button data-mm="cp">${I.copy} Kopyala</button>`:''}${['img','video'].includes(m.k)&&!m.vo&&okUrl(m.url)&&!String(m.url).startsWith('blob:')?`<button data-mm="dl"><svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg> Telefona kaydet</button>`:''}${m.re?.[ME()]?`<button data-mm="ur">Tepkiyi kaldır</button>`:''}${mine&&m.k==='t'&&m.x&&Date.now()-m.t<15*60e3?`<button data-mm="ed">${I.edit} Düzenle</button>`:''}${mine?`<button class="red" data-mm="un">${I.undo} Gönderimi geri al</button>`:`<button class="red" data-mm="rep">${I.flag} Şikâyet et</button>`}<button data-x>İptal</button></div>`,{pad:0});focusify(s,mid);
 s.addEventListener('click',e=>{if(e.target.closest('[data-rxp]')){close(s);return emojiPicker('Tepki ver',em=>S.api.react(cur.a,mid,em).catch(err))}const r=e.target.closest('[data-rx]');if(r){close(s);S.api.react(cur.a,mid,m.re?.[ME()]===r.dataset.rx?null:r.dataset.rx).catch(err);return}
  const k=e.target.closest('[data-mm]')?.dataset.mm;if(!k)return;close(s);
  if(k==='rp')setReply(m);
  if(k==='dl'){toast('Kaydediliyor…');fetch(m.url).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>saveToDevice(b,'kare-'+mid+(m.k==='video'?'.mp4':'.jpg'))).catch(e=>{if(e?.name!=='AbortError')toast('Kaydedilemedi')})}
  if(k==='ed')editMsg(m);
  if(k==='fw')forwardMsg(m);
  if(k==='cp')navigator.clipboard?.writeText(m.x).then(()=>toast('Kopyalandı'),()=>{});
  if(k==='ur')S.api.react(cur.a,mid,null).catch(err);
  if(k==='un')unsendMsg(cur.a,m);
  if(k==='rep')reportSheet('message',cur.a+'/'+mid)})}
function setReply(m){const atB=innerHeight+scrollY>=document.body.scrollHeight-140;replyTo=m;paintReply();if(atB)scrollTo(0,document.body.scrollHeight);$('#cin')?.focus()}
/* unsend; if it was the chat's last message, the inbox preview falls back to the one before it */
async function unsendMsg(cid,m){try{await S.api.unsend(cid,m.id);toast('Mesaj geri alındı');const c=S.chats.find(x=>x.id===cid);if(!c?.last||c.last.t!==m.t||c.last.from!==m.from)return;
 const pv=chatMsgs.filter(x=>x.id!==m.id&&x.t<=m.t).at(-1);await S.api.chatFlag2(cid,'last',pv?{x:String(pv.x||''),k:pv.k||'t',from:pv.from,t:pv.t}:{x:'Mesajı geri aldı',k:'sys',from:ME(),t:m.t})}catch(e){err(e)}}
function newChatSheet(){const sel=new Set();const s=sheet('Yeni mesaj',`<div class="search" style="position:static;padding:0 0 6px"><label>Kime: <input id="ncq" placeholder="Ara…" autocomplete="off"></label></div><div id="ncsel" class="chips" style="padding:0 0 6px"></div><div class="ul" id="ncl" style="margin:0 -16px"></div><div id="gn" style="display:none"><label class="fld"><span>Grup adı (isteğe bağlı)</span><input id="gname" maxlength="40" placeholder="Örn: Spor ekibi"></label></div><button class="btn pri big w" data-start disabled>Sohbet başlat</button>`);
 const paint=()=>{const q=s.querySelector('#ncq').value.toLocaleLowerCase('tr');s.querySelector('#ncl').innerHTML=[...new Set([...(q?[]:[...following(ME()),...followers(ME())]),...userSearch(q,()=>paint())])].filter(u=>u!==ME()&&!hidden(u)&&(U(u).h+' '+(U(u).n||'')).toLocaleLowerCase('tr').includes(q)).sort((a,b)=>isFol(b)-isFol(a)).slice(0,60).map(u=>`<button data-pk="${esc(u)}">${avOn(u,44)}<div class="tx"><b>${esc(U(u).n||handle(u))}</b><small>${esc(handle(u))}</small></div><span class="chk${sel.has(u)?' on':''}">${I.check}</span></button>`).join('')||'<div class="empty">Kimse bulunamadı.</div>';
  s.querySelector('#ncsel').innerHTML=[...sel].map(u=>`<span class="chip">${esc(handle(u))}<button data-pk="${esc(u)}" aria-label="Kaldır">${I.x}</button></span>`).join('');s.querySelector('#gn').style.display=sel.size>1?'':'none';const st=s.querySelector('[data-start]');st.disabled=!sel.size;st.textContent=sel.size>1?'Grup sohbeti oluştur':'Sohbet başlat'};
 paint();s.querySelector('#ncq').oninput=paint;
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-pk]');if(b){const u=b.dataset.pk;sel.has(u)?sel.delete(u):sel.add(u);return paint()}
  const st=e.target.closest('[data-start]');if(!st||st.disabled)return;
  if(sel.size===1){close(s);return go('chat',cidOf([...sel][0]))}
  st.disabled=true;try{const name=(s.querySelector('#gname').value.trim()||[...sel].slice(0,3).map(handle).join(', ')).slice(0,40);const id=await S.api.newGroup([ME(),...sel].slice(0,32),name);close(s);go('chat',id)}catch(er){err(er);st.disabled=false}})}
function chatInfoSheet(){const ci=chatInfo(cur.a),c=ci.c,mu=!!c?.mu?.[ME()];
 if(!ci.g)return menuSheet([{t:'Profili gör',ic:I.users,f:()=>go('user',ci.other)},c?{t:chatPinned(c)?'Sabitlemeyi kaldır':'Sohbeti sabitle',ic:I.pin,f:()=>pinChat(ci.id)}:null,c?{t:vanishOn(c)?'Kaybolan mesaj modunu kapat':'Kaybolan mesaj modu 👻',ic:I.eyeoff,f:()=>toggleVanish(ci.id)}:null,{t:'Fotoğraflar ve videolar',ic:I.grid,f:mediaSheet},{t:'Anket oluştur',ic:I.grid,f:pollSheet},{t:'Sohbette ara',ic:I.search||I.eye,f:chatSearch},c?{t:'Tema',ic:I.smile,f:()=>themeSheet(ci.id)}:null,c?{t:mu?'Mesaj bildirimlerini aç':'Sessize al',ic:I.bellOff,f:()=>S.api.chatFlag(ci.id,'mu',mu?null:true).then(()=>toast(mu?'Sesi açıldı':'Sohbet sessize alındı'),err)}:null,c?{t:'Sohbeti sil',ic:I.trash,cls:'red',f:()=>confirmSheet('Sohbet silinsin mi?','Mesajlar sadece senden silinir, karşı taraf görmeye devam eder.','Sil',()=>S.api.chatFlag(ci.id,'hid',Date.now()).then(()=>{back();toast('Sohbet silindi')},err))}:null,{t:blocked(ci.other)?'Engeli kaldır':'Engelle',ic:I.ban,cls:'red',f:()=>blocked(ci.other)?unblock(ci.other):confirmBlock(ci.other)},{t:'Şikâyet et',ic:I.flag,cls:'red',f:()=>reportSheet('user',ci.other)}]);
 const adm=ci.adm===ME();
 const s=sheet(esc(ci.name||'Grup'),`<div style="text-align:center;margin-bottom:12px">${groupAv(ci,70)}</div><button class="btn w" data-gpoll>📊 Anket oluştur</button><button class="btn w" data-gsearch>Sohbette ara</button><button class="btn w" data-gtheme>Tema</button><button class="btn w" data-gpin>${chatPinned(c)?'Sabitlemeyi kaldır':'Sohbeti sabitle'}</button>${adm?'<button class="btn w" data-ren>Grup adını değiştir</button>':''}<div class="srow"><span class="sic">${I.bellOff}</span><span class="st1">Mesajları sessize al</span>${tgl(mu,'data-gmu')}</div><p class="sec" style="padding:8px 0">${ci.m.length} üye</p><div class="ul" style="margin:0 -16px">${ci.m.map(u=>`<div><button data-gou="${esc(u)}">${avOn(u,44)}</button><div class="tx"><b>${esc(handle(u))}</b><small>${u===ci.adm?'Yönetici':esc(U(u).n||'')}</small></div>${adm&&u!==ME()?`<button class="btn sm" data-kick="${esc(u)}">Çıkar</button>`:''}</div>`).join('')}</div>${adm?'<button class="btn w" data-addm>Kişi ekle</button>':''}<button class="btn w" data-gmedia>Fotoğraflar ve videolar</button><button class="btn w" data-gdel style="color:var(--red)">Sohbeti sil</button><button class="btn w" data-leave style="color:var(--red)">Gruptan ayrıl</button>`);
 s.addEventListener('click',async e=>{const t=e.target,cc=x=>t.closest(x);if(cc('[data-gmedia]')){close(s);return mediaSheet()}if(cc('[data-gpoll]')){close(s);return pollSheet()}if(cc('[data-gsearch]')){close(s);return chatSearch()}if(cc('[data-gtheme]')){close(s);return themeSheet(ci.id)}if(cc('[data-gpin]')){close(s);return pinChat(ci.id)}
  if(cc('[data-gou]')){close(s);const u=cc('[data-gou]').dataset.gou;return u===ME()?tab('me'):go('user',u)}
  if(cc('[data-gmu]')){S.api.chatFlag(ci.id,'mu',mu?null:true).catch(err);close(s);return toast(mu?'Sesi açıldı':'Sessize alındı')}
  if(cc('[data-ren]')){close(s);const n=await promptSheet('Grup adı','Grup adı',40,ci.name||'');if(n)S.api.renameGroup(ci.id,n).catch(err);return}
  const k=cc('[data-kick]');if(k){try{await S.api.setMembers(ci.id,ci.m.filter(x=>x!==k.dataset.kick));close(s)}catch(er){err(er)}return}
  if(cc('[data-gdel]')){close(s);return confirmSheet('Sohbet silinsin mi?','Mesajlar sadece senden silinir.','Sil',()=>S.api.chatFlag(ci.id,'hid',Date.now()).then(()=>back(),err))}
  if(cc('[data-leave]')){close(s);confirmSheet('Gruptan ayrılsın mı?','Bu sohbeti artık göremeyeceksin.','Ayrıl',async()=>{try{await S.api.setMembers(ci.id,ci.m.filter(x=>x!==ME()));chatSub&&chatSub();chatSub=null;chatFor=null;tab('home');go('dms')}catch(er){err(er)}})}
  if(cc('[data-addm]')){close(s);pickUser('Kişi ekle',async u=>{const now=chatInfo(ci.id);if(now.m.length>=32)return toast('Grup en fazla 32 kişi olabilir');try{await S.api.setMembers(ci.id,[...now.m,u]);toast(handle(u)+' eklendi')}catch(er){err(er)}},ci.m)}})}

/* ---------- share ---------- */
function sharePost(p){const sel=new Set();const chats=S.chats.filter(c=>c.last&&!chatReq(c)).sort((a,b)=>(b.last?.t||0)-(a.last?.t||0)).map(c=>c.id);const ppl=[...following(ME()),...followers(ME())].filter(u=>!hidden(u)&&S.users[u]).map(cidOf);const ids=[...new Set([...chats,...ppl])];
 const s=sheet('',`<div class="search" style="position:static;padding:0 0 10px"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="shq" type="search" placeholder="Ara" autocomplete="off"></label></div><div class="shgrid" id="shg"></div><div id="shm" style="display:none"><input class="pin1" id="shx" maxlength="500" placeholder="Mesaj yaz…"><button class="btn pri big w" data-send>Gönder</button></div>
 <div class="shrow"><button data-sh="story"><span>${I.plus}</span>Hikâyene ekle</button><button data-sh="copy"><span>${I.link}</span>Bağlantıyı kopyala</button>${navigator.share?`<button data-sh="native"><span>${I.send}</span>Paylaş…</button>`:''}</div>`);
 const paint=()=>{const q=s.querySelector('#shq').value.toLocaleLowerCase('tr');s.querySelector('#shg').innerHTML=ids.map(cid=>{const ci=chatInfo(cid),name=ci.g?ci.name||'Grup':U(ci.other).n||handle(ci.other);if(q&&!(name+' '+(ci.other?handle(ci.other):'')).toLocaleLowerCase('tr').includes(q))return'';return `<button data-to="${esc(cid)}" class="${sel.has(cid)?'on':''}">${ci.g?groupAv(ci,52):av(ci.other,60,'no')}<span>${esc(name)}</span><i class="chk${sel.has(cid)?' on':''}">${I.check}</i></button>`}).join('')||'<div class="empty" style="grid-column:1/-1">Kimse yok.</div>';s.querySelector('#shm').style.display=sel.size?'':'none'};
 paint();s.querySelector('#shq').oninput=paint;
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-to]');if(b){const c=b.dataset.to;sel.has(c)?sel.delete(c):sel.add(c);return paint()}
  if(e.target.closest('[data-send]')){const x=s.querySelector('#shx').value.trim(),to=[...sel];close(s);let ok=0;for(const cid of to){if(await sendTo(cid,{k:'post',p:p.id,x:''}))ok++;if(x)await sendTo(cid,{k:'t',x})}if(ok)toast(ok>1?ok+' sohbete gönderildi':'Gönderildi');return}
  const k=e.target.closest('[data-sh]')?.dataset.sh;if(!k)return;close(s);
  if(k==='copy')copyLink('#p-'+p.id);
  if(k==='native')navigator.share({title:'Kare',text:(p.cap||'').slice(0,80),url:webBase()+'#p-'+p.id}).catch(()=>{});
  if(k==='story')shareToStory(p)})}
async function shareToStory(p){const m=p.media?.[0];if(!m)return;const bgs=[['#ff5a36','#e0246b'],['#1f6bff','#8e5cff'],['#111111','#3a3a3a'],['#1fc05a','#0b7a5a']];const g=bgs[Math.floor(Math.random()*bgs.length)];
 addStory({bg:`linear-gradient(160deg,${g[0]},${g[1]})`,cols:g,ov:[{k:'post',p:p.id,x:50,y:46,s:8}]})}
function copyLink(h=''){const u=webBase()+h;navigator.clipboard?.writeText(u).then(()=>toast('Bağlantı kopyalandı'),()=>toast(u))}

/* ---------- profile & account ---------- */
function editProfile(){let nav=null,navUrl=null;const me=S.me;const s=sheet('Profili düzenle',`<div style="text-align:center;margin-bottom:14px"><div style="display:inline-block" id="eav">${av(ME(),86,'no')}</div><br><button class="blue" style="font-weight:600;height:40px" id="eph">Fotoğrafı değiştir</button>${okUrl(me.av)?' · <button class="mute" style="height:40px" id="erm">Kaldır</button>':''}</div>
 <label class="fld"><span>Ad</span><input id="en" value="${esc(me.n||'')}" maxlength="30"></label>
 <label class="fld"><span>Kullanıcı adı</span><input id="eh" value="${esc(me.h)}" maxlength="24" autocapitalize="none" autocomplete="off"></label><div class="hint" id="ehh"></div>
 <label class="fld"><span>Kategori</span><input id="ec" value="${esc(me.cat||'')}" maxlength="30" placeholder="Örn: Sporcu, Öğrenci, Fotoğrafçı"></label>
 <label class="fld"><span>Biyografi <em id="ebc" class="mute">${(me.bio||'').length}/150</em></span><textarea id="eb" rows="3" maxlength="150">${esc(me.bio||'')}</textarea></label>
 <label class="fld"><span>Bağlantılar (en fazla 5)</span><input id="el" value="${esc(me.link||'')}" maxlength="200" type="url" inputmode="url" autocapitalize="none" placeholder="https://"></label><div id="elx">${userLinks(me).slice(1).map(x=>`<input class="elx" value="${esc(x)}" maxlength="200" type="url" inputmode="url" autocapitalize="none" placeholder="https://">`).join('')}</div><button type="button" class="lnk" data-addlink>+ Bağlantı ekle</button>`,{nx:'<button class="nx" data-ok>Bitti</button>'});
 s.onclose=()=>{if(navUrl)URL.revokeObjectURL(navUrl)};
 s.querySelector('#eph').onclick=async()=>{const [f]=await pick(false,'image/*');if(!f||!s.isConnected)return;if(navUrl)URL.revokeObjectURL(navUrl);nav=f;navUrl=URL.createObjectURL(f);s.querySelector('#eav').innerHTML=`<div class="av" style="width:86px;height:86px"><img src="${esc(navUrl)}" alt=""></div>`};
 s.querySelector('#erm')?.addEventListener('click',()=>{if(navUrl){URL.revokeObjectURL(navUrl);navUrl=null}nav='rm';s.querySelector('#eav').innerHTML=`<div class="av" style="width:86px;height:86px;background:var(--soft)"></div>`});
 s.querySelector('#eb').oninput=e=>s.querySelector('#ebc').textContent=e.target.value.length+'/150';
 let hT;s.querySelector('#eh').oninput=e=>{const h=e.target.value.trim().toLowerCase(),hh=s.querySelector('#ehh');clearTimeout(hT);if(h===(S.me?.h||me.h)){hh.textContent='';return}if(!/^[a-z0-9._]{3,24}$/.test(h)){hh.textContent='3-24 karakter: küçük harf, rakam, nokta, alt çizgi';hh.style.color='var(--red)';return}hh.textContent='Kontrol ediliyor…';hh.style.color='';hT=setTimeout(async()=>{const t=await S.api.handleTaken(h).catch(()=>true);hh.textContent=t?'Bu kullanıcı adı alınmış':'✓ Kullanılabilir';hh.style.color=t?'var(--red)':'var(--green)'},400)};
 s.querySelector('[data-ok]').onclick=async e=>{const b=e.target;b.disabled=true;try{const h=s.querySelector('#eh').value.trim().toLowerCase(),lk=s.querySelector('#el').value.trim();
  if(lk&&!okLink(lk)){b.disabled=false;return toast('Bağlantı https:// ile başlamalı')}
  const extra=[...s.querySelectorAll('.elx')].map(x=>x.value.trim()).filter(Boolean);if(extra.some(x=>!okLink(x))){b.disabled=false;return toast('Bütün bağlantılar https:// ile başlamalı')}const links=[...new Set([lk,...extra].filter(Boolean))].slice(0,5);
  const oh=S.me?.h||me.h;if(h!==oh){if(!/^[a-z0-9._]{3,24}$/.test(h)||await S.api.handleTaken(h)){b.disabled=false;return toast('Bu kullanıcı adı kullanılamaz')}await S.api.changeHandle(oh,h)}
  const p={n:s.querySelector('#en').value.trim().slice(0,30),bio:s.querySelector('#eb').value.trim().slice(0,150),cat:s.querySelector('#ec').value.trim().slice(0,30),link:links[0]||'',links};
  if(nav==='rm')p.av='';else if(nav){b.textContent='Yükleniyor…';const c=document.createElement('canvas'),im=await fileImage(nav),m=Math.min(im.width,im.height);c.width=c.height=640;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,640,640);p.av=(await uploadBlob(await canvasBlob(c))).url}
  await S.api.updateMe(p);close(s);toast('Profil güncellendi')}catch(er){err(er);b.disabled=false;b.textContent='Bitti'}}}
async function setPrivate(on){try{const patch={priv:on};if(on){const fl=S.api.followersOf?(await S.api.followersOf(ME())).map(x=>x.id).filter(x=>x!==ME()&&!blocked(x)):followers(ME());patch.ok=[...new Set([...arr(S.me,'ok'),...fl])]}await S.api.updateMe(patch);
 const mine=S.privPosts[ME()]||await S.api.userPosts(ME());await S.api.batchPosts(mine.map(p=>[p.id,on||p.arc?{pt:0,rt:0,pub:false}:{pt:p.t,rt:p.kind==='reel'?p.t:0,pub:true}]));toast(on?'Hesabın artık gizli':'Hesabın artık herkese açık')}catch(e){err(e)}}
function confirmBlock(u){confirmSheet(esc(handle(u))+' engellensin mi?','Seni Kare\'de bulamaz, profilini, gönderilerini ve hikâyelerini göremez. Engellendiğine dair bildirim almaz.','Engelle',()=>block(u))}
async function block(u){const blk=[...new Set([...arr(S.me,'blk'),u])],ok=arr(S.me,'ok').filter(x=>x!==u),fol=arr(S.me,'fol').filter(x=>x!==u);try{await S.api.updateMe({blk,ok,fol});if(S.cf.includes(u)){S.cf=S.cf.filter(x=>x!==u);S.api.setCF(S.cf).catch(()=>{})}toast(handle(u)+' engellendi')}catch(e){err(e)}}
async function unblock(u){try{await S.api.updateMe({blk:arr(S.me,'blk').filter(x=>x!==u)});toast('Engel kaldırıldı')}catch(e){err(e)}}
async function toggleMute(u){const on=!muted(u);try{await S.api.updateMe({mut:on?[...arr(S.me,'mut'),u]:arr(S.me,'mut').filter(x=>x!==u)});toast(on?handle(u)+' sessize alındı':handle(u)+' sesi açıldı')}catch(e){err(e)}}
function reportSheet(k,id){const R=['Sadece hoşuma gitmedi','Zorbalık veya istenmeyen iletişim','İntihar veya kendine zarar verme','Şiddet, nefret veya istismar','Yasa dışı ürün satışı','Çıplaklık veya cinsel içerik','Dolandırıcılık veya spam','Yanlış bilgi','Fikri mülkiyet ihlali'];
 const s=sheet('Şikâyet et',`<p style="margin:0 0 4px;font-weight:700">Bunu neden şikâyet ediyorsun?</p><p class="hint" style="margin:0 0 8px">Şikâyetin anonimdir. Birisi acil tehlikedeyse hemen 112'yi ara.</p><div class="menu left" style="margin:0 -16px">${R.map(r=>`<button data-why="${esc(r)}">${esc(r)}<span class="chev">${I.fwd}</span></button>`).join('')}</div>`);
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-why]');if(!b)return;close(s);try{await S.api.report({k,id,why:b.dataset.why,...reportCtx(k,id)});const d=sheet('',`<div style="text-align:center;padding:24px 16px"><div style="font-size:44px">✓</div><b style="font-size:18px">Bildirimin için teşekkürler</b><p class="mute">Geri bildirimin Kare'yi herkes için daha güvenli yapıyor.</p>${k!=='comment'&&k!=='message'?`<div class="menu" style="margin:0 -16px"><button class="red" data-bl>Engelle</button><button data-mu2>Sessize al</button></div>`:''}<button class="btn pri big w" data-x>Kapat</button></div>`,{pad:0});
  const target=k==='user'?id:k==='post'?findP(id)?.u:k==='story'?SV?.list?.[SV.ui]?.u:null;d.querySelector('[data-bl]')?.addEventListener('click',()=>{close(d);if(target)confirmBlock(target)});d.querySelector('[data-mu2]')?.addEventListener('click',()=>{close(d);if(target&&!muted(target))toggleMute(target)})}catch(er){err(er)}})}
function aboutAccount(u){const p=U(u);sheet('Bu hesap hakkında',`<div style="text-align:center">${av(u,80,'no')}<p><b>${esc(p.h)}</b></p><p class="mute small">Kare, topluluğu güvende tutmak için hesaplar hakkında bilgi gösterir.</p></div><div class="srow"><span class="sic">${I.clock}</span><span class="st1">Katılma tarihi<small>${p.t?new Date(p.t).toLocaleDateString('tr-TR',{month:'long',year:'numeric'}):'Bilinmiyor'}</small></span></div><div class="srow"><span class="sic">${I.users}</span><span class="st1">Takipçiler<small>${followers(u).length} kişi</small></span></div>`)}
function userMenu(u){menuSheet([u!==ME()?{t:isFav(u)?'Favorilerden çıkar':'Favorilere ekle',ic:I.star,f:()=>toggleFav(u)}:null,{t:isRst(u)?'Kısıtlamayı kaldır':'Kısıtla',ic:I.lock,f:()=>restrictSheet(u)},{t:blocked(u)?'Engeli kaldır':'Engelle',ic:I.ban,cls:'red',f:()=>blocked(u)?unblock(u):confirmBlock(u)},{t:'Şikâyet et',ic:I.flag,cls:'red',f:()=>reportSheet('user',u)},{t:muted(u)?'Sesi aç':'Sessize al',ic:I.bellOff,f:()=>toggleMute(u)},{t:S.cf.includes(u)?'Yakın arkadaşlardan çıkar':'Yakın arkadaşlara ekle',ic:I.star,f:async()=>{const on=!S.cf.includes(u);S.cf=on?[...S.cf,u]:S.cf.filter(x=>x!==u);try{await S.api.setCF(S.cf);toast(on?'Yakın arkadaşlara eklendi':'Yakın arkadaşlardan çıkarıldı')}catch(er){err(er)}}},{t:'Bu hesap hakkında',ic:I.info,f:()=>aboutAccount(u)},{t:'Profil bağlantısını kopyala',ic:I.link,f:()=>copyLink('#u-'+U(u).h)},{t:'QR kodu göster',ic:I.qr,f:()=>qrSheet(u)}])}
let qrLib=null;
async function qrSheet(u=ME()){const url=webBase()+'#u-'+U(u).h;const s=sheet('',`<div class="qrcard"><div id="qrc" class="qrbox"><div class="sk" style="width:220px;height:220px"></div></div><b>@${esc(U(u).h).toUpperCase()}</b></div><div class="shrow"><button data-q="copy"><span>${I.link}</span>Bağlantıyı kopyala</button>${navigator.share?`<button data-q="share"><span>${I.send}</span>Paylaş…</button>`:''}</div>`);
 try{if(!qrLib)qrLib=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='vendor/qrcode.min.js';sc.onload=()=>res(window.qrcode);sc.onerror=rej;document.head.appendChild(sc)});const qr=(await qrLib)(0,'M');qr.addData(url);qr.make();s.querySelector('#qrc').innerHTML=qr.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){s.querySelector('#qrc').innerHTML='<p class="mute">QR kod yüklenemedi.</p>'}
 s.addEventListener('click',e=>{const k=e.target.closest('[data-q]')?.dataset.q;if(k==='copy')copyLink('#u-'+U(u).h);if(k==='share')navigator.share({title:'Kare',url}).catch(()=>{})})}
function similarSheet(u){const fs=new Set(following(u));const l=Object.keys(S.users).filter(x=>x!==ME()&&x!==u&&!isFol(x)&&!hidden(x)).sort((a,b)=>(fs.has(b)-fs.has(a))||(mutuals(b).length-mutuals(a).length)).slice(0,20);
 const s=sheet('Önerilen hesaplar',l.length?`<div class="ul" style="margin:0 -16px">${l.map(x=>`<div><button data-gou="${esc(x)}">${av(x,44,'no')}</button><div class="tx"><b>${esc(handle(x))}</b><small>${esc(U(x).n||'')}</small></div>${followBtn(x)}</div>`).join('')}</div>`:'<div class="empty">Şu an öneri yok.</div>');
 s.addEventListener('click',e=>{const g=e.target.closest('[data-gou]');if(g){close(s);go('user',g.dataset.gou)}const f=e.target.closest('[data-follow]');if(f){const u=f.dataset.follow;toggleFollow(u);f.outerHTML=followBtn(u)}})}
async function deleteAccount(){const last=+new Date(S.au?.metadata?.lastSignInTime||0);if(Date.now()-last>5*60000)return confirmSheet('Önce tekrar giriş yap','Güvenlik için hesap silmeden hemen önce tekrar giriş yapman gerekiyor.','Çıkış yap',()=>S.api.signOut(),false);
 confirmSheet('Hesabın kalıcı olarak silinsin mi?','Profilin, tüm gönderilerin, hikâyelerin ve öne çıkanların silinir. Bu işlem geri alınamaz.','Kalıcı olarak sil',async()=>{try{toast('Hesabın siliniyor…');await S.api.deleteAccount(S.me?.h);toast('Hesabın silindi')}catch(e){err(e)}})}

/* ---------- post actions ---------- */
async function toggleLike(p,only){const me=ME(),y=!arr(p,'likes').includes(me);if(only&&!y)return;p.likes=y?[...arr(p,'likes'),me]:arr(p,'likes').filter(x=>x!==me);draw(true);if(y){haptic();document.querySelectorAll(`[data-id="${CSS.escape(p.id)}"] [data-like]`).forEach(b=>{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')})}
 try{await S.api.like(p.id,y);if(y&&p.u!==me)S.api.notify(p.u,{k:'like',p:p.id,th:thumbOf(p)}).catch(()=>{})}catch(e){p.likes=y?arr(p,'likes').filter(x=>x!==me):[...arr(p,'likes'),me];draw(true);err(e)}}
async function toggleFollow(u){if(blockedMe(u))return toast('Bu kullanıcıyı takip edemezsin');const was=arr(S.me,'fol').includes(u);if(!was)await userFresh(u,3000);
 const doit=async()=>{const fol=was?arr(S.me,'fol').filter(x=>x!==u):[...arr(S.me,'fol'),u];S.me.fol=fol;draw(true);
  try{await S.api.updateMe({fol});if(!was){const pv=U(u).priv&&!arr(U(u),'ok').includes(ME());S.api.notify(u,{k:pv?'req':'follow'}).catch(()=>{});if(pv)toast('Takip isteği gönderildi')}}catch(e){err(e)}};
 if(was&&isFol(u)&&U(u).priv)return confirmSheet(esc(handle(u))+' takipten çıkarılsın mı?','Fotoğraflarını ve videolarını tekrar görmek için takip isteği göndermen gerekir.','Takibi bırak',doit);
 if(was&&isFol(u))return menuSheet([{t:S.cf.includes(u)?'Yakın arkadaşlardan çıkar':'Yakın arkadaşlara ekle',ic:I.star,f:async()=>{const on=!S.cf.includes(u);S.cf=on?[...S.cf,u]:S.cf.filter(x=>x!==u);S.api.setCF(S.cf).catch(err);toast(on?'Yakın arkadaşlara eklendi':'Çıkarıldı')}},{t:muted(u)?'Sesi aç':'Sessize al',ic:I.bellOff,f:()=>toggleMute(u)},{t:'Takibi bırak',ic:I.x,cls:'red',f:doit}]);
 doit()}
async function toggleSave(p){const y=!S.saved[p.id];if(y){S.saved[p.id]={t:Date.now()};S.single[p.id]=S.single[p.id]||p}else delete S.saved[p.id];draw(true);y?toast('Kaydedildi',()=>colSheet(p.id),'Koleksiyona kaydet'):toast('Kaydedilenlerden çıkarıldı');try{await S.api.setSaved(p.id,y)}catch(e){err(e)}}
function editPost(p){const o={hl:!!p.hl,nc:!!p.nc};const s=sheet('Bilgileri düzenle',`<label class="fld"><span>Açıklama</span><textarea id="ecap" rows="4" maxlength="2200">${esc(p.cap||'')}</textarea></label><div id="eac"></div><label class="fld"><span>Konum</span><input id="eloc" maxlength="60" value="${esc(p.loc||'')}"></label><label class="fld"><span>Alternatif metin</span><input id="ealt" maxlength="200" value="${esc(p.alt||'')}"></label>`,{nx:'<button class="nx" data-ok>Bitti</button>'});
 bindAuto(s.querySelector('#ecap'),s.querySelector('#eac'));
 s.querySelector('[data-ok]').onclick=async e=>{e.target.disabled=true;try{const cap=s.querySelector('#ecap').value.trim().slice(0,2200),loc=s.querySelector('#eloc').value.trim().slice(0,60),alt=s.querySelector('#ealt').value.trim().slice(0,200),tags=hashtags(cap);await S.api.updatePost(p.id,{cap,loc,alt,tags});Object.assign(p,{cap,loc,alt,tags});close(s);draw(true);toast('Gönderi güncellendi')}catch(er){err(er);e.target.disabled=false}}}
async function archivePost(p,on){try{const patch=on?{arc:true,pt:0,rt:0,pub:false}:{arc:false,...visFor(p.t,p.kind)};await S.api.updatePost(p.id,patch);Object.assign(p,patch);toast(on?'Arşivlendi':'Profilde tekrar görünüyor',()=>archivePost(p,!on));if(cur.v==='post'&&on)back();else draw(true)}catch(e){err(e)}}
async function flagPost(p,k){const v=!p[k];try{await S.api.updatePost(p.id,{[k]:v});p[k]=v;draw(true);toast(k==='hl'?(v?'Beğeni sayısı gizlendi':'Beğeni sayısı gösteriliyor'):(v?'Yorumlar kapatıldı':'Yorumlar açıldı'))}catch(e){err(e)}}
/* Telefona kaydet: Cloudinary'de anında köşeye Kare logosu + @kullanıcıadı filigranı eklenir (paylaşılınca Kare'nin reklamı olur) */
const wmUrl=(u,h)=>{const m=/^(https:\/\/res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/)(.*)$/.exec(u||'');if(!m)return u;const hh=String(h||'').replace(/[^a-z0-9._]/gi,'').slice(0,30);
 const T=(m[2]==='video'?'f_mp4,':'')+'c_limit,w_1080/l_kare-resmi:avatar/c_scale,w_84/r_20/fl_layer_apply,g_north_west,x_36,y_40/l_text:Arial_38_bold:Kare,co_white/e_shadow:40,x_2,y_2/fl_layer_apply,g_north_west,x_134,y_44'+(hh?'/l_text:Arial_28_bold:%40'+hh+',co_white/e_shadow:40,x_2,y_2/fl_layer_apply,g_north_west,x_134,y_88':'');
 return m[1]+T+'/'+m[3]};
async function saveWm(p){const md=(p.media||[])[0];if(!md?.url)return;toast('Hazırlanıyor…');const vid=md.type==='video',u=wmUrl(md.url,handle(p.u));
 try{let r,b=null;for(let i=0;i<12;i++){r=await fetch(u);if(r.status===423){await new Promise(z=>setTimeout(z,2500));continue}break}
  if(r?.ok)b=await r.blob();else{const o=await fetch(md.url);if(!o.ok)throw new Error('indirilemedi');b=await o.blob()}
  await saveToDevice(b,'kare-'+p.id+(vid?'.mp4':'.jpg'));haptic?.()}catch(e){if(e?.name!=='AbortError')err(e)}}
function postMenu(p){const own=p.u===ME();
 if(own)return menuSheet([{t:p.top?'Profilden sabitlemeyi kaldır':'Profiline sabitle',ic:I.pin,f:()=>pinTop(p)},{t:'Düzenle',ic:I.edit,f:()=>editPost(p)},{t:p.arc?'Profilde göster':'Arşivle',ic:I.arch,f:()=>archivePost(p,!p.arc)},{t:p.hl?'Beğeni sayısını göster':'Beğeni sayısını gizle',ic:I.heart,f:()=>flagPost(p,'hl')},{t:p.nc?'Yorumları aç':'Yorumları kapat',ic:I.cm,f:()=>flagPost(p,'nc')},{t:'Hikâyene ekle',ic:I.plus,f:()=>shareToStory(p)},{t:'Telefona kaydet',ic:I.save,f:()=>saveWm(p)},rmxOk(p)?{t:'Remix yap',ic:I.reel,f:()=>remixStart(p)}:null,{t:'Bağlantıyı kopyala',ic:I.link,f:()=>copyLink('#p-'+p.id)},{t:'Sil',ic:I.trash,cls:'red',f:()=>confirmSheet('Gönderi silinsin mi?','Bu işlem geri alınamaz. İstersen sadece arşivleyebilirsin.','Sil',async()=>{try{await S.api.deletePost(p.id);const keep=x=>x.id!==p.id;S.older=S.older.filter(keep);Object.keys(S.cache).forEach(k=>S.cache[k]=S.cache[k].filter(keep));S.single[p.id]={gone:1};draw(true);if(cur.v==='post')back();toast('Gönderi silindi')}catch(er){err(er)}})}]);
 menuSheet([{t:S.saved[p.id]?'Kayıtlardan çıkar':'Kaydet',ic:I.save,f:()=>toggleSave(p)},S.saved[p.id]?{t:'Koleksiyona kaydet',ic:I.grid,f:()=>colSheet(p.id)}:null,p.u===ME()||!U(p.u).priv?{t:reposted(p.id)?'Yeniden paylaşımı kaldır':'Yeniden paylaş',ic:I.repost,f:()=>toggleRepost(p)}:null,rmxOk(p)?{t:'Remix yap',ic:I.reel,f:()=>remixStart(p)}:null,{t:'Bağlantıyı kopyala',ic:I.link,f:()=>copyLink('#p-'+p.id)},{t:'Bu hesap hakkında',ic:I.info,f:()=>aboutAccount(p.u)},isFol(p.u)||pending(p.u)?{t:'Takibi bırak',ic:I.x,f:()=>toggleFollow(p.u)}:{t:'Takip et',ic:I.users,f:()=>toggleFollow(p.u)},{t:muted(p.u)?'Sesi aç':'Sessize al',ic:I.bellOff,f:()=>toggleMute(p.u)},...(p.pub!==false&&!U(p.u).priv?[{t:'Telefona kaydet',ic:I.save,f:()=>saveWm(p)}]:[]),{t:'İlgilenmiyorum',ic:I.eyeoff,f:()=>{S.hide=S.hide||new Set();S.hide.add(p.id);S.posts=S.posts.filter(x=>x.id!==p.id);S.older=S.older.filter(x=>x.id!==p.id);draw(true);toast('Bu gönderi gizlendi')}},{t:'Şikâyet et',ic:I.flag,cls:'red',f:()=>reportSheet('post',p.id)}])}

async function sendVoice(f,dur,cid=cur.a,retry=null){const loc=URL.createObjectURL(f);const oldUrl=retry?.local&&typeof retry.url==='string'&&retry.url.startsWith('blob:')?retry.url:null;const ob=retry||outboxAdd(cid,{k:'voice',url:loc,dur,x:'',t:Date.now(),...((r=>r?{rp:r}:{})(takeReply(cid)))});ob.url=loc;ob.local=1;if(oldUrl&&oldUrl!==loc)URL.revokeObjectURL(oldUrl);ob.file=f;ob.prog=.05;ob.pending=1;ob.failed=0;
 try{const u=await upload(f,p=>{ob.prog=p;});let url=u.url;if(url.includes('/upload/'))url=url.replace(/\.[a-z0-9]+$/i,'.mp3');await sendTo(cid,{k:'voice',url,dur,x:'',...(ob.t?{t:ob.t}:{})},ob)}catch(e){outboxFail(ob,e)}}

/* ---------- camera (Instagram-style, live WebGL effects) ---------- */
/* Efektler: önce günlük fotoğraf için doğal renk filtreleri, sonra yaratıcı efektler.
   Kaydırırken iki efekt arasında yumuşak geçiş (A→B, X), efekt gücü (S), ince film greni. */
const FX=['Normal','Canlı','Altın Saat','Pembe','Sahil','Ayaz','Pastel','Film','Mat','Siyah Beyaz','Vintage','Rüya','Işık Sızıntısı','Duotone','Neon','Çizgi Roman','Glitch','VHS','Ayna','Kaleydoskop','Termal','Piksel','Balık Gözü'];
/* doğal filtrelerde varsayılan güç biraz düşük: yüz ve ten daha doğal kalır */
const FX_STR=[1,.8,.8,.85,.85,.85,.85,.85,.85,1,.9,.85,.9,1,1,1,1,1,1,1,1,1,1];
const FX_VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FX_FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D T;uniform vec4 C;uniform float M,Z,E,B,X,S,t;uniform vec2 R;
vec2 sp(vec2 p){p=(p-.5)/Z+.5;p=clamp(p,0.,1.);if(M>.5)p.x=1.-p.x;return C.xy+p*C.zw;}
vec3 tx(vec2 p){return texture2D(T,sp(p)).rgb;}
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
/* yumuşak S eğrisi, siyahları kaldırma, beyazları yumuşatma, sıcaklık, doygunluk */
vec3 cv(vec3 c,float k){return mix(c,c*c*(3.-2.*c),k);}
vec3 lift(vec3 c,float l,float h){return l+c*(h-l);}
vec3 sat(vec3 c,float s){return mix(vec3(lu(c)),c,s);}
vec3 wb(vec3 c,float w,float g){return c*vec3(1.+w*.12,1.+g*.06,1.-w*.12);}
vec3 split(vec3 c,vec3 sh,vec3 hi){float l=lu(c);return c+sh*(1.-smoothstep(0.,.55,l))*.12+hi*smoothstep(.45,1.,l)*.1;}
vec3 ad(vec3 c,float b,float k,float s,float w,float f){c+=b;c=(c-.5)*(1.+k)+.5;c=mix(vec3(lu(c)),c,1.+s);c+=vec3(w,w*.3,-w)*.12;return c*(1.-f*.3)+f*.14;}
float vg(vec2 p,float a){return 1.-a*smoothstep(.4,1.,length((p-.5)*vec2(1.,1.25)));}
float gr(vec2 p){return rn(floor(p*R/1.5)+floor(t*24.))-.5;}
float ed(vec2 p){vec2 o=1.5/R;
 float a=lu(tx(p+vec2(-o.x,-o.y))),b=lu(tx(p+vec2(0.,-o.y))),c=lu(tx(p+vec2(o.x,-o.y))),d=lu(tx(p+vec2(-o.x,0.))),e=lu(tx(p+vec2(o.x,0.))),f=lu(tx(p+vec2(-o.x,o.y))),g=lu(tx(p+vec2(0.,o.y))),h=lu(tx(p+o));
 return length(vec2(-a-2.*d-f+c+2.*e+h,-a-2.*b-c+f+2.*g+h));}
vec3 fx(float E,vec2 p){vec3 c;
 if(E<.5)c=tx(p);
 else if(E<1.5){c=tx(p);c=cv(c,.22);c=sat(c,1.18);c=lift(c,.015,.99);c*=vg(p,.12);}
 else if(E<2.5){c=tx(p);c=wb(c,.9,.15);c=split(c,vec3(-.1,0.,.2),vec3(.3,.12,-.15));c=cv(c,.18);c=lift(c,.03,.98);c=sat(c,1.08);c*=vg(p,.22);}
 else if(E<3.5){c=tx(p);c=wb(c,.35,-.2);c=split(c,vec3(.05,0.,.12),vec3(.18,.05,.06));c=lift(c,.05,.97);c=sat(c,.92);c*=vg(p,.2);}
 else if(E<4.5){c=tx(p);c=wb(c,.55,0.);c=cv(c,.3);c=sat(c,1.22);c=lift(c,.01,1.);c*=vg(p,.18);}
 else if(E<5.5){c=tx(p);c=wb(c,-.7,.05);c=split(c,vec3(0.,.05,.15),vec3(.02,.04,.08));c=sat(c,.86);c=cv(c,.15);c=lift(c,.03,.99);}
 else if(E<6.5){c=tx(p);c=lift(c,.1,.97);c=sat(c,.78);c=split(c,vec3(.12,.02,.15),vec3(.15,.08,.1));c=wb(c,.15,0.);}
 else if(E<7.5){c=tx(p);c=split(c,vec3(-.05,.12,.1),vec3(.25,.12,-.08));c=cv(c,.25);c=lift(c,.06,.95);c=sat(c,.9);c+=gr(p)*.05;c*=vg(p,.3);}
 else if(E<8.5){c=tx(p);c=lift(c,.12,.92);c=sat(c,.72);c=cv(c,-.1);c=wb(c,.1,0.);}
 else if(E<9.5){float l=lu(tx(p));l=mix(l,l*l*(3.-2.*l),.45);l=.03+l*.95;c=vec3(l)+gr(p)*.045;c*=vg(p,.3);}
 else if(E<10.5){vec3 s=tx(p);c=vec3(dot(s,vec3(.393,.769,.189)),dot(s,vec3(.349,.686,.168)),dot(s,vec3(.272,.534,.131)));c=mix(s,c,.75);c=lift(c,.08,.94);c=cv(c,.15);c+=gr(p)*.06;c*=vg(p,.45);}
 else if(E<11.5){vec3 b=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*.5236;b+=tx(p+vec2(cos(a),sin(a))*.009)+tx(p+vec2(cos(a),sin(a))*.018);}b/=24.;vec3 o=tx(p);c=o+max(b-.45,0.)*.9;c=mix(c,b,.18);c=lift(c,.04,.99);c=wb(c,.25,0.);c=sat(c,1.05);}
 else if(E<12.5){c=tx(p);c=cv(c,.12);c=wb(c,.3,0.);float g=sin(p.x*2.2+p.y*1.3+t*.35)*.5+.5;c+=vec3(1.,.45,.15)*pow(g,4.)*.32*(1.-p.y*.6)+vec3(.9,.25,.5)*pow(1.-g,5.)*.14*p.y;c=lift(c,.02,1.);}
 else if(E<13.5){float l=smoothstep(.04,.96,lu(tx(p)));c=mix(vec3(.16,.05,.42),vec3(1.,.47,.66),l);}
 else if(E<14.5){float e=ed(p);vec3 h=.5+.5*cos(6.28*(p.y+t*.15+vec3(0.,.33,.67)));c=h*smoothstep(.12,.5,e)*1.6+tx(p)*.14;}
 else if(E<15.5){vec3 s=ad(tx(p),.04,.2,.45,0.,0.);s=floor(s*4.+.5)/4.;c=s*(1.-smoothstep(.25,.55,ed(p)));}
 else if(E<16.5){float row=floor(p.y*24.),k=floor(t*9.);float j=step(.85,rn(vec2(row,k)))*(rn(vec2(k,row))-.5)*.08;vec2 q=p+vec2(j,0.);float sh=.006+.005*sin(t*4.);c=vec3(tx(q+vec2(sh,0.)).r,tx(q).g,tx(q-vec2(sh,0.)).b);}
 else if(E<17.5){float k=floor(t*24.);vec2 q=p+vec2(sin(p.y*90.+t*6.)*.0014+(rn(vec2(floor(p.y*R.y/3.),k))-.5)*.003,0.);c=vec3(tx(q+vec2(.004,0.)).r,tx(q).g,tx(q-vec2(.003,0.)).b);c=ad(c,.02,.08,-.15,.2,.2);c*=.9+.1*sin(p.y*R.y*1.2);c+=gr(p)*.1;float bar=smoothstep(0.,.03,abs(fract(p.y-t*.12)-.5)-.47);c=mix(c+.12,c,bar);c*=vg(p,.35);}
 else if(E<18.5){vec2 q=p;if(q.x>.5)q.x=1.-q.x;c=tx(q);}
 else if(E<19.5){vec2 d=(p-.5)*vec2(R.x/R.y,1.);float r=length(d),a=atan(d.y,d.x)+t*.12,sg=1.0472;a=mod(a,sg);a=abs(a-sg*.5);c=tx(.5+vec2(cos(a),sin(a))*r*vec2(R.y/R.x,1.)*.9);}
 else if(E<20.5){float l=lu(tx(p));c=l<.25?mix(vec3(0.,0.,.3),vec3(.4,0.,.8),l*4.):l<.5?mix(vec3(.4,0.,.8),vec3(1.,0.,.2),(l-.25)*4.):l<.75?mix(vec3(1.,0.,.2),vec3(1.,.8,0.),(l-.5)*4.):mix(vec3(1.,.8,0.),vec3(1.),(l-.75)*4.);}
 else if(E<21.5){vec2 bs=vec2(16.)/R;c=tx((floor(p/bs)+.5)*bs);}
 else{vec2 d=p-.5;float r=length(d)*1.4142;c=tx(.5+d*mix(.6,1.,r))*vg(p,.45);}
 return c;}
void main(){vec2 p=v;vec3 o=tx(p);vec3 c=fx(E,p);
 if(X>.002)c=mix(c,fx(B,p),X);
 c=mix(o,c,S);
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;

function glFx(cv){let gl=null;try{gl=cv.getContext('webgl',{preserveDrawingBuffer:true,alpha:false,antialias:false})||cv.getContext('experimental-webgl',{preserveDrawingBuffer:true})}catch(e){}if(!gl)return null;
 const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
 let pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,FX_VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FX_FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link')}catch(e){console.warn(e);return null}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const U={};['T','C','M','Z','E','B','X','S','t','R'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));gl.uniform1i(U.T,0);
 return{draw(src,sw,sh2,o){if(!sw||!sh2)return;const W=cv.width,H=cv.height;gl.viewport(0,0,W,H);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src)}catch(e){return}
   const va=sw/sh2,ca=W/H;let cr;if(va>ca){const k=ca/va;cr=[(1-k)/2,0,k,1]}else{const k=va/ca;cr=[0,(1-k)/2,1,k]}
   gl.uniform4f(U.C,...cr);gl.uniform1f(U.M,o.m?1:0);gl.uniform1f(U.Z,o.z||1);gl.uniform1f(U.E,o.e||0);gl.uniform1f(U.B,o.b??o.e??0);gl.uniform1f(U.X,o.x||0);gl.uniform1f(U.S,o.s??1);gl.uniform1f(U.t,o.t||0);gl.uniform2f(U.R,W,H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)},
  kill(){gl.getExtension('WEBGL_lose_context')?.loseContext()}}}

const DUAL_IC='<svg viewBox="0 0 24 24" class="i" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><rect x="6" y="6" width="7" height="9" rx="2"/></svg>';
/* yerli çift kamera desteği (yalnızca Android uygulaması; bir kez sorulur) */
let CK_VAR=null;
async function ckVar(){if(CK_VAR!==null)return CK_VAR;const CK=window.Capacitor?.Plugins?.CiftKamera;
 if(!CK||window.Capacitor?.getPlatform?.()!=='android'){CK_VAR=false;return false}
 try{CK_VAR=!!(await Promise.race([CK.destek(),new Promise((_,j)=>setTimeout(()=>j(0),4000))]))?.var}catch(e){CK_VAR=false}return CK_VAR}
/* yerli dosyayı parça parça (base64) okuyup File yapar: uzak siteden yerel dosya adresi açılamadığı için */
async function ckDosya(CK,r){const parts=[];let ofs=0,boyut=Infinity;const L=2*1024*1024;
 while(ofs<boyut){const o=await CK.oku({yol:r.yol,ofs,len:L});boyut=o.boyut;const bin=atob(o.veri||'');if(!bin.length)break;const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);parts.push(u);ofs+=u.length}
 const tur=r.tur||'image/jpeg';return new File(parts,'kare-cift-'+Date.now()+(tur.startsWith('video')?'.mp4':'.jpg'),{type:tur})}
const DUAL_PHOTO_ONLY=()=>!window.Capacitor?.Plugins?.CiftKamera&&/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document;
const DUAL_LBL=()=>DUAL_PHOTO_ONLY()?'Çift fotoğraf':'Çift çekim';
function dualRect(W,H){const w=Math.round(W*.34),h=Math.round(w*H/W);return{x:Math.round(W*.045),y:Math.round(H*.12),w,h,r:Math.round(w*.12),bw:Math.max(4,Math.round(W*.006))}}
function dualInset(x,v,W,H,mirror){const R=dualRect(W,H),vw=v.videoWidth,vh=v.videoHeight;if(!vw)return;const ra=R.w/R.h;let sw,sh;if(vw/vh>ra){sh=vh;sw=sh*ra}else{sw=vw;sh=sw/ra}
 const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
 x.save();rr(R.x,R.y,R.w,R.h,R.r);x.clip();if(mirror){x.translate(R.x*2+R.w,0);x.scale(-1,1)}x.drawImage(v,(vw-sw)/2,(vh-sh)/2,sw,sh,R.x,R.y,R.w,R.h);x.restore();x.lineWidth=R.bw;x.strokeStyle='#fff';rr(R.x,R.y,R.w,R.h,R.r);x.stroke()}
(()=>{const st=document.createElement('style');st.textContent='.cview video.cdual{position:absolute;inset:auto;left:4.5%;top:12%;width:34%;height:auto;aspect-ratio:9/16;object-fit:cover;border-radius:12%/6.75%;border:2px solid #fff;transform:scaleX(-1);opacity:1!important;z-index:3;box-shadow:0 6px 20px rgba(0,0,0,.4)}';document.head.append(st)})();
function dualCompose(a,b){const o=document.createElement('canvas');o.width=a.width;o.height=a.height;const x=o.getContext('2d');x.drawImage(a,0,0);
 const w=Math.round(o.width*.34),h=Math.round(w*o.height/o.width),px=Math.round(o.width*.045),py=Math.round(o.height*.12),r=Math.round(w*.12),bw=Math.max(4,Math.round(o.width*.006));
 const rr=(X,Y,W,H,R)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()};
 x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=30;rr(px-bw,py-bw,w+2*bw,h+2*bw,r+bw);x.fillStyle='#000';x.fill();x.restore();
 x.save();rr(px,py,w,h,r);x.clip();x.drawImage(b,px,py,w,h);x.restore();x.lineWidth=bw;x.strokeStyle='#fff';rr(px,py,w,h,r);x.stroke();return o}
const CI={
 flash:'<svg class="i" viewBox="0 0 24 24"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/></svg>',
 flashOff:'<svg class="i" viewBox="0 0 24 24"><path d="M13 2 9.6 6.6M7.6 9.3 4.5 13.5H11L10 22l4.1-5.5M16.3 13.9l2.2-3.4H12L13 2M3 3l18 18"/></svg>',
 flip:'<svg class="i" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16m0 4v-4h-4"/></svg>',
 inf:'<svg class="i" viewBox="0 0 24 24"><path d="M12 12c-2-2.7-3.7-4-5.5-4a4 4 0 0 0 0 8c1.8 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.7 4 5.5 4a4 4 0 0 0 0-8c-1.8 0-3.5 1.3-5.5 4z"/></svg>',
 lay:'<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M11 3v18M11 12h10"/></svg>',
 hands:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/></svg>',
 timer:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/></svg>',
 gal:'<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="m21 15-5-5-11 11"/></svg>',
 dur:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 undo:'<svg class="i" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
 down:'<svg class="i" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'};
const LAYS={'2':[1,2],'2h':[2,1],'4':[2,2],'6':[2,3]};
const CREATE_BG=[['#833ab4','#fd1d1d','#fcb045'],['#4158d0','#c850c0','#ffcc70'],['#0f2027','#2c5364'],['#ff5f6d','#ffc371'],['#11998e','#38ef7d'],['#8e2de2','#4a00e0'],['#f7797d','#fbd786','#c6ffdd']];
const ROT_HTML=t=>`<div class="crot"><svg class="i" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/><path d="M21 9a5 5 0 0 0-3-4.6M3 15a5 5 0 0 0 3 4.6"/></svg><b>${t}</b></div>`,CAM_LAND=window.matchMedia?.('(orientation:landscape) and (max-height:540px)');
const CAM_MODES=['post','story','reel'],CAM_LBL={post:'GÖNDERİ',story:'HİKAYE',reel:'KLİP'};

async function openCamera(mode,opts={}){
 mode=CAM_MODES.includes(mode)?mode:(ls.get('kare-cam')||'story');
 const C={rmx:opts.remix||null,mu:opts.mu||null,mode:opts.remix?'reel':mode,fx:0,z:1,face:ls.get('kare-face')||'user',flash:false,timer:0,hands:false,tool:'',lay:null,dur:90,rec:null,vstream:null,astream:null,raf:0,busy:false,dead:false,t0:performance.now()};
 /* efekt gücü: kullanıcının ayarı, yoksa efektin varsayılanı */
 try{C.fs=JSON.parse(localStorage.getItem('kare-fxs')||'{}')||{}}catch(_){C.fs={}}
 const fxStr=i=>{const u=C.fs?.[i];return typeof u==='number'?u:(FX_STR[i]??1)};
 const w=document.createElement('div');w.className='camwrap';document.body.append(w);document.body.classList.add('noscroll');
 w.innerHTML=`<div class="cam"><div class="cview" id="cview"><video id="cvid" playsinline muted autoplay></video><canvas id="ccv" width="1080" height="1920"></canvas><canvas id="carfx" class="clay"></canvas><canvas id="clay" class="clay"></canvas><div class="cflash" id="cflash"></div>
  <div class="ctop"><button class="cib" data-c="x" aria-label="Kapat">${I.x}</button><span class="cmid" id="cmid"></span><button class="cib" data-c="flash" aria-label="Flaş" id="cfl">${CI.flashOff}</button></div>
  <div class="crec" id="crec"><i></i><span>0:00</span></div>
  <div class="cside" id="cside"></div><div class="csub" id="csub"></div>
  <div class="cfxn" id="cfxn"></div><div class="cfxs" id="cfxs"><input type="range" min="0" max="100" aria-label="Efekt gücü"></div><div class="ccount" id="ccount"></div><div class="cbusy" id="cbusy"><i></i><span></span></div>
  <div class="cperm" id="cperm" hidden></div>
  <div class="cbot"><div class="cfx" id="cfx">${FX.map((n,i)=>`<button class="fxi" data-fx="${i}" aria-label="${n}"><span><canvas width="132" height="132"></canvas></span></button>`).join('')}</div>
   <div class="cshut" id="cshut" role="button" aria-label="Çek"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="38" class="r0"/><circle cx="42" cy="42" r="38" class="r1" id="cring"/></svg><i></i></div></div></div>
  <div class="cmodes"><button class="cgal" data-c="gal" aria-label="Galeri">${S.camThumb?`<img src="${S.camThumb}" alt="">`:CI.gal}</button><div class="cmtw"><div class="cmt" id="cmt">${CAM_MODES.map(m=>`<button data-m="${m}">${CAM_LBL[m]}</button>`).join('')}<button data-m="live">CANLI</button></div></div><button class="cflip" data-c="flip" aria-label="Kamerayı çevir">${CI.flip}</button></div></div>${ROT_HTML('Kamerayı kullanmak için telefonunu dik tut')}`;
 const $c=s=>w.querySelector(s),vid=$c('#cvid'),cv=$c('#ccv'),arCanvas=$c('#carfx'),lay=$c('#clay'),view=$c('#cview'),fxBox=$c('#cfx');
 let G=glFx(cv),g2=G?null:cv.getContext('2d'),AR=arFxCreate(vid,arCanvas);
 const RV=C.rmx?rmxVideo(view,C.rmx,w):null;if(!G)w.classList.add('nofx');
 const vw=()=>vid.videoWidth,vh=()=>vid.videoHeight;
 const render=()=>{if(vid.readyState<2)return;const A=C.fxA??C.fx,Bx=C.fxB??A,X=C.fxX||0,o={e:A,b:Bx,x:X,s:fxStr(A)*(1-X)+fxStr(Bx)*X,t:(performance.now()-C.t0)/1000,z:C.z,m:C.face==='user'};
  if(G)G.draw(vid,vw(),vh(),o);else{const W=cv.width,H=cv.height,va=vw()/vh(),ca=W/H;let sw,sh;if(va>ca){sh=vh();sw=sh*ca}else{sw=vw();sh=sw/ca}sw/=C.z;sh/=C.z;g2.save();if(o.m){g2.translate(W,0);g2.scale(-1,1)}g2.drawImage(vid,(vw()-sw)/2,(vh()-sh)/2,sw,sh,0,0,W,H);g2.restore()}
  if(C.arFx)AR.draw(cv,C.face==='user',C.z);else arCanvas.getContext('2d').clearRect(0,0,arCanvas.width,arCanvas.height)};
 const loop=()=>{if(C.dead)return;render();C.raf=requestAnimationFrame(loop)};
 const snap=(W,H)=>{const ow=cv.width,oh=cv.height;cv.width=W;cv.height=H;if(g2)g2=cv.getContext('2d');render();const o=document.createElement('canvas');o.width=W;o.height=H;const ox=o.getContext('2d');ox.drawImage(cv,0,0);if(C.arFx)ox.drawImage(arCanvas,0,0,W,H);cv.width=ow;cv.height=oh;if(g2)g2=cv.getContext('2d');render();return o};
 const toBlob=(c,t='image/jpeg',q=.92)=>new Promise(r=>{try{c.toBlob(b=>{if(b&&b.size>1000)return r(b);fetch(c.toDataURL(t,q)).then(x=>x.blob()).then(r,()=>r(null))},t,q)}catch(e){r(null)}});

 /* --- streams --- */
 const perm=(kind)=>{const p=$c('#cperm');p.hidden=false;p.innerHTML=`<div>${CI.gal}<b>${kind==='none'?'Kamera bulunamadı':'Kamerana erişmemize izin ver'}</b><p>${kind==='none'?'Bu cihazda kullanılabilir bir kamera yok. Galeriden seçerek paylaşabilirsin.':'Fotoğraf ve video çekmek için kamera izni gerekiyor. iPhone’da <b>Ayarlar → Safari → Kamera</b> bölümünden “İzin Ver”i seç, sonra tekrar dene.'}</p>${kind==='none'?'':'<button class="btn pri" data-c="retry">Tekrar dene</button>'}<button class="btn" data-c="gal">Galeriden seç</button></div>`};
 const stopV=()=>{C.vstream?.getTracks().forEach(t=>t.stop());C.vstream=null};
 const start=async()=>{$c('#cperm').hidden=true;if(!navigator.mediaDevices?.getUserMedia)return perm('none');stopV();const sq=C.sq=(C.sq||0)+1;
  const vc={facingMode:C.face,width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}};let st=null;
  try{st=await navigator.mediaDevices.getUserMedia({video:vc})}
  catch(e){console.warn(e);if(C.dead||sq!==C.sq)return;if(e.name==='OverconstrainedError'){try{st=await navigator.mediaDevices.getUserMedia({video:true})}catch(e2){if(C.dead||sq!==C.sq)return;return perm(e2.name==='NotFoundError'?'none':'deny')}}else return perm(e.name==='NotFoundError'?'none':'deny')}
  // a newer start() (fast flip / returning from background) or closing the camera wins: never leave an orphan stream running
  if(C.dead||sq!==C.sq){st.getTracks().forEach(t=>t.stop());return}
  C.vstream=st;vid.srcObject=st;try{await vid.play()}catch(e){}
  const tr=st.getVideoTracks()[0];C.torch=!!tr?.getCapabilities?.().torch;setTimeout(()=>thumbs(true),700)};
 const torch=on=>{const tr=C.vstream?.getVideoTracks()[0];if(C.torch&&tr)return tr.applyConstraints({advanced:[{torch:on}]}).catch(()=>{})};
 /* efekt simgeleri: kamera görüntüsü yerine her efekti aynı örnek manzaraya (gün batımı, deniz, tepeler) uygulayıp
    bir kez çizer; böylece efektler birbirinden ayırt edilir ve pil/işlemci harcanmaz */
 const fxScene=()=>{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');
  let g=x.createLinearGradient(0,0,0,110);g.addColorStop(0,'#3b6fd8');g.addColorStop(.55,'#f39a6b');g.addColorStop(1,'#ffd27a');x.fillStyle=g;x.fillRect(0,0,180,110);
  g=x.createRadialGradient(118,78,2,118,78,34);g.addColorStop(0,'#fff8e0');g.addColorStop(.35,'#ffd77a');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(60,30,120,100);
  g=x.createLinearGradient(0,100,0,180);g.addColorStop(0,'#2b7fa8');g.addColorStop(1,'#0e3550');x.fillStyle=g;x.fillRect(0,100,180,80);
  x.fillStyle='rgba(255,220,150,.55)';for(let k=0;k<7;k++)x.fillRect(100+((k*13)%30),108+k*8,40-k*4,2);
  x.fillStyle='#2f6b3f';x.beginPath();x.moveTo(0,118);x.quadraticCurveTo(40,78,82,112);x.quadraticCurveTo(110,128,0,140);x.fill();
  x.fillStyle='#1f4a2c';x.beginPath();x.moveTo(0,140);x.quadraticCurveTo(50,112,96,150);x.lineTo(96,180);x.lineTo(0,180);x.fill();
  x.fillStyle='#e8c39e';x.beginPath();x.arc(44,128,11,0,7);x.fill();x.fillStyle='#c0392b';x.beginPath();x.ellipse(44,160,16,20,0,0,7);x.fill();
  x.fillStyle='#3a2416';x.beginPath();x.arc(44,124,11,Math.PI,0);x.fill();return c};
 let fxDone=false;const thumbs=()=>{if(fxDone||!G||C.dead)return;fxDone=true;const off=document.createElement('canvas');off.width=off.height=132;const g=glFx(off);if(!g)return;const sc=fxScene();
  fxBox.querySelectorAll('.fxi canvas').forEach((cv2,i)=>{g.draw(sc,180,180,{e:i,s:FX_STR[i]??1,t:1.3,z:1,m:false});cv2.getContext('2d').drawImage(off,0,0)});g.kill()};
 C.ti=0;setTimeout(thumbs,60);

 /* --- UI state --- */
 const side=()=>{const T=[];const tb=(k,ic,l,on)=>`<button class="cst${on?' on':''}" data-t="${k}"><span>${ic}</span><b>${l}</b></button>`;
  if(C.mode==='story')T.push(tb('create','<em>Aa</em>','Oluştur'),tb('boom',CI.inf,'Döngü',C.tool==='boom'),tb('layout',CI.lay,'Yerleşim',C.tool==='layout'),tb('dual',DUAL_IC,DUAL_LBL(),C.tool==='dual'),tb('hands',CI.hands,'Eller Serbest',C.hands));
  if(C.mode==='post')T.push(tb('dual',DUAL_IC,DUAL_LBL(),C.tool==='dual'));
  if(C.mode==='reel')T.push(tb('music',I.note,C.mu?esc(C.mu.n):'Ses',!!C.mu),tb('dur',CI.dur,C.dur+' sn'),tb('hands',CI.hands,'Eller Serbest',C.hands));
  T.push(tb('arfx','✨','Yüz filtresi',!!C.arFx));T.push(tb('timer',CI.timer,C.timer?C.timer+' sn':'Zamanlayıcı',!!C.timer));
  const sd=$c('#cside');sd.innerHTML=T.join('');clearTimeout(C.mt);if(C.tool==='layout')sd.classList.add('mini');else{sd.classList.remove('mini');C.mt=setTimeout(()=>sd.classList.add('mini'),3500)}
  $c('#cmid').innerHTML=C.mode==='reel'?`<button class="cmus" data-t="music">${I.note}<span>${C.mu?esc(C.mu.n):'Ses ekle'}</span></button>`:C.mode==='post'&&S.draftCount?`<button class="cmus" data-t="drafts">${I.edit}<span>Taslaklar (${S.draftCount})</span></button>`:'';
  $c('#csub').innerHTML=C.tool==='layout'?Object.keys(LAYS).map(k=>`<button class="${C.lay?.g===k?'on':''}" data-lay="${k}" aria-label="Düzen ${k}">${layIc(k)}</button>`).join('')+(C.lay?.cells.length?`<button data-lay="undo" aria-label="Son hücreyi geri al">${CI.undo}</button>`:''):'';
  $c('#cfl').innerHTML=C.flash?CI.flash:CI.flashOff;w.classList.toggle('boom',C.tool==='boom');w.classList.toggle('hands',C.hands)};
 const layIc=k=>{const [c,r]=LAYS[k];let h='';for(let y=0;y<r;y++)for(let x=0;x<c;x++)h+=`<rect x="${3+x*18/c+1}" y="${3+y*18/r+1}" width="${18/c-2}" height="${18/r-2}" rx="1.5"/>`;return`<svg class="i" viewBox="0 0 24 24">${h}</svg>`};
 const setMode=m=>{C.mode=m;ls.set('kare-cam',m);if(m!=='story'){C.tool='';C.lay=null;drawLay()}C.max=m==='reel'?C.dur:60;
  const mt=$c('#cmt');mt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));requestAnimationFrame(centerMode);side()};
 const centerMode=()=>{const mt=$c('#cmt'),b=mt.querySelector(`[data-m="${C.mode}"]`);if(b)mt.style.transform=`translateX(${mt.parentElement.clientWidth/2-(b.offsetLeft+b.offsetWidth/2)}px)`};
 // rotation: landscape shows the "hold upright" cover; stop a running recording/countdown (shutter is hidden), re-measure everything on the way back
 let rsT;const onRs=()=>{if(C.dead)return;if(CAM_LAND?.matches){if(C.rec)recStop();C.cd?.cancel()}clearTimeout(rsT);rsT=setTimeout(()=>{if(C.dead)return;drawLay();centerMode();if(vid.paused&&C.vstream)vid.play().catch(()=>{});thumbs(true)},250)};
 addEventListener('resize',onRs);CAM_LAND?.addEventListener?.('change',onRs);
 const fxName=()=>{const n=$c('#cfxn');n.textContent=FX[C.fx];n.classList.remove('show');void n.offsetWidth;n.classList.add('show')};
 const ITEM=78;let fxT,fxR=-1;
 /* kaydırırken iki efekt arasında canlı geçiş: konuma göre A→B karışımı (yumuşatılmış) */
 fxBox.addEventListener('scroll',()=>{const f=Math.max(0,Math.min(FX.length-1,fxBox.scrollLeft/ITEM)),a=Math.floor(f),x=f-a;
  C.fxA=a;C.fxB=Math.min(FX.length-1,a+1);C.fxX=x*x*(3-2*x);const r=Math.round(f);if(r!==fxR){if(fxR>=0)haptic(6);fxR=r}
  fxSlider(false);clearTimeout(fxT);fxT=setTimeout(()=>{const i=Math.max(0,Math.min(FX.length-1,Math.round(fxBox.scrollLeft/ITEM)));C.fxA=i;C.fxB=i;C.fxX=0;if(i!==C.fx){C.fx=i;fxName()}fxSlider(true)},90)},{passive:true});
 /* efekt gücü: her efekt için ayrı hatırlanır */
 const fxS=$c('#cfxs'),fxSlider=show=>{if(!fxS)return;const on=show&&C.fx>0;fxS.classList.toggle('on',on);if(on){const r=fxS.querySelector('input'),v=Math.round(fxStr(C.fx)*100);r.value=v;r.style.setProperty('--v',v+'%')}};
 fxS?.querySelector('input').addEventListener('input',e=>{C.fs=C.fs||{};C.fs[C.fx]=e.target.value/100;e.target.style.setProperty('--v',e.target.value+'%');try{localStorage.setItem('kare-fxs',JSON.stringify(C.fs))}catch(_){}},{passive:true});

 /* --- layout --- */
 const drawLay=()=>{const r=view.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);lay.width=r.width*d;lay.height=r.height*d;const x=lay.getContext('2d');x.clearRect(0,0,lay.width,lay.height);if(!C.lay)return;
  const [cols,rows]=LAYS[C.lay.g],n=cols*rows,cw=lay.width/cols,ch=lay.height/rows;
  for(let i=0;i<n;i++){const cx=(i%cols)*cw,cy=Math.floor(i/cols)*ch;if(C.lay.cells[i])x.drawImage(C.lay.cells[i],cx,cy,cw,ch);else if(i!==C.lay.cells.length){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(cx,cy,cw,ch)}}
  x.strokeStyle='#fff';x.lineWidth=2*d;for(let c=1;c<cols;c++){x.beginPath();x.moveTo(c*cw,0);x.lineTo(c*cw,lay.height);x.stroke()}for(let rr=1;rr<rows;rr++){x.beginPath();x.moveTo(0,rr*ch);x.lineTo(lay.width,rr*ch);x.stroke()}
  const k=C.lay.cells.length;if(k<n){x.lineWidth=4*d;x.strokeRect((k%cols)*cw+2*d,Math.floor(k/cols)*ch+2*d,cw-4*d,ch-4*d)}};
 const layoutShot=async()=>{const [cols,rows]=LAYS[C.lay.g],n=cols*rows,k=C.lay.cells.length;const full=await photoCanvas();const cw=1080/cols,ch=1920/rows,o=document.createElement('canvas');o.width=cw;o.height=ch;o.getContext('2d').drawImage(full,(k%cols)*cw,Math.floor(k/cols)*ch,cw,ch,0,0,cw,ch);C.lay.cells.push(o);drawLay();side();
  if(C.lay.cells.length===n){const f=document.createElement('canvas');f.width=1080;f.height=1920;const x=f.getContext('2d');C.lay.cells.forEach((c,i)=>x.drawImage(c,(i%cols)*cw,Math.floor(i/cols)*ch));x.fillStyle='#fff';for(let c=1;c<cols;c++)x.fillRect(c*cw-3,0,6,1920);for(let r=1;r<rows;r++)x.fillRect(0,r*ch-3,1080,6);
   finish(new File([await toBlob(f)],'yerlesim.jpg',{type:'image/jpeg'}))}};

 /* --- capture --- */
 const photoCanvas=async()=>{if(C.flash){if(C.torch){await torch(true);await new Promise(r=>setTimeout(r,450))}else if(C.face==='user'){const f=$c('#cflash');f.classList.add('on');await new Promise(r=>setTimeout(r,320))}}
  const o=snap(1080,1920);$c('#cflash').classList.remove('on');if(C.flash&&C.torch)torch(false);const f=$c('#cflash');f.classList.add('shot');setTimeout(()=>f.classList.remove('shot'),180);return o};
 const flipTo=async f=>{if(C.face===f)return;C.face=f;C.z=1;await start();const t0=performance.now();while(!C.dead&&(vid.readyState<2||!vid.videoWidth)&&performance.now()-t0<3000)await new Promise(r=>setTimeout(r,60));await new Promise(r=>setTimeout(r,350))};
 /* iki kamera aynı anda: yalnızca destekleyen cihazlarda (bazı Android'ler); bir kez denenir, sonuç cihazda saklanır */
 /* Android uygulamasında yerli ekran: ön ve arka kamera gerçekten aynı anda (fotoğraf + video) */
 const nativeDual=async()=>{const CK=window.Capacitor?.Plugins?.CiftKamera;if(!CK)return;dualClose();stopV();busy(true,'');let r=null;
  try{r=await CK.ac({maxSn:Math.round(C.mode==='reel'?C.dur:60)});const f=await ckDosya(CK,r);if(C.dead)return;haptic?.(20);busy(false);finish(f)}
  catch(e){const m=String(e?.message||e||'');busy(false);C.tool='';side();if(!/iptal/i.test(m))toast(m&&m.length<90?m:'Çift kamera açılamadı');if(!C.dead)await start().catch(()=>{})}
  finally{if(r?.yol)CK.sil({yol:r.yol}).catch(()=>{})}};
 const dualClose=()=>{if(C.s2){C.s2.getTracks().forEach(t=>t.stop());C.s2=null}if(C.v2){C.v2.remove();C.v2=null}};
 const dualOpen=async()=>{if(C.v2)return true;const K='kare-dual-live';if(ls.get(K)==='0'||/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document)return false;let s2=null;
  try{if(C.face!=='environment'){C.face='environment';await start()}
   s2=await navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:'user'},width:{ideal:1280},height:{ideal:720}}});
   const v2=document.createElement('video');v2.className='cdual';v2.muted=true;v2.playsInline=true;v2.setAttribute('playsinline','');v2.srcObject=s2;view.append(v2);await v2.play().catch(()=>{});
   const t0=vid.currentTime;await new Promise(r=>setTimeout(r,900));
   const m=C.vstream?.getVideoTracks()[0],ok=!C.dead&&m&&m.readyState==='live'&&!m.muted&&s2.getVideoTracks()[0].readyState==='live'&&v2.videoWidth>0&&vid.videoWidth>0&&vid.currentTime>t0;
   if(ok&&C.tool==='dual'){C.s2=s2;C.v2=v2;ls.set(K,'1');return true}
   v2.remove();s2.getTracks().forEach(t=>t.stop());if(!ok)ls.set(K,'0');if(!C.dead)await start();return false}
  catch(e){s2?.getTracks().forEach(t=>t.stop());ls.set(K,'0');if(!C.dead)await start().catch(()=>{});return false}};
 const dualShot=async()=>{if(C.v2&&C.v2.videoWidth){busy(true,'');try{const a=await photoCanvas();const o=document.createElement('canvas');o.width=a.width;o.height=a.height;const x=o.getContext('2d');x.drawImage(a,0,0);dualInset(x,C.v2,o.width,o.height,true);const bl=await toBlob(o);if(!bl)throw new Error('blob');haptic?.(20);finish(new File([bl],'kare-cift-'+Date.now()+'.jpg',{type:'image/jpeg'}))}catch(e){console.warn(e);toast('Çift çekim yapılamadı')}finally{busy(false)}return}
  const f0=C.face;busy(true,'');try{const a=await photoCanvas();if(C.dead)return;
   const tip=$c('#ccount');tip.innerHTML=`<span style="font-size:30px">${f0==='user'?'Şimdi önün! 📸':'Şimdi sen! 😄'}</span>`;w.classList.add('cnt');
   await flipTo(f0==='user'?'environment':'user');if(C.dead)return;busy(false);await new Promise(r=>setTimeout(r,500));busy(true,'');const b=await photoCanvas();tip.textContent='';w.classList.remove('cnt');
   const o=f0==='user'?dualCompose(b,a):dualCompose(a,b),bl=await toBlob(o);flipTo(f0).catch(()=>{});if(!bl)throw new Error('blob');haptic?.(20);finish(new File([bl],'kare-cift-'+Date.now()+'.jpg',{type:'image/jpeg'}))}
  catch(e){console.warn(e);toast('Çift çekim yapılamadı');flipTo(f0).catch(()=>{})}finally{busy(false);const tip=$c('#ccount');if(tip&&tip.textContent.includes('Şimdi'))tip.textContent='';w.classList.remove('cnt')}};
 const photo=async()=>{busy(true);try{const c=await photoCanvas(),bl=await toBlob(c);if(!bl)throw new Error('blob');finish(new File([bl],'kare-'+Date.now()+'.jpg',{type:'image/jpeg'}))}finally{busy(false)}};
 const pickMime=()=>['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>window.MediaRecorder?.isTypeSupported?.(x))||'';
 const canRec=()=>!!(window.MediaRecorder&&cv.captureStream);
 const getMic=async()=>{if(C.astream||C.noMic)return;try{C.astream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){C.noMic=true;toast('Mikrofon izni yok, video sessiz kaydedilecek')}};
 const recStart=async()=>{if(C.rec||C.busy)return;if(C.arLoading)return toast('Yüz filtresi hazırlanıyor…');if(!canRec()){toast('Bu cihaz kamerayla video kaydını desteklemiyor, galeriden seçebilirsin');return}C.busy=true;await getMic();C.busy=false;if(C.dead){C.astream?.getTracks().forEach(t=>t.stop());C.astream=null;return}if(C.rec)return;if(C.wantStop){C.wantStop=false;return}
  if(RV){C.max=Math.min(C.max,RV.duration>1?RV.duration:C.max)}let recCanvas=null;const vs=(C.arFx||RV||C.v2)?(recCanvas=document.createElement('canvas'),recCanvas.width=cv.width,recCanvas.height=cv.height,recCanvas.captureStream(30)):cv.captureStream(30),ms=new MediaStream([...vs.getVideoTracks(),...(RV?rmxAudio(RV,C.astream):(C.astream?C.astream.getAudioTracks():[]))]),mt=pickMime();let r;try{r=new MediaRecorder(ms,mt?{mimeType:mt,videoBitsPerSecond:10e6}:{})}catch(e){try{r=new MediaRecorder(ms)}catch(e2){vs.getTracks().forEach(t=>t.stop());return toast('Video kaydı başlatılamadı')}}
  const chunks=[];r.ondataavailable=e=>e.data.size&&chunks.push(e.data);C.rec={r,chunks,t0:performance.now(),mt:r.mimeType||mt,recCanvas,videoStream:vs};r.onerror=()=>{if(C.rec?.r===r){C.rec=null;cancelAnimationFrame(C.recRAF);vs.getTracks().forEach(t=>t.stop());w.classList.remove('rec');toast('Video kaydında hata oluştu')}};try{r.start(250)}catch(e){C.rec=null;vs.getTracks().forEach(t=>t.stop());return toast('Video kaydı başlatılamadı')}if(recCanvas){const rx=recCanvas.getContext('2d');const composite=()=>{if(!C.rec)return;rx.clearRect(0,0,recCanvas.width,recCanvas.height);if(RV){rmxDraw(rx,RV,cv,arCanvas,recCanvas.width,recCanvas.height);C.recRAF=requestAnimationFrame(composite);return}rx.drawImage(cv,0,0,recCanvas.width,recCanvas.height);if(C.v2)dualInset(rx,C.v2,recCanvas.width,recCanvas.height,true);rx.drawImage(arCanvas,0,0,recCanvas.width,recCanvas.height);rx.drawImage(lay,0,0,recCanvas.width,recCanvas.height);C.recRAF=requestAnimationFrame(composite)};composite()}if(C.flash)torch(true);
  if(RV)rmxPlay(RV,()=>recStop());if(C.mode==='reel'&&C.mu&&!RV){const muUrl=C.mu.remote||URL.createObjectURL(C.mu.file);C.mua=new Audio(muUrl);if(!C.mu.remote)C.mua._u=muUrl;try{C.mua.currentTime=C.mu.start||0}catch(e){};C.mua.play().catch(()=>{})}
  w.classList.add('rec');haptic(15);const ring=$c('#cring'),L=2*Math.PI*38,lbl=$c('#crec span');ring.style.strokeDasharray=L;
  const tick=()=>{if(!C.rec)return;const s=(performance.now()-C.rec.t0)/1000;ring.style.strokeDashoffset=L*(1-Math.min(1,s/C.max));lbl.textContent=fmtT(s);if(s>=C.max)return recStop();C.rt=requestAnimationFrame(tick)};tick()};
 const recStop=()=>{const R=C.rec;if(!R){if(C.busy)C.wantStop=true;return}C.rec=null;if(RV)rmxPause(RV);cancelAnimationFrame(C.rt);cancelAnimationFrame(C.recRAF);w.classList.remove('rec');torch(false);if(C.mua){C.mua.pause();if(C.mua._u)URL.revokeObjectURL(C.mua._u);C.mua=null}C.z=1;
  const dur=(performance.now()-R.t0)/1000,release=()=>R.videoStream?.getTracks().forEach(t=>{try{t.stop()}catch(e){}});R.r.onstop=()=>{try{if(dur<.6){toast('Video için basılı tut');return}const type=(R.mt||'video/webm').split(';')[0],bl=new Blob(R.chunks,{type});if(bl.size<2000){toast('Video kaydedilemedi, tekrar dene ya da galeriden seç');return}finish(new File([bl],'kare-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm'),{type}))}finally{release()}};R.r.onerror=()=>{release();toast('Video kaydında hata oluştu')};try{R.r.requestData?.()}catch(e){}try{R.r.stop()}catch(e){release();toast('Video kaydı durdurulamadı')}};
 const busy=(on,t)=>{C.busy=on;const b=$c('#cbusy');b.classList.toggle('on',on);b.querySelector('span').textContent=t||''};
 const boomerang=async()=>{if(!canRec())return toast('Bu cihaz Döngü’ı desteklemiyor');busy(true,'');w.classList.add('rec');const fr=[],t0=performance.now(),W=540,H=960;
  await new Promise(res=>{const grab=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(cv,0,0,W,H);fr.push(c);if(performance.now()-t0<1000&&fr.length<40)requestAnimationFrame(grab);else res()};requestAnimationFrame(grab)});
  w.classList.remove('rec');busy(true,'Döngü hazırlanıyor…');const half=fr.filter((_,i)=>i%2===0),seq=[...half,...half.slice(1,-1).reverse()],all=[];for(let k=0;k<4;k++)all.push(...seq);
  const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d');x.drawImage(all[0],0,0);const mt=pickMime();const r=new MediaRecorder(out.captureStream(30),mt?{mimeType:mt,videoBitsPerSecond:8e6}:{});const ch=[];r.ondataavailable=e=>e.data.size&&ch.push(e.data);
  const done=new Promise(res=>r.onstop=res);r.start(200);let i=0;await new Promise(res=>{const iv=setInterval(()=>{x.drawImage(all[i],0,0);if(++i>=all.length){clearInterval(iv);setTimeout(res,120)}},1000/30)});r.stop();await done;r.stream.getTracks().forEach(t=>t.stop());busy(false);
  const type=(r.mimeType||mt||'video/webm').split(';')[0];finish(new File([new Blob(ch,{type})],'boomerang-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm'),{type}))};
 const countdown=n=>new Promise(res=>{const el=$c('#ccount');w.classList.add('cnt');C.cd={cancel:()=>{clearTimeout(C.cd?.t);C.cd=null;el.textContent='';w.classList.remove('cnt');res(false)}};const step=()=>{if(C.dead||!C.cd)return;if(n===0){C.cd=null;el.textContent='';w.classList.remove('cnt');return res(true)}el.innerHTML=`<span>${n}</span>`;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');haptic();n--;C.cd.t=setTimeout(step,1000)};step()});
 const shoot=async()=>{try{await shoot0()}catch(e){console.warn(e);busy(false);toast('Çekim yapılamadı, tekrar dene')}};
 const shoot0=async()=>{if(C.cd)return C.cd.cancel();if(C.busy)return;if(C.arLoading)return toast('Yüz filtresi hazırlanıyor…');if(C.rec)return recStop();if(vid.readyState<2)return toast('Kamera hazırlanıyor…');
  if(C.timer){const ok=await countdown(C.timer);if(!ok||C.dead)return}
  if(C.tool==='dual')return dualShot();if(C.tool==='boom')return boomerang();if(C.tool==='layout'&&C.lay)return layoutShot();if(C.hands)return recStart();photo()};

 /* --- finish / close --- */
 const shut=()=>{if(C.dead)return;C.dead=true;dualClose();if(RV)rmxDispose(RV);AR.dispose();cancelAnimationFrame(C.raf);cancelAnimationFrame(C.rt);clearInterval(C.ti);clearTimeout(C.mt);removeEventListener('resize',onRs);CAM_LAND?.removeEventListener?.('change',onRs);clearTimeout(C.cd?.t);C.cd=null;if(C.rec){const R=C.rec;C.rec=null;cancelAnimationFrame(C.recRAF);R.r.onstop=null;R.r.onerror=null;R.videoStream?.getTracks().forEach(t=>{try{t.stop()}catch(e){}});try{R.r.stop()}catch(e){}}stopV();C.astream?.getTracks().forEach(t=>t.stop());if(C.mua){C.mua.pause();if(C.mua._u)URL.revokeObjectURL(C.mua._u);C.mua=null}G?.kill();w.classList.add('out');setTimeout(()=>w.remove(),220);document.removeEventListener('visibilitychange',vis);if(!document.querySelector('.sheet:not(.out),.camwrap:not(.out)'))document.body.classList.remove('noscroll')};
 const thumbOfFile=async f=>{try{if(f.type.startsWith('image/')){const im=await fileImage(f),c=document.createElement('canvas');c.width=c.height=96;const k=Math.max(96/im.width,96/im.height);c.getContext('2d').drawImage(im,(96-im.width*k)/2,(96-im.height*k)/2,im.width*k,im.height*k);S.camThumb=c.toDataURL('image/jpeg',.7)}}catch(e){}};
 const route=(files,mode,mu)=>{try{if(typeof prepVideo==='function')files.forEach(f=>prepVideo(f))}catch(_){}const back=()=>openCamera(mode,opts);if(mode==='story')return addStory({file:files[0],back,ov:opts.ov?opts.ov.map(o=>({...o})):undefined});if(mode==='post')return newPost(files);return newReel(files[0],mu)};
 async function finish(file){if(C.dead)return;if(C.rmx)S.rmx={p:C.rmx.id,u:C.rmx.u,t:Date.now()};if(tooBig(file))return toast('Dosya çok büyük (en fazla 95 MB)');thumbOfFile(file);const m=C.mode,mu=C.mu;shut();route([file],m,mu)}
 const gallery=async()=>{const m=C.mode,mu=C.mu;const files=await pick(m==='post',m==='reel'?'video/*':'image/*,video/*');if(!files.length)return;if(files.some(f=>tooBig(f)))return toast('Dosya çok büyük (en fazla 95 MB)');thumbOfFile(files[0]);shut();route(m==='post'?files:[files[0]],m,mu)};
 const vis=()=>{if(document.hidden){if(C.rec)recStop();return}if(C.dead)return;const tr=C.vstream?.getVideoTracks()[0];if(!tr||tr.readyState==='ended'||tr.muted)return start();if(vid.paused)vid.play().catch(()=>{})};document.addEventListener('visibilitychange',vis);

 /* --- events --- */
 w.addEventListener('click',async e=>{const c=e.target.closest('[data-c]')?.dataset.c,t=e.target.closest('[data-t]')?.dataset.t,m=e.target.closest('[data-m]')?.dataset.m,fx=e.target.closest('[data-fx]'),ly=e.target.closest('[data-lay]')?.dataset.lay;
  if(C.rec&&c!=='x')return;
  if(c==='x')return shut();
  if(c==='flash'){C.flash=!C.flash;toast(C.flash?'Flaş açık':'Flaş kapalı');return side()}
  if(c==='flip'){if(C.v2){dualClose();C.tool='';side()}C.face=C.face==='user'?'environment':'user';ls.set('kare-face',C.face);C.z=1;w.classList.add('flipping');await start();setTimeout(()=>w.classList.remove('flipping'),250);return}
  if(c==='gal')return gallery();
  if(c==='retry')return start();
  if(m==='live'){shut();return liveStart()}if(m&&m!==C.mode)return setMode(m);
  if(fx){fxBox.scrollTo({left:+fx.dataset.fx*ITEM,behavior:'smooth'});return}
  if(ly){if(ly==='undo'){C.lay.cells.pop()}else C.lay={g:ly,cells:[]};drawLay();return side()}
  if(t==='arfx')return arFxSheet(C.arFx,async key=>{C.arFx=key;C.arLoading=!!key;if(key)toast('Yüz takibi hazırlanıyor…');if(!C.dead)side();try{await AR.set(key)}catch(e){C.arFx='';await AR.set('');if(!C.dead)side();throw e}finally{C.arLoading=false;if(!C.dead)side()}});
   if(t==='create'){const cols=CREATE_BG[Math.floor(Math.random()*CREATE_BG.length)];shut();return addStory({bg:`linear-gradient(160deg,${cols.join(',')})`,cols,text:true,back:()=>openCamera('story')})}
  if(t==='dual'){C.tool=C.tool==='dual'?'':'dual';C.lay=null;C.hands=false;drawLay();side();if(C.tool&&await ckVar())return nativeDual();if(C.tool){const live=await dualOpen();toast(live?'Çift kamera açık: dokun fotoğraf, basılı tut video':'Çift çekim açık: dokununca iki kamerayla art arda çekilecek 📸')}else dualClose();return}
  if(t!=='dual'&&t!=='timer'&&t!=='flash'&&C.v2&&['boom','layout','hands','create','music'].includes(t))dualClose();
  if(t==='boom'){C.tool=C.tool==='boom'?'':'boom';C.lay=null;C.hands=false;drawLay();return side()}
  if(t==='layout'){if(C.tool==='layout'){C.tool='';C.lay=null}else{C.tool='layout';C.lay={g:'4',cells:[]};C.hands=false}drawLay();return side()}
  if(t==='hands'){C.hands=!C.hands;if(C.hands&&C.tool){C.tool='';C.lay=null;drawLay()}toast(C.hands?'Eller serbest: kaydı başlatmak ve durdurmak için dokun':'Eller serbest kapalı');return side()}
  if(t==='timer'){C.timer=C.timer===0?3:C.timer===3?10:0;return side()}
  if(t==='dur'){const L=[15,30,60,90];C.dur=L[(L.indexOf(C.dur)+1)%L.length];C.max=C.dur;return side()}
  if(t==='drafts'){return draftsSheet(()=>shut())}
  if(t==='music'){const mm=await musicSheet();if(mm){C.mu=mm;side()}return}
  if(e.target.closest('.cside.mini'))$c('#cside').classList.remove('mini')});
 // shutter: tap = photo, hold = video, drag up while recording = zoom
 const sh=$c('#cshut');let hold=null,held=false,y0=0,z0=1;
 sh.addEventListener('pointerdown',e=>{if(C.cd){e.preventDefault();return}if(C.busy||vid.readyState<2)return;e.preventDefault();sh.setPointerCapture?.(e.pointerId);held=false;y0=e.clientY;z0=C.z;sh.classList.add('down');
  if(!C.rec&&!C.hands&&(!C.tool||C.tool==='dual')&&!C.timer)hold=setTimeout(()=>{if(C.tool==='dual'&&!C.v2&&DUAL_PHOTO_ONLY()){toast('iPhone tarayıcısı iki kamerayla aynı anda video çekemiyor; çift fotoğraf için dokun');return}held=true;recStart()},280)});
 sh.addEventListener('pointermove',e=>{if(C.rec&&held)C.z=Math.max(1,Math.min(5,z0+(y0-e.clientY)/70))});
 const up=()=>{sh.classList.remove('down');clearTimeout(hold);if(held){held=false;return recStop()}};
 sh.addEventListener('pointerup',e=>{const wasHeld=held;up();if(!wasHeld&&(!C.busy||C.cd))shoot()});sh.addEventListener('pointercancel',up);sh.addEventListener('contextmenu',e=>e.preventDefault());
 // preview gestures: pinch zoom, double-tap flip, swipe to change mode
 let tg=null,lastTap=0;
 view.addEventListener('touchstart',e=>{if(e.target.closest('.cbot,.cside,.ctop,.csub,.cperm'))return tg=null;if(e.touches.length===2){const [a,b]=e.touches;tg={pinch:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z:C.z}}else tg={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now(),mv:false}},{passive:true});
 view.addEventListener('touchmove',e=>{if(!tg)return;if(tg.pinch&&e.touches.length===2){const [a,b]=e.touches;C.z=Math.max(1,Math.min(5,tg.z*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/tg.pinch));return}if(!tg.pinch&&e.touches[0]){const dx=e.touches[0].clientX-tg.x,dy=e.touches[0].clientY-tg.y;if(Math.abs(dx)>12||Math.abs(dy)>12)tg.mv={dx,dy}}},{passive:true});
 view.addEventListener('touchend',e=>{if(!tg||tg.pinch||e.touches.length){if(!e.touches.length)tg=null;return}const g=tg;tg=null;if(C.rec)return;
  if(g.mv&&Math.abs(g.mv.dx)>60&&Math.abs(g.mv.dy)<60){const i=CAM_MODES.indexOf(C.mode)+(g.mv.dx<0?1:-1);if(CAM_MODES[i])setMode(CAM_MODES[i]);return}
  if(!g.mv&&Date.now()-g.t<260){if(Date.now()-lastTap<300){lastTap=0;w.querySelector('[data-c=flip]').click()}else lastTap=Date.now()}});
 view.addEventListener('dblclick',e=>{if(!e.target.closest('.cbot,.cside,.ctop,.csub'))w.querySelector('[data-c=flip]').click()});
 const strip=$c('#cmt').parentElement;let sx=null;strip.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});strip.addEventListener('touchend',e=>{if(sx===null||C.rec)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)<40)return;const i=CAM_MODES.indexOf(C.mode)+(dx<0?1:-1);if(CAM_MODES[i])setMode(CAM_MODES[i])},{passive:true});

 setMode(mode);drawLay();loop();if(mode==='post')syncDrafts().then(()=>{if(!C.dead&&C.mode==='post')side()});await start();if(!C.dead&&G)setTimeout(()=>thumbs(true),1500)}

/* ---------- v4 extras: reposts, profile pins, notes, collections, chat pins, message edit ---------- */
I.repost='<svg class="i" viewBox="0 0 24 24"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>';

/* reposts */
const myRp=()=>arr(S.me,'rp');
const reposted=id=>myRp().some(r=>r?.p===id);
function needPost(id,view){if(findP(id)||id in S.single)return;S.single[id]=null;S.api.getPost(id).then(x=>{S.single[id]=x||{gone:1};if(cur.v===view)draw(true)}).catch(()=>{S.single[id]={gone:1}})}
function feedPosts(){const list=feedPosts0(),ids=new Set(list.map(p=>p.id)),add=[];
 for(const u of following(ME())){if(hidden(u)||muted(u)||!S.users[u]||(S.feedMode==='fav'&&!isFav(u)))continue;
  for(const r of arr(U(u),'rp').slice(0,8)){if(!r?.p||ids.has(r.p)||Date.now()-(r.t||0)>7*DAY)continue;const p=findP(r.p);if(!p){needPost(r.p,'home');continue}
   if(p.gone||!visiblePost(p)||(S.hide&&S.hide.has(p.id)))continue;ids.add(r.p);add.push({...p,_by:u,_rt:r.t})}}
 if(!add.length)return list;add.sort((a,b)=>b._rt-a._rt);const out=[...list];
 for(const x of add){let i=out.findIndex(p=>(p._rt||p.t)<x._rt);if(i<0)i=out.length;out.splice(i,0,x)}return out}
function repostsFor(uid){return arr(U(uid),'rp').map(r=>{const p=r?.p&&findP(r.p);if(!p&&r?.p)needPost(r.p,'user');return p}).filter(p=>p&&!p.gone&&visiblePost(p))}
async function toggleRepost(p){if(p.u!==ME()&&U(p.u).priv)return toast('Gizli hesapların gönderileri yeniden paylaşılamaz');
 const l=myRp(),on=l.some(r=>r.p===p.id),nl=on?l.filter(r=>r.p!==p.id):[{p:p.id,t:Date.now()},...l].slice(0,100);
 S.me.rp=nl;draw(true);try{await S.api.updateMe({rp:nl});toast(on?'Yeniden paylaşım kaldırıldı':'Yeniden paylaştın · takipçilerin akışında görecek');if(!on&&p.u!==ME())S.api.notify(p.u,{k:'repost',p:p.id,th:thumbOf(p)}).catch(()=>{})}catch(e){S.me.rp=l;draw(true);err(e)}}

/* pin posts to profile (max 3) */
function ownPosts(){const m=new Map();[...allKnownPosts(),...(S.cache[ME()]||[]),...(S.privPosts[ME()]||[])].forEach(x=>x.u===ME()&&m.set(x.id,x));return[...m.values()]}
async function pinTop(p){const on=!p.top;if(on&&ownPosts().filter(x=>x.top&&x.id!==p.id).length>=3)return toast('En fazla 3 gönderiyi sabitleyebilirsin');
 const v=on?Date.now():0;try{await S.api.updatePost(p.id,{top:v});[...ownPosts(),...Object.values(S.cache).flat()].filter(x=>x.id===p.id).forEach(x=>x.top=v);p.top=v;draw(true);toast(on?'Profiline sabitlendi':'Sabitleme kaldırıldı')}catch(e){err(e)}}

/* notes (24h, shown to mutual followers at the top of messages) */
const noteOf=u=>{const n=U(u)?.note;return n&&n.x&&Date.now()-(n.t||0)<DAY?n:null};
const canSeeNote=u=>u===ME()||(isFol(u)&&followsMe(u));
function notesRow(people){const my=noteOf(ME());const noted=following(ME()).filter(u=>S.users[u]&&!hidden(u)&&canSeeNote(u)&&noteOf(u)).sort((a,b)=>noteOf(b).t-noteOf(a).t);
 const list=[...new Set([...noted,...people])].slice(0,24);
 return `<div class="notes"><button class="nt" data-act="mynote"><span class="nbub${my?'':' add'}">${my?esc(my.x):'Not bırak…'}</span>${av(ME(),62,'no')}<small>Notun</small></button>${list.map(u=>{const n=canSeeNote(u)&&noteOf(u);return `<button class="nt" ${n?`data-note="${esc(u)}"`:`data-go="chat" data-a="${esc(cidOf(u))}"`}>${n?`<span class="nbub">${esc(n.x)}</span>`:'<span class="nbub ph"></span>'}${avOn(u,62)}<small>${esc((U(u).n||handle(u)).split(' ')[0])}</small></button>`}).join('')}</div>`}
function noteSheet(){const my=noteOf(ME());const s=sheet('Yeni not',`<div class="ntedit"><div class="ntprev"><span class="nbub" id="ntb">${esc(my?.x||'Aklında ne var?')}</span>${av(ME(),76,'no')}</div><textarea id="ntx" maxlength="60" rows="2" placeholder="Aklında ne var?">${esc(my?.x||'')}</textarea><small class="mute" id="ntc">${(my?.x||'').length}/60</small><p class="hint">Karşılıklı takipleştiğin kişiler notunu 24 saat boyunca mesajlarının en üstünde görür.</p><button class="btn pri big w" data-nok>Paylaş</button>${my?'<button class="btn w" data-ndel style="color:var(--red)">Notu sil</button>':''}</div>`);
 const ta=s.querySelector('#ntx');ta.oninput=()=>{s.querySelector('#ntc').textContent=ta.value.length+'/60';s.querySelector('#ntb').textContent=ta.value||'Aklında ne var?'};setTimeout(()=>ta.focus(),250);
 s.addEventListener('click',async e=>{if(e.target.closest('[data-nok]')){const x=ta.value.trim().slice(0,60);if(!x)return toast('Bir şey yaz');const b=e.target.closest('[data-nok]');b.disabled=true;try{const n={x,t:Date.now()};await S.api.updateMe({note:n});S.me.note=n;close(s);toast('Notun paylaşıldı');draw(true)}catch(er){b.disabled=false;err(er)}}
  if(e.target.closest('[data-ndel]')){try{await S.api.updateMe({note:null});S.me.note=null;close(s);toast('Not silindi');draw(true)}catch(er){err(er)}}})}
function noteView(u){const n=noteOf(u);if(!n)return;const s=sheet('',`<div class="ntview"><span class="nbub big">${esc(n.x)}</span>${avOn(u,84)}<b>${esc(handle(u))}</b><small class="mute">${ago(n.t)}</small><div class="qrow">${['😂','😮','😍','😢','👏','🔥'].map(e=>`<button data-nq="${e}">${e}</button>`).join('')}</div><form class="nrep"><input maxlength="500" placeholder="${esc(handle(u))} adlı kişiye yanıt ver…" aria-label="Yanıt"><button>Gönder</button></form></div>`);
 const send=async x=>{close(s);await sendDM(u,{k:'t',x:x.slice(0,1000),nq:n.x.slice(0,60)});toast('Gönderildi')};
 s.querySelector('form').onsubmit=e=>{e.preventDefault();const x=e.target.querySelector('input').value.trim();if(x)send(x)};
 s.addEventListener('click',e=>{const q=e.target.closest('[data-nq]');if(q)send(q.dataset.nq)})}

/* saved collections */
const colNames=()=>[...new Set(Object.values(S.saved).map(x=>x?.c).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'tr'));
function colChips(){const cs=colNames();if(!cs.length)return'';return `<div class="chips colchips"><button class="chip ${!S.colSel?'on':''}" data-col="">Tüm gönderiler</button>${cs.map(c=>`<button class="chip ${S.colSel===c?'on':''}" data-col="${esc(c)}">${esc(c)}</button>`).join('')}</div>`}
function colSheet(pid){const cs=colNames(),curC=S.saved[pid]?.c||'';const cover=c=>{const id=Object.entries(S.saved).filter(([,v])=>v?.c===c).sort((a,b)=>(b[1].t||0)-(a[1].t||0))[0]?.[0];const p=id&&findP(id);return p?thumb(p.media?.[0],120):`<span>${I.save}</span>`};
 const s=sheet('Koleksiyona kaydet',`<div class="colgrid">${cs.map(c=>`<button data-cpick="${esc(c)}" class="${c===curC?'on':''}"><div class="cov">${cover(c)}</div><span>${esc(c)}</span></button>`).join('')}<button data-cnew><div class="cov add">${I.plus}</div><span>Yeni koleksiyon</span></button></div>${curC?'<button class="btn w" data-cout>Koleksiyondan çıkar</button>':''}`);
 const set=async c=>{close(s);try{await S.api.setSavedCol(pid,c);if(S.saved[pid])S.saved[pid].c=c;draw(true);toast(c?`“${c}” koleksiyonuna kaydedildi`:'Koleksiyondan çıkarıldı')}catch(e){err(e)}};
 s.addEventListener('click',async e=>{const p=e.target.closest('[data-cpick]');if(p)return set(p.dataset.cpick);if(e.target.closest('[data-cout]'))return set('');
  if(e.target.closest('[data-cnew]')){close(s);const n=(await promptSheet('Yeni koleksiyon','Koleksiyon adı',30))?.trim();if(n)set(n.slice(0,30))}})}

/* chat pins + message edit */
const chatPinned=c=>!!c?.pin?.[ME()];
async function pinChat(cid){const c=S.chats.find(x=>x.id===cid);const on=!chatPinned(c);if(on&&S.chats.filter(chatPinned).length>=3)return toast('En fazla 3 sohbet sabitleyebilirsin');try{await S.api.chatFlag(cid,'pin',on?true:null);toast(on?'Sohbet sabitlendi':'Sabitleme kaldırıldı')}catch(e){err(e)}}
function editMsg(m){promptSheet('Mesajı düzenle','Mesaj',1000,m.x||'').then(async x=>{x=(x||'').trim();if(!x||x===m.x)return;const cid=cur.a;try{await S.api.editMsg(cid,m.id,x);const c=S.chats.find(y=>y.id===cid);if(c?.last&&c.last.t===m.t&&c.last.from===m.from)S.api.chatFlag2(cid,'last',{...c.last,x}).catch(()=>{})}catch(e){err(e)}})}

document.addEventListener('click',e=>{const t=e.target;
 const nt=t.closest('[data-note]');if(nt)return noteView(nt.dataset.note);
 if(t.closest('[data-act="mynote"]'))return noteSheet();
 const cl=t.closest('[data-col]');if(cl){S.colSel=cl.dataset.col||null;return draw(true)}
 if(t.closest('[data-act="repost"]')){const a=t.closest('.post,.reel');const p=a&&findP(a.dataset.id);if(p)toggleRepost(p)}});

/* profildeki not baloncuğu: hikâye/kamera yerine notu aç */
document.addEventListener('click',e=>{const n=e.target.closest('[data-pnb]');if(!n)return;e.stopPropagation();e.preventDefault();n.dataset.pnb===ME()?noteSheet():noteView(n.dataset.pnb)},true);

/* ---------- v5 polish: haptics, emoji picker, story fonts, smooth navigation ---------- */
const haptic=(()=>{let lb=null;return()=>{try{const NH=window.Capacitor?.isNativePlatform?.()&&window.Capacitor.Plugins?.Haptics;if(NH)return NH.impact({style:'LIGHT'}).catch(()=>{});if(navigator.vibrate&&!/iP(hone|ad|od)/.test(navigator.userAgent))return navigator.vibrate(8);
 if(!lb){lb=document.createElement('label');lb.setAttribute('aria-hidden','true');lb.style.cssText='position:fixed;left:-200px;top:0;opacity:0;pointer-events:none';lb.innerHTML='<input type="checkbox" switch tabindex="-1">';lb.addEventListener('click',e=>e.stopPropagation());document.body.append(lb)}lb.click()}catch(e){}}})();

const EMOJI_CATS=[
 ['🕘','Son kullanılanlar',''],
 ['😀','Yüzler','😀 😃 😄 😁 😆 🥹 😅 😂 🤣 🥲 ☺️ 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😝 😜 🤪 🤨 🧐 🤓 😎 🥸 🤩 🥳 🙂‍↕️ 😏 😒 🙂‍↔️ 😞 😔 😟 😕 🙁 ☹️ 😣 😖 😫 😩 🥺 😢 😭 😮‍💨 😤 😠 😡 🤬 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🫣 🤗 🫡 🤔 🫢 🤭 🤫 🤥 😶 🫠 😐 😑 😬 🙄 😯 😦 😧 😮 😲 🥱 😴 🤤 😪 😵 😵‍💫 🫨 🤐 🥴 🤢 🤮 🤧 😷 🤒 🤕 🤑 🤠 😈 👿 👹 👺 🤡 💩 👻 💀 ☠️ 👽 👾 🤖 🎃 😺 😸 😹 😻 😼 😽 🙀 😿 😾'],
 ['👋','İnsanlar','👋 🤚 🖐️ ✋ 🖖 🫱 🫲 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 🫵 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🦵 🦶 👂 👃 🧠 🫀 👀 👁️ 👅 👄 🫦 👶 🧒 👦 👧 🧑 👱 👨 🧔 👩 🧓 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 🥷 👷 🤴 👸 👳 🧕 🤵 👰 🤰 🫄 🤱 👼 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 🧞 🧟 💆 💇 🚶 🧍 🧎 🏃 💃 🕺 👯 🧖 🧗 🏋️ 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧘 🏄 🏊 🤽 🚣 🚴 👫 👭 👬 💏 💑 👪'],
 ['❤️','Kalpler','❤️ 🧡 💛 💚 💙 🩵 💜 🤎 🖤 🩶 🤍 🩷 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 💌 💋 💯 💢 💥 💫 💦 💨 🕳️ 💬 👁️‍🗨️ 🗨️ 🗯️ 💭 💤 ✨ ⭐ 🌟 🔥 🌈'],
 ['🐶','Doğa','🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐒 🐔 🐧 🐦 🐤 🐣 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🐛 🦋 🐌 🐞 🐜 🪰 🐢 🐍 🦎 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🐘 🦛 🦏 🐪 🦒 🦘 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🐈 🐈‍⬛ 🪶 🐓 🦃 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦫 🦦 🦥 🐁 🐀 🐿️ 🦔 🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🍄 🐚 🪨 🌾 💐 🌷 🌹 🥀 🪷 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 🌍 🌏 🪐 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌪️ 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 💧 💦 🫧 ☔ ☂️ 🌊'],
 ['🍕','Yiyecek','🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🫒 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🫕 🥫 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🦪 🍤 🍙 🍚 🍘 🍥 🥠 🥮 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 🍼 ☕ 🫖 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾 🧊 🥄 🍴 🍽️'],
 ['⚽','Etkinlik','⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🩰 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🪘 🎷 🎺 🪗 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🎉 🎊 🎈 🎁 🎀 🪅 🪩 🎂 🕯️'],
 ['✈️','Seyahat','🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍️ 🛺 🚲 🛴 🚨 🚔 🚍 🚘 🚖 ✈️ 🛫 🛬 🛩️ 💺 🛰️ 🚀 🛸 🚁 🛶 ⛵ 🚤 🛥️ 🛳️ ⛴️ 🚢 ⚓ 🚧 ⛽ 🚏 🚦 🗺️ 🗿 🗽 🗼 🏰 🏯 🏟️ 🎡 🎢 🎠 ⛲ ⛱️ 🏖️ 🏝️ 🏜️ 🌋 ⛰️ 🏔️ 🗻 🏕️ ⛺ 🏠 🏡 🏘️ 🏢 🏬 🏣 🏥 🏦 🏨 🏪 🏫 🏩 💒 🏛️ ⛪ 🕌 🕍 🕋 ⛩️ 🌅 🌄 🌠 🎇 🎆 🌇 🌆 🏙️ 🌃 🌌 🌉 🌁 📍'],
 ['💡','Nesneler','⌚ 📱 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🕹️ 💽 💾 💿 📀 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📺 📻 🎙️ ⏱️ ⏰ ⌛ ⏳ 📡 🔋 🔌 💡 🔦 🕯️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🧰 🔧 🔨 🛠️ ⛏️ 🔩 ⚙️ 🧲 🔫 💣 🧨 🔪 🗡️ ⚔️ 🛡️ 🔮 📿 🧿 💈 🔭 🔬 💊 💉 🩸 🧬 🌡️ 🧹 🧺 🧻 🚽 🛁 🧼 🪥 🧽 🛎️ 🔑 🗝️ 🚪 🛋️ 🛏️ 🧸 🖼️ 🛍️ 🛒 🎁 🎈 🎀 🪄 ✉️ 📩 📦 📫 📝 📁 📅 📌 📍 📎 ✂️ 🖊️ ✏️ 🔍 🔒 🔓 👓 🕶️ 🥽 👔 👕 👖 🧣 🧤 🧥 🧦 👗 👘 👙 👚 👛 👜 👝 🎒 👞 👟 🥾 👠 👡 👢 👑 👒 🎩 🎓 🧢 💄 💍 💼'],
 ['🔣','Semboller','❤️ 💯 ✅ ☑️ ✔️ ❌ ❎ ➕ ➖ ➗ ✖️ ♾️ ‼️ ⁉️ ❓ ❔ ❕ ❗ 〰️ ⚠️ 🚸 🔱 ⚜️ 🔰 ♻️ 🆗 🆒 🆕 🆓 🆙 🆘 🔝 🔜 🔛 ✳️ ❇️ ✴️ 💠 🔴 🟠 🟡 🟢 🔵 🟣 🟤 ⚫ ⚪ 🟥 🟧 🟨 🟩 🟦 🟪 🟫 ⬛ ⬜ 🔶 🔷 🔸 🔹 🔺 🔻 ▶️ ⏸️ ⏯️ ⏹️ ⏺️ ⏭️ ⏮️ ⏩ ⏪ 🔀 🔁 🔂 ◀️ 🔼 🔽 ➡️ ⬅️ ⬆️ ⬇️ ↗️ ↘️ ↙️ ↖️ ↕️ ↔️ 🔄 🎵 🎶 💲 ©️ ®️ ™️ 🔔 🔕 📣 📢 ☮️ ✝️ ☪️ 🕉️ ☯️ ✡️ ☸️ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🏳️ 🏴 🏁 🚩 🏳️‍🌈 🇹🇷 🇦🇿 🇩🇪 🇬🇧 🇺🇸 🇫🇷 🇮🇹 🇪🇸 🇳🇱 🇯🇵 🇰🇷 🇧🇷 🇦🇷']];
const emoRecent=()=>ls.json('kare-emo',[]);
const pushRecent2=e=>{const r=[e,...emoRecent().filter(x=>x!==e)].slice(0,24);ls.set('kare-emo',JSON.stringify(r))};
function emojiGridHTML(){const rec=emoRecent();return `<div class="emotabs">${EMOJI_CATS.map(([ic,n],i)=>i===0&&!rec.length?'':`<button type="button" data-ecat="${i}" aria-label="${n}">${ic}</button>`).join('')}</div><div class="emoscroll">${EMOJI_CATS.map(([ic,n,l],i)=>{const list=i===0?rec:l.split(' ').filter(Boolean);return list.length?`<div class="emosec" data-esec="${i}"><h5>${n}</h5><div class="emogrid2">${list.map(e=>`<button type="button" data-emo="${e}">${e}</button>`).join('')}</div></div>`:''}).join('')}</div>`}
function bindEmojiGrid(root,pick){root.addEventListener('click',e=>{const t=e.target.closest('[data-ecat]');if(t){const sec=root.querySelector(`[data-esec="${t.dataset.ecat}"]`),sc=root.querySelector('.emoscroll');if(sec&&sc)sc.scrollTo({top:sec.offsetTop-sc.offsetTop,behavior:'smooth'});return}
 const b=e.target.closest('[data-emo]');if(!b)return;pushRecent2(b.dataset.emo);haptic();pick(b.dataset.emo)})}
function emojiPicker(title,pick,keep){const s=sheet(title||'Emoji',emojiGridHTML());s.classList.add('emosheet');bindEmojiGrid(s,e=>{if(!keep)close(s);pick(e)});return s}
document.addEventListener('click',e=>{const b=e.target.closest('[data-emopick]');if(!b)return;e.preventDefault();const inp=document.querySelector(b.dataset.emopick);if(!inp)return;
 emojiPicker('Emoji ekle',em=>{const st=inp.selectionStart??inp.value.length;inp.value=inp.value.slice(0,st)+em+inp.value.slice(inp.selectionEnd??st);inp.dispatchEvent(new Event('input',{bubbles:true}))},true)});

/* story fonts are loaded only when a story is created or viewed */
let storyFontsLoaded=false;
function loadStoryFonts(){if(storyFontsLoaded)return;storyFontsLoaded=true;const l=document.createElement('link');l.rel='stylesheet';l.href='vendor/fonts/story.css';document.head.append(l)}
async function fontsReady(ov){if(!document.fonts)return;try{await Promise.race([Promise.all((ov||[]).filter(o=>o.k==='t').map(o=>document.fonts.load(FONTS[num(o.f,0,FONTS.length-1,0)][1].replace('{s}','48'),String(o.v||'a')))),new Promise(r=>setTimeout(r,2500))])}catch(e){}}
{const st=document.createElement('style');st.textContent=FONTS.map(([,,fam,ex,up],j)=>`.ovt.f${j},.tmodal textarea.f${j},.tmfonts .f${j}{font-family:${fam};${ex||''}${up?'text-transform:uppercase;':''}}`).join('')+'.ovt.f3,.tmodal textarea.f3{text-shadow:0 0 .3em currentColor,0 0 .7em currentColor}';document.head.append(st)}

/* smooth, iOS-like page transitions (View Transitions where supported) */
const reduceMotion=()=>MQ('(prefers-reduced-motion: reduce)').matches;
function nav(change,dir,y){S.dir='';S.navT=Date.now();document.body.classList.remove('tabhide');const main=$('#main'),busy=document.querySelector('.sheet:not(.out),.story,.camwrap,.callw');
 if(reduceMotion()||busy||!main.animate||!main.firstElementChild){change();draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(y||0));return}
 S.navAnim?.();const r=main.getBoundingClientRect(),hd=$('#hdr'),hr=hd.getBoundingClientRect();
 const ghost=document.createElement('div');ghost.className='navghost';ghost.style.cssText=`position:fixed;left:${r.left}px;width:${r.width}px;top:0;bottom:0;overflow:hidden;pointer-events:none;background:var(--bg);z-index:${dir==='back'?9:4}`;
 const inner=main.cloneNode(true);inner.removeAttribute('id');inner.style.cssText=`position:absolute;left:0;right:0;top:${r.top}px;margin:0`;inner.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));inner.querySelectorAll('video,audio').forEach(v=>{v.removeAttribute('autoplay');v.muted=true;try{v.pause()}catch(e){}});
 const hclone=hd.style.display==='none'?null:hd.cloneNode(true);if(hclone){hclone.removeAttribute('id');hclone.style.cssText=`position:absolute;left:0;right:0;top:0;margin:0;height:${hr.height}px;z-index:2`;ghost.appendChild(hclone)}
 ghost.appendChild(inner);document.body.appendChild(ghost);
 change();draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(y||0));
 const E='cubic-bezier(.32,.72,0,1)',anims=[];const A=(el,k,o)=>{const a=el.animate(k,o);anims.push(a);return a};
 main.style.position='relative';main.style.zIndex=dir==='fwd'?'5':'1';main.style.background='var(--bg)';
 if(dir==='fwd'){A(main,[{transform:'translateX(100%)',boxShadow:'-14px 0 30px rgba(0,0,0,.14)'},{transform:'none',boxShadow:'-14px 0 30px rgba(0,0,0,0)'}],{duration:440,easing:E});A(ghost,[{transform:'none'},{transform:'translateX(-30%)',filter:'brightness(.92)'}],{duration:440,easing:E,fill:'forwards'});A(hd,[{opacity:0},{opacity:1}],{duration:280,easing:'ease'})}
 else if(dir==='back'){A(ghost,[{transform:'none',boxShadow:'-14px 0 30px rgba(0,0,0,.14)'},{transform:'translateX(100%)',boxShadow:'-14px 0 30px rgba(0,0,0,0)'}],{duration:400,easing:E,fill:'forwards'});A(main,[{transform:'translateX(-30%)',filter:'brightness(.92)'},{transform:'none',filter:'none'}],{duration:400,easing:E})}
 else{ghost.style.zIndex=9;A(ghost,[{opacity:1},{opacity:0}],{duration:170,easing:'ease-out',fill:'forwards'});A(main,[{opacity:.4,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,easing:E})}
 const end=()=>{if(!ghost.isConnected)return;ghost.remove();anims.forEach(a=>{try{a.cancel()}catch(e){}});main.style.position=main.style.zIndex=main.style.background='';S.navAnim=null};
 S.navAnim=end;Promise.all(anims.map(a=>a.finished)).then(end,end);setTimeout(end,700)}

/* ===== iPhone düzeltmeleri: klavye / görünür alan (visualViewport) =====
   iOS'ta klavye açılınca düzen alanı küçülmez; sabit (fixed) alt çubuklar klavyenin altında kalır ve sayfa zıplar.
   Klavyenin kapattığı yüksekliği CSS değişkenlerine yazıyoruz: --kb, --vvh, --vvt  (kare-ui.css "iPhone düzeltmeleri") */
(()=>{const vv=window.visualViewport,R=document.documentElement;if(!vv)return;let raf=0,was=false;
 const typing=()=>{const a=document.activeElement;if(!a)return false;if(a.isContentEditable||a.tagName==='TEXTAREA'||a.tagName==='SELECT')return true;return a.tagName==='INPUT'&&!/^(range|checkbox|radio|button|submit|reset|file|color|image)$/i.test(a.type)};
 const upd=()=>{raf=0;const lh=R.clientHeight||innerHeight,top=Math.max(0,Math.round(vv.offsetTop)),hid=lh-vv.height;
  const open=hid>100&&typing()&&vv.scale<1.05;
  const kb=open?Math.max(0,Math.round(lh-vv.height-top)):0;
  R.style.setProperty('--kb',kb+'px');R.style.setProperty('--vvt',(open?top:0)+'px');R.style.setProperty('--vvh',Math.round(open?vv.height:lh)+'px');
  if(open!==was){document.body.classList.toggle('kb',open);
   if(open&&document.getElementById('chat')&&innerHeight+scrollY>=document.body.scrollHeight-kb-260)requestAnimationFrame(()=>scrollTo(scrollX,document.body.scrollHeight))}
  was=open};
 const q=()=>{if(!raf)raf=requestAnimationFrame(upd)};
 vv.addEventListener('resize',q);vv.addEventListener('scroll',q);
 addEventListener('focusin',()=>{q();setTimeout(q,320)});
 addEventListener('focusout',()=>setTimeout(()=>{q();/* iOS bazen klavye kapanınca sayfayı kaymış bırakır */if(!typing()&&vv.offsetTop>0)scrollTo(scrollX,scrollY)},150));
 addEventListener('orientationchange',()=>setTimeout(q,350));addEventListener('resize',q);q()})();

/* ---------- v6 messaging reliability: outbox, retry, in-app banners, visible requests ---------- */
S.outbox=[];
const reqChats=()=>S.chats.filter(c=>chatReq(c)&&c.last&&c.last.from!==ME()&&!((c.hid?.[ME()]||0)>=c.last.t)&&!hiddenWord(c.last?.x)&&S.users[arr(c,'m').find(x=>x!==ME())]&&!hidden(arr(c,'m').find(x=>x!==ME())));
function reqRow(){const r=reqChats();if(!r.length)return'';const us=r.slice(0,2).map(c=>arr(c,'m').find(x=>x!==ME()));
 return `<button class="reqrow2" data-dmt="req"><span class="stack2">${us.map(u=>av(u,40,'no')).join('')}</span><div class="tx"><b>Mesaj istekleri</b><small>${esc(handle(us[0]))}${r.length>1?` ve ${r.length-1} kişi daha`:''} sana mesaj göndermek istiyor</small></div><i class="dot"></i></button>`}
function pendingFor(cid){return S.outbox.filter(p=>p.cid===cid&&!chatMsgs.some(m=>m.from===ME()&&m.t===p.t))}
function outboxAdd(cid,msg){const o={...msg,id:'tmp'+msg.t+Math.random().toString(36).slice(2,6),cid,from:ME(),pending:1};S.outbox.push(o);if(cur.v==='chat'&&cur.a===cid){renderChat();scrollTo(0,document.body.scrollHeight)}return o}
function outboxFail(o,e){o.pending=0;o.failed=1;o.prog=0;if(cur.v==='chat'&&cur.a===o.cid)renderChat();const c=String(e?.code||e?.message||'');toast(c.includes('permission')?'Mesaj gönderilemedi: bu kişiye mesaj gönderme iznin yok':c.includes('unavailable')||c.includes('network')?'Mesaj gönderilemedi: internet bağlantını kontrol et':'Mesaj gönderilemedi, tekrar denemek için mesaja dokun')}
function outboxDone(o){o.pending=0;clearTimeout(o._doneTimer);o._doneTimer=setTimeout(()=>{S.outbox=S.outbox.filter(x=>x!==o);if(o.local&&typeof o.url==='string'&&o.url.startsWith('blob:'))URL.revokeObjectURL(o.url);o.file=null;o._doneTimer=0},15000)}
document.addEventListener('click',e=>{const r=e.target.closest('[data-retry]');if(!r)return;const o=S.outbox.find(x=>x.id===r.dataset.retry);if(!o||o.pending)return;/* kayıt giden kutusunda kalır: tekrar denerken balon kaybolmaz */o.failed=0;o.pending=1;const {id,cid,from,pending,failed,local,file,prog,...msg}=o;haptic();if(cur.v==='chat'&&cur.a===cid)renderChat();if(file&&o.k==='voice')return sendVoice(file,o.dur,cid,o);if(file)return sendMedia([file],cid,o.vo||0,o);sendTo(cid,msg,o)});

/* in-app message banner (like iOS notifications while the app is open) */
function msgBanner(l){const first=!S.chatInit;S.chatInit=1;const prev=S.chatLast||{},nx={};
 for(const c of l){const t=c.last?.t||0;nx[c.id]=t;if(first||!c.last||c.last.from===ME()||c.last.k==='sys')continue;
  if(t>(prev[c.id]||0)&&Date.now()-t<90000&&!(cur.v==='chat'&&cur.a===c.id)&&!c.mu?.[ME()]&&!hidden(c.last.from)&&!hiddenWord(c.last.x))showBanner(c)}S.chatLast=nx}
function showBanner(c){if(typeof vaInOwns==='function'&&vaInOwns(c))return;document.querySelector('.mbanner')?.remove();const ci=chatInfo(c.id),req=chatReq(c),b=document.createElement('button');b.className='mbanner';
 b.innerHTML=`${ci.g?groupAv(ci,40):av(c.last.from,40,'no')}<div class="tx"><b>${esc(ci.g?ci.name||'Grup':U(c.last.from).n||handle(c.last.from))}${req?' <span class="rtag">İstek</span>':''}</b><small>${msgPreview(c.last,ci.g)}</small></div><span class="mbt">şimdi</span>`;
 document.body.appendChild(b);haptic();let y0=null,gone=false;const hide=()=>{if(gone)return;gone=true;b.classList.add('out');setTimeout(()=>b.remove(),300)};const T=setTimeout(hide,4500);
 b.addEventListener('click',()=>{clearTimeout(T);hide();if(S.me)go('chat',c.id)});
 b.addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});b.addEventListener('touchmove',e=>{if(y0===null)return;const d=Math.min(0,e.touches[0].clientY-y0);b.style.transform=`translate(-50%,${d}px)`},{passive:true});
 b.addEventListener('touchend',e=>{if(y0===null)return;const d=e.changedTouches[0].clientY-y0;y0=null;if(d<-30){clearTimeout(T);hide()}else b.style.transform=''})}
function resetSession(){usersReset();(S.outbox||[]).forEach(o=>{clearTimeout(o._doneTimer);if(o.local&&typeof o.url==='string'&&o.url.startsWith('blob:'))URL.revokeObjectURL(o.url)});S.coCache={};S.chats=[];S.notifs=[];S.saved={};S.cache={};S.single={};S.hl={};S.stories=[];S.posts=[];S.older=[];S.olderDone=false;S.postsReady=false;S.outbox=[];S.chatInit=0;S.chatLast={};S.newPill=false;S.fresh=new Set();S.cf=[];S.reels=[];S.votes={};S.hide=new Set();S._aff=null;S.tagPages={};chatMsgs=[];document.querySelector('.mbanner')?.remove()}

/* tiny DOM morph: updates only what changed so images, videos and inputs don't flash */
function morph(from,html){const t=document.createElement('template');t.innerHTML=html;morphKids(from,t.content)}
const mkey=n=>n.nodeType===1?(n.getAttribute('data-k')||n.getAttribute('data-id')||n.id||null):null;
function msame(a,b){if(a.nodeType!==b.nodeType)return false;if(a.nodeType!==1)return true;return a.tagName===b.tagName&&mkey(a)===mkey(b)}
function morphKids(a,b){let ac=a.firstChild,bc=b.firstChild;
 while(bc){const nb=bc.nextSibling;
  if(!ac)a.appendChild(bc);
  else if(msame(ac,bc)){morphNode(ac,bc);ac=ac.nextSibling}
  else{const k=mkey(bc);let m=null;if(k)for(let x=ac.nextSibling;x;x=x.nextSibling)if(mkey(x)===k){m=x;break}
   if(m){a.insertBefore(m,ac);morphNode(m,bc)}else a.insertBefore(bc,ac)}
  bc=nb}
 while(ac){const n=ac.nextSibling;a.removeChild(ac);ac=n}}
function morphNode(a,b){if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
 const tag=a.tagName;if((tag==='IMG'||tag==='VIDEO'||tag==='AUDIO'||tag==='IFRAME')&&a.getAttribute('src')!==b.getAttribute('src')){a.replaceWith(b);return}
 for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
 for(const at of [...b.attributes]){if(at.name==='class'&&tag==='IMG'&&a.classList.contains('ld')){const v=at.value+' ld';if(a.getAttribute('class')!==v)a.setAttribute('class',v);continue}
  if(at.name==='value'&&(tag==='INPUT'||tag==='TEXTAREA'))continue;if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value)}
 if((tag==='INPUT'||tag==='TEXTAREA')&&document.activeElement!==a){const v=tag==='TEXTAREA'?b.value:(b.getAttribute('value')??'');if(a.type!=='file'&&a.type!=='checkbox'&&a.value!==v)a.value=v}
 if(tag==='TEXTAREA'||tag==='CANVAS'||tag==='VIDEO')return;morphKids(a,b)}

function mediaSheet(){const c=S.chats.find(x=>x.id===cur.a),hid=c?.hid?.[ME()]||0;const ms=chatMsgs.filter(m=>(m.k==='img'||m.k==='video')&&!m.vo&&m.t>hid&&!hidden(m.from)&&!(c&&vanishHide(m,c))&&okUrl(m.url)).sort((a,b)=>b.t-a.t);
 const s=sheet('Fotoğraflar ve videolar',ms.length?`<div class="grid tall mgrid">${ms.map(m=>`<button data-mview="${esc(m.url)}" data-mk="${m.k}">${m.k==='video'?`<img src="${esc(poster(m.url)||'')}" alt="">${I.playS||''}`:imgTag(m.url,300,'','','c_fill,ar_3:4')}</button>`).join('')}</div><p class="hint" style="text-align:center">${ms.length} paylaşım</p>`:`<div class="empty">${I.grid}<b>Henüz paylaşılan medya yok</b>Bu sohbette gönderilen fotoğraf ve videolar burada görünür.</div>`);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-mview]');if(!b)return;if(b.dataset.mk==='video'){window.open(b.dataset.mview,'_blank');return}close(s);viewImage(b.dataset.mview)})}

/* ---------- v6.2: drafts, explore chips, 2x reels, vanish mode ---------- */
/* drafts are kept on this device (IndexedDB) */
const DB=(()=>{let p=null;const open=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('kare',1);r.onupgradeneeded=()=>r.result.createObjectStore('drafts',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(mode,fn)=>{const db=await open();return new Promise((res,rej)=>{const t=db.transaction('drafts',mode),st=t.objectStore('drafts'),r=fn(st);t.oncomplete=()=>res(r?.result);t.onerror=()=>rej(t.error)})};
 return{put:d=>tx('readwrite',s=>s.put(d)),del:id=>tx('readwrite',s=>s.delete(id)),all:()=>tx('readonly',s=>s.getAll()).then(l=>(l||[]).filter(d=>d.uid===ME()).sort((a,b)=>b.t-a.t))}})();
async function saveDraft(E){try{const id=E.draftId||('d'+Date.now());await DB.put({id,uid:ME(),t:Date.now(),files:E.items.map(x=>x.f),names:E.items.map(x=>x.f.name||'medya'),state:{co:E.co||null,arKey:E.arKey,cap:E.cap||'',loc:E.loc||'',opts:E.opts,tags:E.tags||[],items:E.items.map(x=>({cs:x.cs,adj:x.adj,fi:x.fi}))}});S.draftCount=(await DB.all()).length;toast('Taslak kaydedildi')}catch(e){console.warn(e);toast('Taslak kaydedilemedi')}}
async function draftsSheet(after){let l=[];try{l=await DB.all()}catch(e){}const urls=[];
 const s=sheet('Taslaklar',l.length?`<div class="drafts">${l.map(d=>{const f=d.files[0],u=f?URL.createObjectURL(f):'';urls.push(u);return `<div class="dr"><button data-dopen="${esc(d.id)}" class="drth">${f&&String(f.type).startsWith('video/')?`<video src="${u}" muted></video>`:`<img src="${u}" alt="">`}${d.files.length>1?`<span>${d.files.length}</span>`:''}</button><div class="tx"><b>${esc((d.state?.cap||'Açıklama yok').slice(0,60))}</b><small>${ago(d.t)}</small></div><button class="ib" data-ddel="${esc(d.id)}" aria-label="Sil">${I.trash}</button></div>`}).join('')}</div>`:`<div class="empty">${I.edit}<b>Taslak yok</b>Gönderi hazırlarken kapatırsan “Taslak olarak kaydet” diyebilirsin.</div>`);
 s.onclose=()=>urls.forEach(u=>u&&URL.revokeObjectURL(u));
 s.addEventListener('click',async e=>{const o=e.target.closest('[data-dopen]'),d=e.target.closest('[data-ddel]');
  if(o){const dr=l.find(x=>x.id===o.dataset.dopen);close(s);after&&after();newPost(dr.files.map((b,i)=>b instanceof File?b:new File([b],dr.names?.[i]||'medya',{type:b.type})),dr)}
  if(d){await DB.del(d.dataset.ddel).catch(()=>{});d.closest('.dr').remove();S.draftCount=Math.max(0,(S.draftCount||1)-1);if(!s.querySelector('.dr'))close(s)}})}
const syncDrafts=()=>DB.all().then(l=>S.draftCount=l.length).catch(()=>{});syncDrafts();

/* explore category chips */
function exploreChips(){const counts={};allKnownPosts().filter(p=>p.pt>0&&visiblePost(p)).forEach(p=>arr(p,'tags').forEach(t=>counts[t]=(counts[t]||0)+1));const top=Object.keys(counts).sort((a,b)=>counts[b]-counts[a]).slice(0,10),c=cur.cat||'';
 return `<div class="xchips"><button class="shchip" data-act="shake">📳 Çevremi getir</button><button class="shchip" data-act="capsule">⌛ Zaman kapsülü</button>${[['','Senin için'],['_reel','Klipler'],['_photo','Fotoğraflar'],['_fol','Takip ettiklerin']].map(([k,t])=>`<button class="${c===k?'on':''}" data-xcat="${k}">${t}</button>`).join('')}${top.map(t=>`<button class="${c===t?'on':''}" data-xcat="${esc(t)}">#${esc(t)}</button>`).join('')}</div>`}
const exploreFilter=p=>{const c=cur.cat||'';return !c||(c==='_reel'?p.kind==='reel':c==='_photo'?p.kind!=='reel'&&!(p.media||[]).some(m=>m.type==='video'):c==='_fol'?isFol(p.u):arr(p,'tags').includes(c))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-xcat]');if(!b)return;cur.cat=b.dataset.xcat||'';haptic();draw(true);b.scrollIntoView?.({inline:'center',block:'nearest',behavior:'smooth'})});

/* reels: hold the right side for 2x speed (left/middle still pauses) */
document.addEventListener('pointerdown',e=>{const r=e.target.closest('.reel');if(!r||e.target.closest('button,a,.rside,.rbot'))return;const rc=r.getBoundingClientRect();if(e.clientX<rc.left+rc.width*.68)return;
 const v=r.querySelector('video');if(!v)return;const t=setTimeout(()=>{rhold='fast';v.play().catch(()=>{});v.playbackRate=2;r.classList.add('fast');haptic()},280);
 const end=()=>{clearTimeout(t);document.removeEventListener('pointerup',end,true);document.removeEventListener('pointercancel',end,true);if(r.classList.contains('fast')){v.playbackRate=S.rrate||1;r.classList.remove('fast');S.fastEnd=Date.now()}};
 document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);e.stopImmediatePropagation()},true);

/* vanish mode: messages disappear once seen and the chat is closed */
const vanishOn=c=>!!c?.van;
async function toggleVanish(cid){const c=S.chats.find(x=>x.id===cid);if(!c)return toast('Önce bir mesaj gönder');const on=!vanishOn(c);try{await S.api.chatFlag2(cid,'van',on?ME():null);haptic();toast(on?'Kaybolan mesaj modu açık 👻':'Kaybolan mesaj modu kapandı');if(on)sendTo(cid,{k:'sys',x:'Kaybolan mesaj modunu açtı'})}catch(e){err(e)}}
function vanishHide(m,c){if(!m.vm)return false;const others=arr(c,'m').filter(x=>x!==ME());const seenAll=others.every(o=>(c.seen?.[o]||0)>=m.t),left=+(ls.get('kare-left-'+c.id)||0);return seenAll&&left>m.t&&(m.from===ME()||(c.seen?.[ME()]||0)>=m.t)}
async function vanishSweep(cid){const c=S.chats.find(x=>x.id===cid);if(!c)return;ls.set('kare-left-'+cid,Date.now());const others=arr(c,'m').filter(x=>x!==ME());for(const m of chatMsgs.filter(m=>m.vm&&m.from===ME()&&others.every(o=>(c.seen?.[o]||0)>=m.t)))S.api.unsend(cid,m.id).catch(()=>{})}
document.addEventListener('click',e=>{if(e.target.closest('[data-act="vanoff"]')){e.stopPropagation();toggleVanish(cur.a)}},true);
{let lastV='';setInterval(()=>{const v=cur.v==='chat'?cur.a:'';if(lastV&&v!==lastV)vanishSweep(lastV);lastV=v},1000)}
/* ---------- Keşfet: sana göre sıralama (Instagram gibi) ----------
   Puan = etkileşim (beğeni+yorum, zamanla azalır) × ilgi (beğendiğin/kaydettiğin gönderilerin etiketleri ve hesapları)
   × sosyal kanıt (takip ettiklerinin beğenmesi) × yenilik (açtığın gönderiler aşağı iner) × takip etmediğin hesaplara öncelik.
   Sıra keşfete her girişte bir kez hesaplanır; sen bakarken kutular yer değiştirmez, yeni gelenler sona eklenir. */
const EXS_KEY=()=>'kare-exseen-'+ME();
function exSeen(){try{return new Set(JSON.parse(localStorage.getItem(EXS_KEY())||'[]'))}catch(e){return new Set()}}
function exMarkSeen(id){try{const a=[...exSeen()].filter(x=>x!==id);a.push(id);localStorage.setItem(EXS_KEY(),JSON.stringify(a.slice(-600)))}catch(e){}}
function exProfile(){const me=ME(),tags={},authors={},all=allKnownPosts();let n=0;
 for(const p of all){const liked=arr(p,'likes').includes(me),saved=!!S.saved?.[p.id];if(!liked&&!saved)continue;n++;const wt=saved?2:1;arr(p,'tags').forEach(t=>tags[t]=(tags[t]||0)+wt);if(p.u!==me)authors[p.u]=(authors[p.u]||0)+wt}
 const fol=new Set(arr(S.me,'fol'));return{tags,authors,fol,n,seen:exSeen()}}
function exScore(p,P){let s=engagement(p);
 const tg=arr(p,'tags');if(tg.length&&P.n){let a=0;tg.forEach(t=>a+=P.tags[t]||0);s*=1+Math.min(3,a/Math.max(2,P.n)*4)}
 if(P.authors[p.u])s*=1+Math.min(2,P.authors[p.u]*.5);
 const soc=arr(p,'likes').filter(u=>P.fol.has(u)).length;if(soc)s*=1+Math.min(2,soc*.6);
 s*=P.fol.has(p.u)?.55:1.25;if(P.seen.has(p.id))s*=.3;if(p.kind==='reel')s*=1.15;
 return s*(.85+((p.id.charCodeAt(0)*31+p.id.charCodeAt(p.id.length-1))%30)/100)}
let EXO={k:null,ids:[]};
function exploreRanked(ps){const k=(cur.cat||'')+'|'+(S.exVisit||0);if(EXO.k!==k){const P=exProfile();EXO={k,ids:ps.map(p=>[p.id,exScore(p,P)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}}
 const by=new Map(ps.map(p=>[p.id,p])),out=EXO.ids.filter(id=>by.has(id)).map(id=>by.get(id)),known=new Set(EXO.ids);
 const extra=ps.filter(p=>!known.has(p.id));if(extra.length){const P=exProfile();extra.sort((a,b)=>exScore(b,P)-exScore(a,P));EXO.ids.push(...extra.map(p=>p.id));out.push(...extra)}return out}
/* aşağı indikçe daha eski herkese açık gönderileri getir (keşfet hiç bitmesin) */
async function exploreMore(){if(S.loadingMore||S.olderDone||!S.postsReady)return;const all=[...S.posts,...S.older];if(!all.length)return;S.loadingMore=true;const last=Math.min(...all.map(p=>p.pt||Infinity));
 try{const l=await S.api.morePosts(last);S.older.push(...l.filter(p=>!S.posts.some(x=>x.id===p.id)&&!S.older.some(x=>x.id===p.id)));if(l.length<30)S.olderDone=true}catch(e){console.warn(e);S.olderDone=true}S.loadingMore=false;if(cur.v==='explore')draw(true)}
let exIO=null;function bindExploreMore(){const el=$('#exmore');exIO&&exIO.disconnect();if(!el)return;exIO=new IntersectionObserver(es=>{if(es[0].isIntersecting)exploreMore()},{rootMargin:'900px'});exIO.observe(el)}
document.addEventListener('click',e=>{const b=e.target.closest('.grid.ex [data-go="post"]');if(b&&ME())exMarkSeen(b.dataset.a)},true);
/* ---------- Klipler: sıra her girişte bir kez (izlerken videolar yer değiştirmez); izlediklerin sonraki girişte aşağı iner ---------- */
const RS_KEY=()=>'kare-rseen-'+ME();
function reelSeen(id){if(!id||!ME())return;try{const a=JSON.parse(localStorage.getItem(RS_KEY())||'[]').filter(x=>x!==id);a.push(id);localStorage.setItem(RS_KEY(),JSON.stringify(a.slice(-500)))}catch(e){}}
let RSO={k:null,ids:[]};
function reelsRanked(rs){const k=(S.reelMode||'')+'|'+(S.rVisit||0)+'|'+ME();
 const rank=list=>{const aff=affinity();let seen;try{seen=new Set(JSON.parse(localStorage.getItem(RS_KEY())||'[]'))}catch(e){seen=new Set()}const now=Date.now(),fresh=p=>!seen.has(p.id)&&now-(p.t||0)<36e5*24;return list.map(p=>[p,score(p,aff)*(seen.has(p.id)?.25:1)+(fresh(p)?1e6+(p.t||0)/1e7:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
 if(RSO.k!==k){RSO={k,ids:rank(rs).map(p=>p.id)}}
 const by=new Map(rs.map(p=>[p.id,p])),out=RSO.ids.filter(id=>by.has(id)).map(id=>by.get(id)),known=new Set(RSO.ids),extra=rank(rs.filter(p=>!known.has(p.id)));
 /* yeni gelen (son 24 saat, izlenmemiş) klip: kullanıcı henüz kaydırmadıysa en başa, kaydırdıysa sona; aksi hâlde yeni paylaşılan klip listenin sonunda kayboluyordu */
 if(extra.length){const box=document.getElementById('reels'),top=!box||box.scrollTop<10,now=Date.now(),fr=extra.filter(p=>now-(p.t||0)<36e5*24),rest=extra.filter(p=>!fr.includes(p));if(top&&fr.length){RSO.ids.unshift(...fr.map(p=>p.id));out.unshift(...fr)}else{rest.unshift(...fr)}RSO.ids.push(...rest.map(p=>p.id));out.push(...rest)}return out}
/* dosyayı telefona kaydet: iPhone'da paylaşım menüsü ("Görüntüyü Kaydet"), diğerlerinde indirme */
async function saveToDevice(blob,name){if(!blob)throw new Error('yok');const f=new File([blob],name,{type:blob.type||'application/octet-stream'});
 const ios=/iPhone|iPad/.test(navigator.userAgent);
 if((ios||NATIVE)&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e?.name==='AbortError')throw e}}
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Telefona kaydedildi')}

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

/* ---------- v6.4: time management, highlight editing ---------- */
/* local calendar day (toISOString is UTC: in Türkiye the 'day' would roll over at 03:00) */
const locDay=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const todayKey=()=>locDay(Date.now());
const usage=()=>ls.json(accountSettingKey('kare-use'),{});
{let last=Date.now();setInterval(()=>{const now=Date.now();if(document.visibilityState==='visible'&&S.me){const u=usage(),k=todayKey();u[k]=(u[k]||0)+Math.min(60,(now-last)/1000);const keys=Object.keys(u).sort();while(keys.length>14)delete u[keys.shift()];ls.set(accountSettingKey('kare-use'),JSON.stringify(u));checkLimit(u[k])}last=now},15000);
 document.addEventListener('visibilitychange',()=>{last=Date.now()})}
function checkLimit(sec){const lim=+(ls.get(accountSettingKey('kare-limit'))||0),xk='kare-limit-x-'+todayKey(),ex=+(ls.get(accountSettingKey(xk))||0);if(!lim||sec<(lim+ex)*60)return;const k='kare-limit-shown-'+todayKey();if(ls.get(accountSettingKey(k)))return;ls.set(accountSettingKey(k),'1');
 const s=sheet('',`<div class="limsheet"><div class="limic">⏰</div><b>Günlük sınırına ulaştın</b><p>Bugün Kare'de ${fmtMin(sec)} geçirdin. Belki biraz mola vermenin zamanı gelmiştir.</p><button class="btn pri big w" data-x>Tamam</button><button class="btn w" data-lim15>15 dakika daha</button></div>`);
 s.addEventListener('click',e=>{if(e.target.closest('[data-lim15]')){ls.set(accountSettingKey(xk),String(ex+15));ls.set(accountSettingKey(k),'');close(s);toast('Bugünlük 15 dakika eklendi')}})}
const fmtMin=sec=>{const m=Math.round(sec/60);return m<60?m+' dakika':Math.floor(m/60)+' sa '+(m%60)+' dk'};
function timeSheet(){const u=usage(),days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return{k:locDay(d),l:d.toLocaleDateString('tr-TR',{weekday:'short'}),v:u[locDay(d)]||0}}),mx=Math.max(60,...days.map(d=>d.v)),avg=days.reduce((a,d)=>a+d.v,0)/7,lim=+(ls.get(accountSettingKey('kare-limit'))||0);
 const s=sheet('Zaman yönetimi',`<div class="tmhead"><small>Günlük ortalama</small><b>${fmtMin(avg)}</b><small>Bugün: ${fmtMin(days[6].v)}</small></div>
  <div class="tmbars">${days.map((d,i)=>`<div><i style="height:${Math.max(3,d.v/mx*100)}%" class="${i===6?'on':''}"></i><span>${d.l}</span></div>`).join('')}</div>
  <p class="sec" style="padding:14px 0 6px">Günlük sınır hatırlatıcısı</p><div class="chips" style="padding:0">${[0,15,30,45,60,90,120].map(m=>`<button class="chip ${m===lim?'on':''}" data-lim="${m}" style="padding:6px 12px">${m?m+' dk':'Kapalı'}</button>`).join('')}</div>
  <p class="hint">Belirlediğin süreye ulaştığında sana nazikçe hatırlatırız. Süre sadece bu cihazda ölçülür.</p>`);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-lim]');if(!b)return;ls.set(accountSettingKey('kare-limit'),b.dataset.lim);ls.set(accountSettingKey('kare-limit-shown-'+todayKey()),'');s.querySelectorAll('[data-lim]').forEach(x=>x.classList.toggle('on',x===b));haptic();toast(+b.dataset.lim?'Günlük sınır: '+b.dataset.lim+' dakika':'Hatırlatıcı kapatıldı')})}

/* highlight editing: long-press a highlight (or use ⋯ in the viewer) */
function hlEdit(u,h){menuSheet([{t:'Öne çıkanı izle',ic:I.eye,f:()=>openStory(u,h)},{t:'Adını değiştir',ic:I.edit,f:async()=>{const n=(await promptSheet('Öne çıkan adı','Ad',16,h.title))?.trim();if(!n)return;try{await S.api.updateHighlight(h.id,{title:n});h.title=n;draw(true);toast('Ad değiştirildi')}catch(er){err(er)}}},
 {t:'Kapağı değiştir',ic:I.img,f:()=>hlPick(h,'Kapak seç',false,async sel=>{const it=h.items[sel[0]];if(!it)return;try{await S.api.updateHighlight(h.id,{cover:it});h.cover=it;draw(true);toast('Kapak değiştirildi')}catch(er){err(er)}})},
 h.items?.length>1?{t:'Hikâyeleri çıkar',ic:I.x,f:()=>hlPick(h,'Çıkarılacakları seç',true,async sel=>{if(!sel.length)return;const items=h.items.filter((_,i)=>!sel.includes(i));if(!items.length)return toast('En az bir hikâye kalmalı');try{const patch={items};if(h.cover&&!items.some(x=>x.url===h.cover.url))patch.cover=items[0];await S.api.updateHighlight(h.id,patch);Object.assign(h,patch);draw(true);toast(sel.length+' hikâye çıkarıldı')}catch(er){err(er)}})}:null,
 {t:'Öne çıkanı sil',ic:I.trash,cls:'red',f:()=>confirmSheet('Öne çıkan silinsin mi?','','Sil',()=>S.api.delHighlight(h.id).then(()=>{S.hl[u]=(S.hl[u]||[]).filter(x=>x.id!==h.id);draw(true);toast('Silindi')},err))}])}
function hlPick(h,title,multi,done){const sel=[];const s=sheet(title,`<div class="pick">${(h.items||[]).map((it,i)=>`<button data-hp="${i}">${thumb(it,240,'9:16')}<span class="pn"></span></button>`).join('')}</div><button class="btn pri big w" data-ok ${multi?'':'hidden'}>Tamam</button>`);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-hp]');if(b){const i=+b.dataset.hp;if(!multi){close(s);return done([i])}const k=sel.indexOf(i);if(k<0)sel.push(i);else sel.splice(k,1);s.querySelectorAll('[data-hp]').forEach(x=>{const j=sel.indexOf(+x.dataset.hp);x.classList.toggle('on',j>=0);x.querySelector('.pn').textContent=j>=0?'✓':''})}if(e.target.closest('[data-ok]')){close(s);done(sel)}})}
{let lt=null,lfired=false;document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-hl]');if(!b||b.dataset.u!==ME())return;lfired=false;lt=setTimeout(()=>{lfired=true;haptic();const h=(S.hl[ME()]||[]).find(x=>x.id===b.dataset.hl);if(h)hlEdit(ME(),h)},450)});
 ['pointerup','pointercancel','pointermove'].forEach(t=>document.addEventListener(t,e=>{if(t==='pointermove'&&Math.abs(e.movementX||0)+Math.abs(e.movementY||0)<6)return;clearTimeout(lt)}));
 document.addEventListener('click',e=>{if(lfired&&e.target.closest('[data-hl]')){lfired=false;e.stopPropagation();e.preventDefault()}},true)}

/* ---------- v6.5: music library, view-once media, hold-to-record voice ---------- */
/* yalnızca Kare'ye yüklenmiş sesler çalınır; eski katalog (Apple Music / Deezer) önizlemeleri artık çalınmaz */
const muOk=u=>okUrl(u);
mus.addEventListener('timeupdate',()=>{const m=mus._mu;if(m&&m.len&&(mus.currentTime>(m.st||0)+m.len||mus.currentTime<(m.st||0)-1))mus.currentTime=m.st||0});
function playMu(m,key){if(!m||!muOk(m.url)){mus.pause();return}if(mus.dataset.p!==key){mus.src=m.url;mus.dataset.p=key;mus._mu=m;try{mus.currentTime=m.st||0}catch(e){}mus.addEventListener('loadedmetadata',()=>{if(mus._mu===m&&mus.currentTime<(m.st||0))mus.currentTime=m.st||0},{once:true})}mus.play().catch(()=>{})}

/* music library (Apple Music previews via the public iTunes Search API) */
/* Müzik: telif güvenliği için hazır şarkı kataloğu (Apple Music / Deezer önizlemeleri) kaldırıldı.
   Kullanıcı yalnızca kendi ses dosyasını ya da hakkına sahip olduğu / telifsiz müziği ekler. */
function musicSheet(){return new Promise(done=>{let fin=false;
 const s=sheet('Ses ekle',`<div style="padding:4px 18px 18px;line-height:1.5">
  <button class="srow" data-mfile><span class="sic">${I.note}</span><span class="st1">Cihazdan ses dosyası seç<small>Kendi kaydın, kendi şarkın ya da telifsiz müzik</small></span><span class="chev">${I.fwd}</span></button>
  <p class="hint" style="margin:12px 0 0">Yalnızca kullanma hakkına sahip olduğun sesleri ekle. Başkasına ait şarkılar telif hakkı şikâyetiyle kaldırılabilir.</p></div>`);
 s.onclose=()=>{if(!fin){fin=true;done(null)}};
 s.addEventListener('click',async e=>{if(e.target.closest('[data-mfile]')){fin=true;close(s);done(await fileMusicSheet())}})})}
function clipSheet(m){return new Promise(done=>{const pv=new Audio(m.url);pv.preload='auto';let st=0,len=15,ok=false,tm;const dur=30;
 const s=sheet('',`<div class="clip"><div class="clipcov">${m.cv?`<img src="${esc(m.cv)}" alt="">`:I.note}</div><b>${esc(m.n)}</b><small>${esc(m.ar)}</small>
  <div class="seg" style="margin:14px 0 6px">${[5,10,15,30].map(x=>`<button data-clen="${x}" class="${x===len?'on':''}">${x} sn</button>`).join('')}</div>
  <div class="cliptrack" id="ctr"><div class="clipwave">${Array.from({length:48},(_,i)=>`<i style="height:${20+Math.round(Math.abs(Math.sin(i*1.7)*Math.cos(i*.43))*70)}%"></i>`).join('')}</div><div class="clipwin" id="cwin"></div></div>
  <p class="hint">Pencereyi kaydırarak şarkının istediğin kısmını seç · <b id="cst">0:00</b></p><button class="btn pri big w" data-cok>Bitti</button></div>`);
 const win=s.querySelector('#cwin'),tr=s.querySelector('#ctr');const upd=()=>{win.style.left=(st/dur*100)+'%';win.style.width=(len/dur*100)+'%';s.querySelector('#cst').textContent=fmtT(st)};upd();
 const play=()=>{clearTimeout(tm);try{pv.currentTime=st}catch(e){}pv.play().catch(()=>{});tm=setTimeout(()=>pv.pause(),len*1000)};play();
 let d=null;tr.addEventListener('pointerdown',e=>{d={x:e.clientX,st};try{tr.setPointerCapture(e.pointerId)}catch(_){}pv.pause()});tr.addEventListener('pointermove',e=>{if(!d)return;const w=tr.getBoundingClientRect().width;st=Math.round(Math.max(0,Math.min(dur-len,d.st+(e.clientX-d.x)/w*dur)));upd()});
 ['pointerup','pointercancel'].forEach(t=>tr.addEventListener(t,()=>{if(d){d=null;play()}}));
 s.addEventListener('click',e=>{const b=e.target.closest('[data-clen]');if(b){len=+b.dataset.clen;st=Math.min(st,dur-len);s.querySelectorAll('[data-clen]').forEach(x=>x.classList.toggle('on',x===b));upd();play()}if(e.target.closest('[data-cok]')){ok=true;close(s);done({remote:m.url,n:m.n,ar:m.ar,cv:m.cv,start:st,len})}});
 s.onclose=()=>{clearTimeout(tm);pv.pause();if(!ok)done(null)}})}

/* view-once / allow-replay media in direct messages */
function sendMediaSheet(files){const f=files[0];if(!f)return;if(files.length>1)return sendMedia(files);const u=URL.createObjectURL(f),isV=f.type.startsWith('video/');let mode=ls.get('kare-vo')||'keep';
 const s=sheet('',`<div class="vosheet"><div class="vopv">${isV?`<video src="${u}" muted playsinline autoplay loop></video>`:`<img src="${u}" alt="">`}</div>
  <div class="seg vomodes">${[['once','Bir kez görüntüle'],['twice','Tekrar oynatmaya izin ver'],['keep','Sohbette tut']].map(([k,t])=>`<button data-vom="${k}" class="${k===mode?'on':''}">${t}</button>`).join('')}</div>
  <p class="hint" id="vohint"></p><button class="btn pri big w" data-vosend>${I.send} Gönder</button></div>`);
 const H={once:'Alıcı fotoğrafı bir kez açabilir, sonra sohbetten kaybolur.',twice:'Alıcı bir kez daha oynatabilir, sonra kaybolur.',keep:'Fotoğraf sohbette kalır.'};const hint=()=>s.querySelector('#vohint').textContent=H[mode];hint();
 s.onclose=()=>URL.revokeObjectURL(u);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-vom]');if(b){mode=b.dataset.vom;ls.set('kare-vo',mode);s.querySelectorAll('[data-vom]').forEach(x=>x.classList.toggle('on',x===b));haptic();hint()}if(e.target.closest('[data-vosend]')){close(s);sendMedia([f],cur.a,mode==='once'?1:mode==='twice'?2:0)}})}
const voCount=(m,u)=>+(m.vw?.[u]||0);
function voBubble(m,me,c){const kind=m.k==='video'?'🎬 Video':'📷 Fotoğraf',others=arr(c,'m').filter(x=>x!==ME());
 if(me){const opened=others.some(o=>voCount(m,o)>=m.vo);return `<div class="bub vo me ${opened?'used':''}" data-mid="${esc(m.id)}"><span class="voic">${m.vo===1?'①':'②'}</span><span class="vot"><b>${kind}</b><small>${opened?'Açıldı':voCount(m,others[0])?'Bir kez açıldı':'Gönderildi'}</small></span></div>`}
 const n=voCount(m,ME()),left=m.vo-n;if(left<=0||!m.url)return `<div class="bub vo used" data-mid="${esc(m.id)}"><span class="voic">✓</span><span class="vot"><b>${kind}</b><small>Açıldı</small></span></div>`;
 return `<button class="bub vo" data-mid="${esc(m.id)}" data-voopen="${esc(m.id)}"><span class="voic">${m.vo===1?'①':'②'}</span><span class="vot"><b>${kind}</b><small>${n?'Tekrar oynatmak için dokun':'Görüntülemek için dokun'}</small></span></button>`}
function openVo(mid){const m=chatMsgs.find(x=>x.id===mid);if(!m||!okUrl(m.url))return;const cid=cur.a;const lb=document.createElement('div');lb.className='lightbox vobox';
 lb.innerHTML=`${m.k==='video'?`<video src="${esc(tf(m.url,'q_auto'))}" playsinline autoplay></video>`:`<img src="${esc(tf(m.url,'c_limit,w_1440,q_auto,f_auto'))}" alt="">`}<div class="votag">${m.vo===1?'Bir kez görüntüle':'Tekrar oynatmaya izin ver'}</div><button class="ib" aria-label="Kapat">${I.x}</button>`;document.body.appendChild(lb);haptic();
 const done=()=>{lb.remove();S.api.viewOnce(cid,mid).catch(()=>{})};lb.addEventListener('click',done);const v=lb.querySelector('video');if(v){v.onended=done;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-voopen]');if(b){e.stopPropagation();openVo(b.dataset.voopen)}},true);
/* sender strips the media link once it has been fully viewed */
function voSweep(){if(cur.v!=='chat')return;const c=S.chats.find(x=>x.id===cur.a);if(!c)return;const others=arr(c,'m').filter(x=>x!==ME());chatMsgs.filter(m=>m.vo&&m.from===ME()&&m.url&&others.every(o=>voCount(m,o)>=m.vo)).forEach(m=>S.api.stripMsg(cur.a,m.id).catch(()=>{}))}
setInterval(voSweep,4000);

/* voice: hold the mic to record, release to send, slide left to cancel; tap = locked recording */
{let hs=null;document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-act="recstart"]');if(!b)return;e.preventDefault();e.stopPropagation();hs={x:e.clientX,t:Date.now(),id:e.pointerId};startRec(true)},true);
 document.addEventListener('pointermove',e=>{if(!hs||e.pointerId!==hs.id)return;const dx=e.clientX-hs.x;const el=$('#recslide');if(el)el.style.transform=`translateX(${Math.min(0,dx)}px)`;if(dx<-90){hs=null;haptic();stopRec(false);toast('Kayıt iptal edildi')}},true);
 document.addEventListener('pointercancel',e=>{if(!hs||e.pointerId!==hs.id)return;hs=null;if(rec)recLockUI();else S.recLock=1},true);
 document.addEventListener('pointerup',e=>{if(!hs||e.pointerId!==hs.id)return;const held=Date.now()-hs.t;hs=null;S.micUp=Date.now();if(held>450){if(rec)stopRec(true);else S.recLock=2}else if(rec)recLockUI();else S.recLock=1},true);
 /* the recording bar replaces the mic under the finger: the click of that same tap must not hit its Gönder button */
 document.addEventListener('click',e=>{if(e.target.closest('[data-act="recstart"]')||e.target.closest('[data-act="recsend"]')&&Date.now()-(S.micUp||0)<500){e.stopPropagation();e.preventDefault()}},true)}

/* collab invite accept / reject */
document.addEventListener('click',async e=>{const a=e.target.closest('[data-coacc],[data-corej]');if(!a)return;e.stopPropagation();const art=a.closest('.post');const p=art&&findP(art.dataset.id);if(!p)return;const ok=a.hasAttribute('data-coacc');
 try{await S.api.updatePost(p.id,ok?{coOk:true}:{co:''});if(ok){p.coOk=true;S.api.notify(p.u,{k:'coacc',p:p.id,th:thumbOf(p)}).catch(()=>{});toast('Artık bu gönderinin ortak çalışanısın')}else{p.co='';toast('Davet reddedildi')}delete S.coCache[ME()];draw(true)}catch(er){err(er)}},true);
/* story sound toggle */
document.addEventListener('click',e=>{const b=e.target.closest('.story [data-smute]');if(!b)return;e.stopPropagation();S.sMute=!S.sMute;mus.muted=S.sMute;const v=document.querySelector('.story video');if(v&&!SV?.cur?.mu)v.muted=S.sMute;b.innerHTML=S.sMute?I.mute:I.vol;haptic()},true);

/* music sticker + preview while editing a story */
function musChip(m,edit){return `<span class="musk"${edit?' data-se="music"':''}>${m.cv?`<img src="${esc(m.cv)}" alt="">`:`<span class="mskn">${I.note}</span>`}<span class="mskt"><b>${esc(m.n||'Şarkı')}</b><small>${esc(m.ar||'')}</small></span><i class="eq"><b></b><b></b><b></b></i>${edit?`<button class="mskx" data-se="mudel" aria-label="Müziği kaldır">${I.x}</button>`:''}</span>`}
let edAu=null;function edAudio(m){if(edAu){edAu.pause();if(edAu._u)URL.revokeObjectURL(edAu._u);edAu=null}if(!m)return;const u=m.remote||(m.file?URL.createObjectURL(m.file):'');if(!u)return;const au=edAu=new Audio(u);if(!m.remote)au._u=u;const st=m.start||0,len=m.len||15;au.loop=true;
 au.addEventListener('loadedmetadata',()=>{try{au.currentTime=st}catch(e){}});au.addEventListener('timeupdate',()=>{if(au.currentTime>st+len||au.currentTime<st-1)au.currentTime=st});au.play().catch(()=>{})}

/* ---------- v7: voice & video calls (WebRTC, Firestore signaling) ---------- */
const CALLI={phone:'<svg class="i" viewBox="0 0 24 24"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.5a11 11 0 0 0 5.1 5.1l1.5-2.2 4.3 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/></svg>',
 video:'<svg class="i" viewBox="0 0 24 24"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/></svg>',
 mic:'<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
 micOff:'<svg class="i" viewBox="0 0 24 24"><path d="M9 9V6a3 3 0 0 1 5.8-1M15 11.5V14a3 3 0 0 1-4.6 2.5M5.5 11a6.5 6.5 0 0 0 10.4 5.2M18.4 13a6.5 6.5 0 0 0 .1-2M12 17.5V21M3 3l18 18"/></svg>',
 camOff:'<svg class="i" viewBox="0 0 24 24"><path d="M15.5 10.5 21.5 7v10l-3-1.7M2.5 6h1M15.5 14v1a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h4M3 3l18 18"/></svg>',
 flip:'<svg class="i" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16m0 4v-4h-4"/></svg>',
 end:'<svg class="i" viewBox="0 0 24 24" style="transform:rotate(135deg)"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.5a11 11 0 0 0 5.1 5.1l1.5-2.2 4.3 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/></svg>',
 spk:'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/></svg>'};
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
CALLI.add='<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/></svg>';
let CALL=null;const MAXP=4;
/* iOS only lets an AudioContext make sound if it was started by a tap: unlock one on the first tap and reuse it for the ringtone */
let RAC=null;const racUnlock=()=>{try{if(!RAC){RAC=new (window.AudioContext||window.webkitAudioContext)();RAC.resume().then(()=>{if(!CALL?.ring)RAC.suspend().catch(()=>{})}).catch(()=>{})}}catch(e){}document.removeEventListener('pointerup',racUnlock,true)};document.addEventListener('pointerup',racUnlock,true);
function ringTone(on){if(!on){CALL?.ring?.stop?.();if(CALL)CALL.ring=null;return}try{const own=!RAC,ac=RAC||new (window.AudioContext||window.webkitAudioContext)();ac.resume?.().catch(()=>{});let alive=true;const beep=()=>{if(!alive)return;[0,.45].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=d?520:660;g.gain.setValueAtTime(0,ac.currentTime+d);g.gain.linearRampToValueAtTime(.12,ac.currentTime+d+.03);g.gain.linearRampToValueAtTime(0,ac.currentTime+d+.35);o.connect(g).connect(ac.destination);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.4)});haptic();setTimeout(beep,2200)};beep();return{stop:()=>{alive=false;if(own)ac.close().catch(()=>{});else setTimeout(()=>{if(!CALL?.ring)ac.suspend().catch(()=>{})},500)}}}catch(e){return{stop(){}}}}
const peersArr=()=>CALL?[...CALL.peers.values()]:[];
const livePeers=()=>peersArr().filter(p=>p.state==='live');
/* ---------- UI (built once, updated in place so videos never flicker) ---------- */
function callUI(){const c=CALL;if(!c)return;let w=document.querySelector('.callw');
 if(!w){w=document.createElement('div');w.className='callw';w.innerHTML='<div class="ctiles" id="ctiles"></div><video class="cloc" id="cloc" playsinline autoplay muted></video><div class="cinfo" id="cinfo"></div><div class="cbtns" id="cbtns"></div>';document.body.appendChild(w);document.body.classList.add('noscroll')}
 const vid=c.type==='video',ps=peersArr(),lp=livePeers(),live=c.state==='live';
 w.className='callw'+(vid?' vid':'')+(live?' live':'')+(c.camOff?' camoff':'')+' n'+Math.max(1,ps.length);
 const lv=w.querySelector('#cloc');if(c.local&&lv.srcObject!==c.local)lv.srcObject=c.local;
 /* tiles */
 const tl=w.querySelector('#ctiles');[...tl.children].forEach(t=>{if(!c.peers.has(t.dataset.u))t.remove()});
 ps.forEach(p=>{let t=tl.querySelector(`[data-u="${p.u}"]`);if(!t){t=document.createElement('div');t.className='ctile';t.dataset.u=p.u;t.innerHTML=`<video playsinline autoplay></video><audio autoplay></audio><div class="ctav">${av(p.u,vid?72:88,'no')}</div><span class="ctn"></span>`;tl.appendChild(t)}
  const v=t.querySelector('video'),a=t.querySelector('audio');if(p.remote){const el=vid?v:a;/* re-attach when a track arrives: Safari doesn't always pick up tracks added to a stream that is already playing */
   if(el.srcObject!==p.remote||p.nt){p.nt=0;el.srcObject=null;el.srcObject=p.remote;el.play?.().catch(()=>{})}}
  t.classList.toggle('on',p.state==='live');t.classList.toggle('hasv',vid&&p.state==='live'&&!!p.remote?.getVideoTracks().length);
  t.querySelector('.ctn').textContent=handle(p.u)+(p.state==='live'?'':p.state==='ring'?' · çalıyor…':' · bağlanıyor…')});
 /* header info */
 const names=ps.map(p=>U(p.u).n||handle(p.u));const title=names.length>1?names.slice(0,-1).join(', ')+' ve '+names.at(-1):names[0]||'';
 const status=c.state==='out'?'Aranıyor…':c.state==='in'?(vid?'Görüntülü arama':'Sesli arama')+(c.inviter&&c.inviter!==c.first?'':'')+(c.ppN>1?` · ${c.ppN+1} kişi`:''):c.state==='conn'?'Bağlanıyor…':live?'<span id="ctime">0:00</span>':c.state==='fail'?'Bağlantı kurulamadı':'Arama bitti';
 w.querySelector('#cinfo').innerHTML=`${!vid&&ps.length>1&&c.state!=='in'?`<div class="avrow">${ps.map(p=>`<span class="${p.state==='live'?'':'dim'}">${av(p.u,72,'no')}</span>`).join('')}</div>`:c.state==='in'||(!live&&ps.length===1)||(!vid&&ps.length===1)?av(ps[0]?.u||c.from,108,'no'):''}<b>${esc(c.state==='in'?(U(c.from).n||handle(c.from)):title)}</b><small>${status}</small>`;
 w.querySelector('#cbtns').innerHTML=c.state==='in'?`<button class="cb dec" data-cl="rej" aria-label="Reddet">${CALLI.end}</button><button class="cb acc" data-cl="acc" aria-label="Kabul et">${vid?CALLI.video:CALLI.phone}</button>`
  :`<button class="cb ${c.muted?'on':''}" data-cl="mute" aria-label="Mikrofon">${c.muted?CALLI.micOff:CALLI.mic}</button>${vid?`<button class="cb ${c.camOff?'on':''}" data-cl="cam" aria-label="Kamera">${CALLI.camOff}</button><button class="cb" data-cl="flip" aria-label="Kamerayı çevir">${CALLI.flip}</button>`:`<button class="cb ${c.spk?'on':''}" data-cl="spk" aria-label="Hoparlör">${CALLI.spk}</button>`}${ps.length<MAXP-1?`<button class="cb" data-cl="add" aria-label="Kişi ekle">${CALLI.add}</button>`:''}<button class="cb dec" data-cl="end" aria-label="Kapat">${CALLI.end}</button>`;
 if(live&&!c.ti)tickCall()}
function tickCall(){clearInterval(CALL?.ti);if(!CALL)return;CALL.ti=setInterval(()=>{const el=document.getElementById('ctime');if(el&&CALL?.t0)el.textContent=fmtT((Date.now()-CALL.t0)/1000)},500)}
async function getCallMedia(type,face='user'){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:type==='video'?{facingMode:face,width:{ideal:720},height:{ideal:1280}}:false})}
/* ---------- one peer connection per person (mesh) ---------- */
async function connectPeer(u,id,role,offer){const c=CALL;if(!c||c.peers.has(u))return;const pc=new RTCPeerConnection(ICE),me=role==='caller'?'cc':'ac',them=role==='caller'?'ac':'cc';
 const p={u,id,pc,remote:new MediaStream(),state:role==='caller'?'ring':'conn',unsubs:[]};c.peers.set(u,p);
 pc.ontrack=e=>{(e.streams[0]?.getTracks()||[e.track]).forEach(t=>{if(!p.remote.getTracks().includes(t)){p.remote.addTrack(t);p.nt=1}});callUI()};
 pc.onicecandidate=e=>{if(e.candidate)S.api.callCand(id,me,e.candidate.toJSON()).catch(()=>{})};
 pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='connected'){clearTimeout(p.dc);if(p.state!=='live'){p.state='live';clearTimeout(p.to);if(CALL&&CALL.state!=='live'){CALL.state='live';CALL.t0=Date.now();ringTone(false)}haptic();callUI()}}
  if(s==='disconnected'){clearTimeout(p.dc);p.dc=setTimeout(()=>{if(CALL?.peers.get(u)===p&&pc.connectionState==='disconnected'){toast(`${handle(u)} ile bağlantı kesildi`);dropPeer(u,true)}},10000)}
  if(s==='failed'){clearTimeout(p.dc);toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}};
 /* candidates can arrive before the offer/answer is applied: queue them until the remote description is set */
 const iceQ=[];let rdOk=false;const setRemote=async d=>{await pc.setRemoteDescription(d);rdOk=true;iceQ.splice(0).forEach(x=>pc.addIceCandidate(x).catch(()=>{}))};
 p.unsubs.push(S.api.callCands(id,them,x=>rdOk?pc.addIceCandidate(x).catch(()=>{}):iceQ.push(x)));
 c.local?.getTracks().forEach(t=>pc.addTrack(t,c.local));
 p.unsubs.push(S.api.callWatch(id,d=>{if(!CALL||CALL.peers.get(u)!==p||!d)return;if(role==='caller'&&d.answer&&!p.ans){p.ans=1;p.state='conn';callUI();setRemote(d.answer).catch(()=>{});clearTimeout(p.to);p.to=setTimeout(()=>{if(CALL?.peers.get(u)===p&&p.state!=='live'){toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}},35000)}
  if(['end','rej','miss'].includes(d.st)){if(d.st==='rej'&&p.state==='ring')toast(`${handle(u)} aramayı reddetti`);dropPeer(u,false)}}));
 const gone=()=>CALL?.peers.get(u)!==p;
 try{
 if(role==='caller'){const off=await pc.createOffer();await pc.setLocalDescription(off);if(gone())return;await S.api.callUpdate(id,{offer:{type:off.type,sdp:off.sdp}});p.to=setTimeout(()=>{if(CALL?.peers.get(u)===p&&p.state==='ring'){S.api.callUpdate(id,{st:'miss'}).catch(()=>{});toast(`${handle(u)} cevap vermedi`);dropPeer(u,false)}},40000)}
 else{await setRemote(offer);const ans=await pc.createAnswer();await pc.setLocalDescription(ans);if(gone())return;await S.api.callUpdate(id,{answer:{type:ans.type,sdp:ans.sdp},st:'acc'});p.to=setTimeout(()=>{if(CALL?.peers.get(u)===p&&p.state!=='live'){toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}},35000)}
 }catch(e){console.warn(e);if(!gone()){toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}return}
 callUI()}
function dropPeer(u,notify){const c=CALL;const p=c?.peers.get(u);if(!p)return;if(notify)S.api.callUpdate(p.id,{st:'end'}).catch(()=>{});clearTimeout(p.to);clearTimeout(p.dc);p.unsubs.forEach(f=>{try{f()}catch(e){}});try{p.pc.close()}catch(e){}c.peers.delete(u);
 if(!c.peers.size){if(c.state==='live'||c.state==='conn')toast('Arama sona erdi');endCall(false)}else callUI()}
/* ---------- start / accept / invite ---------- */
async function startCall(type){if(CALL)return;const ci=chatInfo(cur.a);if(ci.g)return toast('Grup sohbetinden arama yakında; aramaya kişi ekleyebilirsin');const other=ci.other;if(!other||blocked(other)||blockedMe(other))return toast('Bu kişiyi arayamazsın');
 if(!window.RTCPeerConnection||!navigator.mediaDevices?.getUserMedia)return toast('Bu cihaz aramayı desteklemiyor');
 CALL={type,state:'out',peers:new Map(),cid:cur.a,face:'user',first:other,starter:true};
 const c=CALL;try{c.local=await getCallMedia(type)}catch(e){if(CALL===c)CALL=null;return toast(type==='video'?'Kamera ve mikrofon izni gerekiyor':'Mikrofon izni gerekiyor')}
 if(CALL!==c)return c.local.getTracks().forEach(t=>t.stop());
 const id=await S.api.callCreate({to:other,type,st:'ring',cid:c.cid}).catch(err);if(id&&CALL!==c)S.api.callUpdate(id,{st:'end'}).catch(()=>{});if(!id||CALL!==c)return CALL===c?endCall(false):c.local.getTracks().forEach(t=>t.stop());CALL.room=id;
 await connectPeer(other,id,'caller');callUI()}
async function invitePeer(u){const c=CALL;if(!c||c.peers.has(u)||u===ME())return;if(c.peers.size>=MAXP-1)return toast(`Bir aramada en fazla ${MAXP} kişi olabilir`);if(blocked(u)||blockedMe(u))return toast('Bu kişiyi arayamazsın');
 if(peersArr().some(p=>p.state==='ring'))return toast('Önce çalan kişinin açmasını bekle');
 const pp=[ME(),...[...c.peers.values()].filter(p=>p.state!=='ring').map(p=>p.u)];/* henüz açmamış (hâlâ çalan) kişiler yeni katılana gönderilmez */const id=await S.api.callCreate({to:u,type:c.type,st:'ring',cid:cidOf(u),room:c.room,pp}).catch(err);if(id&&CALL!==c)S.api.callUpdate(id,{st:'end'}).catch(()=>{});if(!id||CALL!==c)return;await connectPeer(u,id,'caller');toast(`${handle(u)} aranıyor…`)}
function addSheet(){const c=CALL;if(!c)return;const inCall=new Set([ME(),...c.peers.keys()]);const cand=[...new Set([...following(ME()),...followers(ME()),...S.chats.filter(x=>!x.g).map(x=>arr(x,'m').find(y=>y!==ME()))])].filter(u=>u&&S.users[u]&&!inCall.has(u)&&!hidden(u)&&!blocked(u));
 const s=sheet('Aramaya ekle',cand.length?`<div class="ul" style="margin:0 -16px">${cand.map(u=>`<div><span>${avOn(u,44)}</span><div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}${online(u)?' · Şu an aktif':''}</small></div><button class="btn sm pri" data-inv="${esc(u)}">Ekle</button></div>`).join('')}</div>`:'<div class="empty">Eklenebilecek kimse yok</div>');s.style.zIndex=110;
 s.addEventListener('click',e=>{const b=e.target.closest('[data-inv]');if(!b)return;b.disabled=true;b.textContent='Aranıyor';invitePeer(b.dataset.inv);setTimeout(()=>close(s),500)})}
async function acceptCall(){const c=CALL;if(!c||c.state!=='in')return;ringTone(false);c.state='conn';callUI();
 let ms;try{ms=await getCallMedia(c.type)}catch(e){toast(c.type==='video'?'Kamera ve mikrofon izni gerekiyor':'Mikrofon izni gerekiyor');S.api.callUpdate(c.inv.id,{st:'rej'}).catch(()=>{});return CALL===c&&endCall(false)}
 if(CALL!==c)return ms.getTracks().forEach(t=>t.stop());c.local=ms;
 const d=c.inv;c.room=d.room||d.id;await connectPeer(d.from,d.id,'callee',d.offer);
 /* joined an ongoing group call: connect to everyone else already in it */
 for(const u of arr(d,'pp').filter(x=>x!==ME()&&x!==d.from)){const id=await S.api.callCreate({to:u,type:c.type,st:'ring',cid:cidOf(u),room:c.room,auto:true}).catch(()=>null);if(id&&CALL!==c)S.api.callUpdate(id,{st:'end'}).catch(()=>{});if(id&&CALL===c)await connectPeer(u,id,'caller')}
 callUI()}
function logCall(kind){const c=CALL;if(!c||!c.cid||c.logged||!c.starter)return;c.logged=1;const d=c.t0?Math.round((Date.now()-c.t0)/1000):0;
 const x=kind==='miss'?(c.type==='video'?'Cevapsız görüntülü arama':'Cevapsız sesli arama'):(c.type==='video'?'Görüntülü arama':'Sesli arama')+(d?' · '+fmtT(d):'');S.api.sendMsg?.(c.cid,[ME(),c.first].sort(),{k:'call',x,ct:c.type,cd:d,t:Date.now(),from:ME()},{}).catch(()=>{})}
function endCall(notify){const c=CALL;if(!c)return;if(c.starter)logCall(c.t0?'done':'miss');if(notify)peersArr().forEach(p=>S.api.callUpdate(p.id,{st:'end'}).catch(()=>{}));/* hung up while still accepting (no peer connection yet): stop the caller's ringing */
 if(notify&&c.inv&&!c.peers.has(c.inv.from))S.api.callUpdate(c.inv.id,{st:c.state==='in'?'rej':'end'}).catch(()=>{});
 ringTone(false);clearInterval(c.ti);peersArr().forEach(p=>{clearTimeout(p.to);clearTimeout(p.dc);p.unsubs.forEach(f=>{try{f()}catch(e){}});try{p.pc.close()}catch(e){}});(c.unsubs||[]).forEach(f=>{try{f()}catch(e){}});
 c.local?.getTracks().forEach(t=>t.stop());CALL=null;const w=document.querySelector('.callw');if(w){w.classList.add('out');setTimeout(()=>w.remove(),250)}if(!document.querySelector('.sheet:not(.out),.camwrap,.story'))document.body.classList.remove('noscroll')}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-call]');if(b){e.stopPropagation();haptic();return startCall(b.dataset.call)}
 const k=e.target.closest('[data-cl]')?.dataset.cl;if(!k||!CALL)return;e.stopPropagation();haptic();const c=CALL;
 if(k==='acc')return acceptCall();if(k==='rej'){S.api.callUpdate(c.inv.id,{st:'rej'}).catch(()=>{});return endCall(false)}if(k==='end')return endCall(true);if(k==='add')return addSheet();
 if(k==='mute'){c.muted=!c.muted;c.local?.getAudioTracks().forEach(t=>t.enabled=!c.muted)}
 if(k==='cam'){c.camOff=!c.camOff;c.local?.getVideoTracks().forEach(t=>t.enabled=!c.camOff)}
 if(k==='spk'){c.spk=!c.spk;document.querySelectorAll('.ctile audio').forEach(a=>{try{a.volume=c.spk?1:.6}catch(_){}})}
 if(k==='flip'){if(c.flipping)return;c.flipping=1;const face=c.face==='user'?'environment':'user';try{const ns=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:720},height:{ideal:1280}}});const nt=ns.getVideoTracks()[0];c.flipping=0;if(CALL!==c)return nt.stop();c.face=face;nt.enabled=!c.camOff;for(const p of peersArr()){const snd=p.pc.getTransceivers().find(x=>x.receiver.track?.kind==='video')?.sender;await snd?.replaceTrack(nt)}c.local.getVideoTracks().forEach(t=>{t.stop();c.local.removeTrack(t)});c.local.addTrack(nt);const lv=document.getElementById('cloc');if(lv){lv.srcObject=null;lv.srcObject=c.local}}catch(er){c.flipping=0;toast('Kamera çevrilemedi')}}
 callUI()},true);
/* ---------- incoming ---------- */
function watchCalls(){if(!S.api.watchIncoming)return;unsub.push(S.api.watchIncoming(l=>{l.filter(x=>Date.now()-(x.t||0)<45000&&x.offer&&!hidden(x.from)&&!blocked(x.from)).sort((a,b)=>a.t-b.t).forEach(d=>{
  /* canlı yayındayken arama ekranı yayının altında kalır (z-index 100 < 1500) ve kamera çakışır: meşgul say */
  if(!CALL&&LIVE.room){S.api.callUpdate(d.id,{st:'rej'}).catch(()=>{});return}
  if(CALL){if(CALL.peers.has(d.from)||d.id===CALL.inv?.id)return;if(d.room&&d.room===CALL.room&&d.auto&&CALL.state!=='in'){connectPeer(d.from,d.id,'callee',d.offer);return}S.api.callUpdate(d.id,{st:'rej'}).catch(()=>{});return}
  CALL={type:d.type,state:'in',from:d.from,inv:d,ppN:arr(d,'pp').length,peers:new Map(),cid:d.cid,face:'user',unsubs:[]};callUI();CALL.ring=ringTone(true);
  CALL.unsubs.push(S.api.callWatch(d.id,x=>{if(!CALL||CALL.inv?.id!==d.id||!x)return;if(['end','miss','rej'].includes(x.st)&&CALL.state==='in'){toast('Cevapsız arama');endCall(false)}}));
  /* the caller's app may be closed/killed before it can cancel: stop ringing on our own after ~45 s */
  const rt=setTimeout(()=>{if(CALL&&CALL.inv?.id===d.id&&CALL.state==='in'){toast('Cevapsız arama');endCall(false)}},Math.max(5000,45000-(Date.now()-(d.t||0))));CALL.unsubs.push(()=>clearTimeout(rt))})}))}
/* app closed / page unloaded mid-call: tell the others instead of leaving them on a frozen call */
addEventListener('pagehide',e=>{if(CALL&&!e.persisted)endCall(true)});

/* ---------- v7.1: restrict, forward, audio pages ---------- */
const isRst=u=>arr(S.me,'rst').includes(u);
async function toggleRestrict(u){const on=!isRst(u),l=on?[...arr(S.me,'rst'),u]:arr(S.me,'rst').filter(x=>x!==u);try{await S.api.updateMe({rst:l.slice(0,500)});S.me.rst=l;draw(true);toast(on?`${handle(u)} kısıtlandı`:'Kısıtlama kaldırıldı')}catch(e){err(e)}}
function restrictSheet(u){if(isRst(u))return toggleRestrict(u);const s=sheet('',`<div class="rsheet"><div class="rsic">${I.lock}</div><b>${esc(handle(u))} kısıtlansın mı?</b>
 <div class="rrow">${I.cm}<span>Gönderilerine yaptığı yeni yorumları sadece o görür. Sen görüp onaylamadıkça kimse görmez.</span></div>
 <div class="rrow">${I.send}<span>Mesajları “İstekler”e düşer, okuduğunu bilmez.</span></div>
 <div class="rrow">${I.eye}<span>Ne zaman aktif olduğunu göremez.</span></div>
 <p class="hint">Kısıtladığını ona bildirmeyiz.</p><button class="btn pri big w" data-rok>Hesabı kısıtla</button></div>`);
 s.querySelector('[data-rok]').onclick=()=>{close(s);toggleRestrict(u)}}

/* forward a message */
function forwardMsg(m){const msg={k:m.k,x:m.x||''};if(m.url)msg.url=m.url;if(m.dur)msg.dur=m.dur;if(m.p)msg.p=m.p;if(m.k==='story')msg.k='img';
 pickUser('İlet',async u=>{if(u===ME())return;try{if(await sendDM(u,msg))toast(`${handle(u)} kişisine iletildi`)}catch(e){err(e)}},[ME()])}

/* audio page: everything that uses the same sound + "Use this sound" */
function audioPage(pid){const p=findP(pid);if(!p)return;const mu=p.mu,key=mu?.url||'orig:'+p.id;
 const uses=allKnownPosts().filter(x=>visiblePost(x)&&(mu?x.mu?.url===mu.url:x.id===p.id)).sort((a,b)=>b.t-a.t);
 const title=mu?mu.n:handle(p.u)+' · Orijinal ses',sub=mu?mu.ar||'':'';
 const s=sheet('',`<div class="aud"><div class="audhd"><div class="audcv">${mu?.cv?`<img src="${esc(mu.cv)}" alt="">`:thumb(p.media?.[0],200)}<button class="audpl" data-aplay aria-label="Dinle">${I.play}</button></div><div><b>${esc(title)}</b><small>${esc(sub)}</small><small>${uses.length} gönderi</small></div></div>
  <button class="btn pri big w" data-ause>${I.reel} Bu sesi kullan</button><div class="grid tall">${uses.map(x=>`<button data-go="post" data-a="${esc(x.id)}" data-aclose>${thumb(x.media?.[0],300,'3:4')}</button>`).join('')}</div></div>`);
 const a=new Audio();const src=mu?.url||(p.media||[]).find(m=>m.type==='video')?.url;s.onclose=()=>a.pause();
 s.addEventListener('click',e=>{if(e.target.closest('[data-aplay]')){if(!a.paused){a.pause();return}if(!src)return;a.src=src;try{a.currentTime=mu?.st||0}catch(_){}a.play().catch(()=>{});return}
  if(e.target.closest('[data-aclose]'))close(s);
  if(e.target.closest('[data-ause]')){if(!mu)return toast('Bu gönderide kullanılabilir bir şarkı yok');close(s);openCamera('reel',{mu:{remote:mu.url,n:mu.n,ar:mu.ar||'',cv:mu.cv||'',start:mu.st||0,len:mu.len||15}})}})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-audio]');if(!b)return;e.stopPropagation();e.preventDefault();audioPage(b.dataset.audio)},true);

/* ---------- v7.3: links, comment sort, chat themes, message search, hiding tab bar ---------- */
const userLinks=p=>[...new Set([...(arr(p,'links')),p?.link].filter(x=>x&&okLink(x)))].slice(0,5);
document.addEventListener('click',e=>{const b=e.target.closest('[data-links]');if(b){e.stopPropagation();const ls2=userLinks(U(b.dataset.links));sheet('Bağlantılar',`<div class="ul" style="margin:0 -16px">${ls2.map(l=>`<a class="lkrow" href="${esc(okLink(l))}" target="_blank" rel="noopener nofollow"><span class="hic sm">${I.link}</span><div class="tx"><b>${esc(l.replace(/^https:\/\/(www\.)?/,'').split('/')[0])}</b><small>${esc(l.replace(/^https:\/\//,'').slice(0,60))}</small></div></a>`).join('')}</div>`);return}
 const a=e.target.closest('[data-addlink]');if(a){const box=document.getElementById('elx');if(!box)return;if(box.children.length>=4)return toast('En fazla 5 bağlantı ekleyebilirsin');const i=document.createElement('input');i.className='elx';i.type='url';i.inputMode='url';i.placeholder='https://';i.maxLength=200;i.setAttribute('autocapitalize','none');box.appendChild(i);i.focus();return}
 const cs=e.target.closest('[data-csort]');if(cs&&S.openC){S.openC.sort=cs.dataset.csort;haptic();renderComments();return}},true);
/* chat themes (shared by both people in the chat) */
const THEMES=[['def','Varsayılan','#1f6bff','#1f6bff'],['sun','Gün batımı','#ff7a45','#e0246b'],['ocean','Okyanus','#00b4db','#0052d4'],['forest','Orman','#2ecc71','#0b7a5a'],['lav','Lavanta','#b06ab3','#4568dc'],['love','Aşk','#ff5f9e','#ff2d55'],['night','Gece','#434343','#000000'],['gold','Altın','#f7b733','#fc4a1a']];
const chatTheme=c=>THEMES.some(t=>t[0]===c?.th)?c.th:'def';
function themeSheet(cid){const c=S.chats.find(x=>x.id===cid);if(!c)return toast('Önce bir mesaj gönder');const curT=chatTheme(c);
 const s=sheet('Sohbet teması',`<div class="thgrid">${THEMES.map(([k,n,a,b])=>`<button data-th="${k}" class="${k===curT?'on':''}"><span style="background:linear-gradient(135deg,${a},${b})"></span>${n}</button>`).join('')}</div>`);
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-th]');if(!b)return;close(s);try{await S.api.chatFlag2(cid,'th',b.dataset.th==='def'?null:b.dataset.th);haptic();sendTo(cid,{k:'sys',x:`sohbet temasını “${THEMES.find(t=>t[0]===b.dataset.th)[1]}” yaptı`})}catch(er){err(er)}})}
/* search inside a conversation */
function chatSearch(){const s=sheet('Sohbette ara','<div class="search" style="position:static;padding:0 0 8px"><label><svg class="i" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.5-4.5"/></svg><input id="csq" type="search" placeholder="Mesajlarda ara" autocomplete="off"></label></div><div id="csr" class="ul" style="margin:0 -16px"></div>');
 const inp=s.querySelector('#csq'),out=s.querySelector('#csr');setTimeout(()=>inp.focus(),250);
 inp.addEventListener('input',()=>{const q=inp.value.trim().toLocaleLowerCase('tr');if(q.length<2){out.innerHTML='';return}const c=S.chats.find(x=>x.id===cur.a),hid=c?.hid?.[ME()]||0;const r=chatMsgs.filter(m=>m.k==='t'&&m.t>hid&&!hidden(m.from)&&!(c&&vanishHide(m,c))&&String(m.x||'').toLocaleLowerCase('tr').includes(q)).reverse().slice(0,50);
  out.innerHTML=r.length?r.map(m=>`<button data-jump="${esc(m.from+'_'+m.t)}">${av(m.from,36,'no')}<div class="tx"><b>${m.from===ME()?'Sen':esc(handle(m.from))}</b><small>${esc(String(m.x).slice(0,80))}</small></div><small class="mute">${new Date(m.t).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</small></button>`).join(''):'<div class="empty">Sonuç yok</div>'});
 out.addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(!b)return;close(s);const el=document.querySelector(`#chat [data-k="${CSS.escape(b.dataset.jump)}"]`);if(el){el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}})}
/* hide the bottom tab bar while scrolling down (like Instagram) */
{let ly=scrollY;let sq=0;addEventListener('scroll',()=>{if(sq)return;sq=requestAnimationFrame(()=>{sq=0;const y=scrollY,d=y-ly;ly=y;const B=document.body.classList,h=B.contains('tabhide');if(cur?.v==='chat'||Date.now()-(S.navT||0)<600||y<80||d<-6){if(h)B.remove('tabhide');return}if(d>8&&!h&&!document.querySelector('.sheet:not(.out)'))B.add('tabhide')})},{passive:true})}

/* ---------- Favoriler (Instagram "Favoriler" akışı) ---------- */
const favs=()=>arr(S.me,'fav').filter(u=>S.users[u]);
const isFav=u=>arr(S.me,'fav').includes(u);
async function toggleFav(u){const on=!isFav(u),cur0=arr(S.me,'fav');if(on&&cur0.length>=50)return toast('En fazla 50 favori ekleyebilirsin');
 const nx=on?[...cur0,u]:cur0.filter(x=>x!==u);S.me={...S.me,fav:nx};haptic();toast(on?`${handle(u)} favorilere eklendi`:`${handle(u)} favorilerden çıkarıldı`);
 try{await S.api.updateMe({fav:nx})}catch(e){S.me={...S.me,fav:cur0};err(e)}if(cur.v==='home')draw(true)}
function favSheet(){const list=()=>{const q=(s.querySelector('#fvq')?.value||'').trim();const f=favs(),others=following(ME()).filter(u=>!f.includes(u)&&!hidden(u));
  const m=u=>!q||fold((U(u).h||'')+' '+(U(u).n||'')).includes(fold(q));
  const row=u=>`<div class="ul1"><button data-go="user" data-a="${esc(u)}">${av(u,44)}</button><div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}</small></div><button class="btn ${isFav(u)?'':'pri'}" data-fav="${esc(u)}">${isFav(u)?'Çıkar':'Ekle'}</button></div>`;
  return `${f.filter(m).length?`<h4 class="fvh">Favorilerin · ${f.length}</h4>${f.filter(m).map(row).join('')}`:''}${others.filter(m).length?`<h4 class="fvh">Önerilenler</h4>${others.filter(m).map(row).join('')}`:''}${!f.length&&!others.length?'<p class="mute" style="text-align:center;padding:20px">Favorilere eklemek için önce birilerini takip et.</p>':''}`};
 const s=sheet('Favoriler',`<p class="mute small" style="margin:0 0 10px">Favorilerinin gönderileri “Favoriler” akışında görünür. Kimseye bildirilmez.</p><input class="pin1" id="fvq" placeholder="Ara" autocomplete="off" style="font-size:16px"><div id="fvl"></div>`);
 const paint=()=>{s.querySelector('#fvl').innerHTML=list()};paint();
 s.querySelector('#fvq').addEventListener('input',paint);
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-fav]');if(!b)return;e.stopPropagation();await toggleFav(b.dataset.fav);paint()});
 s.addEventListener('click',e=>{if(e.target.closest('[data-go]'))close(s)})}

/* ---------- Hızlı yanıtlar (Instagram "Quick replies") ----------
   Kısayol + mesaj; sohbette "/" ile başlayınca öneri olarak çıkar. Bu cihazda, hesaba özel saklanır. */
const qrKey=()=>'kare-qr-'+(ME()||'');
function qrList(){try{const l=JSON.parse(localStorage.getItem(qrKey())||'[]');return Array.isArray(l)?l.filter(x=>x&&x.k&&x.x):[]}catch(_){return[]}}
function qrSave(l){try{localStorage.setItem(qrKey(),JSON.stringify(l.slice(0,50)))}catch(_){toast('Kaydedilemedi')}}
function qrSet(){const s=sheet('Hızlı yanıtlar',`<p class="mute small" style="margin:0 0 10px">Sık yazdığın mesajları kaydet. Sohbette <b>/</b> ve kısayolu yazınca öneri olarak çıkar.</p><div id="qrl"></div><button class="btn pri big w" data-qradd style="margin-top:10px">+ Yeni hızlı yanıt</button>`);
 const paint=()=>{const l=qrList();s.querySelector('#qrl').innerHTML=l.length?l.map((q,i)=>`<div class="qri"><div><b>/${esc(q.k)}</b><span>${esc(q.x)}</span></div><button class="ib" data-qrdel="${i}" aria-label="Sil">${I.trash}</button></div>`).join(''):'<p class="mute" style="text-align:center;padding:14px">Henüz hızlı yanıt yok.</p>'};paint();
 s.addEventListener('click',async e=>{const d=e.target.closest('[data-qrdel]');if(d){const l=qrList();l.splice(+d.dataset.qrdel,1);qrSave(l);haptic();return paint()}
  if(e.target.closest('[data-qradd]')){const x=((await promptSheet('Mesaj','Örn: Merhaba! Şu an müsait değilim, sonra yazarım.',500,''))||'').trim();if(!x)return;
   let k=((await promptSheet('Kısayol','Örn: musait',20,''))||'').trim().toLocaleLowerCase('tr').replace(/^\/+/,'').replace(/\s+/g,'');if(!k)return;
   const l=qrList().filter(q=>q.k!==k);l.unshift({k,x});qrSave(l);toast('Hızlı yanıt kaydedildi');paint();if(cur.v==='settings')draw(true)}})}
/* sohbet kutusunda "/" önerileri */
document.addEventListener('input',e=>{if(e.target.id!=='cin')return;const v=e.target.value,box=$('#qrs');if(!v.startsWith('/')){box?.remove();return}
 const q=v.slice(1).toLocaleLowerCase('tr'),l=qrList().filter(x=>x.k.startsWith(q)).slice(0,5);if(!l.length){box?.remove();return}
 const html=l.map(x=>`<button type="button" data-qrx="${esc(x.k)}"><b>/${esc(x.k)}</b><span>${esc(x.x)}</span></button>`).join('');
 if(box)box.innerHTML=html;else $('#cform')?.insertAdjacentHTML('beforebegin',`<div id="qrs" class="qrs">${html}</div>`)});
document.addEventListener('click',e=>{if(e.target.closest('[data-act="qrset"]')){e.stopPropagation();return qrSet()}
 const b=e.target.closest('[data-qrx]');if(!b)return;e.preventDefault();const q=qrList().find(x=>x.k===b.dataset.qrx),i=$('#cin');if(q&&i){i.value=q.x;i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}$('#qrs')?.remove()},true);
document.addEventListener('submit',e=>{if(e.target.id==='cform')$('#qrs')?.remove()},true);

/* sohbet açılınca son mesajda kal: fotoğraflar/önizlemeler sonradan yüklenip sayfayı uzatsa da en alta in.
   Kullanıcı kendisi kaydırırsa bırak. */
{const stick=()=>{if(cur.v==='chat'&&S.chatStick>Date.now())scrollTo(0,document.body.scrollHeight)};
 document.addEventListener('load',e=>{if(e.target.closest?.('#chat'))stick()},true);
 const stop=()=>{S.chatStick=0};addEventListener('touchmove',stop,{passive:true});addEventListener('wheel',stop,{passive:true});
 new ResizeObserver(stick).observe(document.body)}

/* ---------- polls in chats ---------- */
function pollSheet(){const cid=cur.a;let n=2;
 const opt=i=>`<input class="pin1 popt" maxlength="40" placeholder="Seçenek ${i+1}">`;
 const s=sheet('Anket',`<input class="pin1" id="pollq" maxlength="120" placeholder="Bir soru sor…"><div id="pops">${opt(0)}${opt(1)}</div><button class="btn w" data-padd>+ Seçenek ekle</button><button class="btn pri big w" data-pok style="margin-top:10px">Gönder</button>`);
 setTimeout(()=>s.querySelector('#pollq')?.focus(),300);
 s.addEventListener('click',e=>{if(e.target.closest('[data-padd]')){if(n>=4)return toast('En fazla 4 seçenek');s.querySelector('#pops').insertAdjacentHTML('beforeend',opt(n++));s.querySelector('.popt:last-child').focus();if(n>=4)e.target.closest('[data-padd]').remove();return}
  if(e.target.closest('[data-pok]')){const q=s.querySelector('#pollq').value.trim(),po=[...s.querySelectorAll('.popt')].map(i=>i.value.trim()).filter(Boolean);if(!q)return toast('Bir soru yaz');if(po.length<2)return toast('En az 2 seçenek gerekli');close(s);haptic();sendTo(cid,{k:'poll',x:q.slice(0,120),po:po.slice(0,4).map(x=>x.slice(0,40))})}})}
function pollBubble(m,me){const po=Array.isArray(m.po)?m.po.slice(0,4):[],pv=m.pv&&typeof m.pv==='object'?m.pv:{},votes=Object.entries(pv).filter(([,v])=>Number.isInteger(v)&&v>=0&&v<po.length),tot=votes.length,mine=pv[ME()];
 return `<div class="bub poll ${me?'me':''}" data-mid="${esc(m.id)}"><div class="pq">📊 ${esc(m.x||'')}</div>${po.map((o,i)=>{const vs=votes.filter(([,v])=>v===i).map(([u])=>u),pc=tot?Math.round(vs.length*100/tot):0;
  return `<button class="popt2 ${mine===i?'on':''}" data-pv="${esc(m.id)}" data-i="${i}"><i style="width:${mine!=null&&mine!==undefined||tot?pc:0}%"></i><span class="pt">${mine===i?'✓ ':''}${esc(o)}</span><span class="pavs">${vs.slice(0,3).map(u=>av(u,18,'no')).join('')}</span><b>${tot?pc+'%':''}</b></button>`}).join('')}<small class="pft">${tot?`${tot} oy`:'Henüz oy yok'} · Oy vermek için dokun</small></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pv]');if(!b||cur.v!=='chat')return;e.stopPropagation();const mid=b.dataset.pv,i=+b.dataset.i,m=chatMsgs.find(x=>x.id===mid);if(!m)return;const was=m.pv?.[ME()];haptic();
 m.pv={...(m.pv||{})};if(was===i)delete m.pv[ME()];else m.pv[ME()]=i;softChat();S.api.pollVote(cur.a,mid,was===i?null:i).catch(e=>{toast('Oy verilemedi');console.warn(e)})},true);
function softChat(){if(cur.v==='chat'&&typeof renderChat==='function')renderChat()}

/* ---------- swipe right on a message to reply ---------- */
(()=>{let st=null;
 document.addEventListener('touchstart',e=>{if(cur.v!=='chat'||e.touches.length!==1)return;const w=e.target.closest('#main .msgw');if(!w||e.target.closest('input,video,[data-pv]'))return;const t=e.touches[0];if(t.clientX<28)return;st={w,x:t.clientX,y:t.clientY,lock:0,dx:0,hit:false}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!st)return;const t=e.touches[0],dx=t.clientX-st.x,dy=t.clientY-st.y;
  if(!st.lock){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;st.lock=Math.abs(dx)>Math.abs(dy)*1.2&&dx>0?1:-1;if(st.lock===1){st.w.classList.add('swr');st.w.insertAdjacentHTML('afterbegin','<span class="swri">↩︎</span>')}}
  if(st.lock!==1)return;e.preventDefault();st.dx=Math.max(0,dx);const d=st.dx<70?st.dx:70+(st.dx-70)*.25;st.w.style.transform=`translateX(${d}px)`;const ic=st.w.querySelector('.swri');if(ic){ic.style.opacity=Math.min(1,st.dx/60);ic.style.transform=`translateX(${-30+Math.min(d,60)*.4}px) scale(${.6+Math.min(1,st.dx/60)*.4})`}
  if(st.dx>60&&!st.hit){st.hit=true;haptic()}else if(st.dx<55)st.hit=false},{passive:false});
 const end=()=>{if(!st)return;const s=st;st=null;if(s.lock!==1)return;const w=s.w;w.style.transition='transform .28s cubic-bezier(.32,.72,0,1)';w.style.transform='';setTimeout(()=>{w.style.transition='';w.classList.remove('swr');w.querySelector('.swri')?.remove()},300);
  if(s.dx>60){const [from,t]=(w.dataset.k||'').split(/_(?=\d+$)/),m=chatMsgs.find(x=>x.from===from&&String(x.t)===t);if(m&&m.k!=='sys'&&m.k!=='call')setReply(m)}};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true})})();

/* ---------- TikTok tarzı reels eklentileri ---------- */
S.reelMode=S.reelMode||'fy';S.rrate=1;S.rauto=false;
try{S.rauto=localStorage.getItem('kare-rauto')==='1'}catch(_){}
const RATES=[1,1.5,2,.5];
function reelsExtra(box){
 box.querySelectorAll('.reel').forEach(r=>{const v=r.querySelector('video');if(!v||v._x)return;v._x=1;v.loop=!S.rauto;v.playbackRate=S.rrate;
  v.addEventListener('play',()=>{if(r.classList.contains('fast'))return;v.playbackRate=S.rrate});
  v.addEventListener('ended',()=>{if(!S.rauto)return;const nx=r.nextElementSibling;if(nx)box.scrollTo({top:nx.offsetTop,behavior:'smooth'});else{v.currentTime=0;v.play().catch(()=>{})}});
  const sk=r.querySelector('.rseek');if(!sk||sk._b)return;sk._b=1;
  const bar=r.querySelector('.rprog'),lab=sk.querySelector('.rtime'),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  let on=false,was=false;const at=x=>{const b=sk.getBoundingClientRect(),k=Math.min(1,Math.max(0,(x-b.left)/b.width));if(v.duration){v.currentTime=k*v.duration;bar.querySelector('i').style.width=k*100+'%';lab.textContent=`${fmt(k*v.duration)} / ${fmt(v.duration)}`}};
  sk.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();on=true;was=!v.paused;v.pause();r.classList.add('seeking');try{sk.setPointerCapture(e.pointerId)}catch(_){}at(e.clientX);haptic()});
  sk.addEventListener('pointermove',e=>{if(on)at(e.clientX)});
  const up=e=>{if(!on)return;on=false;r.classList.remove('seeking');if(was)v.play().catch(()=>{})};sk.addEventListener('pointerup',up);sk.addEventListener('pointercancel',up);
  sk.addEventListener('click',e=>e.stopPropagation())})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-rmode],[data-rspeed],[data-rauto]');if(!t)return;e.stopPropagation();haptic();
 if(t.dataset.rmode){if(S.reelMode===t.dataset.rmode)return;S.reelMode=t.dataset.rmode;return draw()}
 if('rspeed' in t.dataset){S.rrate=RATES[(RATES.indexOf(S.rrate)+1)%RATES.length];document.querySelectorAll('.reel video').forEach(v=>v.playbackRate=S.rrate);document.querySelectorAll('[data-rspeed]').forEach(b=>b.textContent=S.rrate+'x');return toast(`Oynatma hızı ${S.rrate}x`)}
 if('rauto' in t.dataset){S.rauto=!S.rauto;try{localStorage.setItem('kare-rauto',S.rauto?'1':'0')}catch(_){}document.querySelectorAll('.reel video').forEach(v=>v.loop=!S.rauto);document.querySelectorAll('[data-rauto]').forEach(b=>b.classList.toggle('on',S.rauto));return toast(S.rauto?'Otomatik kaydırma açık':'Otomatik kaydırma kapalı')}},true);
function reelTop(){return `<div class="rtop"><div class="rtabs"><button data-rmode="fl" class="${S.reelMode==='fl'?'on':''}">Takip</button><button data-rmode="fy" class="${S.reelMode!=='fl'?'on':''}">Senin için</button><button data-act="shake">Yakınında</button></div><span class="sp"></span><button class="rchip" data-rspeed aria-label="Oynatma hızı">${S.rrate}x</button><button class="rchip ${S.rauto?'on':''}" data-rauto aria-label="Otomatik kaydır">${I.down?I.down.replace('class="i"','class="i" style="width:16px;height:16px"'):'↓'}</button><button class="ib" data-act="newreel" aria-label="Klip paylaş">${I.cam}</button></div>`}

/* ---------- dokunulan yerde kalp patlaması ---------- */
(()=>{let lt=0,lx=0,ly=0,le=null;
 document.addEventListener('pointerup',e=>{const el=e.target.closest('.reel,.post .media');if(!el||e.target.closest('button,.rseek,a,input'))return;const n=Date.now();
  if(n-lt<300&&le===el&&Math.hypot(e.clientX-lx,e.clientY-ly)<40){lt=0;burst(el,e.clientX,e.clientY)}else{lt=n;lx=e.clientX;ly=e.clientY;le=el}},true);
 function burst(el,x,y){const b=el.getBoundingClientRect();el.querySelector('.pop')?.classList.add('hide');setTimeout(()=>el.querySelector('.pop')?.classList.remove('hide'),900);
  for(let i=0;i<(el.classList.contains('reel')?3:1);i++){const h=document.createElement('div');h.className='hburst';const rot=(Math.random()*40-20).toFixed(0),s=i?.6+Math.random()*.3:1;
   h.style.cssText=`left:${x}px;top:${y}px;--r:${rot}deg;--s:${s};--dx:${(Math.random()*80-40).toFixed(0)}px;animation-delay:${i*70}ms`;h.innerHTML=`<svg viewBox="0 0 24 24">${HP}</svg>`;document.body.appendChild(h);setTimeout(()=>h.remove(),1100)}}})();

/* ---------- mesaja uzun basınca odak görünümü ---------- */
function focusify(s,mid){const b=document.querySelector(`#main [data-mid="${CSS.escape(mid)}"]`),w=b?.closest('.msgw');if(!w)return;
 const r=w.getBoundingClientRect(),me=w.classList.contains('me'),card=s.querySelector('.card'),body=s.querySelector('.cbody'),rx=body.querySelector('.rxbar'),mn=body.querySelector('.menu');if(!rx||!mn)return;
 s.classList.add('mfocus');if(me)s.classList.add('mfme');const cl=w.cloneNode(true);cl.classList.add('mfclone');cl.style.width=r.width+'px';cl.style[me?'marginRight':'marginLeft']=(me?innerWidth-r.right:r.left)-10+'px';
 body.insertBefore(cl,mn);rx.style[me?'marginRight':'marginLeft']='0';w.style.visibility='hidden';
 const h0=rx.offsetHeight+8;let top=r.top-h0;card.style.top=top+'px';
 requestAnimationFrame(()=>{const kb=window.visualViewport?innerHeight-visualViewport.height:0,avail=innerHeight-56-kb;let H=card.offsetHeight;
  /* a very tall message (long text, photo) is clipped so the reactions and every menu item stay on screen */
  if(H>avail){cl.style.maxHeight=Math.max(60,cl.offsetHeight-(H-avail))+'px';cl.style.overflow='hidden';H=card.offsetHeight}
  const maxT=innerHeight-H-16-kb;if(top>maxT)top=maxT;if(top<40)top=40;card.style.top=top+'px'});
 const prev=s.onclose;s.onclose=()=>{setTimeout(()=>w.style.visibility='',200);prev&&prev()}}

/* ---------- Instagram gibi yatay kaydırma ----------
   Ana sayfa: sağa kaydır → kamera (hikâye), sola kaydır → mesajlar.
   İç sayfalar (profil, gönderi, mesajlar, ayarlar...): ekranın herhangi bir yerinden sağa kaydır → geri.
   Sayfa parmakla birlikte kayar; %30'u geçince ya da hızlı fırlatınca geçer, yoksa yerine yaylanır.
   Yatay kayan alanlarda (hikâyeler, çoklu fotoğraf, şeritler) ve yazı alanlarında yalnızca sol kenardan çalışır.
   Sohbette mesajı sağa çekip yanıtlama olduğu için orada yalnızca sol kenardan geri gidilir. */
(()=>{const EDGE=30,COMMIT=.3;let s=null;
 const els=()=>[$('#main'),$('#hdr')].filter(Boolean);
 const modal=()=>document.querySelector('.sheet:not(.out),.camwrap,.story,.callw,.lightbox,.navghost,.live-shell');
 const hScroll=el=>{for(;el&&el!==document.body&&el.nodeType===1;el=el.parentElement){if(el.matches('input,textarea,select,[contenteditable="true"],canvas,input[type=range],[data-noswipe]'))return true;if(el.scrollWidth>el.clientWidth+2&&/(auto|scroll)/.test(getComputedStyle(el).overflowX))return true}return false};
 const mode=()=>{if(!S.me||modal())return null;if(cur?.v==='chat'&&$('#cin')===document.activeElement)return null;if(stack.length)return'back';if(cur?.v==='home')return'home';return null};
 const set=(x,tr)=>{els().forEach(el=>{el.style.transition=tr||'none';el.style.transform=x?`translate3d(${x}px,0,0)`:'';el.style.boxShadow=x?(x>0?'-12px 0 24px -12px rgba(0,0,0,.35)':'12px 0 24px -12px rgba(0,0,0,.35)'):''})};
 const EASE='transform .2s cubic-bezier(.2,.9,.3,1)';
 document.addEventListener('touchstart',e=>{s=null;if(e.touches.length!==1)return;const m=mode();if(!m)return;const t=e.touches[0],edge=t.clientX<=EDGE;
  if(!edge&&(m==='back'&&cur?.v==='chat'||hScroll(e.target)))return;
  s={m,x:t.clientX,y:t.clientY,dx:0,lock:0,lt:performance.now(),lx:t.clientX,v:0}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!s)return;const t=e.touches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
  if(!s.lock){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)>Math.abs(dy)*1.3&&(dx>0||s.m==='home'))s.lock=1;else{s=null;return}}
  if(e.cancelable)e.preventDefault();const now=performance.now();s.v=(t.clientX-s.lx)/Math.max(8,now-s.lt);s.lx=t.clientX;s.lt=now;
  s.dx=s.m==='back'?Math.max(0,dx):dx;set(s.dx)},{passive:false});
 const done=()=>setTimeout(()=>set(0),40);
 const end=()=>{if(!s||!s.lock){s=null;return}const{m,dx:d,v}=s;s=null;const W=innerWidth;
  const go_=Math.abs(d)>W*COMMIT||(Math.abs(d)>40&&Math.abs(v)>.5&&Math.sign(v)===Math.sign(d));
  if(!go_){set(0.001,'transform .28s cubic-bezier(.32,.72,0,1)');setTimeout(()=>set(0),290);return}
  haptic();
  if(m==='back'){set(W,EASE);
   setTimeout(()=>{const p=stack.pop()||{v:'home'};if(p.pt)ptab=p.pt;S.navAnim?.();S.dir='';S.navT=Date.now();document.body.classList.remove('tabhide');cur=p;draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(p.y||0));if(p.ry&&$('#reels'))$('#reels').scrollTop=p.ry;set(0)},190);return}
  if(d>0){set(W,EASE);setTimeout(()=>{openCamera('story');done()},190);return}
  set(-W,EASE);setTimeout(()=>{stack.push({...cur,y:scrollY,pt:ptab,ry:0});S.navAnim?.();S.dir='';S.navT=Date.now();cur={v:'dms'};draw();scrollTo(0,0);done()},190)};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true})})();
/* ---------- Android geri tuşu / tarayıcı geri ----------
   Önceden geri tuşu uygulamadan çıkıyordu. Artık Instagram gibi: açık pencereyi kapatır, önceki ekrana döner,
   sekmedeyken ana sayfaya gelir; ana sayfadayken "Çıkmak için tekrar geri" der, ikinci geri uygulamadan çıkar. */
setTimeout(()=>{if(NATIVE)return;let armed=false;
 const arm=()=>{if(armed)return;try{history.pushState({kare:1},'');armed=true}catch(e){}};
 addEventListener('popstate',()=>{armed=false;if(!S.me)return;
  const sh=[...document.querySelectorAll('.sheet:not(.out)')].pop();
  if(sh)close(sh);
  else if(document.querySelector('.story')&&typeof closeStory==='function')closeStory();
  else if(document.querySelector('.camwrap'))document.querySelector('.camwrap [data-c="x"]')?.click();
  else if(document.querySelector('.lightbox'))document.querySelector('.lightbox [data-x],.lightbox')?.click();
  else if(stack.length)back();
  else if(cur?.v!=='home')tab('home');
  else{toast('Çıkmak için tekrar geri git');return}
  arm()});
 addEventListener('pointerdown',arm,{capture:true,passive:true});
},0);

/* ---------- Klipler kırpma (Gemini ile planlandı, GitHub konu #2) ----------
   Video telefonda yeniden kodlanmaz: seçilen aralık Cloudinary adres dönüşümüyle uygulanır
   (/video/upload/so_<s>,eo_<e>/...). Böylece akış, reels ve kapak resmi kırpılmış hali kullanır. */
const TRIM_MIN=1,TRIM_MAX=90;
function trimUI(box,src,preview){const T={s:0,e:0,d:0,ready:false};let drag=null,dead=false,thumbVideo=null,metadataCancel=null,seekCancel=null;const fmt=x=>`${Math.floor(x/60)}:${(x%60).toFixed(1).padStart(4,'0')}`;
 box.innerHTML=`<div class="trim"><div class="trs" id="trs"></div><div class="trsel" id="trsel"><span class="trh l" data-h="s"></span><span class="trh r" data-h="e"></span></div><i class="trpl" id="trpl"></i></div><div class="trinfo"><span id="trlab">Video yükleniyor…</span><button type="button" class="trrst" id="trrst" hidden>Sıfırla</button></div>`;
 const strip=box.querySelector('#trs'),sel=box.querySelector('#trsel'),lab=box.querySelector('#trlab'),pl=box.querySelector('#trpl'),rst=box.querySelector('#trrst');
 const paint=()=>{if(!T.d)return;const W=strip.clientWidth;sel.style.left=T.s/T.d*W+'px';sel.style.width=Math.max(8,(T.e-T.s)/T.d*W)+'px';
  const len=T.e-T.s,cut=T.s>.05||T.e<T.d-.05;lab.textContent=cut?`${fmt(T.s)} – ${fmt(T.e)} · ${len.toFixed(1)} sn`:`${len.toFixed(1)} sn · kırpmak için kenarları sürükle`;rst.hidden=!cut};
 /* önizleme seçilen aralıkta dönsün */
 const onTime=()=>{if(!T.ready||drag||dead)return;if(preview.currentTime>=T.e-.05||preview.currentTime<T.s-.2){preview.currentTime=T.s;preview.play().catch(()=>{})}if(T.d)pl.style.left=preview.currentTime/T.d*strip.clientWidth+'px'};const onEnded=()=>{if(dead)return;preview.currentTime=T.s;preview.play().catch(()=>{})};if(preview){preview.loop=false;preview.addEventListener('timeupdate',onTime);preview.addEventListener('ended',onEnded)}
 /* küçük resim şeridi: gizli video, sırayla seeked bekleyerek (iOS Safari'de güvenilir yol) */
 (async()=>{const v=thumbVideo=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
  await new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;clearTimeout(timer);metadataCancel=null;v.removeEventListener('loadedmetadata',finish);v.removeEventListener('error',finish);resolve()};const timer=setTimeout(finish,8000);metadataCancel=finish;v.addEventListener('loadedmetadata',finish);v.addEventListener('error',finish);v.src=src});if(dead||!box.isConnected){v.pause();v.removeAttribute('src');v.load();thumbVideo=null;return}const d=isFinite(v.duration)?v.duration:0;if(!d){lab.textContent='Video süresi okunamadı, kırpmadan paylaşılacak.';v.removeAttribute('src');v.load();thumbVideo=null;return}
  T.d=d;T.s=0;T.e=Math.min(d,TRIM_MAX);T.ready=true;paint();if(d>TRIM_MAX)toast(`Klip en fazla ${TRIM_MAX} saniye olabilir, ilk ${TRIM_MAX} saniye seçildi`);
  try{await v.play();v.pause()}catch(_){}
  const N=8,H=56,W=Math.round(H*9/16)*2;for(let i=0;i<N;i++){const c=document.createElement('canvas');c.width=W;c.height=H*2;strip.appendChild(c)}
  const cs=[...strip.children],span=Math.min(d,TRIM_MAX*2);for(let i=0;i<N;i++){if(!box.isConnected)break;v.currentTime=Math.min(d-.05,(i+.5)*span/N);
   await new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;clearTimeout(timer);seekCancel=null;v.removeEventListener('seeked',finish);resolve()};const timer=setTimeout(finish,2500);seekCancel=finish;v.addEventListener('seeked',finish,{once:true})});if(dead||!box.isConnected)break;const c=cs[i],g=c.getContext('2d'),vw=v.videoWidth||9,vh=v.videoHeight||16,k=Math.max(c.width/vw,c.height/vh);
   try{g.drawImage(v,(c.width-vw*k)/2,(c.height-vh*k)/2,vw*k,vh*k)}catch(_){}}v.removeAttribute('src');v.load();thumbVideo=null})().catch(e=>{if(!dead)lab.textContent='Video önizlemesi hazırlanamadı.';try{thumbVideo?.pause();thumbVideo?.removeAttribute('src');thumbVideo?.load()}catch(_){}thumbVideo=null});
 /* tutamaçlar */
 sel.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(!h||!T.d)return;e.preventDefault();e.stopPropagation();drag=h.dataset.h;try{h.setPointerCapture(e.pointerId)}catch(_){}preview?.pause();haptic()});
 sel.addEventListener('pointermove',e=>{if(!drag)return;const b=strip.getBoundingClientRect(),t=Math.min(T.d,Math.max(0,(e.clientX-b.left)/b.width*T.d));
  if(drag==='s'){T.s=Math.min(t,T.e-TRIM_MIN);T.s=Math.max(T.s,T.e-TRIM_MAX,0)}else{T.e=Math.max(t,T.s+TRIM_MIN);T.e=Math.min(T.e,T.s+TRIM_MAX,T.d)}
  if(preview)preview.currentTime=drag==='s'?T.s:T.e;paint()});
 const up=()=>{if(!drag)return;drag=null;if(preview){preview.currentTime=T.s;preview.play().catch(()=>{})}};sel.addEventListener('pointerup',up);sel.addEventListener('pointercancel',up);
 rst.addEventListener('click',()=>{T.s=0;T.e=Math.min(T.d,TRIM_MAX);paint();if(preview)preview.currentTime=0});
 const dispose=()=>{if(dead)return;dead=true;metadataCancel?.();seekCancel?.();removeEventListener('resize',onRz);if(preview){preview.removeEventListener('timeupdate',onTime);preview.removeEventListener('ended',onEnded)}if(thumbVideo){try{thumbVideo.pause();thumbVideo.removeAttribute('src');thumbVideo.load()}catch(_){}thumbVideo=null}};const onRz=()=>{if(!box.isConnected)return dispose();paint()};addEventListener('resize',onRz);T.dispose=dispose;return T}
/* yüklenen video adresine kırpma dönüşümünü ekle (gerekirse) */
function trimUrl(url,T){if(!/\/video\/upload\//.test(url))return url;url=url.replace(/\.(webm|mov|m4v|mkv|3gp)$/i,'.mp4');if(!T||!T.d)return url;if(T.s<=.05&&T.e>=T.d-.05)return url;
 return url.replace('/video/upload/',`/video/upload/so_${T.s.toFixed(1)},eo_${T.e.toFixed(1)}/`)}

/* ---------- Canlı yayın (GPT v1 + Claude v2) ----------
   Tek yayıncı → en fazla 8 izleyici, her izleyiciyle ayrı WebRTC bağlantısı.
   Her bağlantının bir oturum kimliği (s) var: yeniden katılma / yeniden bağlanmada eski SDP ve ICE verisi karışmaz.
   Erken gelen ICE adayları uzak tanım ayarlanana kadar kuyrukta bekler.
   Yayıncı 15 sn'de bir "nabız" (hb) yazar; 60 sn nabız gelmeyen yayın listede gösterilmez. */
const LIVE_CFG={max:8,hb:15000,stale:60000,ice:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]}};
const LIVE={room:null,mode:null,local:null,pcs:new Map(),unsubs:[],shell:null,comments:[],directory:[],directoryUnsub:null,viewers:[],hbT:0,heartsSeen:{}};
const liveApi=()=>['liveCreate','liveUpdate','liveWatch','liveList','liveJoin','liveLeave','liveWatchViewers','liveSignal','liveWatchSignal','liveIce','liveWatchIce','liveComment','liveWatchComments','liveHeart'].every(k=>typeof S.api?.[k]==='function');
const liveText=s=>esc(String(s??'').slice(0,240));
const liveSid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const liveFresh=r=>r&&r.state==='live'&&(Date.now()-(r.hb||r.createdAt||0))<LIVE_CFG.stale;
function liveNeedApi(){if(!liveApi()){toast('Canlı yayın şu an kullanılamıyor, uygulamayı yeniden aç');return false}return true}

/* ---------- arayüz ---------- */
function liveShell(){
 if(LIVE.shell?.isConnected)return LIVE.shell;
 const el=document.createElement('section');el.className='live-shell';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Canlı yayın');
 el.innerHTML=`<div class="live-stage"><video id="live-video" autoplay playsinline muted></video><div class="live-placeholder" id="live-placeholder"><i class="live-spin"></i><span>Canlı yayına bağlanılıyor…</span></div><div class="live-hearts" id="live-hearts"></div><button class="live-unmute" id="live-unmute" hidden>🔇 Sesi açmak için dokun</button></div>
 <header class="live-head"><span class="live-who" id="live-who"></span><b class="live-badge">CANLI</b><span class="live-count" id="live-count"><span>👁</span> <em>0</em></span><button class="live-x" data-live-close aria-label="Kapat">${I.x}</button></header>
 <div class="live-title" id="live-title"></div>
 <div class="live-bottom"><div class="live-comments" id="live-comments" aria-live="polite"></div>
 <form class="live-send" id="live-send"><input id="live-text" maxlength="240" autocomplete="off" enterkeyhint="send" placeholder="Yorum yaz…" aria-label="Canlı yayın yorumu"><button type="submit" class="live-sendb" aria-label="Gönder">${I.send||'➤'}</button><button type="button" class="live-heartb" data-live-heart aria-label="Kalp gönder">♥</button></form></div>`;
 document.body.appendChild(el);document.body.classList.add('noscroll');LIVE.shell=el;
 el.addEventListener('click',e=>{if(e.target.closest('[data-live-close]'))return liveClosePrompt();if(e.target.closest('[data-live-heart]'))return liveHeart();if(e.target.closest('#live-unmute')){const v=el.querySelector('#live-video');v.muted=false;v.play().catch(()=>{});e.target.closest('#live-unmute').hidden=true}});
 el.querySelector('#live-send').addEventListener('submit',e=>{e.preventDefault();const i=el.querySelector('#live-text'),x=i.value.trim();if(!x||!LIVE.room)return;/* 2 sn'de bir yorum; sunucu kuralı da aynı sınırı uygular */if(Date.now()-(LIVE.cmtT||0)<2100)return toast('Biraz yavaş, 2 saniyede bir yorum yazabilirsin');LIVE.cmtT=Date.now();i.value='';S.api.liveComment(LIVE.room.id,{x,from:ME(),t:Date.now()}).catch(()=>{toast('Yorum gönderilemedi');if(!i.value)i.value=x})});
 return el;
}
function liveHead(owner){const sh=LIVE.shell;if(!sh)return;sh.querySelector('#live-who').innerHTML=av(owner,32,'no')+`<b>${esc(handle(owner))}</b>`;sh.querySelector('#live-title').textContent=LIVE.room?.title||'';sh.classList.toggle('host',LIVE.mode==='host')}
function liveVideo(stream,muted){const sh=LIVE.shell,v=sh?.querySelector('#live-video');if(!v)return;if(v.srcObject!==stream)v.srcObject=stream;
 if(muted){v.muted=true;v.play?.().catch(()=>{})}
 else{v.muted=false;v.play?.().catch(()=>{/* iOS: sesli otomatik oynatma engellendi → sessiz oynat, dokununca sesi aç */v.muted=true;v.play().catch(()=>{});const b=sh.querySelector('#live-unmute');if(b)b.hidden=false})}
 sh.querySelector('#live-placeholder')?.classList.toggle('off',!!stream)}
function liveStatus(t){const p=LIVE.shell?.querySelector('#live-placeholder');if(!p)return;p.classList.remove('off');p.querySelector('span').textContent=t}
function liveFloatHeart(){const box=LIVE.shell?.querySelector('#live-hearts');if(!box)return;const h=document.createElement('i');h.textContent=['❤️','💖','💗','💜'][Math.floor(Math.random()*4)];h.style.setProperty('--dx',(Math.random()*60-30)+'px');box.appendChild(h);setTimeout(()=>h.remove(),2200)}
function liveComments(id){
 LIVE.unsubs.push(S.api.liveWatchComments(id,l=>{if(LIVE.room?.id!==id)return;LIVE.comments=(l||[]).filter(c=>!hidden(c.from)).slice(-40);const b=LIVE.shell?.querySelector('#live-comments');if(b){b.innerHTML=LIVE.comments.map(c=>`<p>${av(c.from,24,'no')}<span><b>${liveText(handle(c.from))}</b> ${liveText(c.x)}</span></p>`).join('');b.scrollTop=b.scrollHeight}}));
}

/* ---------- bağlantı yardımcıları ---------- */
/* ICE adaylarını oturuma göre süz, uzak tanım gelene kadar kuyrukta tut */
function liveIceSink(p){p.iceQ=[];p.iceSeen=new Set();p.rd=false;
 p.flush=()=>{p.rd=true;p.iceQ.splice(0).forEach(c=>p.pc.addIceCandidate(c).catch(()=>{}))};
 return l=>{const mine=(l||[]).filter(c=>c.s===p.s);for(const c of mine){const k=c.candidate+'|'+c.sdpMid+'|'+c.sdpMLineIndex;if(p.iceSeen.has(k))continue;p.iceSeen.add(k);const {s,...ci}=c;if(p.rd)p.pc.addIceCandidate(ci).catch(()=>{});else p.iceQ.push(ci)}}}
function liveDrop(uid){const p=LIVE.pcs.get(uid);if(!p)return;clearTimeout(p.retry);p.unsubs.forEach(f=>{try{f?.()}catch(_){}});try{p.pc.close()}catch(_){}LIVE.pcs.delete(uid)}
function liveCleanup(){
 clearInterval(LIVE.hbT);LIVE.hbT=0;
 LIVE.unsubs.splice(0).forEach(f=>{try{f?.()}catch(_){}});
 [...LIVE.pcs.keys()].forEach(liveDrop);
 LIVE.local?.getTracks().forEach(t=>{try{t.stop()}catch(_){}});LIVE.local=null;
 const sh=LIVE.shell;if(sh){sh.classList.add('out');setTimeout(()=>sh.remove(),220)}LIVE.shell=null;
 if(!document.querySelector('.sheet:not(.out),.camwrap,.story'))document.body.classList.remove('noscroll');
 LIVE.room=null;LIVE.mode=null;LIVE.comments=[];LIVE.viewers=[];
}
async function liveEnd(){
 const r=LIVE.room,host=LIVE.mode==='host';if(!r)return liveCleanup();
 /* yazmayı bekleme: çevrimdışıyken Firestore sözü hiç çözülmez, pencere kapanmaz */
 if(host)S.api.liveUpdate(r.id,{state:'ended',endedAt:Date.now()}).catch(()=>{});
 else S.api.liveLeave(r.id,ME()).catch(()=>{});
 liveCleanup();if(host)toast('Canlı yayın bitti')}
function liveClosePrompt(){if(LIVE.mode==='host')return confirmSheet('Canlı yayın bitirilsin mi?','Yayını izleyen herkesin bağlantısı kesilecek.','Yayını bitir',liveEnd);liveEnd()}

/* ---------- yayıncı ---------- */
function liveStart(){
 if(LIVE.room)return toast('Zaten bir canlı yayındasın');if(!liveNeedApi())return;
 if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)return toast('Bu cihaz canlı yayını desteklemiyor');
 const s=sheet('Canlı yayın',`<label class="live-tl">Başlık<input id="live-tin" maxlength="80" value="Canlı yayındayım" enterkeyhint="go"></label><p class="hint">Takipçilerin akışın en üstünde ve profilinde canlı yayınını görür. Aynı anda en fazla ${LIVE_CFG.max} kişi izleyebilir.</p><button class="btn pri big" data-live-go>Yayını başlat</button>`);
 const go=()=>{const t=(s.querySelector('#live-tin').value||'').trim()||'Canlı yayındayım';close(s);liveBegin(t)};
 s.querySelector('[data-live-go]').addEventListener('click',go);s.querySelector('#live-tin').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
}
async function liveBegin(title){
 if(LIVE.room)return;title=String(title).slice(0,80);LIVE.mode='host';
 const sh=liveShell();sh.classList.add('host');liveStatus('Kamera açılıyor…');
 try{
  const ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:{facingMode:'user',width:{ideal:720},height:{ideal:1280},frameRate:{ideal:24,max:30}}});
  if(LIVE.mode!=='host'||!LIVE.shell){ms.getTracks().forEach(t=>t.stop());return}
  LIVE.local=ms;liveVideo(ms,true);
  const now=Date.now(),id=await S.api.liveCreate({owner:ME(),title,state:'live',visibility:'public',createdAt:now,hb:now});
  if(!id)throw new Error('Yayın odası oluşturulamadı');
  if(LIVE.mode!=='host'||!LIVE.shell){S.api.liveUpdate(id,{state:'ended',endedAt:Date.now()}).catch(()=>{});return}
  LIVE.room={id,title,owner:ME()};liveHead(ME());liveComments(id);
  LIVE.hbT=setInterval(()=>{if(LIVE.room?.id===id)S.api.liveUpdate(id,{hb:Date.now()}).catch(()=>{})},LIVE_CFG.hb);
  LIVE.unsubs.push(S.api.liveWatchViewers(id,list=>{
   if(LIVE.room?.id!==id||LIVE.mode!=='host')return;
   const viewers=(list||[]).filter(x=>x.uid!==ME()&&x.state==='joined'&&Date.now()-(x.lastSeen||x.joinedAt||0)<LIVE_CFG.stale&&!hidden(x.uid)).sort((a,b)=>(a.joinedAt||0)-(b.joinedAt||0)).slice(0,LIVE_CFG.max);LIVE.viewers=viewers;
   const cnt=sh.querySelector('#live-count em');if(cnt)cnt.textContent=viewers.length;
   /* yeni izleyici ya da yeniden katılan izleyici (joinedAt değişti) → yeni oturum */
   viewers.forEach(v=>{const p=LIVE.pcs.get(v.uid);if(!p||p.j!==v.joinedAt){liveDrop(v.uid);liveHostConnect(v,id).catch(e=>console.warn('live peer',e))}});
   [...LIVE.pcs.keys()].filter(u=>!viewers.some(v=>v.uid===u)).forEach(liveDrop);
  }));
  if(S.api.liveWatchHearts){let first=true;LIVE.unsubs.push(S.api.liveWatchHearts(id,l=>{(l||[]).forEach(h=>{if(LIVE.heartsSeen[h.id]!==h.t){const fresh=!first;LIVE.heartsSeen[h.id]=h.t;if(fresh)liveFloatHeart()}});first=false}))}
  haptic(15);toast('Canlı yayındasın');
 }catch(e){console.warn('live start',e);if(LIVE.room)S.api.liveUpdate(LIVE.room.id,{state:'ended',endedAt:Date.now()}).catch(()=>{});liveCleanup();toast(e?.name==='NotAllowedError'?'Kamera ve mikrofon izni vermelisin':'Canlı yayın başlatılamadı')}
}
async function liveHostConnect(v,id){
 const uid=v.uid;if(LIVE.pcs.has(uid)||LIVE.pcs.size>=LIVE_CFG.max||LIVE.mode!=='host'||!LIVE.local)return;
 const pc=new RTCPeerConnection(LIVE_CFG.ice),p={pc,unsubs:[],s:liveSid(),j:v.joinedAt};LIVE.pcs.set(uid,p);
 LIVE.local.getTracks().forEach(t=>pc.addTrack(t,LIVE.local));
 pc.onicecandidate=e=>{if(e.candidate&&LIVE.pcs.get(uid)===p)S.api.liveIce(id,uid,'host',{...e.candidate.toJSON(),s:p.s}).catch(()=>{})};
 pc.onconnectionstatechange=()=>{if(LIVE.pcs.get(uid)!==p)return;const st=pc.connectionState;
  /* kopan izleyiciye 2 sn sonra yeni oturumla yeniden bağlan (hâlâ izliyorsa) */
  if(st==='failed'||(st==='disconnected')){clearTimeout(p.retry);p.retry=setTimeout(()=>{if(LIVE.pcs.get(uid)!==p||['connected','connecting'].includes(pc.connectionState))return;liveDrop(uid);const w=LIVE.viewers.find(x=>x.uid===uid);if(w&&LIVE.room?.id===id)liveHostConnect(w,id).catch(()=>{})},st==='failed'?1500:6000)}};
 const sink=liveIceSink(p);
 p.unsubs.push(S.api.liveWatchSignal(id,uid,async d=>{const a=d?.answer;if(!a||a.s!==p.s||p.answerSet||LIVE.pcs.get(uid)!==p)return;p.answerSet=true;try{await pc.setRemoteDescription({type:a.type,sdp:a.sdp});p.flush()}catch(e){console.warn('live answer',e)}}));
 p.unsubs.push(S.api.liveWatchIce(id,uid,'viewer',sink));
 const offer=await pc.createOffer();await pc.setLocalDescription(offer);
 if(LIVE.pcs.get(uid)!==p)return;
 await S.api.liveSignal(id,uid,{offer:{type:offer.type,sdp:offer.sdp,s:p.s}},true);
}

/* ---------- izleyici ---------- */
async function liveJoin(id){
 if(LIVE.room)return toast('Önce açık olan canlı yayından çık');if(!liveNeedApi())return;
 if(!window.RTCPeerConnection)return toast('Bu cihaz canlı yayını desteklemiyor');
 LIVE.mode='viewer';const sh=liveShell();liveStatus('Canlı yayına bağlanılıyor…');
 try{
  const room=await new Promise((resolve,reject)=>{let done=false,off=null;const fin=(f,x)=>{if(done)return;done=true;clearTimeout(timer);try{off?.()}catch(_){}f(x)};const timer=setTimeout(()=>fin(reject,new Error('Yayın bulunamadı')),8000);off=S.api.liveWatch(id,d=>{if(d)fin(resolve,d)});if(done)try{off?.()}catch(_){}});
  if(LIVE.mode!=='viewer'||!LIVE.shell||LIVE.room)return;
  if(!liveFresh(room)||room.owner===ME()){liveCleanup();return toast('Bu canlı yayın sona erdi')}
  if(hidden(room.owner)){liveCleanup();return toast('Bu canlı yayını izleyemezsin')}
  LIVE.room={id,title:room.title||'Canlı yayın',owner:room.owner};liveHead(room.owner);liveComments(id);
  /* sunucu yayını bitirince ya da yayıncının nabzı kesilince kapan */
  let hbV=room.hb,hbAt=Date.now();const over=()=>{if(LIVE.room?.id!==id)return;toast('Canlı yayın sona erdi');liveEnd()};
  LIVE.unsubs.push(S.api.liveWatch(id,d=>{if(LIVE.room?.id!==id)return;if(!d||d.state!=='live')return over();if(d.hb!==hbV){hbV=d.hb;hbAt=Date.now()}}));
  const stale=setInterval(()=>{if(Date.now()-hbAt>LIVE_CFG.stale)over()},10000);LIVE.unsubs.push(()=>clearInterval(stale));
  LIVE.unsubs.push(S.api.liveWatchSignal(id,ME(),async d=>{const o=d?.offer;if(!o||LIVE.room?.id!==id)return;const cur0=LIVE.pcs.get(room.owner);if(cur0&&cur0.s===o.s)return;liveViewerSession(id,room.owner,o)}));
  await S.api.liveJoin(id);
  LIVE.unsubs.push(()=>S.api.liveLeave(id,ME()).catch(()=>{}));
  /* izleyici nabzı: uygulaması öldürülen izleyici 60 sn sonra yayıncının listesinden (ve 8 kişilik kotadan) düşer */
  const vhb=setInterval(()=>{if(LIVE.room?.id===id)S.api.liveSeen?.(id).catch(()=>{})},LIVE_CFG.hb);LIVE.unsubs.push(()=>clearInterval(vhb));
  setTimeout(()=>{if(LIVE.room?.id===id&&!LIVE.pcs.get(room.owner)?.live)liveStatus('Yayıncıya bağlanılamıyor… Yayın dolu olabilir (en fazla '+LIVE_CFG.max+' kişi) ya da ağın izin vermiyor')},20000);
 }catch(e){console.warn('live join',e);liveCleanup();toast('Canlı yayına katılınamadı')}
}
async function liveViewerSession(id,owner,o){
 liveDrop(owner);
 const pc=new RTCPeerConnection(LIVE_CFG.ice),p={pc,unsubs:[],s:o.s};LIVE.pcs.set(owner,p);
 const remote=new MediaStream();
 pc.ontrack=e=>{(e.streams[0]?.getTracks()||[e.track]).forEach(t=>{if(!remote.getTracks().includes(t))remote.addTrack(t)});if(LIVE.pcs.get(owner)===p)liveVideo(remote,false)};
 pc.onconnectionstatechange=()=>{if(LIVE.pcs.get(owner)!==p)return;const st=pc.connectionState;if(st==='connected'){p.live=true;LIVE.shell?.querySelector('#live-placeholder')?.classList.add('off')}if(st==='disconnected'||st==='failed')liveStatus('Bağlantı koptu, yeniden bağlanılıyor…')};
 pc.onicecandidate=e=>{if(e.candidate&&LIVE.pcs.get(owner)===p)S.api.liveIce(id,ME(),'viewer',{...e.candidate.toJSON(),s:p.s}).catch(()=>{})};
 const sink=liveIceSink(p);p.unsubs.push(S.api.liveWatchIce(id,ME(),'host',sink));
 try{await pc.setRemoteDescription({type:o.type,sdp:o.sdp});p.flush();const a=await pc.createAnswer();await pc.setLocalDescription(a);if(LIVE.pcs.get(owner)!==p)return;await S.api.liveSignal(id,ME(),{answer:{type:a.type,sdp:a.sdp,s:p.s}})}
 catch(e){console.warn('live answer',e);liveStatus('Yayın bağlantısı kurulamadı')}
}

/* ---------- kalp, keşif ---------- */
let liveHeartT=0;
async function liveHeart(){if(!LIVE.room)return;liveFloatHeart();haptic();const n=Date.now();if(LIVE.mode==='host'||n-liveHeartT<900)return;liveHeartT=n;S.api.liveHeart(LIVE.room.id).catch(()=>{})}
function liveWatchDirectory(){if(!liveApi()||!ME()||(LIVE.directoryUnsub&&LIVE.dirAu===S.au))return;try{LIVE.directoryUnsub?.()}catch(_){}LIVE.dirAu=S.au;LIVE.directory=[];LIVE.directoryUnsub=S.api.liveList(list=>{const prev=LIVE.directory.map(x=>x.id).join();LIVE.directory=(list||[]).filter(x=>liveFresh(x)&&x.owner!==ME()&&!hidden(x.owner)&&canSee(x.owner));if(prev!==LIVE.directory.map(x=>x.id).join()&&['home','user'].includes(cur?.v))draw(true)})}
function liveRoomFor(uid){if(!liveApi())return null;liveWatchDirectory();return LIVE.directory.find(x=>x.owner===uid&&liveFresh(x))||null}
/* akışın en üstünde canlı yayın şeridi (takip ettiklerin önce) */
function liveStrip(){if(!liveApi()||!ME())return'';liveWatchDirectory();const l=LIVE.directory.filter(liveFresh).sort((a,b)=>(isFol(b.owner)?1:0)-(isFol(a.owner)?1:0));if(!l.length)return'';
 return `<div class="live-strip">${l.slice(0,12).map(r=>`<button class="live-chip" data-live-view="${esc(r.id)}"><span class="live-ring">${av(r.owner,56,'no')}<b>CANLI</b></span><small>${esc(handle(r.owner))}</small></button>`).join('')}</div>`}
document.addEventListener('click',e=>{const a=e.target.closest('[data-live-start]');if(a){e.preventDefault();e.stopPropagation();liveStart();return}const b=e.target.closest('[data-live-view]');if(b){e.preventDefault();e.stopPropagation();liveJoin(b.dataset.liveView)}},true);
window.addEventListener('pagehide',()=>{const r=LIVE.room;if(r){if(LIVE.mode==='host')S.api?.liveUpdate?.(r.id,{state:'ended',endedAt:Date.now()}).catch(()=>{});else S.api?.liveLeave?.(r.id,ME()).catch(()=>{})}liveCleanup();try{LIVE.directoryUnsub?.()}catch(_){}LIVE.directoryUnsub=null;LIVE.dirAu=null;LIVE.directory=[]});

/* KARE offline cache — user-scoped IndexedDB snapshots */
const KOFF_DB='kare-offline-v1';
let KOFF_OPEN=null;const KOFF_MSGS=new Map();let KOFF_READY=false;
function kareOfflineDB(){if(KOFF_OPEN)return KOFF_OPEN;KOFF_OPEN=new Promise((resolve,reject)=>{const r=indexedDB.open(KOFF_DB,1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('snap'))d.createObjectStore('snap',{keyPath:'id'});if(!d.objectStoreNames.contains('msgs'))d.createObjectStore('msgs',{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});return KOFF_OPEN}
async function kareOfflinePut(store,id,data){const uid=ME();if(!uid)return;const db=await kareOfflineDB();if(ME()!==uid)return;return new Promise((resolve,reject)=>{const t=db.transaction(store,'readwrite');t.objectStore(store).put({id,uid,t:Date.now(),data});t.oncomplete=resolve;t.onerror=()=>reject(t.error)})}
async function kareOfflineRead(store,id){const uid=ME();if(!uid)return null;const db=await kareOfflineDB();if(ME()!==uid)return null;return new Promise((resolve,reject)=>{const r=db.transaction(store,'readonly').objectStore(store).get(id);r.onsuccess=()=>resolve(ME()===uid&&r.result?.uid===uid?r.result.data:null);r.onerror=()=>reject(r.error)})}
function kareOfflineSafe(value){try{return JSON.parse(JSON.stringify(value))}catch(_){return null}}
function kareOfflineSave(key,value){if(!ME()||!value)return;const data=kareOfflineSafe(value);if(data===null)return;kareOfflinePut('snap',ME()+':'+key,data).catch(e=>console.warn('KARE offline cache:',e))}
function kareOfflineSaveMessages(cid,messages){if(!ME()||!cid||!Array.isArray(messages))return;const data=kareOfflineSafe(messages.filter(m=>!m.vm&&!m.vo).slice(-50));if(!data)return;KOFF_MSGS.set(cid,data);kareOfflinePut('msgs',ME()+':'+cid,data).catch(e=>console.warn('KARE message cache:',e))}
function kareOfflineMessages(cid){return KOFF_MSGS.get(cid)||[]}
function kareOfflineSearch(query){const q=fold(query);if(q.length<2)return[];const out=[];for(const [cid,items] of KOFF_MSGS){const c=S.chats.find(x=>x.id===cid);if(!c)continue;const hid=c.hid?.[ME()]||0;const ci=chatInfo(cid);if(!ci.g&&hidden(ci.other))continue;for(const m of items){if(m.k!=='t'||!m.x||m.vm||m.vo||m.t<=hid||hidden(m.from)||hiddenWord(m.x))continue;if(fold(m.x).includes(q)){out.push({cid,msg:m,name:ci.g?(ci.name||'Grup'):(U(ci.other).n||handle(ci.other))});if(out.length>=40)return out}}}return out.sort((a,b)=>(b.msg.t||0)-(a.msg.t||0)).slice(0,40)}
function kareOfflineBanner(){let b=document.getElementById('kare-offline-banner');if(!b){b=document.createElement('div');b.id='kare-offline-banner';b.setAttribute('role','status');b.setAttribute('aria-live','polite');document.body.appendChild(b)}const off=!navigator.onLine;b.textContent=off?'Çevrimdışısın · kayıtlı içerikler gösteriliyor':'Bağlantı yeniden kuruldu';const was=b.dataset.wasOff==='1';b.dataset.wasOff=off?'1':'0';b.classList.toggle('show',off||was);if(!off&&was){setTimeout(()=>{b.dataset.justOnline='0';b.classList.remove('show')},2200)}}
async function kareOfflineInit(){if(!ME())return;KOFF_MSGS.clear();if(!window.__koffL){window.__koffL=1;window.addEventListener('online',()=>{kareOfflineBanner();setTimeout(()=>{S.outbox?.filter(x=>x.failed&&!x.pending).forEach(x=>{let b=document.querySelector('[data-retry="'+CSS.escape(x.id)+'"]');const tmp=!b;if(tmp){b=document.createElement('button');b.hidden=true;b.dataset.retry=x.id;document.body.append(b)}b.click();if(tmp)b.remove()})},500)});window.addEventListener('offline',kareOfflineBanner)}kareOfflineBanner();try{const uid=ME();const feed=await kareOfflineRead('snap',uid+':feed');const chats=await kareOfflineRead('snap',uid+':chats');const users=await kareOfflineRead('snap',uid+':users');if(ME()!==uid)return;if(!S.posts.length&&Array.isArray(feed)){S.posts=feed;S.postsReady=true}if(!S.chats.length&&Array.isArray(chats))S.chats=chats;if(users&&typeof users==='object'){usersPut(Object.entries(users).filter(([k])=>!USERS_RAW[k]).map(([k,v])=>({...v,id:k})));S.me=USERS_RAW[uid]||S.me}const db=await kareOfflineDB();const rows=await new Promise((resolve,reject)=>{const r=db.transaction('msgs','readonly').objectStore('msgs').getAll();r.onsuccess=()=>resolve(r.result||[]);r.onerror=()=>reject(r.error)});if(ME()!==uid)return;rows.filter(x=>x.uid===uid).forEach(x=>KOFF_MSGS.set(x.id.slice(uid.length+1),x.data||[]));KOFF_READY=true;if(feed||chats)draw(true,1)}catch(e){console.warn('KARE offline restore:',e)}}
/* her anlık görüntüde değil, en fazla 4 sn'de bir kaydet (yazıyor… güncellemeleri sık gelir) */
let KOFF_T=0;function kareOfflinePersist(){if(!ME()||KOFF_T)return;KOFF_T=setTimeout(()=>{KOFF_T=0;kareOfflinePersistNow()},4000)}
function kareOfflinePersistNow(){if(!ME())return;kareOfflineSave('feed',(S.posts||[]).slice(0,150));kareOfflineSave('chats',(S.chats||[]).slice(0,100));const ids=new Set([...(S.chats||[]).flatMap(c=>c.m||[]),...(S.posts||[]).map(p=>p.u)]);const users={};[...ids].slice(0,250).forEach(id=>{const u=S.users[id];if(u)users[id]={h:u.h||'',n:u.n||'',av:u.av||'',priv:!!u.priv,fol:Array.isArray(u.fol)?u.fol.slice(0,500):[],ok:Array.isArray(u.ok)?u.ok.slice(0,500):[],as:u.as!==false}});if(S.me)users[ME()]=S.me;kareOfflineSave('users',users)}
if(!window.__KARE_OFFLINE_STYLE){window.__KARE_OFFLINE_STYLE=1;const st=document.createElement('style');st.textContent='#kare-offline-banner{position:fixed;z-index:1000;top:calc(env(safe-area-inset-top) + 4px);left:50%;transform:translate(-50%,-150%);padding:7px 14px;border-radius:30px;background:#24242a;color:white;font:600 12px/1.3 -apple-system,system-ui;box-shadow:0 4px 16px #0003;transition:transform .22s;pointer-events:none;white-space:nowrap}#kare-offline-banner.show{transform:translate(-50%,0)}.koff-result{display:flex;width:100%;gap:10px;text-align:left;padding:11px 14px;border-bottom:1px solid var(--line);align-items:center}.koff-result .tx{flex:1;min-width:0}.koff-result b,.koff-result small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.koff-result small{color:var(--mute);margin-top:3px}.koff-hit{background:color-mix(in srgb,var(--blue) 12%,transparent);border-radius:12px;animation:koffflash 1.5s}@keyframes koffflash{0%,100%{background:transparent}25%{background:color-mix(in srgb,var(--blue) 24%,transparent)}}';document.head.appendChild(st)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-koff-msg]');if(!b)return;e.preventDefault();const cid=b.dataset.koffMsg,id=b.dataset.msgid;go('chat',cid);const seek=()=>{if(cur.v!=='chat'||cur.a!==cid)return;const nodes=[...document.querySelectorAll('.chat [data-mid]')];const hit=nodes.find(n=>n.dataset.mid===id);if(hit){hit.scrollIntoView({block:'center',behavior:'smooth'});hit.classList.add('koff-hit');setTimeout(()=>hit.classList.remove('koff-hit'),1700)}};setTimeout(seek,450);setTimeout(seek,1100);setTimeout(seek,1900)});

/* ---------- Çok klipli Klipler düzenleyici (GPT) ----------
   Klipleri cihazda canvas + MediaRecorder ile tek videoya dönüştürür.
   Kaynak dosyalar değişmeden kalır; her video için ayrı başlangıç/bitiş noktası tutulur.
   iOS'ta MP4 desteklenmiyorsa tarayıcının desteklediği WebM türüne düşer. */
const MC_MAX_CLIPS=8,MC_MAX_TOTAL=90,MC_IMAGE_SECONDS=3,MC_FPS=30;
function mcFmt(n){return (Math.floor(n/60))+':'+(n%60).toFixed(1).padStart(4,'0')}
function mcIsVideo(f){return /^video\//i.test(f.type||'')||/\.(mp4|mov|m4v|webm|3gp)$/i.test(f.name||'')}
function mcLoadClip(f){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(f),v=mcIsVideo(f),c={f,url,isV:v,s:0,e:MC_IMAGE_SECONDS,d:MC_IMAGE_SECONDS,speed:1,asset:null};let settled=false,mediaEl=null,imageEl=null;
 const finish=error=>{if(settled)return;settled=true;clearTimeout(timer);if(error){if(mediaEl){try{mediaEl.pause();mediaEl.removeAttribute('src');mediaEl.load()}catch(_){}}if(imageEl)imageEl.src='';URL.revokeObjectURL(url);reject(error)}else resolve(c)};
 const timer=setTimeout(()=>finish(new Error('Dosya zamanında açılamadı: '+(f.name||'medya'))),15000);
 if(v){const el=mediaEl=document.createElement('video');el.preload='metadata';el.muted=true;el.playsInline=true;el.setAttribute('playsinline','');el.addEventListener('loadedmetadata',()=>{if(!isFinite(el.duration)||el.duration<=0)return finish(new Error('Video süresi okunamadı: '+f.name));c.asset=el;c.d=el.duration;c.e=Math.min(el.duration,30);finish()},{once:true});el.addEventListener('error',()=>finish(new Error('Video açılamadı: '+f.name)),{once:true});el.src=url;
 }else{const im=imageEl=new Image();im.onload=()=>{c.asset=im;finish()};im.onerror=()=>finish(new Error('Fotoğraf açılamadı: '+f.name));im.src=url}
 })}
function mcReleaseClip(c){if(!c)return;try{if(c.isV&&c.asset){c.asset.pause();c.asset.playbackRate=1;c.asset.removeAttribute('src');c.asset.load()}else if(c.asset)c.asset.src=''}catch(_){}try{if(c.url)URL.revokeObjectURL(c.url)}catch(_){}c.asset=null;c.f=null;c.url=''}
function mcTotal(clips){return clips.reduce((n,c)=>n+Math.max(0,c.e-c.s)/(c.isV?Math.max(.5,Math.min(2,Number(c.speed)||1)):1),0)}
function mcSeek(video,time,timeout=1800){return new Promise(resolve=>{if(Math.abs((video.currentTime||0)-time)<.04)return resolve(true);let settled=false,timer;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);video.removeEventListener('seeked',onSeek);video.removeEventListener('error',onError);resolve(ok)};const onSeek=()=>done(true),onError=()=>done(false);video.addEventListener('seeked',onSeek,{once:true});video.addEventListener('error',onError,{once:true});timer=setTimeout(()=>done(false),timeout);try{video.currentTime=time}catch(_){done(false)}})}
function mcFit(ctx,src,W,H){const sw=src.videoWidth||src.naturalWidth||src.width,sh=src.videoHeight||src.naturalHeight||src.height;if(!sw||!sh)return;const k=Math.max(W/sw,H/sh),w=sw*k,h=sh*k;ctx.drawImage(src,(W-w)/2,(H-h)/2,w,h)}
function mcMime(){const a=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];return a.find(x=>window.MediaRecorder?.isTypeSupported?.(x))||''}
function mcDrawText(ctx,text,W,H,position='bottom'){const lines=String(text||'').trim().split('\n').slice(0,3);if(!lines.length||!lines[0])return;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 42px -apple-system,BlinkMacSystemFont,Arial';const lineH=52,anchor=position==='top'?H*.18:position==='center'?H*.5:H*.78,y=anchor-(lines.length-1)*lineH/2;lines.forEach((line,i)=>{const t=line.slice(0,70);ctx.lineWidth=7;ctx.strokeStyle='rgba(0,0,0,.68)';ctx.strokeText(t,W/2,y+i*lineH,W-60);ctx.fillStyle='#fff';ctx.fillText(t,W/2,y+i*lineH,W-60)});ctx.restore()}
/* kliplerin kendi sesi: videolar hoparlöre değil, yalnızca kayda gider (Web Audio). Desteklenmezse sessiz devam eder. */
function mcAudio(clips,stream){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;const ctx=clips._ac||(clips._ac=new AC()),dest=ctx.createMediaStreamDestination();
 clips.forEach(c=>{if(!c.isV||!c.asset)return;try{if(!c.asset._mcSrc){c.asset._mcSrc=ctx.createMediaElementSource(c.asset)}c.asset._mcSrc.connect(dest);c.asset.muted=false;c.asset.volume=1}catch(e){console.warn('KARE multi-clip audio:',e)}});
 ctx.resume?.().catch(()=>{});dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));return{close(){clips.forEach(c=>{try{c.asset?._mcSrc?.disconnect()}catch(_){}});dest.stream.getTracks().forEach(t=>t.stop())}}}catch(e){console.warn('KARE multi-clip audio:',e);return null}}
async function mcRender(clips,canvas,text,textPosition,transition,onProgress,isCancelled){
 const W=720,H=1280,ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('Bu cihazda video tuvali açılamadı.');canvas.width=W;canvas.height=H;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
 if(!window.MediaRecorder||typeof canvas.captureStream!=='function')throw new Error('Bu tarayıcı video oluşturmayı desteklemiyor.');const stream=canvas.captureStream(MC_FPS);if(!stream||!stream.getVideoTracks?.().length){stream?.getTracks?.().forEach(t=>t.stop());throw new Error('Bu tarayıcı video akışı oluşturamadı.');}const mime=mcMime(),AU=mcAudio(clips,stream);
 let rec;try{rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:5000000}:{videoBitsPerSecond:5000000})}catch(e){AU?.close();stream.getTracks().forEach(t=>t.stop());throw new Error('Bu cihazda video kaydı başlatılamadı.')}
 const chunks=[];rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
 let recError=null,stopTimer=null;const stopped=new Promise((resolve,reject)=>{rec.onstop=()=>{clearTimeout(stopTimer);resolve()};rec.onerror=e=>{recError=new Error(e?.error?.message||'Video kaydı sırasında hata oluştu');try{if(rec.state!=='inactive')rec.stop()}catch(_){}stopTimer=setTimeout(()=>reject(recError),5000)}});
 const total=mcTotal(clips),fade=(transition==='fade'||transition==='cross')?.35:0,cross=transition==='cross';let done=0,raf=0;
 const drawLayer=(src,alpha=1)=>{ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,alpha));mcFit(ctx,src,W,H);ctx.restore()};const draw=(src,alpha=1)=>{ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);drawLayer(src,alpha);mcDrawText(ctx,text,W,H,textPosition)};const crossDraw=(a,b,p)=>{ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);drawLayer(a,1-p);drawLayer(b,p);mcDrawText(ctx,text,W,H,textPosition)};
 const waitFrame=()=>new Promise(resolve=>{let settled=false,timer;const done=()=>{if(settled)return;settled=true;clearTimeout(timer);document.removeEventListener('visibilitychange',onVisibility);resolve()};const onVisibility=()=>{if(document.hidden)done()};document.addEventListener('visibilitychange',onVisibility);raf=requestAnimationFrame(done);timer=setTimeout(done,1000)});
 try{rec.start(500);
  for(let i=0;i<clips.length;i++){
   if(document.hidden)throw new Error('Video hazırlanırken uygulama arka plana geçti. KARE’yi açık tutup yeniden dene.');if(isCancelled()||recError)break;const c=clips[i],speed=c.isV?Math.max(.5,Math.min(2,Number(c.speed)||1)):1,duration=(c.e-c.s)/speed,asset=c.asset,next=clips[i+1];if(cross&&next?.isV){next.asset.pause();const nextReady=await mcSeek(next.asset,next.s,1800);if(!nextReady)throw new Error('Sonraki klip hazırlanamadı: '+(next.f?.name||'video'));}
   if(c.isV){const v=asset;v.pause();try{v.playbackRate=speed}catch(_){}const seekReady=await mcSeek(v,c.s,1800);if(!seekReady)throw new Error('Video konumlandırılamadı: '+(c.f?.name||'klip'));
    if(isCancelled()||recError)break;try{await v.play()}catch(_){throw new Error('Video oynatılamadı: '+(c.f?.name||'klip')+'. Dosyayı yeniden seçmeyi dene.')}
    const start=performance.now();let lastMediaTime=v.currentTime,lastAdvance=start;while(!isCancelled()&&!recError&&!document.hidden&&v.currentTime<c.e-.025&&(performance.now()-start)<(duration+3)*1000){
     const now=performance.now();if(v.currentTime>lastMediaTime+.02){lastMediaTime=v.currentTime;lastAdvance=now}else if(now-lastAdvance>4500)throw new Error('Video oynatımı durdu: '+(c.f?.name||'klip')+'. Yeniden seçip dene.');const t=Math.max(0,Math.min(duration,(v.currentTime-c.s)/speed));let alpha=1;if(fade&&!cross&&t<fade)alpha=t/fade;if(fade&&!cross&&duration-t<fade)alpha=Math.min(alpha,(duration-t)/fade);if(cross&&next&&t>duration-fade)crossDraw(v,next.asset,Math.min(1,(t-(duration-fade))/fade));else draw(v,alpha);onProgress((done+t)/total);await waitFrame()
    }v.pause();draw(v,1)
   }else{const start=performance.now();while(!isCancelled()&&!recError&&!document.hidden&&(performance.now()-start)<duration*1000){const t=(performance.now()-start)/1000;let alpha=1;if(fade&&!cross&&t<fade)alpha=t/fade;if(fade&&!cross&&duration-t<fade)alpha=Math.min(alpha,(duration-t)/fade);if(cross&&next&&t>duration-fade)crossDraw(asset,next.asset,Math.min(1,(t-(duration-fade))/fade));else draw(asset,alpha);onProgress((done+t)/total);await waitFrame()}}
   done+=duration;onProgress(done/total)
  }
  if(recError){if(rec.state!=='inactive')try{rec.stop()}catch(_){};await stopped;throw recError}
  if(isCancelled()){if(rec.state!=='inactive')try{rec.stop()}catch(_){};await stopped;return null}
  if(document.hidden)throw new Error('Video hazırlanırken uygulama arka plana geçti. KARE’yi açık tutup yeniden dene.');draw(clips.at(-1).asset,1);await new Promise(r=>setTimeout(r,180));if(rec.state!=='inactive')rec.stop();await Promise.race([stopped,new Promise((_,reject)=>{stopTimer=setTimeout(()=>reject(new Error('Video kaydı zamanında tamamlanamadı. Yeniden dene.')),10000)})]);if(recError)throw recError;
  const type=(rec.mimeType||mime||'').split(';')[0].trim().toLowerCase();if(!type.startsWith('video/'))throw new Error('Tarayıcı oluşturulan videonun biçimini doğrulayamadı.');if(!/mp4|webm/.test(type))throw new Error('Bu tarayıcının video biçimi desteklenmiyor: '+type);const blob=new Blob(chunks,{type});if(blob.size<5000)throw new Error('Oluşturulan video boş. Klipleri yeniden seçip dene.');return{blob,type}
 }finally{clearTimeout(stopTimer);cancelAnimationFrame(raf);clips.forEach(c=>{if(c.isV&&c.asset){c.asset.pause();c.asset.playbackRate=1;c.asset.muted=true}});stream.getTracks().forEach(t=>t.stop());AU?.close()}
}
function mcEditorMarkup(clips){return `<div class="mc-editor">
 <div class="mc-preview"><video id="mc-preview" muted playsinline controls></video><img id="mc-image" alt="" hidden><div class="mc-text-preview bottom" id="mc-text-preview" aria-hidden="true" hidden></div><span id="mc-count">${clips.length} klip</span></div>
 <div class="mc-head"><b>Klip sırası</b><small>En fazla ${MC_MAX_CLIPS} klip · toplam ${MC_MAX_TOTAL} sn</small></div>
 <div id="mc-list"></div>
 <div class="mc-tools"><button class="btn" type="button" data-mc-add>＋ Klip ekle</button><button class="btn" type="button" data-mc-music>♫ Müzik ekle</button></div>
 <label class="mc-label">Videonun üzerine yazı <textarea id="mc-text" rows="2" maxlength="140" placeholder="Kısa bir başlık ekle…"></textarea></label>\n <label class="mc-label">Yazı konumu <select id="mc-text-position"><option value="top">Üst</option><option value="center">Orta</option><option value="bottom" selected>Alt</option></select></label>
 <label class="mc-label">Açıklama <textarea id="ncap" rows="2" maxlength="2200" placeholder="Klip açıklaması yaz… #etiket ve @kişi"></textarea><div id="nac"></div></label>
 <label class="mc-label">Klip geçişi <select id="mc-transition"><option value="cut">Kesme</option><option value="fade">Kararma</option><option value="cross">Çapraz geçiş</option></select></label>
 <div class="mc-total" id="mc-total"></div>
 <div class="prog"><i id="mc-progress"></i></div><p class="hint" id="mc-status">Kliplerini sırala, kırp ve videonu oluştur.</p>
 <div class="mc-actions"><button class="btn" type="button" data-mc-cancel>İptal</button><button class="btn pri big" type="button" data-mc-share>Videoyu oluştur</button></div>
 </div>`}
async function newReelMulti(files,mu0){
 if(!files?.length)return;files=[...files];
 files=files.filter(f=>f.type.startsWith('image/')||mcIsVideo(f));if(files.length>MC_MAX_CLIPS){toast('En fazla 8 klip seçebilirsin; ilk 8 klip kullanılacak.');files=files.slice(0,MC_MAX_CLIPS)}
 if(!files.length)return toast('Fotoğraf veya video seçmelisin.');
 if(files.some(f=>tooBig(f)))return toast('Bir dosya çok büyük (en fazla 95 MB).');
 const clips=[];for(const f of files){try{clips.push(await mcLoadClip(f))}catch(e){toast(e.message)}}
 if(!clips.length)return;
 let mu=mu0||null,cancelled=false,rendering=false,uploading=false,closed=false;
 const opts={hl:false,nc:false};
 const s=sheet('Çok klipli Klipler',mcEditorMarkup(clips));
 const pv=s.querySelector('#mc-preview'),im=s.querySelector('#mc-image'),list=s.querySelector('#mc-list'),totalEl=s.querySelector('#mc-total'),count=s.querySelector('#mc-count'),status=s.querySelector('#mc-status'),share=s.querySelector('[data-mc-share]'),progress=s.querySelector('#mc-progress');
 const cleanup=()=>{if(closed)return;closed=true;cancelled=true;if(pv){pv.pause();pv.removeAttribute('src');pv.load();pv.onloadedmetadata=null}if(im)im.removeAttribute('src');clips.forEach(mcReleaseClip);const ac=clips._ac;if(ac&&ac.state!=='closed')ac.close?.().catch(()=>{})};
 s.onclose=cleanup;
 const preview=()=>{const c=clips[active];if(!c)return;pv.pause();if(c.isV){im.hidden=true;pv.hidden=false;try{pv.playbackRate=c.speed||1}catch(_){}if(pv.src!==c.url){pv.src=c.url;pv.onloadedmetadata=()=>{try{pv.currentTime=c.s}catch(_){}try{pv.playbackRate=c.speed||1}catch(_){}pv.play().catch(()=>{})};pv.load()}else{try{pv.currentTime=c.s}catch(_){}pv.play().catch(()=>{})}}else{pv.hidden=true;im.hidden=false;im.src=c.url}};
 let active=0;pv.addEventListener('timeupdate',()=>{const c=clips[active];if(c?.isV&&pv.currentTime>=c.e-.06){try{pv.currentTime=c.s;pv.play().catch(()=>{})}catch(_){}}});
 const paint=()=>{if(closed)return;list.innerHTML=clips.map((c,i)=>`<div class="mc-row ${i===active?'on':''}" data-mc-row="${i}" draggable="true">
  <button type="button" class="mc-drag" data-mc-drag="${i}" aria-label="Sürükleyerek sırala">⋮⋮</button><button type="button" class="mc-thumb" data-mc-select="${i}">${c.isV?'<span>▶</span>':`<img src="${c.url}" alt="">`}<small>${i+1}</small></button>
  <div class="mc-detail"><b>${esc(c.f.name||('Klip '+(i+1)))}</b><small>${c.isV?'Video':'Fotoğraf'} · ${(c.e-c.s).toFixed(1)} sn${c.isV?' · '+(c.speed||1)+'x':''}</small>
   ${c.isV?`<div class="mc-range"><label>Başlangıç <input type="number" min="0" max="${c.d.toFixed(1)}" step=".1" value="${c.s.toFixed(1)}" data-mc-start="${i}"></label><label>Bitiş <input type="number" min="0" max="${c.d.toFixed(1)}" step=".1" value="${c.e.toFixed(1)}" data-mc-end="${i}"></label></div><label class="mc-speed">Hız <select data-mc-speed="${i}" aria-label="${i+1}. klip hızı"><option value="0.5" ${c.speed===.5?'selected':''}>0.5x</option><option value="1" ${c.speed===1?'selected':''}>1x</option><option value="2" ${c.speed===2?'selected':''}>2x</option></select></label>`:'<small>Fotoğraf süresi: 3 sn</small>'}
  </div><div class="mc-row-actions"><button type="button" data-mc-up="${i}" aria-label="Yukarı">↑</button><button type="button" data-mc-down="${i}" aria-label="Aşağı">↓</button><button type="button" data-mc-remove="${i}" aria-label="Kaldır">×</button></div></div>`).join('');
  count.textContent=clips.length+' klip';const t=mcTotal(clips);totalEl.textContent='Toplam süre: '+t.toFixed(1)+' / '+MC_MAX_TOTAL+' saniye';totalEl.classList.toggle('bad',t>MC_MAX_TOTAL);preview()};
 paint();bindAuto(s.querySelector('#ncap'),s.querySelector('#nac'));
 const textInput=s.querySelector('#mc-text'),textPosition=s.querySelector('#mc-text-position'),textPreview=s.querySelector('#mc-text-preview');
 const paintTextPreview=()=>{const value=textInput.value.trim();textPreview.textContent=value;textPreview.hidden=!value;textPreview.className='mc-text-preview '+textPosition.value};
 textInput.addEventListener('input',paintTextPreview);textPosition.addEventListener('change',paintTextPreview);paintTextPreview();
 s.addEventListener('click',async e=>{
  const b=e.target.closest('[data-mc-select]');if(b){active=+b.dataset.mcSelect;paint();return}
  const up=e.target.closest('[data-mc-up]'),dn=e.target.closest('[data-mc-down]'),rm=e.target.closest('[data-mc-remove]');
  if((up||dn||rm||e.target.closest('[data-mc-add]'))&&(rendering||uploading))return;if(up||dn){const i=+(up||dn).dataset[up?'mcUp':'mcDown'],j=i+(up?-1:1);if(j<0||j>=clips.length)return;[clips[i],clips[j]]=[clips[j],clips[i]];active=j;paint();return}
  if(rm){const i=+rm.dataset.mcRemove;const [x]=clips.splice(i,1);mcReleaseClip(x);if(!clips.length){close(s);return}active=Math.min(active,clips.length-1);paint();return}
  if(e.target.closest('[data-mc-add]')){const more=await pick(true,'image/*,video/*');if(closed||cancelled)return;for(const f of more){if(closed||cancelled)break;if(clips.length>=MC_MAX_CLIPS)break;if(tooBig(f)){toast('95 MB üzerindeki dosya atlandı');continue}try{const loaded=await mcLoadClip(f);if(closed||cancelled)mcReleaseClip(loaded);else clips.push(loaded)}catch(er){if(!closed)toast(er.message)}}if(closed||cancelled)return;active=clips.length-1;paint();return}
  if(e.target.closest('[data-mc-music]')){const m=await musicSheet();if(closed||cancelled)return;if(m)mu=m;return}
  if(e.target.closest('[data-mc-cancel]')){if(rendering){cancelled=true;status.textContent='İşlem iptal ediliyor…';share.disabled=true}else if(uploading){status.textContent='Yükleme sürüyor; tamamlanınca kapatabilirsin.'}else close(s);return}
  if(e.target.closest('[data-mc-share]')){if(rendering||uploading)return;if(!clips.length)return toast('En az bir klip ekle');const duration=mcTotal(clips);if(duration>MC_MAX_TOTAL)return toast('Toplam video süresi 90 saniyeyi geçemez');if(duration<1)return toast('Video en az 1 saniye olmalı');
   rendering=true;cancelled=false;share.disabled=true;status.textContent='Video hazırlanıyor…';const cv=document.createElement('canvas');
   try{const out=await mcRender(clips,cv,textInput.value,textPosition.value,s.querySelector('#mc-transition').value,p=>{if(!closed)progress.style.width=Math.round(p*75)+'%'},()=>cancelled||closed);cv.width=0;cv.height=0;
    if(closed)return;
    if(!out){status.textContent='İşlem iptal edildi.';share.disabled=false;rendering=false;return}
    if(cancelled){status.textContent='İşlem iptal edildi.';share.disabled=false;rendering=false;return}
    const ext=out.type.includes('mp4')?'mp4':'webm',file=new File([out.blob],'kare-multiclip-'+Date.now()+'.'+ext,{type:out.type});
    if(tooBig(file))throw new Error('Oluşturulan video 95 MB sınırını aştı.');
    uploading=true;rendering=false;status.textContent='Video yükleniyor…';const uploaded=await upload(file,p=>{if(closed)return;progress.style.width=(75+Math.round(p*25))+'%';status.textContent='Yükleniyor %'+Math.round(p*100)});
    if(closed||cancelled)return;
    if(uploaded.type!=='video')throw new Error('Video sunucuya yüklenemedi.');
    const m=mu?await uploadMusic(mu):null;if(closed||cancelled)return;const cap=s.querySelector('#ncap')?.value.trim().slice(0,2200)||'',t=Date.now(),id=await S.api.createPost({kind:'reel',media:[{url:uploaded.url,type:'video'}],f:'',cap,loc:'',t,...visFor(t,'reel'),tags:hashtags(cap),ar:'9:16',pp:[],pu:[],alt:'',hl:opts.hl,nc:opts.nc,...(m?{mu:m}:{})});
    notifyNew(cap,id,{url:uploaded.url,type:'video'});close(s);tab(S.me.priv?'me':'reels');toast('Çok klipli Klip paylaşıldı');
   }catch(er){cv.width=0;cv.height=0;console.warn('KARE multi-clip:',er);if(!closed){err(er);share.disabled=false;rendering=false;uploading=false;status.textContent='Bir hata oluştu. Yeniden deneyebilirsin.'}}
  }
 });
 s.addEventListener('change',e=>{const speed=e.target.closest('[data-mc-speed]');if(speed){const i=+speed.dataset.mcSpeed,c=clips[i];if(!c?.isV)return;c.speed=[.5,1,2].includes(Number(speed.value))?Number(speed.value):1;active=i;paint();return}const a=e.target.closest('[data-mc-start],[data-mc-end]');if(!a)return;const i=+(a.dataset.mcStart??a.dataset.mcEnd),c=clips[i];if(!c)return;let v=Math.max(0,Math.min(c.d,Number(a.value)||0));if(a.hasAttribute('data-mc-start'))c.s=Math.min(v,c.e-1);else c.e=Math.max(v,c.s+1);if(c.e>c.d)c.e=c.d;if(c.e-c.s<1)c.s=Math.max(0,c.e-1);paint()});
 /* Drag-and-drop sıralama: masaüstünde HTML drag, dokunmatik cihazlarda yukarı/aşağı kontrolleri. */
 let dragIndex=-1,touchDrag=-1;list.addEventListener('dragstart',e=>{const r=e.target.closest('[data-mc-row]');if(!r)return;dragIndex=+r.dataset.mcRow;e.dataTransfer?.setData('text/plain',String(dragIndex))});
 list.addEventListener('dragover',e=>{if(e.target.closest('[data-mc-row]'))e.preventDefault()});
 list.addEventListener('drop',e=>{const r=e.target.closest('[data-mc-row]');if(!r||dragIndex<0)return;e.preventDefault();const to=+r.dataset.mcRow,[x]=clips.splice(dragIndex,1);clips.splice(to,0,x);active=to;dragIndex=-1;paint()});
 list.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-mc-drag]');if(!h)return;e.preventDefault();touchDrag=+h.dataset.mcDrag;try{h.setPointerCapture(e.pointerId)}catch(_){}});
 list.addEventListener('pointerup',e=>{if(touchDrag<0)return;const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-mc-row]'),to=target?+target.dataset.mcRow:touchDrag;if(to!==touchDrag){const [x]=clips.splice(touchDrag,1);clips.splice(to,0,x);active=to;paint()}touchDrag=-1});
 list.addEventListener('pointercancel',()=>{touchDrag=-1});
 if(mu){status.textContent='Müzik seçildi: '+mu.n}
}

/* ---------- Yüz takipli AR kamera efektleri (2D + gerçek 3D) ----------
   MediaPipe Face Landmarker (yüz noktaları + baş pozu + ifadeler) yalnızca bir efekt seçilince yüklenir.
   3D efektler Three.js ile ayrı bir WebGL tuvaline çizilir, sonra mevcut #carfx 2D katmanına kopyalanır:
   böylece fotoğraf/video kaydı ve remix eskisi gibi tek katmanı birleştirir.
   Baş pozu: MediaPipe'ın yüz dönüşüm matrisi (dönüş + uzaklık); konum: 2D göz noktaları. Kafa arkası
   görünmez bir elipsoidle örtülür (gözlük sapları, kulaklar kafanın arkasına gerçekten girer). */
const AR_VB=p=>new URL('vendor/'+p,document.baseURI).href;/* yüz efekti dosyaları kendi sunucumuzdan */
let AR_VISION_PROMISE=null,AR_VISION_MOD=null,AR_THREE_PROMISE=null;
async function arFxLoad(){
 if(AR_VISION_PROMISE)return AR_VISION_PROMISE;
 AR_VISION_PROMISE=(async()=>{
  const vision=await import(AR_VB('mediapipe/vision_bundle.mjs'));AR_VISION_MOD=vision;
  const files=await vision.FilesetResolver.forVisionTasks(AR_VB('mediapipe/wasm'));
  const model=AR_VB('mediapipe/face_landmarker.task');
  const opts={baseOptions:{modelAssetPath:model,delegate:'GPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true};
  try{return await vision.FaceLandmarker.createFromOptions(files,opts)}
  catch(e){console.warn('KARE AR GPU fallback:',e);opts.baseOptions.delegate='CPU';return vision.FaceLandmarker.createFromOptions(files,opts)}
 })().catch(e=>{AR_VISION_PROMISE=null;throw e});
 return AR_VISION_PROMISE
}
const arThree=()=>AR_THREE_PROMISE||(AR_THREE_PROMISE=import(AR_VB('three/three.module.min.js')).catch(e=>{AR_THREE_PROMISE=null;throw e}));

/* efekt listesi: [anahtar, ad, simge, 3D mi] */
const AR_FX_LIST=[['','Kapalı','⊘',0],['glasses','Güneş gözlüğü','🕶️',1],['crown','Taç','👑',1],['dog','Köpek','🐶',1],['cat','Kedi','🐱',1],['hearts','Aşık gözler','😍',1],['halo','Melek','😇',1],['devil','Şeytan','😈',1],['neon','Neon maske','🌈',0],['makeup','Makyaj','💄',0],['beauty','Pürüzsüz cilt','✨',0]];
const AR_IS3D=k=>!!AR_FX_LIST.find(x=>x[0]===k)?.[3];

/* yüz noktası kümeleri (MediaPipe 468 nokta) */
const AR_OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
const AR_LIP_O=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185];
const AR_LIP_I=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191];

/* ---------- 3D sahne ---------- */
function ar3dScene(T){
 const cv=document.createElement('canvas'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
 R.setPixelRatio(1);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setClearColor(0,0);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,8000);cam.position.z=4000;
 scene.add(new T.HemisphereLight(0xffffff,0x3a3340,1.25));const key=new T.DirectionalLight(0xffffff,2.2);key.position.set(.4,1,1.2);scene.add(key);const rim=new T.DirectionalLight(0xffd2b0,.9);rim.position.set(-1,.2,-.6);scene.add(rim);
 /* yansımalar için yumuşak stüdyo ortamı (metal/cam malzemeler canlı görünsün) */
 const ec=document.createElement('canvas');ec.width=512;ec.height=256;const ex=ec.getContext('2d'),g=ex.createLinearGradient(0,0,0,256);
 g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#cfd6e6');g.addColorStop(.55,'#6b5a52');g.addColorStop(1,'#1a1414');ex.fillStyle=g;ex.fillRect(0,0,512,256);
 ex.fillStyle='rgba(255,255,255,.95)';[[90,40,70],[300,30,90],[430,70,40]].forEach(([x,y,r])=>{const rg=ex.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(1,'rgba(255,255,255,0)');ex.fillStyle=rg;ex.fillRect(x-r,y-r,r*2,r*2)});
 const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;et.colorSpace=T.SRGBColorSpace;const pm=new T.PMREMGenerator(R);scene.environment=pm.fromEquirectangular(et).texture;et.dispose();pm.dispose();
 /* yüz grubu: birim = santimetre, orijin iki göz ortası; x sağ, y yukarı, z kameraya doğru */
 const face=new T.Group();scene.add(face);
 const occ=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshBasicMaterial({colorWrite:false}));occ.scale.set(7.6,10.2,9.4);occ.position.set(0,.6,-8.6);occ.renderOrder=-1;face.add(occ);
 return{T,R,cv,scene,cam,face,fx:null,key:''}
}
/* yumuşak parıltı dokusu (kıvılcım, hale) */
function arGlowTex(T,c='255,240,200'){const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${c},1)`);g.addColorStop(.25,`rgba(${c},.55)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(s);t.colorSpace=T.SRGBColorSpace;return t}
function arSparkles(T,n,box,col){const g=new T.BufferGeometry(),p=new Float32Array(n*3),ph=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*box[0];p[i*3+1]=(Math.random()-.5)*box[1];p[i*3+2]=(Math.random()-.5)*box[2];ph[i]=Math.random()*6.28}
 g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({size:1.1,map:arGlowTex(T,col),transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true,opacity:.9});const pts=new T.Points(g,m);pts.userData.ph=ph;return pts}
function arHeartShape(T,s=1){const h=new T.Shape();h.moveTo(0,-1.05*s);h.bezierCurveTo(-.15*s,-.9*s,-1.2*s,-.25*s,-1.2*s,.35*s);h.bezierCurveTo(-1.2*s,.95*s,-.45*s,1.2*s,0,.62*s);h.bezierCurveTo(.45*s,1.2*s,1.2*s,.95*s,1.2*s,.35*s);h.bezierCurveTo(1.2*s,-.25*s,.15*s,-.9*s,0,-1.05*s);return h}
function arRRect(T,w,h,r,dx=0,dy=0){const s=new T.Shape(),x=-w/2+dx,y=-h/2+dy;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}

/* her 3D efekt: kökü yüz grubuna ekler, update(dur) ile canlanır */
function ar3dBuild(S3,key){
 const T=S3.T,root=new T.Group(),add=o=>(root.add(o),o),std=o=>new T.MeshStandardMaterial(o),phy=o=>new T.MeshPhysicalMaterial(o);let upd=()=>{};
 if(key==='glasses'){
  const frameM=phy({color:0x15151a,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08}),goldM=std({color:0xd9b46a,metalness:1,roughness:.2});
  const lensM=phy({color:0x22324a,metalness:.2,roughness:.04,transparent:true,opacity:.62,clearcoat:1,envMapIntensity:2.2,side:T.DoubleSide});
  [-1,1].forEach(sx=>{const outer=arRRect(T,5.7,4.4,1.7,sx*3.25,0),inner=arRRect(T,4.85,3.55,1.35,sx*3.25,0);outer.holes.push(inner);
   const fr=add(new T.Mesh(new T.ExtrudeGeometry(outer,{depth:.45,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:24}),frameM));fr.position.z=1.0;
   const ln=add(new T.Mesh(new T.ShapeGeometry(arRRect(T,4.9,3.6,1.37,sx*3.25,0),24),lensM));ln.position.z=1.2;
   const arm=add(new T.Mesh(new T.BoxGeometry(.32,.42,10.5),frameM));arm.position.set(sx*6.05,.9,-4.1);arm.rotation.y=sx*.06;
   const hinge=add(new T.Mesh(new T.CylinderGeometry(.2,.2,.7,12),goldM));hinge.position.set(sx*5.95,.9,1.0)});
  const br=add(new T.Mesh(new T.TorusGeometry(.75,.17,10,24,Math.PI),goldM));br.position.set(0,1.1,1.35);
 }else if(key==='crown'){
  const gold=std({color:0xffc84a,metalness:1,roughness:.18,envMapIntensity:1.6}),c=new T.Group();
  const band=new T.Mesh(new T.CylinderGeometry(6.1,6.5,2.2,64,1,true),gold);band.material.side=T.DoubleSide;c.add(band);
  const rimG=new T.TorusGeometry(6.5,.28,12,72);[[-1.05,6.5],[1.05,6.1]].forEach(([y,r])=>{const t=new T.Mesh(new T.TorusGeometry(r,.26,12,72),gold);t.rotation.x=Math.PI/2;t.position.y=y;c.add(t)});rimG.dispose();
  const gemC=[0xff2a5f,0x2a8bff,0x2cff9a,0xffffff];
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,sp=new T.Mesh(new T.ConeGeometry(.75,2.9,16),gold);sp.position.set(Math.sin(a)*6.15,2.5,Math.cos(a)*6.15);c.add(sp);
   const ball=new T.Mesh(new T.SphereGeometry(.38,16,12),gold);ball.position.set(Math.sin(a)*6.15,4.05,Math.cos(a)*6.15);c.add(ball);
   const gm=new T.Mesh(new T.OctahedronGeometry(.55),phy({color:gemC[i%4],metalness:0,roughness:.02,transmission:.2,clearcoat:1,emissive:gemC[i%4],emissiveIntensity:.35}));gm.position.set(Math.sin(a)*6.55,0,Math.cos(a)*6.55);gm.lookAt(0,0,0);c.add(gm)}
  c.position.set(0,8.6,-4.6);c.rotation.x=-.22;add(c);const sp=add(arSparkles(T,26,[15,7,14],'255,230,160'));sp.position.set(0,10.5,-4.6);
  upd=t=>{c.rotation.y=Math.sin(t*.7)*.04;arTwinkle(sp,t)}
 }else if(key==='dog'){
  const fur=std({color:0x8a5638,roughness:.92}),inner=std({color:0xe39a96,roughness:.8}),ears=[];
  [-1,1].forEach(sx=>{const e=new T.Group(),o=new T.Mesh(new T.SphereGeometry(1,24,16),fur);o.scale.set(1.75,3.9,.75);const i=new T.Mesh(new T.SphereGeometry(1,20,14),inner);i.scale.set(1.05,2.9,.4);i.position.z=.4;i.position.y=-.1;e.add(o,i);
   const pivot=new T.Group();pivot.position.set(sx*5.4,8.2,-3.8);e.position.y=-2.6;pivot.add(e);pivot.rotation.z=sx*.55;ears.push([pivot,sx]);add(pivot)});
  const nose=add(new T.Mesh(new T.SphereGeometry(1,24,16),phy({color:0x1b1416,roughness:.18,clearcoat:1})));nose.scale.set(1.25,.85,.8);nose.position.set(0,-3.4,3.6);
  const tongue=add(new T.Mesh(new T.CapsuleGeometry(1,1.4,8,16),std({color:0xf06d8c,roughness:.45})));tongue.scale.set(1.15,1,.35);tongue.position.set(0,-8.2,2.1);
  upd=(t,bs)=>{const j=Math.max(0,((bs.jawOpen||0)-.18)/.5);tongue.visible=j>.02;tongue.scale.y=Math.min(1.4,j*1.4);tongue.position.y=-7.2-j*1.6;ears.forEach(([p,sx])=>p.rotation.z=sx*(.55+Math.sin(t*4+sx)*.05+j*.15))}
 }else if(key==='cat'){
  const fur=std({color:0xf3eee9,roughness:.9}),pink=std({color:0xf2a0b2,roughness:.7}),dark=std({color:0x2b2b2b,roughness:.6});
  [-1,1].forEach(sx=>{const o=add(new T.Mesh(new T.ConeGeometry(2.3,4.2,4),fur));o.position.set(sx*4.3,9.4,-3.6);o.rotation.set(-.15,Math.PI/4,sx*-.35);
   const i=add(new T.Mesh(new T.ConeGeometry(1.35,2.8,4),pink));i.position.set(sx*4.3,9.1,-3.0);i.rotation.set(-.15,Math.PI/4,sx*-.35);
   for(let k=0;k<3;k++){const w=add(new T.Mesh(new T.CylinderGeometry(.045,.02,5.2,6),dark));w.rotation.z=Math.PI/2+sx*(k-1)*.14;w.position.set(sx*4.6,-4.6+(k-1)*.55,2.4)}});
  const nose=add(new T.Mesh(new T.SphereGeometry(.62,20,14),pink));nose.scale.set(1.2,.8,.8);nose.position.set(0,-3.2,3.5);
 }else if(key==='hearts'){
  const hm=phy({color:0xff1f5a,roughness:.18,clearcoat:1,emissive:0x7a0020,emissiveIntensity:.5}),geo=new T.ExtrudeGeometry(arHeartShape(T,1.25),{depth:.5,bevelEnabled:true,bevelSize:.18,bevelThickness:.18,bevelSegments:4,curveSegments:24});geo.center();
  const eyes=[-1,1].map(sx=>{const m=add(new T.Mesh(geo,hm));m.position.set(sx*3.25,0,1.8);return m});
  const pool=Array.from({length:14},()=>{const m=add(new T.Mesh(geo,hm.clone()));m.material.transparent=true;m.visible=false;m.userData={life:0};return m});let last=0;
  upd=(t,bs,dt)=>{const s=1+Math.sin(t*7)*.12;eyes.forEach(m=>{m.scale.setScalar(s);m.rotation.y=Math.sin(t*2)*.25});
   const smile=((bs.mouthSmileLeft||0)+(bs.mouthSmileRight||0))/2;if(smile>.35&&t-last>.16){last=t;const m=pool.find(x=>!x.visible);if(m){m.visible=true;m.userData={life:1,vx:(Math.random()-.5)*3,vr:(Math.random()-.5)*3};m.position.set((Math.random()-.5)*8,-5,2);m.scale.setScalar(.35+Math.random()*.3)}}
   pool.forEach(m=>{if(!m.visible)return;const u=m.userData;u.life-=dt*.55;if(u.life<=0){m.visible=false;return}m.position.y+=dt*7;m.position.x+=u.vx*dt;m.rotation.z+=u.vr*dt;m.material.opacity=Math.min(1,u.life*1.6)})}
 }else if(key==='halo'){
  const hm=std({color:0xfff3c4,emissive:0xffd66b,emissiveIntensity:2.2,metalness:.3,roughness:.3}),h=add(new T.Mesh(new T.TorusGeometry(4.6,.42,20,96),hm));h.position.set(0,12.2,-3.8);h.rotation.x=Math.PI/2-.35;
  const glow=add(new T.Sprite(new T.SpriteMaterial({map:arGlowTex(T,'255,225,140'),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.85})));glow.scale.set(17,9,1);glow.position.set(0,12.2,-4.2);
  const sp=add(arSparkles(T,34,[18,10,12],'255,245,210'));sp.position.set(0,11,-3);
  upd=t=>{h.position.y=12.2+Math.sin(t*1.8)*.35;glow.position.y=h.position.y;glow.material.opacity=.7+Math.sin(t*3)*.15;arTwinkle(sp,t)}
 }else if(key==='devil'){
  const red=phy({color:0xc8102e,roughness:.22,clearcoat:1,emissive:0x400008,emissiveIntensity:.6});
  [-1,1].forEach(sx=>{const pts=[];for(let i=0;i<=8;i++){const k=i/8;pts.push(new T.Vector3(sx*(3.4+k*2.6-k*k*1.2),6.6+k*4.6,-1.6-k*1.2))}
   const cur=new T.CatmullRomCurve3(pts),geo=new T.TubeGeometry(cur,40,1,20,false),pos=geo.attributes.position,uv=geo.attributes.uv,c=new T.Vector3();
   /* boynuz uca doğru incelir */
   for(let i=0;i<pos.count;i++){const k=uv.getX(i),p=cur.getPoint(k);c.fromBufferAttribute(pos,i).sub(p).multiplyScalar(1.05*(1-k)+.06);pos.setXYZ(i,p.x+c.x,p.y+c.y,p.z+c.z)}geo.computeVertexNormals();add(new T.Mesh(geo,red))});
  const sp=add(arSparkles(T,24,[16,8,10],'255,90,40'));sp.position.set(0,9,-3);upd=t=>arTwinkle(sp,t)
 }
 return{root,update:upd}
}
function arTwinkle(pts,t){pts.material.opacity=.65+Math.sin(t*5)*.25;pts.rotation.y=t*.2}

function arFxCreate(video,canvas){
 let selected='',landmarker=null,loading=null,lastDetect=0,lastVideoTime=-1,points=null,smoothed=null,mat=null,bs={},dead=false,ctx=canvas.getContext('2d'),S3=null,t0=performance.now(),lastT=0,mx=null;
 const clear=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}ctx.clearRect(0,0,w,h);return{w,h,d}};
 const set=async key=>{
  selected=key||'';points=null;smoothed=null;mat=null;lastDetect=0;lastVideoTime=-1;if(!selected){clear();return}
  const jobs=[];
  if(!landmarker)jobs.push(loading||(loading=arFxLoad().then(x=>{if(!dead)landmarker=x;return x}).finally(()=>{loading=null})));
  if(AR_IS3D(selected))jobs.push(arThree().then(T=>{if(dead)return;if(!S3)S3=ar3dScene(T);if(S3.key!==selected){if(S3.fx){S3.face.remove(S3.fx.root);arFree(S3.fx.root)}S3.fx=ar3dBuild(S3,selected);S3.face.add(S3.fx.root);S3.key=selected}}));
  await Promise.all(jobs)
 };
 /* video noktası → ekran (önizlemedeki "cover" kırpması ve yakınlaştırmayla aynı) */
 const crop=(W,H,zoom)=>{const vw=video.videoWidth||1,vh=video.videoHeight||1,va=vw/vh,ca=W/H;let cw,ch;if(va>ca){ch=vh;cw=vh*ca}else{cw=vw;ch=vw/ca}const z=Math.max(1,Math.min(5,Number(zoom)||1));cw/=z;ch/=z;return{vw,vh,cw,ch,ox:(vw-cw)/2,oy:(vh-ch)/2}};
 const map=(p,W,H,mirror,zoom=1)=>{const c=crop(W,H,zoom);let x=(p.x*c.vw-c.ox)*(W/c.cw),y=(p.y*c.vh-c.oy)*(H/c.ch);if(mirror)x=W-x;return{x,y}};
 const detect=()=>{const now=performance.now();if(now-lastDetect<33||video.currentTime===lastVideoTime)return;lastDetect=now;lastVideoTime=video.currentTime;
  try{const res=landmarker.detectForVideo(video,now),raw=res.faceLandmarks?.[0]||null;if(!raw){points=null;smoothed=null;mat=null;return}
   /* hareket hızına göre yumuşatma: durunca titremez, hızlı harekette geride kalmaz */
   if(!smoothed||smoothed.length!==raw.length)smoothed=raw.map(q=>({x:q.x,y:q.y,z:q.z||0}));
   else{const mv=Math.hypot(raw[1].x-smoothed[1].x,raw[1].y-smoothed[1].y),a=Math.min(.85,.3+mv*28);raw.forEach((q,i)=>{const v=smoothed[i];v.x+=(q.x-v.x)*a;v.y+=(q.y-v.y)*a;v.z+=((q.z||0)-v.z)*a})}
   points=smoothed;const m=res.facialTransformationMatrixes?.[0]?.data;if(m)mat=mat?mat.map((v,i)=>v+(m[i]-v)*.5):Array.from(m);
   bs={};(res.faceBlendshapes?.[0]?.categories||[]).forEach(c=>bs[c.categoryName]=c.score)}catch(e){console.warn('KARE face tracking:',e);points=null;smoothed=null}};
 const draw3d=(W,H,mirror,zoom)=>{
  if(!S3?.fx||!mat)return;const T=S3.T,c=crop(W,H,zoom),vw=c.vw,vh=c.vh,sc=Math.min(1,960/Math.max(vw,vh)),rw=Math.round(vw*sc),rh=Math.round(vh*sc);
  if(S3.cv.width!==rw||S3.cv.height!==rh){S3.R.setSize(rw,rh,false)}
  const cam=S3.cam;cam.left=-vw/2;cam.right=vw/2;cam.top=vh/2;cam.bottom=-vh/2;cam.updateProjectionMatrix();
  /* poz: matristen dönüş + uzaklık; konum: iki göz ortası */
  mx=mx||new T.Matrix4();mx.fromArray(mat);const pos=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();mx.decompose(pos,q,s);
  const P=points,ex=(P[33].x+P[133].x+P[263].x+P[362].x)/4,ey=(P[33].y+P[133].y+P[263].y+P[362].y)/4;
  const f=(vh/2)/Math.tan(63*Math.PI/360),eye=Math.hypot((P[263].x-P[33].x)*vw,(P[263].y-P[33].y)*vh)/9.2,ppc=pos.z<-5?f/Math.abs(pos.z):eye;
  S3.face.position.set(ex*vw-vw/2,vh/2-ey*vh,0);S3.face.quaternion.copy(q);S3.face.scale.setScalar(ppc);
  const t=(performance.now()-t0)/1000,dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;S3.fx.update(t,bs,dt);
  S3.R.render(S3.scene,cam);
  ctx.save();if(mirror){ctx.translate(W,0);ctx.scale(-1,1)}ctx.drawImage(S3.cv,c.ox*sc,c.oy*sc,c.cw*sc,c.ch*sc,0,0,W,H);ctx.restore()};
 const path=(ids,W,H,mirror,zoom)=>{ctx.beginPath();ids.forEach((i,k)=>{const p=map(points[i],W,H,mirror,zoom);k?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.closePath()};
 const draw=(base,mirror,zoom=1)=>{
  const {w:W,h:H}=clear();if(!selected||!landmarker||video.readyState<2||!video.videoWidth)return;
  detect();if(!points)return;
  if(AR_IS3D(selected))return draw3d(W,H,mirror,zoom);
  const p=i=>map(points[i],W,H,mirror,zoom),L=p(234),Rr=p(454),faceW=Math.hypot(Rr.x-L.x,Rr.y-L.y);
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(selected==='beauty'){
   path(AR_OVAL,W,H,mirror,zoom);ctx.clip();ctx.filter=`blur(${Math.max(1.2,faceW/170).toFixed(2)}px) saturate(1.08) brightness(1.04)`;ctx.globalAlpha=.5;ctx.drawImage(base,0,0,W,H);ctx.filter='none';
   /* gözler ve dudak net kalsın */
   ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';[[33,160,158,133,153,144],[362,385,387,263,373,380]].forEach(e=>{path(e,W,H,mirror,zoom);ctx.lineWidth=faceW*.05;ctx.fill();ctx.stroke()});path(AR_LIP_O,W,H,mirror,zoom);ctx.fill()
  }else if(selected==='makeup'){
   ctx.save();path(AR_LIP_O,W,H,mirror,zoom);AR_LIP_I.slice().reverse().forEach((i,k)=>{const q=p(i);k?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)});ctx.closePath();ctx.fillStyle='rgba(196,24,74,.42)';ctx.filter=`blur(${(faceW/260).toFixed(2)}px)`;ctx.fill('evenodd');ctx.restore();
   [[50,'205'],[280,'205']].forEach(([i])=>{const c=p(i),r=faceW*.16,g=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,r);g.addColorStop(0,'rgba(255,92,120,.28)');g.addColorStop(1,'rgba(255,92,120,0)');ctx.fillStyle=g;ctx.fillRect(c.x-r,c.y-r,r*2,r*2)});
   [[33,246,161,160,159,158,157,173,133],[263,466,388,387,386,385,384,398,362]].forEach(e=>{ctx.beginPath();e.forEach((i,k)=>{const q=p(i);k?ctx.lineTo(q.x,q.y-faceW*.004):ctx.moveTo(q.x,q.y)});ctx.strokeStyle='rgba(20,10,20,.75)';ctx.lineWidth=Math.max(1.2,faceW*.008);ctx.stroke()})
  }else if(selected==='neon'){
   const conn=AR_VISION_MOD?.FaceLandmarker?.FACE_LANDMARKS_TESSELATION||[],hue=(performance.now()/20)%360;
   ctx.lineWidth=Math.max(.6,faceW/420);ctx.shadowBlur=faceW/30;ctx.globalCompositeOperation='lighter';
   for(let k=0;k<2;k++){ctx.strokeStyle=`hsla(${(hue+k*120)%360},100%,${k?70:60}%,${k?.35:.55})`;ctx.shadowColor=ctx.strokeStyle;ctx.beginPath();for(let i=k;i<conn.length;i+=2){const a=p(conn[i].start),b=p(conn[i].end);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}ctx.stroke()}
  }
  ctx.restore()
 };
 const dispose=()=>{dead=true;selected='';points=null;smoothed=null;clear();if(S3){if(S3.fx)arFree(S3.fx.root);S3.R.dispose();S3.R.forceContextLoss?.();S3=null}};
 return{set,draw,dispose,get selected(){return selected}}
}
function arFree(o){o.traverse?.(x=>{x.geometry?.dispose?.();const m=x.material;(Array.isArray(m)?m:m?[m]:[]).forEach(mm=>{mm.map?.dispose?.();mm.dispose?.()})})}
function arFxSheet(current,onPick){
 const s=sheet('Yüz efektleri',`<div class="arfx-grid">${AR_FX_LIST.map(([k,n,em,d3])=>`<button type="button" data-ar-pick="${k}" class="${current===k?'on':''}"><span>${em}</span><b>${n}</b>${d3?'<i>3D</i>':''}</button>`).join('')}</div><p class="hint">Yüz takibi cihazında çalışır; yüz görüntüsü sunucuya gönderilmez. İlk kullanımda internet gerekir. İpucu: köpekte ağzını aç, aşık gözlerde gülümse 😊</p>`);
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-ar-pick]');if(!b)return;const key=b.dataset.arPick;close(s);try{await onPick(key)}catch(er){console.warn(er);toast('Yüz efekti yüklenemedi. İnternet bağlantını kontrol et.')}});
}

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
 <button class="btn big w" data-ext="https://kare-sosyal.web.app/kosullar.html">Kullanım Koşulları</button><div class="alt"><button data-act="logout">Çıkış yap</button></div></div>`}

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
 const sb=()=>{const SB=NP().StatusBar;if(!SB)return;const dark=document.documentElement.classList.contains('dark')||(!document.documentElement.classList.contains('light')&&MQ('(prefers-color-scheme: dark)').matches);SB.setStyle({style:dark?'DARK':'LIGHT'}).catch(()=>{});if(window.Capacitor.getPlatform()==='android')SB.setBackgroundColor({color:dark?'#000000':'#ffffff'}).catch(()=>{})};
 sb();MQ('(prefers-color-scheme: dark)').addEventListener?.('change',sb);new MutationObserver(sb).observe(document.documentElement,{attributes:true,attributeFilter:['class','data-theme']});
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
  FM.addListener('notificationActionPerformed',a=>{const d=a?.notification?.data||{};if(ME())pushOpen(d);else ls.set(PEND_K,JSON.stringify({...d,at:Date.now()}))});
  const{token}=await FM.getToken();save(token)}catch(e){console.warn('KARE push setup:',e);pushInit=false}}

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

/* ---------- Telefonda video sığdırma ----------
   mediabunny (lib/, açık kaynak, MPL-2.0) + WebCodecs: video telefonun kendi video çipinde 720p H.264'e çevrilir.
   Gerçek zamandan çok daha hızlıdır; yükleme de küçülen dosya sayesinde kısalır.
   Desteklemeyen telefonda ya da herhangi bir hatada video olduğu gibi yüklenir (Cloudinary işler). */
let MB_P=null;
const mbLoad=()=>MB_P||(MB_P=import(new URL('lib/mediabunny.mjs',document.baseURI).href).catch(e=>{MB_P=null;throw e}));
const fastVideoOk=()=>typeof VideoEncoder!=='undefined'&&typeof VideoDecoder!=='undefined'&&typeof VideoFrame!=='undefined';
/* Kalite önceliği (Burak'ın isteği): video olduğu çözünürlükte yüklenir — 1080p 1080p, 4K 4K kalır.
   Yalnızca yükleme sınırını (Cloudinary ücretsiz planda 100 MB) aşan videolar, çözünürlüğü korunarak bit hızı düşürülüp sığdırılır;
   bit hızı bütçesi çok düşükse (uzun 4K) 1080p'ye inilir. */
const VID_LIMIT=95e6,VID_BUDGET=88e6;
const tooBig=f=>!!f&&(String(f.type||'').startsWith('video/')&&fastVideoOk()?f.size>6e8:f.size>VID_LIMIT);
async function fastVideoRun(file,onp){
 if(!file||!String(file.type||'').startsWith('video/')||file.preprocessed||!fastVideoOk())return file;
 if(file.size<=VID_LIMIT)return file; // sınırın altında: hiç dokunma, orijinal kalite
 const t0=performance.now();let conv=null,timer=null;
 try{const M=await mbLoad();
  if(!(await M.canEncodeVideo('avc')))return file;
  const input=new M.Input({source:new M.BlobSource(file),formats:M.ALL_FORMATS});
  const vt=await input.getPrimaryVideoTrack();if(!vt)return file;
  const w0=vt.displayWidth,h0=vt.displayHeight;if(!w0||!h0)return file;
  const dur=Math.max(1,await input.computeDuration().catch(()=>0)||file.size*8/20e6);
  const budget=Math.floor(VID_BUDGET*8/dur)-192000; // ses payı
  let k=Math.min(1,3840/Math.max(w0,h0));
  const need=Math.max(w0,h0)*k>=2560?9e6:Math.max(w0,h0)*k>=1600?4e6:2e6; // bu çözünürlük için makul en düşük bit hızı
  if(budget<need)k=Math.min(k,1920/Math.max(w0,h0)); // uzun 4K: 1080p'ye in
  if(budget<1.5e6)k=Math.min(k,1280/Math.max(w0,h0));
  const ev=x=>Math.max(2,Math.round(x/2)*2),W=ev(w0*k),H=ev(h0*k),px=W*H;
  const ideal=px>=6e6?20e6:px>=1.8e6?10e6:px>=8e5?5e6:2.5e6;
  const bitrate=Math.max(1e6,Math.min(ideal,budget));
  const output=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()});
  conv=await M.Conversion.init({input,output,video:{width:W,height:H,fit:'fill',codec:'avc',bitrate,forceTranscode:true}});
  if(!conv.isValid)return file;
  conv.onProgress=p=>{try{onp&&onp(Math.max(0,Math.min(1,p)))}catch(_){}};
  timer=setTimeout(()=>{try{conv.cancel()}catch(_){}},600000);
  await conv.execute();
  const buf=output.target.buffer;
  if(!buf||buf.byteLength<2000||buf.byteLength>=file.size)return file;
  const out=new File([buf],(String(file.name||'video').replace(/\.[^.]+$/,''))+'.mp4',{type:'video/mp4'});out.preprocessed=true;
  console.info('KARE video:',W+'x'+H,Math.round(bitrate/1e5)/10+'Mbps,',Math.round(file.size/1e6)+'MB →',Math.round(out.size/1e6)+'MB,',Math.round(performance.now()-t0)+'ms');
  return out}
 catch(e){console.warn('KARE video sığdırma başarısız:',e);try{window.Sentry?.captureException(e,{tags:{alan:'video-sigdirma'}})}catch(_){}return file}
 finally{clearTimeout(timer)}}
/* Arka planda başlat: video seçildiği anda küçültme başlar, kullanıcı açıklama yazarken biter.
   Yükleme anında hazırsa hiç beklenmez; hâlâ sürüyorsa kaldığı yerden ilerleme gösterilir. Videolar sırayla işlenir. */
const FV=new WeakMap();let FVQ=Promise.resolve();
const fvWorth=f=>f&&String(f.type||'').startsWith('video/')&&!f.preprocessed&&fastVideoOk()&&f.size>VID_LIMIT;
function prepVideo(f){if(!fvWorth(f))return null;let st=FV.get(f);if(st)return st.pr;st={p:0,subs:new Set()};
 st.pr=FVQ=FVQ.catch(()=>{}).then(()=>fastVideoRun(f,p=>{st.p=p;st.subs.forEach(fn=>{try{fn(p)}catch(_){}})}));FV.set(f,st);mbLoad().catch(()=>{});return st.pr}
async function fastVideo(f,onp){if(!fvWorth(f))return f;prepVideo(f);const st=FV.get(f);if(!st)return f;if(onp){onp(st.p);st.subs.add(onp)}try{return await st.pr}finally{if(onp)st.subs.delete(onp)}}
/* gönderi fotoğrafı: kırpılan alanın gerçek çözünürlüğünde (4K'ya kadar), 24 MP ve 9,5 MB sınırında */
function photoOutW(im,ar,cs){try{const r=cropRect(im.naturalWidth||im.width,im.naturalHeight||im.height,ar,cs);return Math.max(1080,Math.min(Math.round(r[2]),4096,Math.floor(Math.sqrt(IMG_MAX_PX*ar))))}catch(e){return 1080}}
async function jpegFit(c){for(const q of [.93,.88,.82,.75]){const b=await canvasBlob(c,'image/jpeg',q);if(b.size<=IMG_MAX_B||q===.75)return b}}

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
  ${box(d.reels,'Toplam klip')}${box(d.users&&d.act7!=null?Math.round(d.act7/d.users*100)+'%':null,'Haftalık aktiflik')}</div><p class="hint" style="margin:6px 0 0">${new Date(d.at).toLocaleTimeString('tr-TR')} itibarıyla</p>`:'<p class="hint">Yükleniyor…</p>'}</div>`}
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

/* ---------- Çevremi getir (salla ve bul) ----------
   Telefonunu salla: aynı anda (±15 sn) yakınında (yaklaşık 1 km) telefonunu sallayan Kare kullanıcıları listelenir.
   Gizlilik: yalnızca kaba bölge kodu (geohash, ~1 km) ve kullanıcı adı yazılır; tam konum hiçbir yerde saklanmaz,
   mesafe gösterilmez, kayıt 20 sn sonra silinir. Yalnızca o an sallayanlar birbirini görür. */
const GH32='0123456789bcdefghjkmnpqrstuvwxyz';
function geohash(lat,lon,p=6){let mi=[-90,90],mo=[-180,180],h='',b=0,ch=0,ev=true;while(h.length<p){const r=ev?mo:mi,v=ev?lon:lat,m=(r[0]+r[1])/2;if(v>m){ch|=1<<(4-b);r[0]=m}else r[1]=m;ev=!ev;if(b<4)b++;else{h+=GH32[ch];b=0;ch=0}}return h}
function ghCells(lat,lon){const dLat=180/Math.pow(2,15),dLon=360/Math.pow(2,15);const s=new Set();for(const a of[-1,0,1])for(const o of[-1,0,1])s.add(geohash(lat+a*dLat*1.05,lon+o*dLon*1.05));return [...s].slice(0,10)}
const SH={on:false,s:null,pos:null,last:0,hits:0,mine:null,poll:null,found:new Map(),motionOk:false};
function shakeGeo(){return new Promise((res,rej)=>{if(!navigator.geolocation)return rej(new Error('yok'));navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lon:p.coords.longitude}),rej,{enableHighAccuracy:false,maximumAge:120000,timeout:12000})})}
async function shakeMotionPerm(){try{if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function')return (await DeviceMotionEvent.requestPermission())==='granted';return typeof DeviceMotionEvent!=='undefined'}catch(e){return false}}
function shakeOnMotion(e){const a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;const g=Math.hypot(a.x||0,a.y||0,a.z||0),now=Date.now();
 if(Math.abs(g-9.8)>11){if(now-SH.last<900)SH.hits++;else SH.hits=1;SH.last=now;if(SH.hits>=3){SH.hits=0;shakeFire()}}}
async function shakeFire(){if(!SH.on||!SH.pos||SH.busy)return;SH.busy=true;haptic();try{haptic()}catch(_){}
 const box=SH.s?.querySelector('#shk');box&&box.classList.add('go');shakeStatus('Çevren taranıyor…');
 try{const g=geohash(SH.pos.lat,SH.pos.lon),me=S.me;await S.api.shakePut({g,t:Date.now(),h:String(me.h||'').slice(0,30),n:String(me.n||'').slice(0,40),a:okUrl(me.av)?String(me.av).slice(0,400):''});SH.mine=Date.now();
  clearInterval(SH.poll);let n=0;const cells=ghCells(SH.pos.lat,SH.pos.lon);
  const tick=async()=>{n++;try{const list=await S.api.shakeFind(cells);const now=Date.now();list.forEach(x=>{if(x.id!==ME()&&Math.abs(now-(+x.t||0))<15000&&!blocked(x.id)){if(!SH.found.has(x.id))haptic();SH.found.set(x.id,x)}})}catch(e){}shakeRender();if(n>=10){clearInterval(SH.poll);SH.busy=false;box&&box.classList.remove('go');shakeStatus(SH.found.size?'Tekrar sallayarak yeni kişileri getirebilirsin.':'Şu an yakınında tarayan yok. Arkadaşınla aynı anda salla!')}};
  tick();SH.poll=setInterval(tick,1500)}
 catch(e){SH.busy=false;box&&box.classList.remove('go');shakeStatus('Bağlantı sorunu, tekrar dene.')}
 setTimeout(()=>{if(SH.mine&&Date.now()-SH.mine>=19000)S.api.shakeDel().catch(()=>{})},20000)}
function shakeStatus(t){const el=SH.s?.querySelector('#shst');if(el)el.textContent=t}
function shakeAv(x,cls){return x.a&&okUrl(x.a)?`<img class="${cls}" src="${esc(tf(x.a,'c_fill,w_120,h_120,q_auto,f_auto'))}" alt="">`:`<span class="${cls} shi">${esc((x.n||x.h||'?')[0].toUpperCase())}</span>`}
const SH_POS=[[0,-1],[.87,-.5],[.87,.5],[0,1],[-.87,.5],[-.87,-.5],[.5,-.87],[.5,.87],[-.5,.87],[-.5,-.87]];
function shakeRender(){if(!SH.s)return;const xs=[...SH.found.values()],el=SH.s.querySelector('#shl'),rad=SH.s.querySelector('#shdots'),cnt=SH.s.querySelector('#shcnt');
 if(rad)rad.innerHTML=xs.slice(0,10).map((x,i)=>{const [dx,dy]=SH_POS[i],r=i<6?36:44;return `<button class="shdot" data-go="user" data-a="${esc(x.id)}" style="left:calc(50% + ${dx*r}%);top:calc(50% + ${dy*r}%);animation-delay:${i*60}ms" aria-label="${esc(x.h)}">${shakeAv(x,'')}</button>`}).join('');
 if(cnt)cnt.textContent=xs.length?`${xs.length} kişi bulundu`:'';
 if(el)el.innerHTML=xs.map(x=>{const fm=arr(U(x.id),'fol').includes(ME()),waved=SH.waved.has(x.id);
  return `<div class="shr"><button class="shr-a" data-go="user" data-a="${esc(x.id)}">${shakeAv(x,'')}</button><button class="shr-t" data-go="user" data-a="${esc(x.id)}"><b>${esc(x.n||x.h)}</b><small>@${esc(x.h)}${fm?' · Seni takip ediyor':''}</small></button><button class="ib shwave${waved?' on':''}" data-wave="${esc(x.id)}" ${waved?'disabled':''} aria-label="El salla">👋</button>${followBtn(x.id)}</div>`}).join('')}
async function shakeOpen(){if(!ME())return;SH.found.clear();SH.waved=SH.waved||new Set();const motionP=shakeMotionPerm(); // iPhone: izin dokunma anında istenmeli
 SH.s=sheet('Çevremi getir',`<div class="shw">
  <div class="shrad" id="shk"><i></i><i></i><i></i><div class="shme">${shakeAv({a:S.me.av,n:S.me.n,h:S.me.h},'')}</div><div id="shdots"></div></div>
  <p class="shtitle" id="shcnt"></p><p class="hint" id="shst">Telefonunu salla, aynı anda sallayan yakınındakiler burada belirsin.</p>
  <button class="btn" id="shgo">📳 Sallamadan tara</button>
  <div id="shl" class="shl"></div>
  <p class="hint shpriv">Yalnızca yaklaşık bölgen (~1 km) kullanılır; tam konumun ve mesafen kimseye gösterilmez, kaydın 20 saniye sonra silinir. Sadece o an tarayanlar birbirini görür.</p></div>`);
 SH.s.classList.add('shsheet');SH.on=true;SH.s.onclose=()=>{SH.on=false;clearInterval(SH.poll);removeEventListener('devicemotion',shakeOnMotion);if(SH.mine)S.api.shakeDel().catch(()=>{});SH.mine=null;SH.busy=false};
 SH.s.querySelector('#shgo').onclick=()=>shakeFire();
 SH.s.querySelector('#shl').addEventListener('click',async e=>{const f=e.target.closest('[data-follow]');if(f){e.preventDefault();e.stopPropagation();f.disabled=true;try{await toggleFollow(f.dataset.follow)}catch(_){}shakeRender();return}
  const w=e.target.closest('[data-wave]');if(w){e.preventDefault();e.stopPropagation();const id=w.dataset.wave;if(SH.waved.has(id))return;SH.waved.add(id);haptic();S.api.notify(id,{k:'wave'}).then(()=>toast('El salladın 👋')).catch(()=>{SH.waved.delete(id);toast('Gönderilemedi')});shakeRender()}});
 shakeStatus('Konumun alınıyor…');
 try{SH.pos=await shakeGeo();shakeStatus('Hazır! Telefonunu salla.')}catch(e){shakeStatus('Konum izni gerekli. Ayarlardan Kare\'ye konum izni ver ve tekrar dene.');return}
 if(await motionP){addEventListener('devicemotion',shakeOnMotion)}else shakeStatus('Hareket sensörü kullanılamıyor; "Sallamadan tara"ya dokun.')}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="shake"]'))return;e.preventDefault();e.stopPropagation();shakeOpen()},true);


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
/* ---------- Profil fotoğrafını büyüt ----------
   Başkasının profilinde fotoğrafa dokun (hikâyesi yoksa) ya da her zaman basılı tut: büyük halini gösterir. */
function avZoom(uid){const p=U(uid);if(!okUrl(p.av)){toast('Profil fotoğrafı yok');return}haptic();
 const o=document.createElement('div');o.className='avzoom';o.setAttribute('role','dialog');o.setAttribute('aria-label','Profil fotoğrafı');
 o.innerHTML=`<div class="avz-in"><img src="${esc(tf(p.av,'c_fill,g_face,w_900,h_900,q_auto,f_auto'))}" alt=""><b>${esc(p.n||p.h)}</b><small>@${esc(p.h)}</small></div>`;
 const shut=()=>{o.classList.remove('on');setTimeout(()=>o.remove(),220);removeEventListener('keydown',esc_)};const esc_=e=>{if(e.key==='Escape')shut()};
 o.addEventListener('click',shut);addEventListener('keydown',esc_);document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-avz]');if(!b)return;e.preventDefault();e.stopPropagation();avZoom(b.dataset.avz)},true);
(()=>{let t=null,fired=false;const clear=()=>{clearTimeout(t);t=null};
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-avlp]');if(!b)return;fired=false;clear();t=setTimeout(()=>{fired=true;avZoom(b.dataset.avlp)},450)},true);
 ['pointerup','pointercancel','pointerleave','scroll'].forEach(k=>document.addEventListener(k,clear,true));
 document.addEventListener('click',e=>{if(fired&&e.target.closest('[data-avlp]')){e.preventDefault();e.stopPropagation();fired=false}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-avlp]'))e.preventDefault()},true)})();

/* ---------- Mesaj taslakları: yazıp gönderilmeyen mesaj sohbete geri dönünce yerinde durur ---------- */
const CD_K=cid=>'kare-cd-'+ME()+'-'+cid;
function chatDraft(cid){try{return localStorage.getItem(CD_K(cid))||''}catch(e){return ''}}
function chatDraftSet(cid,v){try{v=String(v||'').slice(0,1000);v.trim()?localStorage.setItem(CD_K(cid),v):localStorage.removeItem(CD_K(cid))}catch(e){}}
let CD_T=0;
document.addEventListener('input',e=>{if(e.target.id!=='cin'||cur.v!=='chat')return;const cid=cur.a,v=e.target.value;clearTimeout(CD_T);CD_T=setTimeout(()=>chatDraftSet(cid,v),250)});
document.addEventListener('submit',e=>{if(e.target.id==='cform'&&cur.v==='chat'){clearTimeout(CD_T);chatDraftSet(cur.a,'')}},true);
/* sohbet açıldığında taslağı geri koy (yalnızca kutu boşsa) */
new MutationObserver(()=>{const i=document.getElementById('cin');if(!i||cur.v!=='chat'||i.dataset.cd===cur.a)return;i.dataset.cd=cur.a;if(!i.value){const d=chatDraft(cur.a);if(d){i.value=d}}}).observe(document.body,{childList:true,subtree:true});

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

/* ---------- Remix: birinin klibinin yanına (üst yarı) kendini kaydet (alt yarı) ----------
   Önizlemede kamera görüntüsü aşağı kaydırılır; kayıtta üst yarıya orijinal klip, alt yarıya kameranın ortası çizilir.
   Ses: orijinal klibin sesi + mikrofon, tek kayıtta karıştırılır. Paylaşılan klipte "Remix · @kişi" yazar ve sahibine bildirim gider. */
(()=>{const st=document.createElement('style');st.textContent=`
.camwrap.remix #ccv,.camwrap.remix #carfx{transform:translateY(25%)}
.camwrap.remix .cmodes,.camwrap.remix #cmid,.camwrap.remix .cgal{visibility:hidden}.camwrap.remix [data-t=music]{display:none}
.crmx{position:absolute!important;left:0;top:0;width:100%!important;height:50%!important;object-fit:cover;z-index:3;background:#000;opacity:1!important;border-bottom:2px solid rgba(255,255,255,.85)}
.crmxl{position:absolute;left:50%;transform:translateX(-50%);top:calc(50% - 34px);z-index:4;font:600 12px/1 Inter,sans-serif;padding:6px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff}
.rmxtag{display:inline-flex;align-items:center;gap:5px;margin:0 0 6px;font:600 12px/1.2 Inter,sans-serif;opacity:.95;color:#fff}`;document.head.append(st)})();

function rmxVideo(view,r,wrap){
 const v=document.createElement('video');v.className='crmx';v.crossOrigin='anonymous';v.playsInline=true;v.setAttribute('playsinline','');v.muted=true;v.loop=true;v.preload='auto';v.src=r.url;
 view.append(v);const l=document.createElement('span');l.className='crmxl';l.textContent='Remix · @'+handle(r.u);view.append(l);wrap.classList.add('remix');
 const go=()=>{if(v.paused&&v.loop)v.play().catch(()=>{})};v.addEventListener('canplay',go);v.addEventListener('pause',()=>setTimeout(go,300));go();v.onerror=()=>toast('Orijinal klip açılamadı');return v}
/* ses grafiği bir kez kurulur: aynı video öğesi için createMediaElementSource yalnızca bir kez çağrılabilir */
function rmxAudio(v,mic){try{if(!v._ctx){const AC=window.AudioContext||window.webkitAudioContext;v._ctx=new AC();v._src=v._ctx.createMediaElementSource(v);v._dest=v._ctx.createMediaStreamDestination();v._src.connect(v._dest);v._src.connect(v._ctx.destination)}
  if(mic&&!v._mic){v._mic=v._ctx.createMediaStreamSource(mic);v._mic.connect(v._dest)}v._ctx.resume?.();return v._dest.stream.getAudioTracks()}catch(e){console.warn('remix ses:',e);return mic?mic.getAudioTracks():[]}}
function rmxDraw(x,v,cv,ar,W,H){const h2=H/2;x.fillStyle='#000';x.fillRect(0,0,W,H);
 if(v.readyState>=2&&v.videoWidth){const va=v.videoWidth/v.videoHeight,da=W/h2;let sw,sh;if(va>da){sh=v.videoHeight;sw=sh*da}else{sw=v.videoWidth;sh=sw/da}x.drawImage(v,(v.videoWidth-sw)/2,(v.videoHeight-sh)/2,sw,sh,0,0,W,h2)}
 /* kameranın orta yarısı = önizlemede alt yarıda görünen kısım */
 x.drawImage(cv,0,cv.height*.25,cv.width,cv.height*.5,0,h2,W,h2);if(ar)x.drawImage(ar,0,ar.height*.25,ar.width,ar.height*.5,0,h2,W,h2);
 x.fillStyle='rgba(255,255,255,.85)';x.fillRect(0,h2-1,W,2)}
function rmxPlay(v,onEnd){try{v._ctx?.resume?.()}catch(e){}v.loop=false;v.muted=false;try{v.currentTime=0}catch(e){}v.onended=()=>onEnd&&onEnd();v.play().catch(()=>{})}
function rmxPause(v){v.onended=null;v.pause();v.muted=true;v.loop=true;try{v.currentTime=0}catch(e){}v.play().catch(()=>{})}
function rmxDispose(v){v.onended=null;try{v.pause();v.removeAttribute('src');v.load()}catch(e){}try{v._ctx?.close()}catch(e){}}
function rmxOk(p){return p&&p.kind==='reel'&&p.media?.[0]?.type==='video'&&okUrl(p.media[0].url)&&(p.u===ME()||!U(p.u).priv)}
function remixStart(p){if(!rmxOk(p))return toast('Bu klip remixlenemiyor');haptic?.();openCamera('reel',{remix:{id:p.id,u:p.u,url:p.media[0].url}})}
/* kameradan gelen remix kaydı 15 dk içinde paylaşılırsa klibe bağlanır */
function rmxNow(){const r=S.rmx;return r&&Date.now()-r.t<15*60e3?{p:r.p,u:r.u}:null}
function rmxTag(p){return p.rmx?.u?`<button class="rmxtag" data-go="post" data-a="${esc(p.rmx.p)}">⧉ Remix · @${esc(handle(p.rmx.u))}</button><br>`:''}

/* ---------- İstatistikler (profesyonel panel) ----------
   Son 7 / 30 gündeki etkileşimler (bildirim kayıtlarından), önceki dönemle karşılaştırma, günlük grafik,
   takipçi sayısı, en iyi gönderiler ve aktif hikâyelerin görüntülenmesi. Hepsi senin cihazında hesaplanır. */
(()=>{const st=document.createElement('style');st.textContent=`
.ins{padding:2px 16px 24px}.ins .chips{display:flex;gap:8px;margin:2px 0 14px}.ins .chip{padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-weight:600;font-size:13px}.ins .chip.on{background:var(--ink);color:var(--bg,#fff)}
.insg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.insc{padding:13px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}.insc b{display:block;font-size:24px;font-variant-numeric:tabular-nums}.insc span{font-size:12px;color:var(--mute)}.insc i{font-style:normal;font-size:12px;font-weight:600;margin-left:4px}.insc i.up{color:#16a34a}.insc i.dn{color:#e11d48}
.insh{font-size:14px;font-weight:700;margin:18px 0 8px}.insbars{display:flex;align-items:flex-end;gap:3px;height:110px;padding:8px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}.insbars div{flex:1;min-width:2px;border-radius:4px 4px 2px 2px;background:linear-gradient(180deg,#ff6a2b,#2563eb);position:relative}.insbars div.z{background:var(--line)}
.insax{display:flex;justify-content:space-between;font-size:11px;color:var(--mute);margin-top:4px}.instop{display:grid;gap:8px}.instop button{display:flex;align-items:center;gap:12px;padding:8px;border-radius:14px;background:var(--soft);border:1px solid var(--line);color:var(--ink);text-align:left;width:100%}
.instop img{width:52px;height:52px;border-radius:10px;object-fit:cover;background:var(--line);flex:none}.instop b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.instop span{font-size:12px;color:var(--mute)}.insnote{font-size:12px;color:var(--mute);line-height:1.45;margin-top:14px}`;document.head.append(st)})();

const INS_K={like:['like','slike','clike'],com:['comment','reply','ans'],fol:['follow','acc'],shr:['repost','remix','mention','smention','tag','collab']};
async function insightsSheet(){
 const s=sheet('İstatistikler',`<div class="ins"><div class="chips"><button class="chip on" data-ind="7">Son 7 gün</button><button class="chip" data-ind="30">Son 30 gün</button></div><div id="insb"><p class="insnote">Hesaplanıyor…</p></div></div>`);
 const box=s.querySelector('#insb');let days=7,cache=null;
 const pct=(a,b)=>b?Math.round((a-b)/b*100):0;
 const delta=(a,b)=>{const d=pct(a,b);return d===0?'':`<i class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} %${Math.abs(d)}</i>`};
 const card=(n,l,prev)=>`<div class="insc"><b>${n.toLocaleString('tr-TR')}${prev!=null?delta(n,prev):''}</b><span>${l}</span></div>`;
 const render=()=>{if(!s.isConnected||!cache)return;const{ns,posts}=cache,now=Date.now(),since=now-days*864e5,prev=since-days*864e5;
  const mine=ns.filter(n=>n.from!==ME()),cur=mine.filter(n=>n.t>=since),old=mine.filter(n=>n.t>=prev&&n.t<since);
  const c=(L,k)=>L.filter(n=>INS_K[k].includes(n.k)).length;
  const fol=followers(ME()).length,myPosts=posts.filter(p=>!p.arch);
  /* günlük grafik */
  const buckets=Array(days).fill(0);cur.forEach(n=>{const i=Math.floor((n.t-since)/864e5);if(i>=0&&i<days)buckets[i]++});const mx=Math.max(1,...buckets);
  const bars=buckets.map((v,i)=>`<div class="${v?'':'z'}" style="height:${v?Math.max(6,v/mx*100):4}%" title="${new Date(since+i*864e5).toLocaleDateString('tr-TR')}: ${v}"></div>`).join('');
  /* en iyi gönderiler: dönem içinde paylaşılanlar, yoksa tümü */
  const score=p=>arr(p,'likes').length+(p.cc||0)*2;let pool=myPosts.filter(p=>(p.t||0)>=since);if(!pool.length)pool=myPosts;
  const top=[...pool].sort((a,b)=>score(b)-score(a)).slice(0,5);
  box.innerHTML=`<div class="insg">${card(cur.length,'Toplam etkileşim',old.length)}${card(c(cur,'like'),'Beğeni',c(old,'like'))}${card(c(cur,'com'),'Yorum ve yanıt',c(old,'com'))}${card(c(cur,'fol'),'Yeni takipçi',c(old,'fol'))}${card(c(cur,'shr'),'Paylaşım, remix, etiket',c(old,'shr'))}${card(fol,'Toplam takipçi')}</div>
  <p class="insh">Günlük etkileşim</p><div class="insbars">${bars}</div><div class="insax"><span>${new Date(since).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</span><span>Bugün</span></div>
  <p class="insh">${pool===myPosts&&!myPosts.some(p=>(p.t||0)>=since)?'En iyi gönderilerin':'Bu dönemin en iyi gönderileri'}</p>
  <div class="instop">${top.length?top.map(p=>`<button data-go="post" data-a="${esc(p.id)}"><img src="${esc(thumbOf(p)||'')}" alt="" loading="lazy"><span style="min-width:0;flex:1"><b>${esc((p.cap||'').slice(0,60)||(p.kind==='reel'?'Klip':'Gönderi'))}</b><span>❤️ ${arr(p,'likes').length.toLocaleString('tr-TR')} · 💬 ${(p.cc||0).toLocaleString('tr-TR')} · ${new Date(p.t||0).toLocaleDateString('tr-TR')}</span></span></button>`).join(''):'<p class="insnote">Henüz gönderin yok.</p>'}</div>
  <p class="insh">Aktif hikâyeler</p><div id="inss" class="insg">${card(S.stories.filter(x=>x.u===ME()&&now-x.t<DAY).length,'Aktif hikâye')}<div class="insc"><b id="insv">…</b><span>Hikâye görüntülenmesi</span></div></div>
  <p class="insnote">Sayılar senin bildirimlerinden hesaplanır; kendi etkileşimlerin sayılmaz. Bir kişi gönderini beğenip vazgeçerse bildirim kaydı yine de sayılabilir.</p>`;
  const mineS=S.stories.filter(x=>x.u===ME()&&now-x.t<DAY);
  Promise.all(mineS.map(x=>S.api.views(x.id).then(v=>v.filter(y=>y.id!==ME()).length).catch(()=>0))).then(a=>{const e=s.querySelector('#insv');if(e)e.textContent=a.reduce((x,y)=>x+y,0).toLocaleString('tr-TR')});
 };
 try{const safe=(f,...x)=>{try{return typeof f==='function'?Promise.resolve(f(...x)).catch(()=>[]):Promise.resolve([])}catch(e){return Promise.resolve([])}};const[ns,posts]=await Promise.all([safe(S.api.notifsSince,Date.now()-60*864e5),safe(S.api.userPosts,ME())]);cache={ns,posts};render()}
 catch(e){console.warn('istatistik',e);box.innerHTML='<p class="insnote">İstatistikler yüklenemedi. Bağlantını kontrol et.</p>'}
 s.addEventListener('click',e=>{const b=e.target.closest('[data-ind]');if(!b)return;days=+b.dataset.ind;s.querySelectorAll('[data-ind]').forEach(x=>x.classList.toggle('on',x===b));render()});
}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="insights"]'))return;e.preventDefault();e.stopPropagation();insightsSheet()},true);

/* ---------- v16.1: Insta + TikTok + X + WhatsApp karışımı arayüz ----------
   Ana sayfada üstte akış sekmeleri (Senin için / Takip / Favoriler), X tarzı yazı paylaşımı,
   profilde "Yazılar" sekmesi. Var olan hiçbir özellik kaldırılmadı. */
const TXI='<svg class="i" viewBox="0 0 24 24"><path d="M5 6h14M5 11h14M5 16h9"/></svg>';
function feedSeg(){const m=S.feedMode||'fy',b=(k,t)=>`<button class="${m===k?'on':''}" data-fm="${k}">${t}</button>`;
 return `<div class="fseg" role="tablist">${b('fy','Senin için')}${b('fl','Takip')}${b('fav','Favoriler')}</div>`}
function txComposer(){if(!S.me)return'';return `<button class="txcomp" data-act="txpost">${av(ME(),36,'no')}<span>Ne düşünüyorsun?</span><i>Yaz</i></button>`}
const TXMAX=500;
function txSheet(){
 const s=sheet('Yazı paylaş',`<div class="txed">${av(ME(),40,'no')}<textarea id="txin" maxlength="${TXMAX}" rows="5" placeholder="Ne düşünüyorsun?" aria-label="Yazın"></textarea></div><div class="txft"><small id="txn">0 / ${TXMAX}</small><button class="btn pri" id="txgo" disabled>Paylaş</button></div><p class="mute small" style="margin:10px 2px 0">${S.me?.priv?'Hesabın gizli: yazını sadece takipçilerin görür.':'Yazın takipçilerinde ve “Senin için” akışında görünür.'}</p>`,{confirmClose:true});
 const ta=s.querySelector('#txin'),go2=s.querySelector('#txgo'),n=s.querySelector('#txn');
 s._ok=true;setTimeout(()=>ta.focus(),250);
 ta.addEventListener('input',()=>{const v=ta.value.trim();n.textContent=ta.value.length+' / '+TXMAX;go2.disabled=!v;s._ok=!v});
 go2.addEventListener('click',async()=>{const cap=ta.value.trim().slice(0,TXMAX);if(!cap)return;go2.disabled=true;go2.textContent='Paylaşılıyor…';
  try{const t2=Date.now();const id=await S.api.createPost({kind:'post',media:[],f:'',cap,loc:'',t:t2,...visFor(t2,'post'),tags:hashtags(cap),ar:'1',pp:[],pu:[],alt:'',hl:false,nc:false});
   try{notifyNew(cap,id,null,[])}catch(e){}
   s._ok=true;ta.value='';close(s);toast('Yazın paylaşıldı');if(cur.v!=='home')tab('home');else draw(true)}
  catch(er){go2.disabled=false;go2.textContent='Paylaş';toast('Paylaşılamadı, internetini kontrol edip tekrar dene')}});
 return s}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-fm]');
 if(f){e.preventDefault();e.stopPropagation();const k=f.dataset.fm;if(S.feedMode===k)return scrollTo({top:0,behavior:'smooth'});S.feedMode=k;ls.set(accountSettingKey('kare-feed'),k);haptic&&haptic();draw();scrollTo(0,0);return}
 if(e.target.closest('[data-act="txpost"]')){e.preventDefault();e.stopPropagation();txSheet()}
},true);
/* Mesajlar: WhatsApp tarzı filtreler */
function dmChips(list){const f=S.dmf||'all',un=list.filter(c=>c.last.from!==ME()&&(c.seen?.[ME()]||0)<c.last.t).length,g=list.filter(c=>c.g).length;
 const b=(k,t)=>`<button class="${f===k?'on':''}" data-dmf="${k}">${t}</button>`;
 return `<div class="dmchips">${b('all','Tümü')}${b('un','Okunmamış'+(un?' '+un:''))}${g?b('g','Gruplar'):''}<button data-act="newgroup2">Yeni grup</button></div>`}
document.addEventListener('click',e=>{const d=e.target.closest('[data-dmf]');if(d){e.preventDefault();e.stopPropagation();S.dmf=d.dataset.dmf;draw();return}
 if(e.target.closest('[data-act="newgroup2"]')){e.preventDefault();e.stopPropagation();const n=document.querySelector('[data-act="newdm"]');if(n)n.click()}},true);
if(window.KARE_MOCK)window.__kt={pushOpen,ME:()=>ME(),S:()=>S,cur:()=>cur,draw:(a,b)=>draw(a,b),vaStart,vaParse,vaFind,vaWakeHit,get VA(){return VA},vaInSpeakable:()=>vaInSpeakable(),vaReadMode:()=>vaReadMode()};

/* ---------- Kare sesli asistan ----------
   "Ayşe'ye mesaj gönder akşam geliyorum", "Mert'i ara", "Zeynep'i görüntülü ara", "bildirimleri aç" ...
   Konuşma tanıma: tarayıcıda varsa Web Speech (Android Chrome, iPhone Safari); yoksa (iPhone'da ana ekran uygulaması,
   uygulama içi WebView) ses kaydedilip Kare sunucusuna (Workers AI Whisper) gönderilir. Ses saklanmaz.
   Uygulama açıkken isteğe bağlı "Hey Kare" dinleme. Uygulama KAPALIYKEN dinleme web'de mümkün değil (yerel uygulama gerekir). */
const VA={busy:false,sheet:null,rec:null,wake:null,wakeOn:false};
const SRC=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
const VA_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const VA_STANDALONE=()=>matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
/* Web Speech yalnızca Safari/Chrome sekmesinde güvenilir; iPhone ana ekran uygulamasında ve WebView'de sunucuya düşülür */
const vaWebSpeech=()=>!!SRC()&&!VA_IOS;
/* Tek mikrofon akışı: izin bir kez istenir, açık kaldığı sürece her dinleme aynı akışı kullanır.
   Uygulama arka plana geçince, kamera/arama açılınca ya da çıkışta kapatılır. */
async function vaMic(){const m=VA.mic;if(m&&m.getAudioTracks().some(t=>t.readyState==='live'))return m;
 if(VA.micP)return VA.micP;VA.diag.mic++;if(VA.diag.mic===3)vaDiag('mikrofon tekrar istendi');VA.micP=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(st=>{VA.mic=st;VA.micP=null;try{ls.set('kare-mic-ok','1')}catch(e){}return st},e=>{VA.micP=null;throw e});return VA.micP}
function vaMicDrop(){try{VA.mic?.getTracks().forEach(t=>t.stop())}catch(e){}VA.mic=null}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')vaMicDrop()});
setInterval(()=>{if(VA.mic&&(!ME()||CALL||document.querySelector('.camwrap,.cam')))vaMicDrop()},1000);
/* JS'de \\b Türkçe harflerde (ö, ı, ş…) çalışmaz; kelime kontrolü boşluklarla yapılır */
const vaHasWord=(t,ws)=>ws.some(w=>(' '+t+' ').includes(' '+w+' '));
/* sesli yanıt bitince bir düğmeye kendiliğinden bas (dokunmadan devam) */
const vaAfterSpeech=(sel,ms=400)=>{const w=()=>{if(!VA.sheet)return;if('speechSynthesis' in window&&speechSynthesis.speaking)return setTimeout(w,200);VA.sheet.querySelector(sel)?.click()};setTimeout(w,ms)};
const vaTr=s=>(s||'').toLocaleLowerCase('tr').replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();

/* ---- konuşmayı yazıya çevir ---- */
function vaListenWeb(onPart){return new Promise((res,rej)=>{const r=new(SRC())();VA.rec=r;r.lang='tr-TR';r.interimResults=true;r.continuous=false;let fin='';
 r.onresult=e=>{let tmp='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t}onPart?.(fin||tmp)};
 r.onerror=e=>rej(new Error(e.error||'hata'));r.onend=()=>{VA.rec=null;res(fin.trim())};try{r.start()}catch(e){rej(e)}})}
async function vaListenServer(onPart){
 const stream=await vaMic();
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported?.(m))||'';
 const mr=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:32000}:{});const parts=[];VA.rec={stop:()=>mr.state!=='inactive'&&mr.stop()};
 /* sessizlik algılama: 1,4 sn sessizlik ya da 12 sn sonra kayıt biter */
 const ac=new(window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaStreamSource(stream),an=ac.createAnalyser();an.fftSize=512;src.connect(an);const buf=new Uint8Array(an.fftSize);
 /* iPhone: dokunmadan açılan ses ölçer uyuyabiliyor (hep sessizlik okur). Uyandır; uyanmazsa ölçmeden 5 sn kaydet */
 try{ac.resume?.().catch?.(()=>{})}catch(e){}
 let spoke=false,quietAt=0;const t0=Date.now();
 const tick=setInterval(()=>{if(ac.state!=='running'){if(Date.now()-t0>5000){spoke=true;VA.rec?.stop?.()}return}an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));const loud=pk>10;onPart?.(loud?'●':'');
  if(loud){spoke=true;quietAt=0}else if(spoke){quietAt=quietAt||Date.now();if(Date.now()-quietAt>1400)VA.rec?.stop?.()}
  if(Date.now()-t0>12000||(!spoke&&Date.now()-t0>6000))VA.rec?.stop?.()},120);
 const done=new Promise(r=>{mr.ondataavailable=e=>e.data.size&&parts.push(e.data);mr.onstop=r});mr.start(250);await done;
 clearInterval(tick);ac.close?.();VA.rec=null;
 if(!spoke)return '';
 onPart?.('Anlamaya çalışıyorum…');
 const base=await pushUrl(),tok=await S.api.idToken?.();if(!base||!tok)throw new Error('sunucu');
 const r=await fetch(base+'/stt',{method:'POST',headers:{authorization:'Bearer '+tok,'content-type':mime||'audio/webm'},body:new Blob(parts,{type:mime||'audio/webm'})});
 if(!r.ok)throw new Error(r.status===429?'sinir':'sunucu');return (await r.json()).metin||''}
const vaListen=onPart=>vaWebSpeech()?vaListenWeb(onPart):vaListenServer(onPart);

/* ---- kişi bulma: takip ettiklerin ve sohbet ettiklerin arasında ---- */
const VA_EK=/(?:'|’)?(?:ya|ye|na|ne|yı|yi|yu|yü|nı|ni|nu|nü|ı|i|u|ü|a|e|la|le|yla|yle|ın|in|un|ün|nın|nin|nun|nün)$/;
/* Türkçe harfleri sadeleştir: ses tanıma "Ayşe"yi "Ayse", "Çağrı"yı "Cagri" yazabiliyor */
const vaFold=s=>vaTr(s).replace(/[ş]/g,'s').replace(/[ı]/g,'i').replace(/[ğ]/g,'g').replace(/[ç]/g,'c').replace(/[ö]/g,'o').replace(/[ü]/g,'u').replace(/[âà]/g,'a').replace(/[^a-z0-9 ._]/g,'');
function vaLev(a,b){if(a===b)return 0;if(!a.length||!b.length)return Math.max(a.length,b.length);let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
function vaPeople(){const ids=new Set([...(S.me?.fol||[]),...(S.chats||[]).filter(c=>!c.g).map(c=>c.m?.find(x=>x!==ME()))].filter(Boolean));ids.delete(ME());
 const ppl=[...ids].map(id=>({id,h:vaFold(U(id).h||''),n:vaFold(U(id).n||'')}));
 const grp=(S.chats||[]).filter(c=>c.g&&c.n).map(c=>({id:'g:'+c.id,cid:c.id,g:1,h:'',n:vaFold(c.n)}));return [...ppl,...grp]}
function vaFind(raw){const r0=vaTr(raw).replace(/^@/,'').replace(/\b(grubu(na|nu)?|grub(a|u))\b/,'').trim();if(!r0)return [];
 const qs=[...new Set([r0,r0.replace(VA_EK,'')].map(vaFold).filter(Boolean))],first=s=>s.split(' ')[0];
 const sc=p=>{let b=0;for(const x of qs){const xs=x.replace(/[\s._]/g,'');
  if(p.h===x||p.n===x)b=Math.max(b,100);else if(first(p.n)===x)b=Math.max(b,90);else if(p.h.replace(/[._]/g,'')===xs)b=Math.max(b,85);
  else if(p.n.startsWith(x)||p.h.startsWith(x))b=Math.max(b,60);else if(x.length>2&&(p.n.includes(x)||p.h.includes(x)))b=Math.max(b,40);
  else if(x.length>3){const d=Math.min(vaLev(x,first(p.n)),vaLev(x,p.n),vaLev(first(x),first(p.n))+(x.includes(' ')?0:0),vaLev(xs,p.h.replace(/[._]/g,'')));if(d<=1)b=Math.max(b,55);else if(d===2&&x.length>5)b=Math.max(b,30)}}return b};
 return vaPeople().map(p=>({...p,s:sc(p)})).filter(p=>p.s>0).sort((a,b)=>b.s-a.s)}

/* ---- komut çözümleme ---- */
function vaParse(text){let t=vaTr(text).replace(/^(hey |hi )?kare\b[ ,]*/,'');
 let m;
 if(/^(teşekkürler|teşekkür ederim|sağ ol|tamam|kapat|bu kadar|yok|hiçbir şey|gerek yok)$/.test(t))return{k:'bye'};
 if(/neler yapabilirsin|ne yapabiliyorsun|yardım|komutlar/.test(t))return{k:'help'};
 if(/^(tekrar|bir daha|yeniden)\s*(oku|söyle|et)?$/.test(t))return{k:'repeat'};
 if(/^(sesli mesajı\s+)?(oynat|dinlet|çal)$/.test(t)||/^sesli mesajı dinle$/.test(t))return{k:'play'};
 if(/karanlık|gece mod/.test(t))return{k:'theme',v:'dark'};
 if(/aydınlık|açık mod|gündüz mod/.test(t))return{k:'theme',v:'light'};
 if(m=t.match(/^(.+?)\s+sesli\s+mesaj\s+(?:gönder|at|yolla)/)||t.match(/^(.+?)\s+ses\s+kaydı\s+(?:gönder|at)/))return{k:'voice',who:m[1]};
 if(m=t.match(/^(.+?)\s+hikaye(?:si|sini|lerini)?\s*(?:aç|göster|izle)|^(.+?)\s+hikâye(?:si|sini|lerini)?\s*(?:aç|göster|izle)/))return{k:'story',who:m[1]||m[2]};
 if(/hikaye|hikâye/.test(t)&&/(izle|aç|göster)/.test(t))return{k:'stories'};
 if(/^(saat kaç|saat)$/.test(t))return{k:'time'};
 if(/(okunmamış|yeni) mesaj|mesajlar[ıi]m[ıi]? oku|kim yazdı|mesaj var m[ıi]/.test(t))return{k:'unread'};
 if(m=t.match(/^(?:cevap|yanıt)la\s*[:,]?\s*(.+)$/)||t.match(/^(?:cevap|yanıt)\s+(?:ver|yaz|gönder)?\s*[:,]?\s*(.+)$/))return{k:'reply',text:m[1]};
 if(m=t.match(/^(.+?)\s+(?:ne yazmış|ne demiş|ne dedi)$/)||t.match(/^(.+?)\s+(?:son\s+)?mesaj[ıi]n[ıi]?\s+oku$/))return{k:'read',who:m[1].replace(/(?:'|’)?n[ıi]n$|(?:'|’)?[ıi]n$/,'')};
 if(m=t.match(/^(.+?)\s+takip\s+et$/))return{k:'follow',who:m[1]};
 if(m=t.match(/^(.+?)\s+(görüntülü)\s+(?:ara|konuş)(?:\s|$)/)||t.match(/^(.+?)\s+(?:ara|telefon et|çal)(?:\s|$)/))return{k:'call',who:m[1].replace(/^(beni|bana)\s+/,''),video:/görüntülü/.test(t)};
 m=t.match(/^(.+?)\s+(?:bir\s+)?(?:mesaj\s+)?(?:gönder|yolla|yaz|at)(?:\s+(.*)|$)/);
 if(m&&!/^(mesaj|yeni)$/.test(m[1]))return{k:'msg',who:m[1].replace(/\s+mesaj$/,''),text:(m[2]||'').replace(/^(ki|diye|şunu|şöyle)(\s+(yaz|de|söyle))?\s+/,'').trim()};
 m=t.match(/^(.+?(?:'|’)?(?:ya|ye|a|e))\s+(.+)\s+(?:de|diye yaz|de bakalım)$/);if(m)return{k:'msg',who:m[1],text:m[2]};
 if(m=t.match(/^(.+?)\s+(?:profilini|sayfasını)\s+aç/))return{k:'profile',who:m[1]};
 if(/mesaj(lar)?[ıi]? ?aç|sohbetler/.test(t))return{k:'tab',tab:'dms',say:'Mesajlar açılıyor'};
 if(/bildirim/.test(t))return{k:'tab',tab:'notif',say:'Bildirimler açılıyor'};
 if(/klip|reels/.test(t))return{k:'tab',tab:'reels',say:'Klipler açılıyor'};
 if(/profil(im)?/.test(t))return{k:'tab',tab:'me',say:'Profilin açılıyor'};
 if(/ana ?sayfa|akış/.test(t))return{k:'tab',tab:'home',say:'Ana sayfa'};
 if(/kamera|fotoğraf çek|video çek|paylaş/.test(t))return{k:'cam',say:'Kamera açılıyor'};
 if(/keşfet|ara(ma)?$/.test(t))return{k:'tab',tab:'explore',say:'Keşfet açılıyor'};
 return{k:'?'}}

/* ---- arayüz ---- */
const VA_IC='<svg class="i" viewBox="0 0 24 24"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>';
function vaSheet(){const s=sheet('Kare Asistan',`<div class="vabox"><div class="vawave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
 <p class="vatext" id="vaText" aria-live="polite">Dinliyorum…</p><div id="vaAct"></div>
 <p class="vahint">“Neler yapabilirsin?” diye sorabilirsin. Örnek: “Ayşe'ye mesaj gönder akşam geliyorum” · “Mert'e sesli mesaj gönder” · “mesajlarımı oku”</p>
 <label class="vawake"><input type="checkbox" id="vaWake" ${VA.wakeOn?'checked':''}><span>“Hey Kare” deyince dinle<small>Uygulama açıkken kendiliğinden dinler; dokunmana gerek yok. ${vaWebSpeech()?'Ses tanıma cihazında yapılır.':'Bu cihazda konuşma algılanan kısa parçalar Kare sunucusunda yazıya çevrilir, ses saklanmaz.'}</small>${VA.denied?'<small style="color:#e8365b">Mikrofon izni verilmemiş; telefonun ayarlarından izin ver.</small>':''}</span></label>
 <div class="vawake vaseg"><span>Gelen mesajları sesli oku<small>Uygulama açıkken yeni mesaj gelince okur, sonra seni dinler: söylediğin cümle cevap olarak gider. “oynat”, “aç”, “sonra” da diyebilirsin.</small></span>
 <div class="vaseg-b" role="radiogroup">${[['full','Kim + mesaj'],['name','Sadece kim'],['off','Kapalı']].map(([v,t])=>`<button role="radio" aria-checked="${vaReadMode()===v}" class="${vaReadMode()===v?'on':''}" data-vread="${v}">${t}</button>`).join('')}</div>
 <div class="vakim" ${vaReadMode()==='off'?'hidden':''}><span class="vakim-l">Kimlerin mesajı okunsun?</span>
 <div class="vaseg-b" role="radiogroup">${[['all','Herkes'],['sel','Seçtiğim kişiler']].map(([v,t])=>`<button role="radio" aria-checked="${vaKimMode()===v}" class="${vaKimMode()===v?'on':''}" data-vkim="${v}">${t}</button>`).join('')}</div>
 <div class="vakim-box" ${vaKimMode()==='sel'?'':'hidden'}><input class="vakim-q" type="search" placeholder="Kişi ya da grup ara" aria-label="Kişi ara"><div class="vakim-list"></div><small class="vakim-n"></small></div></div></div>
 <small class="vanote">Uygulama kapalıyken dinleme şu an mümkün değil; bu, iPhone ve Android uygulamalarında ayrıca eklenmeli.</small></div>`);
 vaKimBind(s);
 s.querySelectorAll('[data-vread]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.vread;s.querySelector('.vakim').hidden=v==='off';ls.set(accountSettingKey('kare-hey-oku-v2'),v==='off'?'0':v==='name'?'name':'1');s.querySelectorAll('[data-vread]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)})}));
 s.querySelector('#vaWake').addEventListener('change',e=>{VA.wakeOn=e.target.checked;ls.set(accountSettingKey('kare-hey-v2'),VA.wakeOn?'1':'0');VA.wakeOn?vaWakeStart():vaWakeStop()});
 VA.sheet=s;const ob=new MutationObserver(()=>{if(!s.isConnected||s.classList.contains('out')){ob.disconnect();VA.rec?.stop?.();VA.sheet=null;VA.busy=false;clearInterval(vaTimer);if(VA.wakeOn)setTimeout(vaWakeStart,600)}});ob.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 return s}
const vaSay=(t,cls='')=>{const e=VA.sheet?.querySelector('#vaText');if(e){e.textContent=t;e.className='vatext '+cls}};
const vaAct=h=>{const e=VA.sheet?.querySelector('#vaAct');if(e)e.innerHTML=h};
/* Tek konuşma noktası. iPhone'da mikrofon açıkken telefon sesi ahizeye/sessize alıyor: konuşmadan önce mikrofonu bırak.
   iOS'ta cancel()'dan hemen sonra speak() bazen yutuluyor; kısa bekle. Takılı kalan 'speaking' durumunu temizle. */
VA.diag={mic:0,said:0,ok:0,err:0,sent:0};
function vaDiag(kind,extra){try{if(window.KARE_MOCK||!window.Sentry||VA.diag.sent>=4)return;VA.diag.sent++;Sentry.captureMessage('sesli-asistan: '+kind,{level:'info',extra:{...VA.diag,...extra,ios:VA_IOS,standalone:VA_STANDALONE(),voices:speechSynthesis?.getVoices?.().length,tr:!!speechSynthesis?.getVoices?.().find(v=>/^tr/i.test(v.lang)),unlocked:!!VA.ttsOk,micLive:!!VA.mic,as:navigator.audioSession?.type||'-',v:'18.3'}})}catch(e){}}
function vaTTS(t,done){if(!('speechSynthesis' in window)){done?.();return}
 /* iPhone ana ekran uygulamasında, uygulama açıldıktan sonra hiç dokunulmadıysa ses çıkmaz: okumayı ilk dokunuşa bırak */
 if(VA_IOS&&!VA.ttsOk){if(VA.ttsPend){const o=VA.ttsPend;VA.ttsPend=null;o.done?.(false)}VA.ttsPend={t,done};clearTimeout(VA.pendT);vaInState('🔊 Ekrana dokun, okuyayım');
  VA.pendT=setTimeout(()=>{const p=VA.ttsPend;VA.ttsPend=null;p?.done?.(false)},20000);return}
 vaTTSNow(t,done)}
function vaTTSNow(t,done){
 /* iPhone sessiz modu (zil kapalı) web sesini kısıyor: konuşurken ses oturumunu 'oynatma'ya al, böylece sessiz modda da duyulur.
    Mikrofon açıksa oturum zaten kayıt+oynatma; mikrofonu bırakmıyoruz (bırakınca iPhone her seferinde izin soruyor). */
 try{if(navigator.audioSession&&!VA.mic)navigator.audioSession.type='playback'}catch(e){}
 VA.diag.said++;
 let fin=false;const end=ok=>{if(fin)return;fin=true;VA.speaking=false;try{if(navigator.audioSession&&navigator.audioSession.type==='playback')navigator.audioSession.type='auto'}catch(e){}clearTimeout(VA.ttsT);ok?VA.diag.ok++:VA.diag.err++;done?.(ok)};
 const go=()=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;u.rate=1.02;u.volume=1;
  let started=false;u.onstart=()=>{started=true;VA.ttsOk=true};u.onend=()=>end(started||true);u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')vaDiag('konuşma hatası',{e:e.error});end(false)};
  VA.speaking=true;speechSynthesis.speak(u);try{speechSynthesis.resume()}catch(e){}
  VA.ttsT=setTimeout(()=>{if(!started){VA.ttsOk=false;vaDiag('konuşma başlamadı',{len:t.length})}end(started)},Math.min(16000,2500+t.length*95))}catch(e){end(false)}};
 if(speechSynthesis.speaking||speechSynthesis.pending){try{speechSynthesis.cancel()}catch(e){}VA.tap?go():setTimeout(go,120)}else go()}
function vaSpeak(t){VA.last=t;vaTTS(t)}

async function vaStart(prefill,follow){if(VA.busy){/* takip dinlemesi sürerken yeni komut gelirse onu bırak, yenisini çalıştır */if(VA.following&&(prefill||!follow)){VA.followAbort=true;try{VA.rec?.stop?.()}catch(e){}setTimeout(()=>vaStart(prefill,follow),200)}return}VA.busy=true;VA.following=!!follow&&!prefill;VA.followAbort=false;vaWakeStop();if(VA.inBusy){VA.inCancel=true;VA.inBusy=false;try{VA.inRec?.stop?.()}catch(e){}vaInClose()}
 if(!VA.sheet)vaSheet();VA.sheet.classList.add('listening');if(!follow){vaAct('');vaSay(prefill?'':'Dinliyorum…')}
 let text=prefill||'';
 if(!text){try{text=await vaListen(p=>p&&p!=='●'?(follow?0:vaSay(p)):0)}catch(e){VA.busy=false;VA.sheet?.classList.remove('listening');VA.following=false;if(VA.followAbort){VA.followAbort=false;return}if(follow)return;
  vaSay(e.message==='not-allowed'||e.name==='NotAllowedError'?'Mikrofon izni verilmedi. Ayarlardan Kare\'ye mikrofon izni verebilirsin.':e.message==='sinir'?'Çok fazla istek; biraz sonra tekrar dene.':'Ses anlaşılamadı.','err');vaRetry();return}}
 VA.sheet?.classList.remove('listening');VA.following=false;
 if(VA.followAbort){VA.followAbort=false;VA.busy=false;return}
 if(!text){VA.busy=false;if(follow){vaSay('Başka bir şey olursa “Hey Kare” de.');return}vaSay('Bir şey duyamadım.','err');vaRetry();return}
 vaSay('“'+text+'”');await vaRun(vaParse(text),text);VA.busy=false}
function vaRetry(){vaAct(`<div class="vabtns"><button class="btn pri" data-va="again">Tekrar dinle</button><button class="btn" data-va="type">Yazarak söyle</button></div>`)}

/* konuşmaya uygun metin: emojiler ve bağlantılar okunmaz, tür ne olursa olsun anlaşılır cümle */
const vaClean=x=>String(x||'').replace(/https?:\/\/\S+/g,'bir bağlantı').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').replace(/\s+/g,' ').trim();
function vaKind(l){const k=l?.k||'t';return k==='t'?null:k==='img'?'bir fotoğraf gönderdi':k==='video'?'bir video gönderdi':k==='voice'?'sesli mesaj gönderdi':k==='poll'?'bir anket gönderdi':k==='post'?'bir gönderi paylaştı':k==='story'?'hikâyene yanıt verdi':k==='call'?(vaClean(l.x)||'aradı'):k==='like'?'mesajını beğendi':k==='sys'?null:'bir mesaj gönderdi'}
const vaPrev=c=>{const l=c?.last;if(!l)return'';const k=vaKind(l),x=vaClean(l.x);return k?(k+(x&&['poll','story'].includes(l.k)?': '+x:'')):(x||(l.x?'bir emoji gönderdi':'bir mesaj'))};
const vaOther=c=>c?.m?.find(x=>x!==ME());
function vaUnreadList(){return (S.chats||[]).filter(c=>c.last&&c.last.from!==ME()&&(c.seen?.[ME()]||0)<c.last.t&&!c.mu?.[ME()]).sort((a,b)=>b.last.t-a.last.t)}
const VA_HELP='Şunları yapabilirim: birine mesaj veya sesli mesaj gönderirim, sesli ya da görüntülü ararım, okunmamış mesajlarını okurum ve cevap veririm, birini takip ederim, hikâyeleri açarım, bildirimleri, mesajları, klipleri ya da kamerayı açarım, saati söylerim, karanlık moda geçerim.';
async function vaRun(c,raw){
 if(c.k==='bye'){vaSpeak('Tamam');return close(VA.sheet)}
 if(c.k==='help'){vaSay('Neler yapabilirim?','ok');vaAct('<ul class="vahelp"><li>“Ayşe\'ye mesaj gönder akşam geliyorum”</li><li>“Mert\'e sesli mesaj gönder”</li><li>“Zeynep\'i görüntülü ara”</li><li>“Mesajlarımı oku” → “cevap ver tamam”</li><li>“Lise ekibine yaz yarın 8\'de”</li><li>“Can\'ın hikâyesini aç”</li><li>“Karanlık moda geç”, “saat kaç”</li></ul>');vaSpeak(VA_HELP);return vaFollowUp()}
 if(c.k==='play'){const cid=VA.ctx||(cur.v==='chat'?cur.a:null);if(!cid){vaSay('Hangi sesli mesajı oynatayım?','err');return vaRetry()}close(VA.sheet);return vaPlayLast(cid)}
 if(c.k==='repeat'){if(VA.last){vaSay(VA.last);vaSpeak(VA.last)}else vaSay('Tekrar edecek bir şey yok.');return}
 if(c.k==='theme'){ls.set('kare-theme',c.v);applyTheme();vaSay(c.v==='dark'?'Karanlık mod açık':'Aydınlık mod açık','ok');vaSpeak(c.v==='dark'?'Karanlık moda geçtim':'Aydınlık moda geçtim');return draw?.(true)}
 if(c.k==='stories'){const st=(S.stories||[]).filter(x=>x.u!==ME());if(!st.length){vaSay('Şu an izlenecek hikâye yok.');return vaSpeak('Şu an hikâye yok')}close(VA.sheet);tab('home');setTimeout(()=>document.querySelector('.stories [data-story]:not([data-story="'+ME()+'"]),.stories .st:not(.me) button')?.click(),400);return}
 if(c.k==='time'){const t='Saat '+new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});vaSay(t,'ok');vaSpeak(t);return}
 if(c.k==='unread'){const l=vaUnreadList();if(!l.length){vaSay('Okunmamış mesajın yok.','ok');vaSpeak('Okunmamış mesajın yok');return}
  const top=l.slice(0,3),who=x=>x.g?(x.n||'Grup'):(U(vaOther(x)).n||handle(vaOther(x)));
  const txt=(l.length>3?l.length+' sohbette yeni mesaj var. ':'')+top.map(x=>who(x)+': '+vaPrev(x)).join('. ');
  VA.ctx=top[0].id;vaSay(l.length+' okunmamış sohbet','ok');
  vaAct('<div class="valist">'+top.map(x=>`<button data-va-open="${esc(x.id)}"><b>${esc(who(x))}</b><span>${esc(vaPrev(x))}</span></button>`).join('')+'</div><p class="vahint">“Cevap ver …” dersen '+esc(who(top[0]))+' kişisine yanıt yazarım.</p>');
  vaSpeak(txt+'. Cevap vermek için, cevap ver de.');return vaFollowUp()}
 if(c.k==='reply'){const cid=VA.ctx||(cur.v==='chat'?cur.a:null);if(!cid){vaSay('Kime cevap vereceğimi bilmiyorum.','err');vaSpeak('Önce kimin mesajını okuyayım?');return vaRetry()}
  const ci=(S.chats||[]).find(x=>x.id===cid);return vaSendMsg(cid,ci?.g?(ci.n||'Grup'):(U(vaOther(ci)||cid.split('_').find(x=>x!==ME())).n||'kişi'),c.text,ci&&!ci.g?vaOther(ci):null)}
 if(c.k==='tab'){vaSpeak(c.say);close(VA.sheet);return tab(c.tab)}
 if(c.k==='cam'){vaSpeak(c.say);close(VA.sheet);return openCamera()}
 if(c.k==='?'){vaSpeak('Bunu anlayamadım');vaAct('<p class="vaerr">Bunu anlayamadım. Kişi adıyla “mesaj gönder” ya da “ara” diyebilirsin.</p>');return vaRetry()}
 const hits=vaFind(c.who);
 if(!hits.length){vaSpeak(c.who+' adında birini bulamadım');vaAct(`<p class="vaerr">“${esc(c.who)}” takip ettiklerin ya da sohbetlerin arasında yok.</p>`);return vaRetry()}
 if(hits[0].g){const cid=hits[0].cid,gn=(S.chats||[]).find(x=>x.id===cid)?.n||'Grup';
  if(c.k==='msg'){if(!c.text){vaSay('Ne yazayım?');vaSpeak('Ne yazayım?');vaAct(`<div class="vabtns"><button class="btn pri" data-va="dictateg" data-cid="${esc(cid)}">Söyle</button></div>`);return vaAfterSpeech('[data-va=dictateg]')}return vaSendMsg(cid,gn,c.text,null)}
  if(c.k==='voice')return vaVoiceNote(cid,gn,null);
  close(VA.sheet);return go('chat',cid)}
 if(hits.length>1&&hits[0].s===hits[1].s){vaAct('<p>Hangisi?</p><div class="vapick">'+hits.slice(0,4).map(h=>`<button data-va-pick="${esc(h.id)}">${av(h.id,34,'no')}<span><b>${esc(U(h.id).n||handle(h.id))}</b><small>@${esc(handle(h.id))}</small></span></button>`).join('')+'</div>');
  VA.pend=c;return}
 return vaDo(c,hits[0].id)}

let vaTimer=null;
function vaDo(c,uid){const name=U(uid).n||handle(uid),cid=[ME(),uid].sort().join('_');
 if(c.k==='voice')return vaVoiceNote(cid,name,uid);
 if(c.k==='story'){const st=(S.stories||[]).filter(x=>x.u===uid);if(!st.length){vaSay(name+' kişisinin güncel hikâyesi yok.');return vaSpeak(name+' hikâye paylaşmamış')}close(VA.sheet);tab('home');setTimeout(()=>document.querySelector('.stories [data-story="'+uid+'"]')?.click(),400);return}
 if(c.k==='profile'){close(VA.sheet);return go('user',uid)}
 if(c.k==='follow'){if(isFol(uid)||pending(uid)){vaSay(name+' zaten takipte.','ok');return vaSpeak(name+' zaten takip ediliyor')}toggleFollow(uid);vaSay(name+' takip edildi ✓','ok');return vaSpeak(name+' takip edildi')}
 if(c.k==='read'){const ci=(S.chats||[]).find(x=>x.id===cid);if(!ci?.last){vaSay(name+' ile henüz mesajın yok.','err');return vaSpeak(name+' ile mesajın yok')}
  const mine=ci.last.from===ME(),t=(mine?'Son mesajı sen yazdın: ':name+' yazmış: ')+vaPrev(ci);VA.ctx=cid;
  vaAct(`<div class="vacard">${av(uid,44,'no')}<div><b>${esc(name)}</b><p class="vamsg">${esc(vaPrev(ci))}</p></div></div><div class="vabtns"><button class="btn" data-va-open="${esc(cid)}">Sohbeti aç</button></div>`);
  vaSpeak(t);return vaFollowUp()}
 if(c.k==='call'){if(CALL){vaSay('Zaten bir aramadasın.','err');return vaSpeak('Zaten bir aramadasın')}if(blocked(uid)||blockedMe(uid)){vaSay('Bu kişiyi arayamazsın.','err');return vaSpeak('Bu kişiyi arayamazsın')}const what=c.video?'görüntülü':'sesli';vaSpeak(name+' '+what+' aranıyor');
  vaConfirm(`${av(uid,44,'no')}<div><b>${esc(name)}</b><small>${what} arama başlıyor…</small></div>`,'Ara',()=>{close(VA.sheet);go('chat',cid);setTimeout(()=>startCall(c.video?'video':'audio'),450)});return}
 if(c.k==='msg'){if(!c.text){vaSpeak('Ne yazayım?');vaSay('Ne yazayım?');VA.busy=false;
   vaAct(`<div class="vabtns"><button class="btn pri" data-va="dictate" data-uid="${esc(uid)}">Söyle</button></div>`);vaAfterSpeech('[data-va=dictate]');return}
  return vaSendMsg(cid,name,c.text,uid)}}
function vaSendMsg(cid,name,text,uid){if(uid&&(blocked(uid)||blockedMe(uid))){vaSay('Bu kişiyle mesajlaşamazsın.','err');return vaSpeak('Bu kişiyle mesajlaşamazsın')}
 const msg=String(text||'').trim().replace(/^./,ch=>ch.toLocaleUpperCase('tr'));if(!msg){vaSay('Mesaj boş.','err');return vaRetry()}
 vaSpeak(name+' kişisine gönderiyorum: '+msg);
 vaConfirm(`${uid?av(uid,44,'no'):''}<div><b>${esc(name)}</b><p class="vamsg">${esc(msg)}</p></div>`,'Gönder',async()=>{vaAct('<p>Gönderiliyor…</p>');const ok=await sendTo(cid,{k:'t',x:msg});
  if(ok!==false){VA.ctx=cid;vaSay('Gönderildi ✓','ok');vaSpeak('Gönderildi');setTimeout(()=>VA.sheet&&close(VA.sheet),1300)}else{vaSay('Gönderilemedi.','err');vaRetry()}})}
/* "Ayşe'ye sesli mesaj gönder": konuşma bitince (1,5 sn sessizlik ya da 60 sn) kaydı gönderir */
async function vaVoiceNote(cid,name,uid){vaSpeak(name+' için sesli mesajı dinliyorum. Bitirince sus.');
 let stream;try{stream=await vaMic()}catch(e){vaSay('Mikrofon izni yok.','err');return vaRetry()}
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m))||'';const mr=new MediaRecorder(stream,mime?{mimeType:mime}:{});const parts=[];
 const ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.fftSize);
 let spoke=false,quiet=0,cancel=false;const t0=Date.now();VA.sheet?.classList.add('listening');
 vaAct(`<div class="vacard">${uid?av(uid,44,'no'):''}<div><b>${esc(name)}</b><small id="vaRecT">Kayıt: 0 sn — konuş</small></div></div><div class="vabtns"><button class="btn pri" data-va="recstop">Bitir ve gönder</button><button class="btn" data-va="reccancel">İptal</button></div>`);
 VA.recStop=c=>{cancel=!!c;mr.state!=='inactive'&&mr.stop()};
 const iv=setInterval(()=>{an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));if(pk>12){spoke=true;quiet=0}else if(spoke)quiet=quiet||Date.now();
  const sec=Math.round((Date.now()-t0)/1000),el=VA.sheet?.querySelector('#vaRecT');if(el)el.textContent='Kayıt: '+sec+' sn'+(spoke?'':' — konuş');
  if((spoke&&quiet&&Date.now()-quiet>1600)||Date.now()-t0>60000||(!spoke&&Date.now()-t0>8000))VA.recStop(!spoke)},120);
 mr.ondataavailable=e=>e.data.size&&parts.push(e.data);
 mr.onstop=()=>{clearInterval(iv);ac.close?.();VA.sheet?.classList.remove('listening');VA.recStop=null;
  const dur=Math.round((Date.now()-t0)/1000-(quiet?(Date.now()-quiet)/1000:0));
  if(cancel||dur<1){vaSay(cancel?'Sesli mesaj iptal edildi.':'Çok kısa.');return vaAct('')}
  const f=new File(parts,'ses.'+((mime||'').includes('mp4')?'m4a':'webm'),{type:(mime||'audio/webm').split(';')[0]});
  try{sendVoice(f,Math.max(1,dur),cid);VA.ctx=cid;vaSay('Sesli mesaj gönderiliyor ✓','ok');vaAct('');vaSpeak('Gönderdim');setTimeout(()=>VA.sheet&&close(VA.sheet),1400)}catch(e){vaSay('Gönderilemedi.','err');vaRetry()}};
 mr.start(250)}
/* okuduktan sonra kısa süre "cevap ver ..." komutunu bekle (yalnızca cihazda ses tanıma varsa; yoksa düğme) */
function vaFollowUp(){if(!VA.sheet)return;const box=VA.sheet.querySelector('#vaAct');box?.insertAdjacentHTML('beforeend','<div class="vabtns" style="margin-top:8px"><button class="btn pri" data-va="again">Cevap ver / yeni komut</button></div>');
 /* konuşma modu: okuma bitince 1 kez daha dinle — "cevap ver …" ya da yeni komut için "Hey Kare" demeye gerek yok */
 const wait=()=>{if(!VA.sheet||VA.busy)return;if('speechSynthesis' in window&&speechSynthesis.speaking)return setTimeout(wait,300);setTimeout(()=>VA.sheet&&!VA.busy&&vaStart('',true),250)};setTimeout(wait,600)}
/* onay sırasında sesle "evet/gönder" (hemen) ya da "hayır/iptal" — yalnızca cihazda ses tanıma varsa */
/* sayaç sürerken sesli "evet/iptal". Dönüş: 1 yapıldı, -1 iptal, 0 anlaşılmadı */
function vaYnHear(t,run){t=vaTr(t||'');if(!VA.go||VA.go!==run)return 1;
 if(vaHasWord(t,['hayır','iptal','dur','vazgeç','gönderme','arama','bekle'])){clearInterval(vaTimer);VA.go=null;vaSay('İptal edildi.');vaAct('');vaSpeak('İptal ettim');return -1}
 if(vaHasWord(t,['evet','gönder','tamam','ara','olur','hemen','yolla','tabii'])){VA.go();return 1}return 0}
function vaYesNo(){try{VA.yn?.abort?.()}catch(e){}VA.ynHold=0;const run=VA.go;if(!run||VA.denied)return;
 /* kendi sesli yanıtımızı ("…gönderiyorum") onay sanmamak için konuşma bitince dinlemeye başla */
 const go=()=>{if(VA.go!==run||!VA.sheet)return;if(VA.speaking||('speechSynthesis' in window&&speechSynthesis.speaking))return setTimeout(go,150);
  if(!vaWebSpeech()){/* iPhone: kaydı sunucuda çöz. Konuşma duyulunca sayaç bekler, yoksa "iptal" yetişmezdi */
   let dead=false;VA.yn={abort:()=>{dead=true;VA.ynHold=0;try{mine?.stop?.()}catch(e){}}};const me=VA.yn;let mine=null;
   vaListenServer(p=>{mine=mine||VA.rec;if(p&&!dead)VA.ynHold=Date.now()}).then(t=>{if(!dead)vaYnHear(t,run)}).catch(()=>{}).finally(()=>{if(VA.yn===me){VA.yn=null;VA.ynHold=0}});return}
  const r=new(SRC())();VA.yn=r;r.lang='tr-TR';r.interimResults=true;r.continuous=false;
  r.onresult=e=>{if(vaYnHear(Array.from(e.results).map(x=>x[0].transcript).join(' '),run))try{r.abort()}catch(_){}};
  r.onend=()=>{if(VA.yn===r)VA.yn=null};try{r.start()}catch(e){}};setTimeout(go,250)}
/* onay: 3 sn içinde iptal edilmezse yapılır; "Hemen" ile beklemeden */
function vaConfirm(card,lbl,fn){clearInterval(vaTimer);let n=VA.passive?5:3;VA.passive=false;
 vaAct(`<div class="vacard">${card}</div><div class="vabtns"><button class="btn pri" data-va="go">${lbl} (${n})</button><button class="btn" data-va="cancel">İptal</button></div>`);
 VA.go=()=>{clearInterval(vaTimer);VA.go=null;try{VA.yn?.abort?.()}catch(e){}VA.yn=null;VA.ynHold=0;fn()};vaYesNo();
 vaTimer=setInterval(()=>{const b=VA.sheet?.querySelector('[data-va=go]');if(!b){clearInterval(vaTimer);return}if(VA.speaking||('speechSynthesis' in window&&speechSynthesis.speaking)||(VA.ynHold&&Date.now()-VA.ynHold<8000))return;n--;if(n<=0)VA.go?.();else b.textContent=lbl+' ('+n+')'},1000)}

document.addEventListener('click',e=>{
 if(e.target.closest('[data-act="voice"]')){e.preventDefault();e.stopPropagation();return vaStart()}
 const b=e.target.closest('[data-va],[data-va-pick],[data-va-open]');if(!b||!VA.sheet?.contains(b))return;e.preventDefault();e.stopPropagation();
 if(b.dataset.vaPick){const c=VA.pend;VA.pend=null;return c&&vaDo(c,b.dataset.vaPick)}
 if(b.dataset.vaOpen){const id=b.dataset.vaOpen;close(VA.sheet);return go('chat',id)}
 const k=b.dataset.va;
 if(k==='go')return VA.go?.();
 if(k==='recstop')return VA.recStop?.(false);
 if(k==='reccancel')return VA.recStop?.(true);
 if(k==='dictateg'){const cid=b.dataset.cid,gn=(S.chats||[]).find(x=>x.id===cid)?.n||'Grup';VA.busy=true;VA.sheet.classList.add('listening');vaSay('Dinliyorum…');vaAct('');
  return vaListen(p=>p&&p!=='●'?vaSay(p):0).then(t=>{VA.sheet?.classList.remove('listening');VA.busy=false;if(t)vaSendMsg(cid,gn,t,null);else{vaSay('Bir şey duyamadım.','err');vaRetry()}}).catch(()=>{VA.busy=false;vaRetry()})}
 if(k==='cancel'){clearInterval(vaTimer);VA.go=null;try{VA.yn?.abort?.()}catch(e){}VA.yn=null;vaSay('İptal edildi.');return vaAct('')}
 if(k==='again')return vaStart();
 if(k==='type'){try{VA.rec?.stop?.()}catch(e){}vaAct('<form class="vatype"><input name="t" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Örn. Ayşe\'ye geliyorum yaz" aria-label="Komut yaz"><button class="btn pri">Tamam</button></form>');
  const f=VA.sheet?.querySelector('.vatype');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const t=f.t.value.trim();if(!t)return;f.querySelector('button').disabled=true;const run=n=>{if(VA.busy&&n<30)return setTimeout(()=>run(n+1),100);vaStart(t)};run(0)});f.t.focus();return}
 if(k==='dictate'){const uid=b.dataset.uid;VA.busy=true;VA.sheet.classList.add('listening');vaSay('Dinliyorum…');vaAct('');
  vaListen(p=>p&&p!=='●'?vaSay(p):0).then(t=>{VA.sheet?.classList.remove('listening');VA.busy=false;if(t)vaDo({k:'msg',text:t},uid);else{vaSay('Bir şey duyamadım.','err');vaRetry()}}).catch(()=>{VA.busy=false;vaSay('Ses anlaşılamadı.','err');vaRetry()})}
},true);

/* ---- "Hey Kare": uygulama açık ve ön plandayken kendiliğinden dinler (dokunmaya gerek yok) ----
   Varsayılan açık; asistan ekranından kapatılabilir. Kamera, arama ve sesli mesaj kaydı sırasında durur.
   Tarayıcıda ses tanıma varsa (Android Chrome, iPhone Safari sekmesi) cihazın kendi tanıması kullanılır.
   Yoksa (iPhone ana ekran uygulaması, uygulama içi WebView) yalnızca konuşma algılanan kısa parçalar sunucuya
   gönderilir, "Hey Kare" ile başlamıyorsa atılır; ses saklanmaz. */
const vaBlocked=()=>!!(VA.sheet||VA.inBusy||CALL||document.querySelector('.camwrap,.cam')||(typeof rec!=='undefined'&&rec)||VA.busy||document.visibilityState!=='visible'||!ME());
const VA_WAKE_RE=/(?:^|\s)(?:hey|hi|hay|ey|hei)\s*(?:kare|kar[ae]|care)(?=$|[\s,])(.*)$/;
function vaWakeHit(t){const m=vaTr(t).match(VA_WAKE_RE);return m?{rest:m[1].trim()}:null}
function vaDot(on){document.querySelectorAll('[data-act="voice"]').forEach(b=>b.classList.toggle('vaon',!!on))}
function vaWakeStart(){if(!VA.wakeOn||VA.wake||vaBlocked())return;
 if(vaWebSpeech()&&!/Android/i.test(navigator.userAgent)){const r=new(SRC())();VA.wake=r;r.lang='tr-TR';r.continuous=true;r.interimResults=true;
  r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const h=vaWakeHit(e.results[i][0].transcript);if(h&&e.results[i].isFinal){vaWakeStop();haptic?.();vaStart(h.rest.length>3?h.rest:'');return}}};
  r.onend=()=>{VA.wake=null;vaDot(false);if(VA.wakeOn)setTimeout(vaWakeStart,700)};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){VA.denied=true;VA.wakeOn=false}};
  try{r.start();vaDot(true)}catch(e){VA.wake=null}return}
 vaWakeServer()}
async function vaWakeServer(){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return;
 let stream;try{stream=await vaMic()}catch(e){VA.denied=true;VA.wakeOn=false;return}
 if(!VA.wakeOn||vaBlocked()){return}
 const ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.fftSize);
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m))||'';
 let mr=null,parts=[],t0=0,quiet=0,stopped=false,noise=6;
 const W={stop(){stopped=true;clearInterval(iv);try{mr&&mr.state!=='inactive'&&mr.stop()}catch(e){}ac.close?.();vaDot(false)}};VA.wake=W;vaDot(true);
 const send=async blob=>{if(blob.size<3000)return;try{const base=await pushUrl(),tok=await S.api.idToken?.();if(!base||!tok)return;
   const r=await fetch(base+'/stt?w=1',{method:'POST',headers:{authorization:'Bearer '+tok,'content-type':mime||'audio/webm'},body:blob});if(!r.ok){if(r.status===429)VA.cool=Date.now()+60e3;return}
   const h=vaWakeHit((await r.json()).metin||'');if(h&&!stopped&&!VA.busy){W.stop();VA.wake=null;haptic?.();vaStart(h.rest.length>3?h.rest:'')}}catch(e){}};
 const iv=setInterval(()=>{if(stopped)return;if(vaBlocked()||!VA.wakeOn){W.stop();VA.wake=null;return}
  an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));
  if(!mr){noise=noise*0.98+Math.min(pk,30)*0.02;
   if(pk>Math.max(12,noise*2.2)&&!(VA.cool>Date.now())){parts=[];mr=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:24000}:{});mr.ondataavailable=e=>e.data.size&&parts.push(e.data);
    const m0=mr;m0.onstop=()=>send(new Blob(parts,{type:mime||'audio/webm'}));m0.start(200);t0=Date.now();quiet=0}}
  else{const loud=pk>Math.max(10,noise*1.8);if(loud)quiet=0;else quiet=quiet||Date.now();
   /* "Hey Kare, Ayşe'ye mesaj gönder …" tam cümle: 1 sn sessizlik ya da 10 sn sonunda parça kapanır */
   if((quiet&&Date.now()-quiet>1000)||Date.now()-t0>10000){const m0=mr;mr=null;try{m0.stop()}catch(e){}}}},100)}
function vaWakeStop(){try{VA.wake?.abort?VA.wake.abort():VA.wake?.stop?.()}catch(e){}VA.wake=null;vaDot(false)}
document.addEventListener('visibilitychange',()=>document.visibilityState==='visible'?setTimeout(vaWakeStart,600):vaWakeStop());
/* kamera/arama/kayıt bitince yeniden başlat */
setInterval(()=>{if(VA.wakeOn&&!VA.wake&&!vaBlocked())vaWakeStart()},4000);
setTimeout(()=>{const v=ls.get(accountSettingKey('kare-hey-v2'));VA.wakeOn=v==='1';vaWakeStart()},2500);

/* ---- Gelen mesajları sesli okuma ----
   Uygulama açıkken yeni mesaj gelince: kim yazdı + mesaj (ya da tür: fotoğraf, sesli mesaj…) okunur, ekranda küçük bir
   kart çıkar. Ardından birkaç saniye "Hey Kare" demeden komut beklenir: "cevap ver …", "oynat", "aç", "sonra".
   Okuma modu: tam (kim + mesaj) · yalnızca kim · kapalı. Varsayılan: tam. Sessize alınmış sohbetler, o an açık sohbet,
   arama/kamera sırasında okunmaz; art arda gelenler sıraya alınır, aynı kişiden çok mesaj tek seferde özetlenir. */
VA.inSeen={};VA.inQ=[];VA.inInit=false;
/* kimlerin mesajı okunsun: 'all' ya da seçilen kişi/grup kimlikleri (grup: 'g:'+sohbet) */
const vaKimSel=()=>{const v=ls.json(accountSettingKey('kare-hey-kim'));return Array.isArray(v)?v:null};
const vaKimMode=()=>vaKimSel()?'sel':'all';
const vaKimOk=c=>{const sel=vaKimSel();if(!sel)return true;return c.g?sel.includes('g:'+c.id):sel.includes(c.last?.from)};
function vaKimCands(){const out=[],seen=new Set();
 const chats=[...(S.chats||[])].sort((a,b)=>(b.last?.t||0)-(a.last?.t||0));
 for(const c of chats){if(c.g){const id='g:'+c.id;if(!seen.has(id)){seen.add(id);out.push({id,n:c.n||'Grup',g:1,c})}}else{const u=c.m?.find(x=>x!==ME());if(u&&!seen.has(u)&&!blocked(u)){seen.add(u);out.push({id:u,n:U(u).n||handle(u),h:handle(u)})}}}
 for(const u of S.me?.fol||[]){if(u&&u!==ME()&&!seen.has(u)&&!blocked(u)){seen.add(u);out.push({id:u,n:U(u).n||handle(u),h:handle(u)})}}
 return out}
function vaKimBind(s){const box=s.querySelector('.vakim-box'),list=s.querySelector('.vakim-list'),q=s.querySelector('.vakim-q'),cnt=s.querySelector('.vakim-n');if(!box)return;
 const save=a=>ls.set(accountSettingKey('kare-hey-kim'),a===null?'':JSON.stringify(a));
 const draw=()=>{const sel=vaKimSel()||[],f=vaFold(q.value.trim().toLowerCase());let c=vaKimCands();
  if(f)c=c.filter(x=>vaFold((x.n||'').toLowerCase()).includes(f)||vaFold((x.h||'').toLowerCase()).includes(f));
  c.sort((a,b)=>(sel.includes(b.id)?1:0)-(sel.includes(a.id)?1:0));
  list.innerHTML=c.slice(0,40).map(x=>`<label class="vakim-p"><input type="checkbox" data-kid="${esc(x.id)}" ${sel.includes(x.id)?'checked':''}>${x.g?groupAv(chatInfo(x.c.id),32):av(x.id,32,'no')}<span><b>${esc(x.n)}</b>${x.g?'<small>Grup</small>':x.h?`<small>@${esc(x.h)}</small>`:''}</span></label>`).join('')||'<small class="vakim-e">Henüz mesajlaştığın ya da takip ettiğin kimse yok.</small>';
  cnt.textContent=sel.length?sel.length+' kişi/grup seçili. Sadece onların mesajları okunur.':'Kimse seçili değil: hiçbir mesaj okunmaz. Listeden seç.'};
 list.addEventListener('change',e=>{const i=e.target.closest('[data-kid]');if(!i)return;const sel=new Set(vaKimSel()||[]);i.checked?sel.add(i.dataset.kid):sel.delete(i.dataset.kid);save([...sel]);cnt.textContent=sel.size?sel.size+' kişi/grup seçili. Sadece onların mesajları okunur.':'Kimse seçili değil: hiçbir mesaj okunmaz. Listeden seç.'});
 q.addEventListener('input',draw);
 s.querySelectorAll('[data-vkim]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.vkim;save(v==='sel'?(vaKimSel()||[]):null);box.hidden=v!=='sel';s.querySelectorAll('[data-vkim]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});if(v==='sel')draw()}));
 if(!box.hidden)draw()}
const vaReadMode=()=>{const v=ls.get(accountSettingKey('kare-hey-oku-v2'));return v==='1'?'full':v==='name'?'name':'off'};
/* hesap başına ayrı takip: bir hesaptan yazıp diğerine geçince o mesaj yeni hesapta okunur
   (sohbet kimliği iki hesapta aynı olduğu için tek ortak liste mesajı 'görüldü' sanıyordu) */
VA.inSeenBy={};
function vaInCollect(){const me=ME();if(!me||!S.chats)return;const first=!VA.inInit;VA.inInit=true;
 if(VA.inMe!==me){VA.inQ=VA.inQ.filter(x=>x.me===me);VA.inMe=me}
 const seen=VA.inSeenBy[me]||(VA.inSeenBy[me]={});
 for(const c of S.chats){const l=c.last,lt=l?.t||0,prev=seen[c.id];seen[c.id]=Math.max(prev||0,lt);
  if(first||!l||!arr(c,'m').includes(me)||l.from===me||l.k==='sys')continue;
  /* bu hesapta ilk kez görülen sohbet: yalnızca okunmamış ve 3 dakikadan yeni ise oku */
  if(prev===undefined){if((c.seen?.[me]||0)>=lt||Date.now()-lt>180000)continue}
  else if(lt<=prev||Date.now()-lt>90000)continue;
  if(!vaKimOk(c)||hidden(l.from)||hiddenWord(l.x)||c.mu?.[me]||(cur.v==='chat'&&cur.a===c.id&&document.visibilityState==='visible'))continue;
  const req=chatReq(c),q=VA.inQ.find(x=>x.cid===c.id);if(q){q.n++;q.c=c;q.req=req}else VA.inQ.push({cid:c.id,c,n:1,me,req})}}
function vaInSpeakable(){return vaReadMode()!=='off'&&document.visibilityState==='visible'&&!CALL&&!VA.sheet&&!VA.busy&&!VA.inBusy&&!document.querySelector('.camwrap,.cam')&&!(typeof rec!=='undefined'&&rec)&&!VA.speaking}
function vaSpeakP(t){return new Promise(res=>{VA.last=t;if(!('speechSynthesis' in window))return setTimeout(res,1200);vaTTS(t,ok=>{if(VA.diag.said<=2||!ok)vaDiag(ok?'mesaj okundu':'mesaj okunamadı');setTimeout(res,150)})})}
async function vaInNext(){vaInCollect();if(!VA.inQ.length||!vaInSpeakable())return;
 const it=VA.inQ.shift(),c=(S.chats||[]).find(x=>x.id===it.cid)||it.c,l=c.last,from=l.from;if(!l)return;
 const name=U(from).n||handle(from),where=c.g?(c.n||'grup'):'',mode=vaReadMode();
 const head=(c.g?where+' grubunda '+name:name)+(it.n>1?', '+it.n+' mesaj gönderdi':'');
 const body=mode==='name'?(it.n>1?'':' sana yazdı'):(it.n>1?'. Sonuncusu: ':' ')+(vaKind(l)?vaPrev(c):'yazdı: '+vaPrev(c));
 const say=mode==='name'?head+body:head+body;
 if(it.req){VA.inBusy=true;vaInCard(c,from,name,'mesaj isteği',l,it.n);await vaSpeakP(name+' sana mesaj isteği gönderdi');VA.inBusy=false;setTimeout(()=>{if(!VA.inBusy)vaInClose()},6000);return}
 VA.ctx=c.id;VA.inBusy=true;vaInCard(c,from,name,where,l,it.n);
 await vaSpeakP(say);
 /* okuduktan sonra doğrudan dinle: söylediğin cümle o kişiye cevap olarak gider ("cevap ver" demeye gerek yok).
    Kısa komutlar ayrıca çalışır: "oynat", "aç", "sonra/geç/kapat". Gönderim yine 3 sn sayaçla ve "iptal" ile durdurulabilir. */
 if(!VA.denied&&document.visibilityState==='visible'&&!VA.sheet&&!it.req){const first=name.split(' ')[0];
  vaInState('🎙 Konuş, cevabın '+first+"'e gider… (“oynat”, “aç”, “sonra” da diyebilirsin)");vaWakeStop();vaInCardOn(true);
  VA.inCancel=false;let t='',heard=false;const lp=vaListen(p=>{if(p){heard=true;if(p!=='●')vaInState('“'+p+'”')}});VA.inRec=VA.rec;
  const stopper=new Promise(r=>{const t0=Date.now();const iv=setInterval(()=>{const lim=heard?20000:8000;if(Date.now()-t0>lim||VA.inCancel){clearInterval(iv);try{VA.inRec?.stop?.()}catch(e){}setTimeout(()=>r(''),600)}},250);lp.finally(()=>clearInterval(iv))});
  try{t=await Promise.race([lp,stopper])}catch(e){t=''}
  VA.inRec=null;vaInCardOn(false);if(VA.inCancel||VA.sheet){VA.inCancel=false;return}
  const raw=String(t||'').trim();t=vaTr(raw);VA.inBusy=false;
  if(t){const w=t.split(' ').length;
   if(w<=2&&vaHasWord(t,['sonra','geç','boşver','kapat','vazgeç','iptal'])){vaInClose();return}
   if(w<=3&&vaHasWord(t,['oynat','dinle','dinlet','çal'])){vaInClose();return vaPlayLast(c.id)}
   if(w<=2&&vaHasWord(t,['aç','göster'])){vaInClose();return go('chat',c.id)}
   /* "cevap ver …/yanıtla …" denirse ön ek atılır; geri kalan her şey cevap metnidir */
   const reply=raw.replace(/^\s*(cevap\s+ver|yanıtla|cevapla|yaz|de\s*ki)[\s,:]*/i,'').trim();
   if(reply.replace(/[^\p{L}\p{N}]/gu,'').length>=2){vaInClose();VA.ctx=c.id;VA.passive=true;return vaStart('cevap ver '+reply)}}
  vaInState(t?'Anlayamadım. “Cevap ver”e dokunabilirsin.':'Bir şey duymadım.');setTimeout(()=>{if(!VA.inBusy)vaInClose()},5000);return}
 VA.inBusy=false;setTimeout(()=>{if(!VA.inBusy)vaInClose()},6000)}
function vaInCard(c,from,name,where,l,n){vaInClose();document.querySelector('.mbanner')?.remove();vaClearSysNotif(c.id);const d=document.createElement('div');d.className='vain';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
 d.innerHTML=`${av(from,40,'no')}<div class="vain-t"><b>${esc(name)}${where?' · '+esc(where):''}${n>1?` <i>${n}</i>`:''}</b><span>${esc(vaPrev(c))}</span><small class="vain-s"></small></div>
 <div class="vain-b">${l.k==='voice'?'<button data-vin="play">Oynat</button>':''}<button data-vin="reply">Cevap ver</button><button data-vin="open">Aç</button><button data-vin="x" aria-label="Kapat">✕</button></div>`;
 d.dataset.cid=c.id;document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'))}
const vaInCardOn=on=>document.querySelector('.vain')?.classList.toggle('lis',on);
const vaInState=t=>{const e=document.querySelector('.vain .vain-s');if(e)e.textContent=t};
function vaInClose(){document.querySelectorAll('.vain').forEach(d=>{d.classList.remove('on');setTimeout(()=>d.remove(),250)})}
function vaPlayLast(cid){go('chat',cid);let n=0;const t=setInterval(()=>{const bs=[...document.querySelectorAll('.bub.vb[data-play]:not(.me)')];if(bs.length){clearInterval(t);bs[bs.length-1].click()}else if(++n>25)clearInterval(t)},200)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vin]');if(!b)return;if(VA.ttsPend){clearTimeout(VA.pendT);const p=VA.ttsPend;VA.ttsPend=null;p.done?.(false)}e.preventDefault();e.stopPropagation();const cid=b.closest('.vain')?.dataset.cid,k=b.dataset.vin;VA.rec?.stop?.();VA.inBusy=false;vaInClose();
 if(k==='play')return vaPlayLast(cid);if(k==='open')return go('chat',cid);if(k==='reply'){VA.ctx=cid;return vaStart('',true)}},true);
setInterval(()=>{vaInCollect();vaInNext()},1200);

/* iPhone/Safari: sesli okuma ilk kez bir dokunuşla başlatılmazsa sonradan gelen okumalar sessiz kalır; ilk dokunuşta sessizce kilidi aç */
(()=>{const un=e=>{try{if(!('speechSynthesis' in window))return;
  if(VA.ttsPend){if(e?.target?.closest?.('[data-vin]'))return;const p=VA.ttsPend;VA.ttsPend=null;clearTimeout(VA.pendT);VA.tap=true;try{vaTTSNow(p.t,p.done)}finally{VA.tap=false}return}
  if(!VA.unlockTried){VA.unlockTried=true;VA.ttsOk=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='tr-TR';speechSynthesis.speak(u)}}catch(e){}};
 ['touchend','click','keydown','pointerup'].forEach(ev=>window.addEventListener(ev,un,{capture:true,passive:true}))})();

/* Okuma açıkken uygulamanın üst bildirimi çıkmasın; tek bildirim alttaki okuma kartı olsun */
function vaInOwns(c){try{return vaReadMode()!=='off'&&vaKimOk(c)&&!CALL&&document.visibilityState==='visible'}catch(e){return false}}
/* Uygulama açıkken ve sesli okuma açıkken telefon bildirimi (üstten gelen) gönderilmesin: sunucuya "ön plandayım" bilgisi.
   Seçili kişi modunda yalnızca o kişilerin bildirimleri bastırılır. Uygulama kapanınca/arka plana geçince silinir. */
VA.fgAt=0;VA.fgKey='';
setInterval(()=>{try{if(!ME()||!S.api?.setFg)return;const vis=document.visibilityState==='visible';const on=vis&&vaReadMode()!=='off';
 const sel=vaKimSel();const key=on?JSON.stringify(sel||'all'):'';const n=Date.now();
 if(key!==VA.fgKey||(on&&n-VA.fgAt>40000)){VA.fgKey=key;VA.fgAt=n;S.api.setFg(on?{t:n,all:!sel,sel:(sel||[]).slice(0,60)}:null).catch(()=>{})}}catch(e){}},2500);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&VA.fgKey&&S.api?.setFg){VA.fgKey='';S.api.setFg(null).catch(()=>{})}});

/* aynı mesajın telefon bildirimi zaten geldiyse kaldır: tek bildirim kalsın */
function vaClearSysNotif(cid){try{navigator.serviceWorker?.ready?.then(r=>r.getNotifications?.()).then(ns=>(ns||[]).forEach(n=>{if(n.tag===cid||n.data?.c===cid)n.close()})).catch(()=>{})}catch(e){}}

/* ===================== Olaylar ve başlangıç ===================== */
let pAvUrl=null;
let lastTap=0,lastTapEl=null,lpT=null,lpFired=false,lpXY=null;
document.addEventListener('pointerdown',e=>{lpFired=false;const b=e.target.closest('.chat [data-mid]');if(!b)return;lpXY=[e.clientX,e.clientY];clearTimeout(lpT);lpT=setTimeout(()=>{lpFired=true;haptic(10);msgMenu(b.dataset.mid)},450)});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>clearTimeout(lpT)));
/* the click that follows a long press must not hit the menu that just opened under the finger */
addEventListener('click',e=>{if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault()}},true);
/* measured from the start point: iOS Safari doesn't report movementX/Y for touch pointers */
document.addEventListener('pointermove',e=>{if(lpXY&&Math.abs(e.clientX-lpXY[0])+Math.abs(e.clientY-lpXY[1])>8)clearTimeout(lpT)});
/* reels: hold to pause */
let rhold=null;document.addEventListener('pointerdown',e=>{const r=e.target.closest('.reel');if(!r||e.target.closest('button,a'))return;rhold=setTimeout(()=>{const v=r.querySelector('video');v.pause();r.classList.add('held');rhold='held'},260)});
document.addEventListener('pointerup',e=>{if(rhold==='held'){const r=document.querySelector('.reel.held');if(r){r.classList.remove('held');r.querySelector('video').play().catch(()=>{})}rhold='skip';setTimeout(()=>rhold=null,50);return}clearTimeout(rhold);rhold=null});

const pushRecent=r=>{const l=ls.json(accountSettingKey('kare-recent'),[]).filter(x=>x!==r);l.unshift(r);ls.set(accountSettingKey('kare-recent'),JSON.stringify(l.slice(0,15)))};
document.addEventListener('click',async e=>{
 const t=e.target,c=s=>t.closest(s);
 if(c('.sheet')||c('.story')||c('.tmodal'))return;
 if(lpFired){lpFired=false;return}
 if(rhold==='skip'||Date.now()-(S.fastEnd||0)<450)return;
 const rc=c('[data-recent]');if(rc)pushRecent(rc.dataset.recent);
 if(c('[data-go-auth]')){cur={v:c('[data-go-auth]').dataset.goAuth};return draw()}
 const act=c('[data-act]')?.dataset.act;
 if(act==='a2hs')return a2hs();
 if(act==='google'){try{await S.api.google()}catch(er){err(er)}return}
 if(act==='showpw'){const i=c('label').querySelector('input');i.type=i.type==='password'?'text':'password';return}
 if(act==='verified'){const b=c('[data-act]');b.disabled=true;try{const u=await S.api.reload();if(u.emailVerified){S.au=u;afterAuth()}else toast('Henüz doğrulanmamış. Gmail\'indeki bağlantıya dokundun mu?')}catch(er){err(er)}b.disabled=false;return}
 if(act==='resend'){try{await S.api.sendVerify();toast('Doğrulama bağlantısı tekrar gönderildi')}catch(er){err(er)}return}
 if(act==='logout')return confirmSheet('Çıkış yapılsın mı?',accts().length>1?'Bu hesaptan çıkacaksın, diğer hesabına geçilecek.':'','Çıkış yap',logoutCurrent);
 if(c('#pav')){const pav=c('#pav'),[f]=await pick(false,'image/*');if(f&&pav.isConnected){if(pAvUrl)URL.revokeObjectURL(pAvUrl);pAv=f;pAvUrl=URL.createObjectURL(f);pav.querySelector('.av').innerHTML=`<img src="${esc(pAvUrl)}" alt="">`}return}
 /* chat bubbles */
 const mb=c('.chat [data-mid]');
 if(mb&&!c('[data-go]')&&!c('video')){const n=Date.now();if(n-lastTap<320&&lastTapEl===mb){lastTap=0;const m=chatMsgs.find(x=>x.id===mb.dataset.mid);if(!m)return;S.api.react(cur.a,mb.dataset.mid,m?.re?.[ME()]==='❤️'?null:'❤️').catch(err);return}lastTap=n;lastTapEl=mb;
  if(c('[data-play]'))return playVoice(c('[data-play]').dataset.play);if(c('[data-view]')){const u=c('[data-view]').dataset.view;return viewImage(u)}return}
 if(c('[data-back]'))return back();
 if(c('[data-tab]'))return tab(c('[data-tab]').dataset.tab);
 if(c('[data-mention]')){uidOfHandle(c('[data-mention]').dataset.mention).then(u=>{if(u)u===ME()?tab('me'):go('user',u);else toast('Kullanıcı bulunamadı')});return}
 if(c('[data-hashtag]'))return go('tag',c('[data-hashtag]').dataset.hashtag);
 if(c('[data-place]'))return go('place',c('[data-place]').dataset.place);
 if(c('[data-sugg]'))return go('people',{t:'Senin için öneriler',sugg:1,l:[]});
 if(c('[data-dis]')){const u=c('[data-dis]').dataset.dis;S.me.dis=[...arr(S.me,'dis'),u];draw(true);S.api.updateMe({dis:arr(S.me,'dis').slice(-200)}).catch(()=>{});return}
 if(c('[data-go]')){const g=c('[data-go]');if(g.dataset.go==='user'&&g.dataset.a===ME())return tab('me');if(g.dataset.go==='user')ptab='grid';return go(g.dataset.go,g.dataset.a)}
 if(c('[data-story]'))return openStory(c('[data-story]').dataset.story);
 if(c('[data-hl]')){const u=c('[data-hl]').dataset.u,h=(S.hl[u]||[]).find(x=>x.id===c('[data-hl]').dataset.hl);if(!h)return;return openStory(u,h)}
 if(c('[data-sarc]')){const st=S.stories.find(x=>x.id===c('[data-sarc]').dataset.sarc);if(st)openStory(ME(),null,st);return}
 if(c('[data-arct]')){cur.a=c('[data-arct]').dataset.arct;return draw(true)}
 if(c('[data-dmt]')){cur.a=c('[data-dmt]').dataset.dmt;return draw(true)}
 if(c('[data-st]')){cur.st=c('[data-st]').dataset.st;return draw()}
 if(c('[data-tm]')){cur.tm=c('[data-tm]').dataset.tm;return draw(true)}
 if(c('[data-recdel]')){const r=c('[data-recdel]').dataset.recdel;ls.set(accountSettingKey('kare-recent'),JSON.stringify(ls.json(accountSettingKey('kare-recent'),[]).filter(x=>x!==r)));return draw()}
 if(c('[data-follow]'))return toggleFollow(c('[data-follow]').dataset.follow);
 if(c('[data-acc]')){const u=c('[data-acc]').dataset.acc;try{await S.api.updateMe({ok:[...new Set([...arr(S.me,'ok'),u])]});S.api.notify(u,{k:'acc'}).catch(()=>{});toast(handle(u)+' artık seni takip ediyor')}catch(er){err(er)}return}
 if(c('[data-rej]')){const u=c('[data-rej]').dataset.rej;try{await S.api.updateMe({rej:[...new Set([...arr(S.me,'rej'),u])],rejT:{...(S.me.rejT||{}),[u]:Date.now()}})}catch(er){err(er)}return}
 if(c('[data-rmf]')){const u=c('[data-rmf]').dataset.rmf;confirmSheet('Takipçi çıkarılsın mı?',esc(handle(u))+' artık gönderilerini göremeyecek. Çıkarıldığına dair bildirim almaz.','Çıkar',async()=>{try{await S.api.updateMe({ok:arr(S.me,'ok').filter(x=>x!==u),rej:[...new Set([...arr(S.me,'rej'),u])],rejT:{...(S.me.rejT||{}),[u]:Date.now()}});cur.a.l=cur.a.l.filter(x=>x!==u);draw(true)}catch(er){err(er)}});return}
 if(c('[data-unblock]'))return unblock(c('[data-unblock]').dataset.unblock);
 if(c('[data-unmute]'))return toggleMute(c('[data-unmute]').dataset.unmute);
 if(c('[data-hwdel]')){const w=c('[data-hwdel]').dataset.hwdel;try{await S.api.updateMe({hw:arr(S.me,'hw').filter(x=>x!==w)})}catch(er){err(er)}return}
 if(c('[data-cft]')){const u=c('[data-cft]').dataset.cft;S.cf=S.cf.includes(u)?S.cf.filter(x=>x!==u):[...S.cf,u];draw(true);try{await S.api.setCF(S.cf)}catch(er){err(er)}return}
 if(c('[data-pt]')){ptab=c('[data-pt]').dataset.pt;return draw(true)}
 if(c('[data-qe]')){const f=c('form'),i=f.querySelector('input');i.value+=c('[data-qe]').dataset.qe;i.focus();return}
 if(act==='feedmode')return menuSheet([{t:(S.feedMode==='fy'?'✓ ':'')+'Senin için',ic:I.star,f:()=>{S.feedMode='fy';ls.set(accountSettingKey('kare-feed'),'fy');draw()}},{t:(S.feedMode==='fl'?'✓ ':'')+'Takip ettiklerin',ic:I.users,f:()=>{S.feedMode='fl';ls.set(accountSettingKey('kare-feed'),'fl');draw()}},{t:(S.feedMode==='fav'?'✓ ':'')+'Favoriler',ic:I.star,f:()=>{S.feedMode='fav';ls.set(accountSettingKey('kare-feed'),'fav');draw()}},{t:'Favorileri düzenle',ic:I.edit,f:favSheet}]);
 if(act==='favedit')return favSheet();
 if(act==='fymode'){S.feedMode='fy';ls.set(accountSettingKey('kare-feed'),'fy');return draw()}
 if(act==='totop'){S.newPill=false;scrollTo({top:0,behavior:'smooth'});return draw(true)}
 if(act==='qclear'){cur.q='';cur.focus=false;return draw()}
 if(act==='recclear'){ls.set(accountSettingKey('kare-recent'),'[]');return draw()}
 if(act==='create')return openCamera();
 if(act==='newreel')return newReel();
 if(act==='addstory')return openCamera('story');
 if(act==='mystory')return openStory(ME());
 if(act==='edit')return editProfile();
 if(act==='acctinfo')return acctSheet();
 if(act==='timemgmt')return timeSheet();
 if(act==='umenu')return userMenu(cur.a);
 if(act==='similar')return similarSheet(c('[data-act]').dataset.u);
 if(act==='newhl')return newHighlight();
 if(act==='sharelink')return copyLink();
 if(act==='shareprof')return qrSheet();
 if(act==='qr')return qrSheet();
 if(act==='instx'){ls.set('kare-inst','1');return draw(true)}
 if(act==='chatinfo')return chatInfoSheet();
 if(act==='recstart')return startRec();
 if(act==='recsend')return stopRec(true);
 if(act==='reccancel')return stopRec(false);
 if(act==='rpcancel'){replyTo=null;paintReply();return}
 if(act==='dmimg'){const f=await pick(true,'image/*,video/*');return f.length===1?sendMediaSheet(f):sendMedia(f)}
 if(act==='dmcam'){const f=await pick(false,'image/*,video/*','environment');return sendMediaSheet(f)}
 if(act==='reqacc'){const cid=cur.a;await S.api.chatFlag(cid,'acc',true).catch(err);const l=chatInfo(cid).c?.last;if(l&&l.from!==ME())S.api.seen(cid,l.t).catch(()=>{});return}
 if(act==='reqdel'){await S.api.chatFlag(cur.a,'hid',Date.now()).catch(err);return back()}
 if(act==='reqblock'){const ci=chatInfo(cur.a);return confirmBlock(ci.other)}
 if(act==='newdm')return newChatSheet();
 if(act==='gosaved'){ptab='saved';return tab('me')}
 if(act==='pwreset')return S.api.reset(S.au.email).then(()=>toast('Şifre sıfırlama bağlantısı Gmail\'ine gönderildi'),err);
 if(act==='tgas'){const v=S.me.as===false;try{await S.api.updateMe({as:v})}catch(er){err(er)}return}
 if(act==='tgpriv')return S.me.priv?confirmSheet('Herkese açık hesaba geçilsin mi?','Herkes gönderilerini görebilir. Bekleyen takip isteklerin otomatik olarak onaylanır.','Herkese açık yap',()=>setPrivate(false),false):confirmSheet('Gizli hesaba geçilsin mi?','Sadece onayladığın takipçiler gönderilerini görebilir. Mevcut takipçilerin kalır.','Gizli yap',()=>setPrivate(true),false);
 if(act==='theme'){const th=ls.get('kare-theme')||'';return menuSheet([['','Sistem'],['light','Açık'],['dark','Koyu']].map(([k,n])=>({t:(th===k?'✓ ':'')+n,f:()=>{ls.set('kare-theme',k);applyTheme();draw(true)}})))}
 if(act==='delacct')return deleteAccount();
 if(act==='fs'||act==='fg'){const u=c('[data-act]').dataset.u;if(!canSee(u))return;return go('people',{t:act==='fs'?'Takipçiler':'Takip edilenler',l:act==='fs'?followers(u):following(u),own:act==='fs'&&u===ME()})}
 const a=c('.post')||c('.reel');if(!a)return;const p=findP(a.dataset.id);if(!p)return;
 if(act==='expand'){a.querySelector('.cp').innerHTML=rich(p.cap);c('[data-act]').remove();return}
 if(act==='rcap'){c('[data-act]').classList.toggle('open');return}
 if(act==='likers'){if(p.hl&&p.u!==ME())return;return go('people',{t:'Beğenenler',l:arr(p,'likes')})}
 if(act==='pmenu')return postMenu(p);
 if(act==='sharepost')return sharePost(p);
 if(c('[data-like]'))return toggleLike(p);
 if(c('[data-cm]'))return comments(p.id);
 if(c('[data-save]'))return toggleSave(p);
 if(c('.mbtn')){if(!S.muted&&S.playing===p.id){S.muted=true;setSound(null)}else{S.muted=false;setSound(p.id)}return}
 if(c('.tagic')){a.querySelector('.slide .ptags')?.parentElement&&a.querySelectorAll('.ptags').forEach(x=>x.classList.toggle('show'));return}
 if(c('[data-dbl]')||(a.classList.contains('reel')&&!c('button'))){const n=Date.now();if(n-lastTap<300&&lastTapEl===a){lastTap=0;clearTimeout(S.tapT);toggleLike(p,true);const pp=a.querySelector('.pop');if(pp){pp.classList.remove('go');void pp.offsetWidth;pp.classList.add('go')}}
  else{lastTap=n;lastTapEl=a;clearTimeout(S.tapT);S.tapT=setTimeout(()=>{if(a.classList.contains('reel')){S.muted=!S.muted;const v=a.querySelector('video');v.muted=S.muted||!!p.mu;if(p.mu&&muOk(p.mu.url)){if(S.muted)mus.pause();else{mus.dataset.p='';playMu(p.mu,'r'+p.id)}}const mi=a.querySelector('.mute-ind');mi.innerHTML=`<span>${S.muted?I.mute:I.vol}</span>`;mi.classList.add('on');setTimeout(()=>mi.classList.remove('on'),700)}else{a.querySelectorAll('.ptags').forEach(x=>x.classList.toggle('show'))}},300)}}
});
function viewImage(u){const s=document.createElement('div');s.className='lightbox';s.innerHTML=`<img src="${esc(tf(u,'c_limit,w_1600,q_auto,f_auto'))}" alt=""><button class="ib" aria-label="Kapat">${I.x}</button>`;s.onclick=()=>s.remove();document.body.appendChild(s)}
document.addEventListener('submit',async e=>{const f=e.target;e.preventDefault();
 if(f.matches('[data-addc]')){const i=f.querySelector('input'),x=i.value.trim();if(!x)return;i.value='';i.blur();if(!await addComment(f.closest('.post').dataset.id,x)&&!i.value)i.value=x;return}
 if(f.id==='cform'){const i=$('#cin');if(!i)return;const x=i.value.trim();if(!x)return;i.value='';await sendTo(cur.a,{k:'t',x:x.slice(0,1000)});return}
 if(f.id==='hwf'){const w=$('#hwi').value.trim().slice(0,30);if(!w)return;try{await S.api.updateMe({hw:[...new Set([...arr(S.me,'hw'),w])].slice(0,200)})}catch(er){err(er)}return}
 const b=f.querySelector('button:not([type=button])');
 if(f.id==='fIn'){b.disabled=true;try{await S.api.signIn($('#ie').value.trim().toLowerCase(),$('#ip').value)}catch(er){err(er)}b.disabled=false}
 if(f.id==='fUp'){if(!$('#utos')?.checked){$('#uerr').textContent='Devam etmek için Kullanım Koşulları\'nı kabul etmelisin';return}const em=$('#ue').value.trim().toLowerCase();if(!validE(em)){$('#uerr').textContent='Geçerli bir @gmail.com adresi yaz';return}if($('#up').value.length<6){$('#uerr').textContent='Şifre en az 6 karakter olmalı';return}
  b.disabled=true;try{await S.api.signUp(em,$('#up').value);try{await S.api.sendVerify()}catch(x){}}catch(er){err(er)}b.disabled=false}
 if(f.id==='fRs'){b.disabled=true;try{await S.api.reset($('#re').value.trim().toLowerCase());toast('Bağlantı gönderildi, Gmail\'ini kontrol et');cur={v:'welcome'};draw()}catch(er){err(er)}b.disabled=false}
 if(f.id==='fPr'){const h=$('#ph').value.trim().toLowerCase(),er=$('#perr');if(!/^[a-z0-9._]{3,24}$/.test(h)){er.textContent='3-24 karakter: küçük harf, rakam, nokta veya alt çizgi';return}
  b.disabled=true;b.textContent='Kontrol ediliyor…';try{if(await S.api.handleTaken(h)){er.textContent='Bu kullanıcı adı alınmış';b.disabled=false;b.textContent='Başla';return}
   let avu='';if(pAv){b.textContent='Fotoğraf yükleniyor…';const cv=document.createElement('canvas'),im=await fileImage(pAv),m=Math.min(im.width,im.height);cv.width=cv.height=640;cv.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,640,640);avu=(await uploadBlob(await canvasBlob(cv))).url}
   await S.api.createProfile({h,n:$('#pn').value.trim().slice(0,30),bio:'',av:avu,fol:[],ok:[],rej:[],blk:[],mut:[],hw:[],priv:false,as:true,t:Date.now()});pAv=null;if(pAvUrl){URL.revokeObjectURL(pAvUrl);pAvUrl=null}}catch(x){err(x);b.disabled=false;b.textContent='Başla'}}
});
document.addEventListener('input',e=>{const id=e.target.id;
 if(id==='q'){cur.q=e.target.value;const el=e.target;draw(true,1);if(document.activeElement!==el){const q=$('#q');if(q){const pos=el.selectionStart;q.focus();q.setSelectionRange(pos,pos)}}}
 if(id==='pq'||id==='cfq'||id==='dq'){if(id==='pq')cur.a.q=e.target.value;if(id==='cfq')cur.q2=e.target.value;if(id==='dq')cur.q3=e.target.value;const el=e.target;draw(true,1);if(document.activeElement!==el){const q=$('#'+id);if(q){const pos=el.selectionStart;q.focus();q.setSelectionRange(pos,pos)}}}
 if(id==='ph'){e.target.value=e.target.value.toLowerCase().replace(/[^a-z0-9._]/g,'')}
 if(id==='cin'&&Date.now()-tyT>3000&&S.chats.some(c=>c.id===cur.a)){tyT=Date.now();S.api.typing(cur.a).catch(()=>{})}});
document.addEventListener('focusin',e=>{if(e.target.id==='q'&&!cur.q&&!cur.focus){cur.focus=true;const el=e.target;draw(true,1);if(document.activeElement!==el)$('#q')?.focus()}});
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.pend&&!document.activeElement?.matches('input,textarea'))draw(true)},60));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(SV)closeStory();else{const s=[...document.querySelectorAll('.sheet')].pop();if(s)close(s);else if(cur.v==='explore'&&cur.focus){cur.focus=false;cur.q='';draw()}}}if(SV&&e.key==='ArrowRight')step(1);if(SV&&e.key==='ArrowLeft')step(-1)});
function routeHash(){const h=decodeURIComponent(location.hash||'');let m;if((m=h.match(/^#p-([A-Za-z0-9]+)$/)))return{v:'post',a:m[1]};if((m=h.match(/^#u-([a-z0-9._]{3,24})$/))){const u=byHandle(m[1]);if(u)return u===ME()?{v:'me'}:{v:'user',a:u}}return null}
addEventListener('hashchange',()=>{if(!S.me)return;const r=routeHash(),h=decodeURIComponent(location.hash||'').match(/^#u-([a-z0-9._]{3,24})$/);if(r){history.replaceState(null,'',location.pathname);go(r.v,r.a)}else if(h){history.replaceState(null,'',location.pathname);uidOfHandle(h[1]).then(u=>{if(!u)return toast('Kullanıcı bulunamadı');u===ME()?tab('me'):go('user',u)})}});
/* pull to refresh */
let ptr=null;document.addEventListener('touchstart',e=>{if(cur.v!=='home'||scrollY>0||document.querySelector('.sheet,.story'))return;ptr={y:e.touches[0].clientY,d:0}},{passive:true});
document.addEventListener('touchmove',e=>{if(!ptr)return;ptr.d=e.touches[0].clientY-ptr.y;const el=$('#ptr');if(el){el.style.height=Math.max(0,Math.min(70,ptr.d*.5))+'px';el.classList.toggle('ready',ptr.d>120)}},{passive:true});
document.addEventListener('touchend',async()=>{if(!ptr)return;const d=ptr.d;ptr=null;const el=$('#ptr');if(d>120&&el){el.classList.add('spin');S.older=[];S.olderDone=false;S._aff=null;S.newPill=false;S.fresh=new Set();await Promise.all([S.api.refreshFeed?.().catch(()=>{}),new Promise(r=>setTimeout(r,700))]);el.classList.remove('spin','ready');el.style.height='0';draw(true)}else if(el)el.style.height='0'});
/* new posts pill */
addEventListener('scroll',()=>{if(scrollY<200&&S.newPill){S.newPill=false;const p=$('.newpill');p&&p.remove()}},{passive:true});

/* ---------- start ---------- */
function stopAll(){if(CALL)endCall(true);unsub.splice(0).forEach(f=>{try{f()}catch(e){}});Object.values(S.privSubs).forEach(f=>{try{f()}catch(e){}});S.privSubs={};S.privPosts={};chatSub&&chatSub();chatSub=null;chatFor=null;migrated=false;clearInterval(S.presT);resetSession()}
let usersReady=false;
function afterAuth(){
 const u=S.au;if(!u.emailVerified){cur={v:'verify'};return draw()}
 stopAll();usersReady=false;cur={v:'load'};draw();
 const lazy=!!S.api.watchUser;
 const userSub=lazy?(cb,er)=>S.api.watchUser(u.uid,me=>{if(me)usersPut([me]);else delete USERS_RAW[u.uid];cb(me)},er):(cb,er)=>S.api.watchUsers(list=>{usersPut(list);cb(USERS_RAW[u.uid]||null)},er);
 unsub.push(userSub(me=>{S.me=me||null;if(S.me&&S.storyDays)watchStoriesFor();
  if(!usersReady){usersReady=true;if(!S.me){cur={v:'profile'};return draw()}startData()}
  else if(cur.v==='profile'&&S.me){startData()}else{if(S.me)syncPrivSubs();if(cur.v!=='chat'&&cur.v!=='reels')draw(true)}},e=>{console.warn('KARE user sync:',e);if(usersReady)return;const fail=()=>{if(usersReady)return;err(e);cur={v:'welcome'};draw()};kareOfflineInit().then(()=>{if(usersReady)return;if(S.me){usersReady=true;cur={v:'home'};startData()}else fail()}).catch(fail)}));
}
/* hikâye dinleyicisi takip listesi değişince yeniden kurulur */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.me&&S.storyDays)watchStoriesFor()});setInterval(()=>{if(S.me&&S.storyDays)watchStoriesFor()},300000);
function watchStoriesFor(days){const n0=Date.now();S.storyDays=[dayKey(n0),dayKey(n0-DAY)];const people=[ME(),...arr(S.me,'fol')].filter(Boolean),key=S.storyDays.join(',')+'|'+people.slice().sort().join(',');if(key===S.storyKey&&S.storyUnsub)return;S.storyKey=key;try{S.storyUnsub?.()}catch(e){}
 S.storyUnsub=S.api.watchStories(S.storyDays,l=>{S.stories=l;if(!['chat','reels'].includes(cur.v))draw(true)},people);unsub.push(()=>{try{S.storyUnsub?.()}catch(e){}S.storyUnsub=null;S.storyKey=''})}
function startData(){rememberAcct();watchCalls();kareOfflineInit();banCheck();setTimeout(pushSetup,2500);if(isAdminMe())setTimeout(()=>admLoad(),3000);
 /* gizli listeleri (sessize alınanlar, favoriler, gizli kelimeler…) herkese açık profil belgesinden yalnızca sana açık priv/lists'e taşı (bir kez) */
 const pvk=S.me?.__pubPv||[];if(pvk.length&&S.api.watchUser)S.api.updateMe(Object.fromEntries(pvk.map(k=>[k,S.me[k]]))).catch(e=>console.warn('KARE priv migrate:',e));
 /* öneriler için son katılanlar; takip ettiklerinin profilleri 10 dk'da bir tazelenir (canlı dinleme yerine) */
 S.api.recentUsers?.(40).then(l=>{usersPut(l.filter(u=>!USERS_RAW[u.id]));drawSoon()}).catch(()=>{});
 clearInterval(S.urT);S.urT=setInterval(()=>{if(document.visibilityState!=='visible'||!S.me||!S.api.getUsers)return;const ids=arr(S.me,'fol').filter(x=>UID_OK.test(x)).slice(0,300);if(ids.length)S.api.getUsers(ids).then(l=>{usersPut(l);drawSoon()}).catch(()=>{})},600000);
 const d0=dayKey(Date.now()),d1=dayKey(Date.now()-DAY);migrateAccountSettings();S.feedMode=ls.get(accountSettingKey('kare-feed'))||'fy';
 unsub.push(S.api.watchPosts(l=>{const top=S.posts[0]?.t||0;S.posts=l.filter(p=>!S.hide?.has(p.id));kareOfflinePersist();if(S.postsReady){const nw=l.filter(p=>p.t>top&&p.u!==ME());if(nw.length){S.fresh=S.fresh||new Set();nw.forEach(p=>S.fresh.add(p.id));if(scrollY>500&&cur.v==='home')S.newPill=true}}S.postsReady=true;if(cur.v!=='reels')draw(true)},e=>{console.warn(e);S.postsReady=true;draw(true)}));
 unsub.push(S.api.watchReels(l=>{S.reels=l;if(cur.v!=='reels')draw(true)},e=>console.warn(e)));
 unsub.push(S.api.watchSaved(l=>{S.saved=Object.fromEntries(l.map(x=>[x.id,x]));if(cur.v==='me')draw(true)}));
 let nt0=0;unsub.push(S.api.watchNotifs(l=>{const nt=nt0;nt0=Math.max(nt0,...l.map(n=>n.t||0));if(nt&&S.api.getUsers){const acc=[...new Set(l.filter(n=>n.k==='acc'&&n.t>nt).map(n=>n.from))].filter(x=>UID_OK.test(x));if(acc.length)S.api.getUsers(acc).then(x=>{usersPut(x);syncPrivSubs();drawSoon()}).catch(()=>{})}if(l.some(n=>(n.k==='req'||n.k==='follow')&&n.t>(FOLS[ME()]?.t||0)))folsNeed(ME(),true);S.notifs=l;if(!['chat','reels'].includes(cur.v))draw(true)}));
 S.storyKey='';watchStoriesFor([d0,d1]);
 unsub.push(S.api.watchChats(l=>{msgBanner(l);S.chats=l;kareOfflinePersist();if(S.chatStart&&chatFor&&l.some(c=>c.id===chatFor)){const f=S.chatStart;S.chatStart=null;f()}if(cur.v==='chat'){if(!l.some(c=>c.id===cur.a)&&chatFor===cur.a&&chatSub){chatSub();chatSub=null;chatFor=null;return tab('home')}const ci=chatInfo(cur.a);if(ci.c&&!ci.req&&$('.reqbar'))draw(true);else if(chatSig(ci)!==S.chatSig){if(!vanishOn(ci.c))$('.vanbar')?.remove();draw(true,1)}else renderChat()}else if(cur.v!=='reels')draw(true)},e=>{console.warn(e);toast('Mesajlar yüklenemedi, bağlantını kontrol et')}));
 {const me0=ME();S.api.getCF().then(l=>{if(ME()===me0)S.cf=l}).catch(()=>{})}
 syncPrivSubs();
 const ping=()=>{if(document.visibilityState==='visible'&&S.me&&S.me.as!==false)S.api.updateMe({ls:Date.now()}).catch(()=>{})};ping();S.presT=setInterval(ping,240000);if(S.pingH)document.removeEventListener('visibilitychange',S.pingH);S.pingH=ping;document.addEventListener('visibilitychange',ping);
 const r=routeHash(),rh=!r&&/^#u-[a-z0-9._]{3,24}$/.test(decodeURIComponent(location.hash||''))?decodeURIComponent(location.hash).slice(3):'';if(r||rh)history.replaceState(null,'',location.pathname);cur=r||{v:'home'};draw();if(rh)uidOfHandle(rh).then(u=>{if(!u)return toast('Kullanıcı bulunamadı');u===ME()?tab('me'):go('user',u)});
}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.Capacitor?.isNativePlatform?.()){const T0=Date.now();let rl=false,hadSW=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{const chk=()=>r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setInterval(chk,10*60e3)}).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{/* first install (clients.claim) is not an update: don't reload a fresh page */if(!hadSW){hadSW=true;return}if(rl)return;if(Date.now()-T0<15000){rl=true;location.reload();return}clearTimeout(toastT);const t=$('#toast');t.innerHTML='Kare güncellendi ✨ <button id="tupd">Yenile</button>';t.classList.add('on');$('#tupd').onclick=()=>{rl=true;location.reload()}})}
(async()=>{
 try{if(window.KARE_MOCK)S.api=snapBatch(window.KARE_MOCK);else S.api=await firebaseApi(acctSlot())}
 catch(e){console.error(e);cur={v:'setup'};draw();return}
 bindAuth();
})();

/* swipe right from the left edge of the feed opens the camera (like Instagram) */

