/* ---------- v4 extras: reposts, profile pins, notes, collections, chat pins, message edit ---------- */
I.repost='<svg class="i" viewBox="0 0 24 24"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>';

/* reposts */
const myRp=()=>arr(S.me,'rp');
const reposted=id=>myRp().some(r=>r?.p===id);
function needPost(id,view){if(findP(id)||id in S.single)return;S.single[id]=null;S.api.getPost(id).then(x=>{S.single[id]=x||{gone:1};if(cur.v===view)draw(true)}).catch(()=>{S.single[id]={gone:1}})}
function feedPosts(){const list=feedPosts0(),ids=new Set(list.map(p=>p.id)),add=[];
 for(const u of following(ME())){if(hidden(u)||muted(u)||!S.users[u]||(S.feedMode==='fav'&&!isFav(u)))continue;
  for(const r of arr(U(u),'rp').slice(0,8)){if(!r?.p||ids.has(r.p)||Date.now()-(r.t||0)>7*DAY)continue;const p=findP(r.p);if(!p){needPost(r.p,'home');continue}
   if(p.gone||p.u===u||!visiblePost(p)||(S.hide&&S.hide.has(p.id)))continue;ids.add(r.p);add.push({...p,_by:u,_rt:r.t})}}
 if(!add.length)return list;add.sort((a,b)=>b._rt-a._rt);const out=[...list];
 for(const x of add){let i=out.findIndex(p=>(p._rt||p.t)<x._rt);if(i<0)i=out.length;out.splice(i,0,x)}return out}
function repostsFor(uid){return arr(U(uid),'rp').map(r=>{const p=r?.p&&findP(r.p);if(!p&&r?.p)needPost(r.p,'user');return p}).filter(p=>p&&!p.gone&&visiblePost(p))}
async function toggleRepost(p){if(p.u===ME())return;if(U(p.u).priv)return toast('Gizli hesapların gönderileri yeniden paylaşılamaz');
 const l=myRp(),on=l.some(r=>r.p===p.id),nl=on?l.filter(r=>r.p!==p.id):[{p:p.id,t:Date.now()},...l].slice(0,100);
 S.me.rp=nl;draw(true);try{await S.api.updateMe({rp:nl});toast(on?'Yeniden paylaşım kaldırıldı':'Yeniden paylaştın · takipçilerin akışında görecek');if(!on)S.api.notify(p.u,{k:'repost',p:p.id,th:thumbOf(p)}).catch(()=>{})}catch(e){S.me.rp=l;draw(true);err(e)}}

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
