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
