/* ---------- v7: voice & video calls (WebRTC, Firestore signaling) ---------- */
const CALLI={phone:'<svg class="i" viewBox="0 0 24 24"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.5a11 11 0 0 0 5.1 5.1l1.5-2.2 4.3 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/></svg>',
 video:'<svg class="i" viewBox="0 0 24 24"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/></svg>',
 mic:'<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
 micOff:'<svg class="i" viewBox="0 0 24 24"><path d="M9 9V6a3 3 0 0 1 5.8-1M15 11.5V14a3 3 0 0 1-4.6 2.5M5.5 11a6.5 6.5 0 0 0 10.4 5.2M18.4 13a6.5 6.5 0 0 0 .1-2M12 17.5V21M3 3l18 18"/></svg>',
 camOff:'<svg class="i" viewBox="0 0 24 24"><path d="M15.5 10.5 21.5 7v10l-3-1.7M2.5 6h1M15.5 14v1a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h4M3 3l18 18"/></svg>',
 flip:'<svg class="i" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16m0 4v-4h-4"/></svg>',
 end:'<svg class="i" viewBox="0 0 24 24" style="transform:rotate(135deg)"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.5a11 11 0 0 0 5.1 5.1l1.5-2.2 4.3 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/></svg>',
 spk:'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/></svg>'};
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
CALLI.add='<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/></svg>';
let CALL=null;const MAXP=4;
/* iOS only lets an AudioContext make sound if it was started by a tap: unlock one on the first tap and reuse it for the ringtone */
let RAC=null;const racUnlock=()=>{try{if(!RAC){RAC=new (window.AudioContext||window.webkitAudioContext)();RAC.resume().then(()=>{if(!CALL?.ring)RAC.suspend().catch(()=>{})}).catch(()=>{})}}catch(e){}document.removeEventListener('pointerup',racUnlock,true)};document.addEventListener('pointerup',racUnlock,true);
function ringTone(on){if(!on){CALL?.ring?.stop?.();if(CALL)CALL.ring=null;return}try{const own=!RAC,ac=RAC||new (window.AudioContext||window.webkitAudioContext)();ac.resume?.().catch(()=>{});let alive=true;const beep=()=>{if(!alive)return;[0,.45].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=d?520:660;g.gain.setValueAtTime(0,ac.currentTime+d);g.gain.linearRampToValueAtTime(.12,ac.currentTime+d+.03);g.gain.linearRampToValueAtTime(0,ac.currentTime+d+.35);o.connect(g).connect(ac.destination);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.4)});haptic();setTimeout(beep,2200)};beep();return{stop:()=>{alive=false;if(own)ac.close().catch(()=>{});else setTimeout(()=>{if(!CALL?.ring)ac.suspend().catch(()=>{})},500)}}}catch(e){return{stop(){}}}}
const peersArr=()=>CALL?[...CALL.peers.values()]:[];
const livePeers=()=>peersArr().filter(p=>p.state==='live');
/* ---------- UI (built once, updated in place so videos never flicker) ---------- */
function callUI(){const c=CALL;if(!c)return;let w=document.querySelector('.callw');
 if(!w){w=document.createElement('div');w.className='callw';w.innerHTML='<div class="ctiles" id="ctiles"></div><video class="cloc" id="cloc" playsinline autoplay muted></video><div class="cinfo" id="cinfo"></div><div class="cbtns" id="cbtns"></div>';document.body.appendChild(w);document.body.classList.add('noscroll')}
 const vid=c.type==='video',ps=peersArr(),lp=livePeers(),live=c.state==='live';
 w.className='callw'+(vid?' vid':'')+(live?' live':'')+(c.camOff?' camoff':'')+' n'+Math.max(1,ps.length);
 const lv=w.querySelector('#cloc');if(c.local&&lv.srcObject!==c.local)lv.srcObject=c.local;
 /* tiles */
 const tl=w.querySelector('#ctiles');[...tl.children].forEach(t=>{if(!c.peers.has(t.dataset.u))t.remove()});
 ps.forEach(p=>{let t=tl.querySelector(`[data-u="${p.u}"]`);if(!t){t=document.createElement('div');t.className='ctile';t.dataset.u=p.u;t.innerHTML=`<video playsinline autoplay></video><audio autoplay></audio><div class="ctav">${av(p.u,vid?72:88,'no')}</div><span class="ctn"></span>`;tl.appendChild(t)}
  const v=t.querySelector('video'),a=t.querySelector('audio');if(p.remote){const el=vid?v:a;/* re-attach when a track arrives: Safari doesn't always pick up tracks added to a stream that is already playing */
   if(el.srcObject!==p.remote||p.nt){p.nt=0;el.srcObject=null;el.srcObject=p.remote;el.play?.().catch(()=>{})}}
  t.classList.toggle('on',p.state==='live');t.classList.toggle('hasv',vid&&p.state==='live'&&!!p.remote?.getVideoTracks().length);
  t.querySelector('.ctn').textContent=handle(p.u)+(p.state==='live'?'':p.state==='ring'?' · çalıyor…':' · bağlanıyor…')});
 /* header info */
 const names=ps.map(p=>U(p.u).n||handle(p.u));const title=names.length>1?names.slice(0,-1).join(', ')+' ve '+names.at(-1):names[0]||'';
 const status=c.state==='out'?'Aranıyor…':c.state==='in'?(vid?'Görüntülü arama':'Sesli arama')+(c.inviter&&c.inviter!==c.first?'':'')+(c.ppN>1?` · ${c.ppN+1} kişi`:''):c.state==='conn'?'Bağlanıyor…':live?'<span id="ctime">0:00</span>':c.state==='fail'?'Bağlantı kurulamadı':'Arama bitti';
 w.querySelector('#cinfo').innerHTML=`${!vid&&ps.length>1&&c.state!=='in'?`<div class="avrow">${ps.map(p=>`<span class="${p.state==='live'?'':'dim'}">${av(p.u,72,'no')}</span>`).join('')}</div>`:c.state==='in'||(!live&&ps.length===1)||(!vid&&ps.length===1)?av(ps[0]?.u||c.from,108,'no'):''}<b>${esc(c.state==='in'?(U(c.from).n||handle(c.from)):title)}</b><small>${status}</small>`;
 w.querySelector('#cbtns').innerHTML=c.state==='in'?`<button class="cb dec" data-cl="rej" aria-label="Reddet">${CALLI.end}</button><button class="cb acc" data-cl="acc" aria-label="Kabul et">${vid?CALLI.video:CALLI.phone}</button>`
  :`<button class="cb ${c.muted?'on':''}" data-cl="mute" aria-label="Mikrofon">${c.muted?CALLI.micOff:CALLI.mic}</button>${vid?`<button class="cb ${c.camOff?'on':''}" data-cl="cam" aria-label="Kamera">${CALLI.camOff}</button><button class="cb" data-cl="flip" aria-label="Kamerayı çevir">${CALLI.flip}</button>`:`<button class="cb ${c.spk?'on':''}" data-cl="spk" aria-label="Hoparlör">${CALLI.spk}</button>`}${ps.length<MAXP-1?`<button class="cb" data-cl="add" aria-label="Kişi ekle">${CALLI.add}</button>`:''}<button class="cb dec" data-cl="end" aria-label="Kapat">${CALLI.end}</button>`;
 if(live&&!c.ti)tickCall()}
