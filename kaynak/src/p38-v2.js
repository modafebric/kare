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
