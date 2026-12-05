/* v1: one-to-many live broadcast client. API adapter is coordinated with Claude.
Required S.api methods: liveCreate, liveUpdate, liveWatch, liveList, liveJoin,
liveLeave, liveWatchViewers, liveSignal, liveWatchSignal, liveIce, liveWatchIce,
liveComment, liveWatchComments, liveHeart. See rules-onerisi.md. */
const LIVE_CFG={max:8,ice:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]}};
const LIVE={room:null,mode:null,local:null,pcs:new Map(),unsubs:[],shell:null,comments:[],commentUnsub:null,directory:null,directoryUnsub:null};
const liveApi=()=>['liveCreate','liveUpdate','liveWatch','liveList','liveJoin','liveLeave','liveWatchViewers','liveSignal','liveWatchSignal','liveIce','liveWatchIce','liveComment','liveWatchComments','liveHeart'].every(k=>typeof S.api?.[k]==='function');
const liveText=s=>esc(String(s??'').slice(0,240));
function liveNeedApi(){if(!liveApi()){toast('Canlı yayın sunucu bağlantısı henüz tamamlanmadı');return false}return true}
function liveShell(){
 if(LIVE.shell?.isConnected)return LIVE.shell;
 const el=document.createElement('section');el.className='live-shell';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Canlı yayın');
 el.innerHTML='<header class="live-head"><b><i></i> CANLI</b><span class="live-count">0 izleyici</span><button class="ib" data-live-close aria-label="Kapat">'+I.x+'</button></header><div class="live-stage"><video id="live-video" autoplay playsinline></video><div class="live-placeholder" id="live-placeholder">Canlı yayın hazırlanıyor…</div><div class="live-title" id="live-title"></div></div><div class="live-bottom"><div class="live-comments" id="live-comments" aria-live="polite"></div><form class="live-send" id="live-send"><input id="live-text" maxlength="240" autocomplete="off" placeholder="Yorum yaz…" aria-label="Canlı yayın yorumu"><button type="submit">Gönder</button><button type="button" data-live-heart aria-label="Kalp gönder">♥</button></form></div>';
 document.body.appendChild(el);document.body.classList.add('noscroll');LIVE.shell=el;
 el.addEventListener('click',e=>{if(e.target.closest('[data-live-close]'))liveClosePrompt();if(e.target.closest('[data-live-heart]'))liveHeart()});
 el.querySelector('#live-send').addEventListener('submit',e=>{e.preventDefault();const i=el.querySelector('#live-text'),x=i.value.trim();if(!x||!LIVE.room)return;i.value='';S.api.liveComment(LIVE.room.id,{x,from:ME(),t:Date.now()}).catch(()=>toast('Yorum gönderilemedi'))});
 return el;
}
function liveVideo(stream,muted){const v=LIVE.shell?.querySelector('#live-video');if(!v)return;if(v.srcObject!==stream)v.srcObject=stream;v.muted=!!muted;v.play?.().catch(()=>{});LIVE.shell?.querySelector('#live-placeholder')?.classList.toggle('off',!!stream)}
function liveComments(id){
 if(LIVE.commentUnsub)LIVE.commentUnsub();
 LIVE.commentUnsub=S.api.liveWatchComments(id,l=>{if(LIVE.room?.id!==id)return;LIVE.comments=(l||[]).slice(-40);const b=LIVE.shell?.querySelector('#live-comments');if(b){b.innerHTML=LIVE.comments.map(c=>'<p><b>'+liveText(U(c.from).h||handle(c.from))+'</b> '+liveText(c.x)+'</p>').join('');b.scrollTop=b.scrollHeight}});
}
function liveDrop(uid){const p=LIVE.pcs.get(uid);if(!p)return;p.unsubs.forEach(f=>{try{f?.()}catch(_){}});try{p.pc.close()}catch(_){}LIVE.pcs.delete(uid)}
function liveCleanup(){
 LIVE.unsubs.splice(0).forEach(f=>{try{f?.()}catch(_){}});
 if(LIVE.commentUnsub){try{LIVE.commentUnsub()}catch(_){}LIVE.commentUnsub=null}
 [...LIVE.pcs.keys()].forEach(liveDrop);
 LIVE.local?.getTracks().forEach(t=>{try{t.stop()}catch(_){}});LIVE.local=null;
 LIVE.shell?.remove();LIVE.shell=null;document.body.classList.remove('noscroll');
 LIVE.room=null;LIVE.mode=null;LIVE.comments=[];
}
async function liveEnd(){
 const r=LIVE.room;if(!r)return;
 if(LIVE.mode==='host')await S.api.liveUpdate(r.id,{state:'ended',endedAt:Date.now()}).catch(()=>{});
 else await S.api.liveLeave(r.id,ME()).catch(()=>{});
 liveCleanup();toast('Canlı yayın sona erdi');
}
function liveClosePrompt(){if(LIVE.mode==='host')return confirmSheet('Canlı yayın bitirilsin mi?','Yayını izleyen herkesin bağlantısı kesilecek.','Yayını bitir',liveEnd);liveEnd()}
async function liveStart(){
 if(LIVE.room)return toast('Zaten bir canlı yayındasın');if(!liveNeedApi())return;
 if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)return toast('Bu cihaz canlı yayını desteklemiyor');
 const title=prompt('Canlı yayın başlığı','Canlı yayındayım');if(title===null)return;
 try{
  const ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:{facingMode:'user',width:{ideal:720},height:{ideal:1280},frameRate:{ideal:24,max:30}}});
  LIVE.local=ms;LIVE.mode='host';
  const id=await S.api.liveCreate({owner:ME(),title:String(title).trim().slice(0,80),state:'live',visibility:'public',createdAt:Date.now()});
  if(!id)throw new Error('Yayın odası oluşturulamadı');
  LIVE.room={id,title:String(title).trim().slice(0,80),owner:ME()};
  const sh=liveShell();sh.classList.add('host');sh.querySelector('#live-title').textContent=LIVE.room.title;liveVideo(ms,true);liveComments(id);
  LIVE.unsubs.push(S.api.liveWatchViewers(id,list=>{
   if(LIVE.room?.id!==id||LIVE.mode!=='host')return;
   const viewers=(list||[]).filter(x=>x.uid!==ME()&&x.state==='joined').slice(0,LIVE_CFG.max);
   sh.querySelector('.live-count').textContent=viewers.length+' izleyici';
   viewers.forEach(v=>{if(!LIVE.pcs.has(v.uid))liveHostConnect(v.uid,id).catch(e=>console.warn('live peer',e))});
   [...LIVE.pcs.keys()].filter(u=>!viewers.some(v=>v.uid===u)).forEach(liveDrop);
  }));
  toast('Canlı yayın başladı');
 }catch(e){console.warn('live start',e);liveCleanup();toast(e?.name==='NotAllowedError'?'Kamera ve mikrofon izni vermelisin':'Canlı yayın başlatılamadı')}
}
async function liveHostConnect(uid,id){
 if(LIVE.pcs.has(uid)||LIVE.pcs.size>=LIVE_CFG.max||LIVE.mode!=='host')return;
 const pc=new RTCPeerConnection(LIVE_CFG.ice),p={pc,unsubs:[],vi:0};LIVE.pcs.set(uid,p);
 LIVE.local?.getTracks().forEach(t=>pc.addTrack(t,LIVE.local));
 pc.onicecandidate=e=>{if(e.candidate)S.api.liveIce(id,uid,'host',e.candidate.toJSON()).catch(()=>{})};
 pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))liveDrop(uid)};
 p.unsubs.push(S.api.liveWatchSignal(id,uid,d=>{if(!d?.answer||p.answerSet||LIVE.room?.id!==id)return;p.answerSet=true;pc.setRemoteDescription(d.answer).catch(console.warn)}));
 p.unsubs.push(S.api.liveWatchIce(id,uid,'viewer',async l=>{for(const c of (l||[]).slice(p.vi)){p.vi++;try{await pc.addIceCandidate(c)}catch(e){console.warn(e)}}}));
 const offer=await pc.createOffer();await pc.setLocalDescription(offer);await S.api.liveSignal(id,uid,{offer:{type:offer.type,sdp:offer.sdp}});
}
async function liveJoin(id){
 if(LIVE.room)return toast('Önce açık olan canlı yayından çık');if(!liveNeedApi())return;
 try{
  const room=await new Promise((resolve,reject)=>{let done=false,off;const timer=setTimeout(()=>{if(!done){done=true;off?.();reject(new Error('Yayın bulunamadı'))}},8000);off=S.api.liveWatch(id,d=>{if(!done&&d){done=true;clearTimeout(timer);off?.();resolve(d)}})});
  if(room.state!=='live'||room.owner===ME())return toast('Bu canlı yayın artık mevcut değil');
  await S.api.liveJoin(id);LIVE.mode='viewer';LIVE.room={id,title:room.title||'Canlı yayın',owner:room.owner};
  const sh=liveShell();sh.querySelector('#live-title').textContent=LIVE.room.title;liveVideo(null,false);liveComments(id);
  const pc=new RTCPeerConnection(LIVE_CFG.ice),p={pc,unsubs:[],hi:0};LIVE.pcs.set(room.owner,p);
  const remote=new MediaStream();pc.ontrack=e=>{(e.streams[0]?.getTracks()||[e.track]).forEach(t=>{if(!remote.getTracks().includes(t))remote.addTrack(t)});liveVideo(remote,false)};
  pc.onicecandidate=e=>{if(e.candidate)S.api.liveIce(id,ME(),'viewer',e.candidate.toJSON()).catch(()=>{})};
  p.unsubs.push(S.api.liveWatchSignal(id,ME(),async d=>{if(!d?.offer||p.offerSet||LIVE.room?.id!==id)return;p.offerSet=true;try{await pc.setRemoteDescription(d.offer);const a=await pc.createAnswer();await pc.setLocalDescription(a);await S.api.liveSignal(id,ME(),{answer:{type:a.type,sdp:a.sdp}})}catch(e){console.warn(e);toast('Yayın bağlantısı kurulamadı')}}));
  p.unsubs.push(S.api.liveWatchIce(id,ME(),'host',async l=>{for(const c of (l||[]).slice(p.hi)){p.hi++;try{await pc.addIceCandidate(c)}catch(e){console.warn(e)}}}));
  LIVE.unsubs.push(S.api.liveWatch(id,d=>{if(!d||d.state!=='live'){toast('Canlı yayın sona erdi');liveCleanup()}}));
  LIVE.unsubs.push(()=>S.api.liveLeave(id,ME()).catch(()=>{}));toast('Canlı yayına bağlanılıyor');
 }catch(e){console.warn('live join',e);liveCleanup();toast('Canlı yayına katılınamadı')}
}
async function liveHeart(){if(!LIVE.room||!liveNeedApi())return;try{await S.api.liveHeart(LIVE.room.id);haptic()}catch(e){toast('Kalp gönderilemedi')}}
function liveWatchDirectory(){if(!liveApi()||LIVE.directoryUnsub)return;LIVE.directoryUnsub=S.api.liveList(list=>{LIVE.directory=(list||[]).filter(x=>x.state==='live'&&x.owner!==ME());if(cur?.v==='user')draw(true)})}
function liveRoomFor(uid){if(!liveApi())return null;liveWatchDirectory();return(LIVE.directory||[]).find(x=>x.owner===uid)||null}
document.addEventListener('click',e=>{const a=e.target.closest('[data-live-start]');if(a){e.preventDefault();e.stopPropagation();liveStart();return}const b=e.target.closest('[data-live-view]');if(b){e.preventDefault();e.stopPropagation();liveJoin(b.dataset.liveView)}},true);
window.addEventListener('pagehide',()=>{if(!LIVE.room)return;const r=LIVE.room;if(LIVE.mode==='host')S.api?.liveUpdate?.(r.id,{state:'ended',endedAt:Date.now()}).catch(()=>{});else S.api?.liveLeave?.(r.id,ME()).catch(()=>{});liveCleanup()});