function tickCall(){clearInterval(CALL?.ti);if(!CALL)return;CALL.ti=setInterval(()=>{const el=document.getElementById('ctime');if(el&&CALL?.t0)el.textContent=fmtT((Date.now()-CALL.t0)/1000)},500)}
async function getCallMedia(type,face='user'){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:type==='video'?{facingMode:face,width:{ideal:720},height:{ideal:1280}}:false})}
/* ---------- one peer connection per person (mesh) ---------- */
async function connectPeer(u,id,role,offer){const c=CALL;if(!c||c.peers.has(u))return;const pc=new RTCPeerConnection(ICE),me=role==='caller'?'cc':'ac',them=role==='caller'?'ac':'cc';
 const p={u,id,pc,remote:new MediaStream(),state:role==='caller'?'ring':'conn',unsubs:[]};c.peers.set(u,p);
 pc.ontrack=e=>{(e.streams[0]?.getTracks()||[e.track]).forEach(t=>{if(!p.remote.getTracks().includes(t)){p.remote.addTrack(t);p.nt=1}});callUI()};
 pc.onicecandidate=e=>{if(e.candidate)S.api.callCand(id,me,e.candidate.toJSON()).catch(()=>{})};
 pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='connected'){clearTimeout(p.dc);if(p.state!=='live'){p.state='live';clearTimeout(p.to);if(CALL&&CALL.state!=='live'){CALL.state='live';CALL.t0=Date.now();ringTone(false)}haptic();callUI()}}
  if(s==='disconnected'){clearTimeout(p.dc);p.dc=setTimeout(()=>{if(CALL?.peers.get(u)===p&&pc.connectionState==='disconnected'){toast(`${handle(u)} ile bağlantı kesildi`);dropPeer(u,true)}},10000)}
  if(s==='failed'){clearTimeout(p.dc);toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}};
 /* candidates can arrive before the offer/answer is applied: queue them until the remote description is set */
 const iceQ=[];let rdOk=false;const setRemote=async d=>{await pc.setRemoteDescription(d);rdOk=true;iceQ.splice(0).forEach(x=>pc.addIceCandidate(x).catch(()=>{}))};
 p.unsubs.push(S.api.callCands(id,them,x=>rdOk?pc.addIceCandidate(x).catch(()=>{}):iceQ.push(x)));
 c.local?.getTracks().forEach(t=>pc.addTrack(t,c.local));
 p.unsubs.push(S.api.callWatch(id,d=>{if(!CALL||CALL.peers.get(u)!==p||!d)return;if(role==='caller'&&d.answer&&!p.ans){p.ans=1;p.state='conn';callUI();setRemote(d.answer).catch(()=>{});clearTimeout(p.to);p.to=setTimeout(()=>{if(CALL?.peers.get(u)===p&&p.state!=='live'){toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}},35000)}
  if(['end','rej','miss'].includes(d.st)){if(d.st==='rej'&&p.state==='ring')toast(`${handle(u)} aramayı reddetti`);dropPeer(u,false)}}));
 const gone=()=>CALL?.peers.get(u)!==p;
 try{
 if(role==='caller'){const off=await pc.createOffer();await pc.setLocalDescription(off);if(gone())return;await S.api.callUpdate(id,{offer:{type:off.type,sdp:off.sdp}});p.to=setTimeout(()=>{if(CALL?.peers.get(u)===p&&p.state==='ring'){S.api.callUpdate(id,{st:'miss'}).catch(()=>{});toast(`${handle(u)} cevap vermedi`);dropPeer(u,false)}},40000)}
 else{await setRemote(offer);const ans=await pc.createAnswer();await pc.setLocalDescription(ans);if(gone())return;await S.api.callUpdate(id,{answer:{type:ans.type,sdp:ans.sdp},st:'acc'});p.to=setTimeout(()=>{if(CALL?.peers.get(u)===p&&p.state!=='live'){toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}},35000)}
 }catch(e){console.warn(e);if(!gone()){toast(`${handle(u)} ile bağlantı kurulamadı`);dropPeer(u,true)}return}
 callUI()}
