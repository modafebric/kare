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
