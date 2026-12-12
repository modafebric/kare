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