function dropPeer(u,notify){const c=CALL;const p=c?.peers.get(u);if(!p)return;if(notify)S.api.callUpdate(p.id,{st:'end'}).catch(()=>{});clearTimeout(p.to);clearTimeout(p.dc);p.unsubs.forEach(f=>{try{f()}catch(e){}});try{p.pc.close()}catch(e){}c.peers.delete(u);
 if(!c.peers.size){if(c.state==='live'||c.state==='conn')toast('Arama sona erdi');endCall(false)}else callUI()}
/* ---------- start / accept / invite ---------- */
async function startCall(type){if(CALL)return;const ci=chatInfo(cur.a);if(ci.g)return toast('Grup sohbetinden arama yakında; aramaya kişi ekleyebilirsin');const other=ci.other;if(!other||blocked(other)||blockedMe(other))return toast('Bu kişiyi arayamazsın');
 if(!window.RTCPeerConnection||!navigator.mediaDevices?.getUserMedia)return toast('Bu cihaz aramayı desteklemiyor');
 CALL={type,state:'out',peers:new Map(),cid:cur.a,face:'user',first:other,starter:true};
 const c=CALL;try{c.local=await getCallMedia(type)}catch(e){if(CALL===c)CALL=null;return toast(type==='video'?'Kamera ve mikrofon izni gerekiyor':'Mikrofon izni gerekiyor')}
 if(CALL!==c)return c.local.getTracks().forEach(t=>t.stop());
 const id=await S.api.callCreate({to:other,type,st:'ring',cid:c.cid}).catch(err);if(id&&CALL!==c)S.api.callUpdate(id,{st:'end'}).catch(()=>{});if(!id||CALL!==c)return CALL===c?endCall(false):c.local.getTracks().forEach(t=>t.stop());CALL.room=id;
 await connectPeer(other,id,'caller');callUI()}
