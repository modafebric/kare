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
