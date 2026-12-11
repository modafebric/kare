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