async function invitePeer(u){const c=CALL;if(!c||c.peers.has(u)||u===ME())return;if(c.peers.size>=MAXP-1)return toast(`Bir aramada en fazla ${MAXP} kişi olabilir`);if(blocked(u)||blockedMe(u))return toast('Bu kişiyi arayamazsın');
 if(peersArr().some(p=>p.state==='ring'))return toast('Önce çalan kişinin açmasını bekle');
 const pp=[ME(),...[...c.peers.values()].filter(p=>p.state!=='ring').map(p=>p.u)];/* henüz açmamış (hâlâ çalan) kişiler yeni katılana gönderilmez */const id=await S.api.callCreate({to:u,type:c.type,st:'ring',cid:cidOf(u),room:c.room,pp}).catch(err);if(id&&CALL!==c)S.api.callUpdate(id,{st:'end'}).catch(()=>{});if(!id||CALL!==c)return;await connectPeer(u,id,'caller');toast(`${handle(u)} aranıyor…`)}
function addSheet(){const c=CALL;if(!c)return;const inCall=new Set([ME(),...c.peers.keys()]);const cand=[...new Set([...following(ME()),...followers(ME()),...S.chats.filter(x=>!x.g).map(x=>arr(x,'m').find(y=>y!==ME()))])].filter(u=>u&&S.users[u]&&!inCall.has(u)&&!hidden(u)&&!blocked(u));
 const s=sheet('Aramaya ekle',cand.length?`<div class="ul" style="margin:0 -16px">${cand.map(u=>`<div><span>${avOn(u,44)}</span><div class="tx"><b>${esc(handle(u))}</b><small>${esc(U(u).n||'')}${online(u)?' · Şu an aktif':''}</small></div><button class="btn sm pri" data-inv="${esc(u)}">Ekle</button></div>`).join('')}</div>`:'<div class="empty">Eklenebilecek kimse yok</div>');s.style.zIndex=110;
 s.addEventListener('click',e=>{const b=e.target.closest('[data-inv]');if(!b)return;b.disabled=true;b.textContent='Aranıyor';invitePeer(b.dataset.inv);setTimeout(()=>close(s),500)})}
async function acceptCall(){const c=CALL;if(!c||c.state!=='in')return;ringTone(false);c.state='conn';callUI();
 let ms;try{ms=await getCallMedia(c.type)}catch(e){toast(c.type==='video'?'Kamera ve mikrofon izni gerekiyor':'Mikrofon izni gerekiyor');S.api.callUpdate(c.inv.id,{st:'rej'}).catch(()=>{});return CALL===c&&endCall(false)}
 if(CALL!==c)return ms.getTracks().forEach(t=>t.stop());c.local=ms;
 const d=c.inv;c.room=d.room||d.id;await connectPeer(d.from,d.id,'callee',d.offer);
 /* joined an ongoing group call: connect to everyone else already in it */
 for(const u of arr(d,'pp').filter(x=>x!==ME()&&x!==d.from)){const id=await S.api.callCreate({to:u,type:c.type,st:'ring',cid:cidOf(u),room:c.room,auto:true}).catch(()=>null);if(id&&CALL!==c)S.api.callUpdate(id,{st:'end'}).catch(()=>{});if(id&&CALL===c)await connectPeer(u,id,'caller')}
 callUI()}
function logCall(kind){const c=CALL;if(!c||!c.cid||c.logged||!c.starter)return;c.logged=1;const d=c.t0?Math.round((Date.now()-c.t0)/1000):0;
 const x=kind==='miss'?(c.type==='video'?'Cevapsız görüntülü arama':'Cevapsız sesli arama'):(c.type==='video'?'Görüntülü arama':'Sesli arama')+(d?' · '+fmtT(d):'');S.api.sendMsg?.(c.cid,[ME(),c.first].sort(),{k:'call',x,ct:c.type,cd:d,t:Date.now(),from:ME()},{}).catch(()=>{})}
