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
 return `<div class="xchips">${[['','Senin için'],['_reel','Reels'],['_photo','Fotoğraflar'],['_fol','Takip ettiklerin']].map(([k,t])=>`<button class="${c===k?'on':''}" data-xcat="${k}">${t}</button>`).join('')}${top.map(t=>`<button class="${c===t?'on':''}" data-xcat="${esc(t)}">#${esc(t)}</button>`).join('')}</div>`}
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
