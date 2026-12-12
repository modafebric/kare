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