function endCall(notify){const c=CALL;if(!c)return;if(c.starter)logCall(c.t0?'done':'miss');if(notify)peersArr().forEach(p=>S.api.callUpdate(p.id,{st:'end'}).catch(()=>{}));/* hung up while still accepting (no peer connection yet): stop the caller's ringing */
 if(notify&&c.inv&&!c.peers.has(c.inv.from))S.api.callUpdate(c.inv.id,{st:c.state==='in'?'rej':'end'}).catch(()=>{});
 ringTone(false);clearInterval(c.ti);peersArr().forEach(p=>{clearTimeout(p.to);clearTimeout(p.dc);p.unsubs.forEach(f=>{try{f()}catch(e){}});try{p.pc.close()}catch(e){}});(c.unsubs||[]).forEach(f=>{try{f()}catch(e){}});
 c.local?.getTracks().forEach(t=>t.stop());CALL=null;const w=document.querySelector('.callw');if(w){w.classList.add('out');setTimeout(()=>w.remove(),250)}if(!document.querySelector('.sheet:not(.out),.camwrap,.story'))document.body.classList.remove('noscroll')}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-call]');if(b){e.stopPropagation();haptic();return startCall(b.dataset.call)}
 const k=e.target.closest('[data-cl]')?.dataset.cl;if(!k||!CALL)return;e.stopPropagation();haptic();const c=CALL;
 if(k==='acc')return acceptCall();if(k==='rej'){S.api.callUpdate(c.inv.id,{st:'rej'}).catch(()=>{});return endCall(false)}if(k==='end')return endCall(true);if(k==='add')return addSheet();
 if(k==='mute'){c.muted=!c.muted;c.local?.getAudioTracks().forEach(t=>t.enabled=!c.muted)}
 if(k==='cam'){c.camOff=!c.camOff;c.local?.getVideoTracks().forEach(t=>t.enabled=!c.camOff)}
 if(k==='spk'){c.spk=!c.spk;document.querySelectorAll('.ctile audio').forEach(a=>{try{a.volume=c.spk?1:.6}catch(_){}})}
 if(k==='flip'){if(c.flipping)return;c.flipping=1;const face=c.face==='user'?'environment':'user';try{const ns=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:720},height:{ideal:1280}}});const nt=ns.getVideoTracks()[0];c.flipping=0;if(CALL!==c)return nt.stop();c.face=face;nt.enabled=!c.camOff;for(const p of peersArr()){const snd=p.pc.getTransceivers().find(x=>x.receiver.track?.kind==='video')?.sender;await snd?.replaceTrack(nt)}c.local.getVideoTracks().forEach(t=>{t.stop();c.local.removeTrack(t)});c.local.addTrack(nt);const lv=document.getElementById('cloc');if(lv){lv.srcObject=null;lv.srcObject=c.local}}catch(er){c.flipping=0;toast('Kamera çevrilemedi')}}
 callUI()},true);
/* ---------- incoming ---------- */
function watchCalls(){if(!S.api.watchIncoming)return;unsub.push(S.api.watchIncoming(l=>{l.filter(x=>Date.now()-(x.t||0)<45000&&x.offer&&!hidden(x.from)&&!blocked(x.from)).sort((a,b)=>a.t-b.t).forEach(d=>{
  /* canlı yayındayken arama ekranı yayının altında kalır (z-index 100 < 1500) ve kamera çakışır: meşgul say */
  if(!CALL&&LIVE.room){S.api.callUpdate(d.id,{st:'rej'}).catch(()=>{});return}
  if(CALL){if(CALL.peers.has(d.from)||d.id===CALL.inv?.id)return;if(d.room&&d.room===CALL.room&&d.auto&&CALL.state!=='in'){connectPeer(d.from,d.id,'callee',d.offer);return}S.api.callUpdate(d.id,{st:'rej'}).catch(()=>{});return}
  CALL={type:d.type,state:'in',from:d.from,inv:d,ppN:arr(d,'pp').length,peers:new Map(),cid:d.cid,face:'user',unsubs:[]};callUI();CALL.ring=ringTone(true);
  CALL.unsubs.push(S.api.callWatch(d.id,x=>{if(!CALL||CALL.inv?.id!==d.id||!x)return;if(['end','miss','rej'].includes(x.st)&&CALL.state==='in'){toast('Cevapsız arama');endCall(false)}}));
  /* the caller's app may be closed/killed before it can cancel: stop ringing on our own after ~45 s */
  const rt=setTimeout(()=>{if(CALL&&CALL.inv?.id===d.id&&CALL.state==='in'){toast('Cevapsız arama');endCall(false)}},Math.max(5000,45000-(Date.now()-(d.t||0))));CALL.unsubs.push(()=>clearTimeout(rt))})}))}
/* app closed / page unloaded mid-call: tell the others instead of leaving them on a frozen call */
addEventListener('pagehide',e=>{if(CALL&&!e.persisted)endCall(true)});
