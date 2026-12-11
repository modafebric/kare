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
 const r=ring===undefined?(liveStories(uid).length&&!hidden(uid)?(S.seen.has(uid)?'seen':hasGreen(uid)?'cf':''):'no'):ring;return `<span class="rg ${r}">${a}${online(uid)&&s<=56&&uid!==ME()&&ring!=='no'?'<i class="on-dot"></i>':''}</span>`}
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
