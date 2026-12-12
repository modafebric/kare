/* ---------- Kare sesli asistan ----------
   "Ayşe'ye mesaj gönder akşam geliyorum", "Mert'i ara", "Zeynep'i görüntülü ara", "bildirimleri aç" ...
   Konuşma tanıma: tarayıcıda varsa Web Speech (Android Chrome, iPhone Safari); yoksa (iPhone'da ana ekran uygulaması,
   uygulama içi WebView) ses kaydedilip Kare sunucusuna (Workers AI Whisper) gönderilir. Ses saklanmaz.
   Uygulama açıkken isteğe bağlı "Hey Kare" dinleme. Uygulama KAPALIYKEN dinleme web'de mümkün değil (yerel uygulama gerekir). */
const VA={busy:false,sheet:null,rec:null,wake:null,wakeOn:false};
const SRC=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
const VA_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const VA_STANDALONE=()=>matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
/* Web Speech yalnızca Safari/Chrome sekmesinde güvenilir; iPhone ana ekran uygulamasında ve WebView'de sunucuya düşülür */
const vaWebSpeech=()=>!!SRC()&&!(VA_IOS&&(VA_STANDALONE()||NATIVE));
const vaTr=s=>(s||'').toLocaleLowerCase('tr').replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();

/* ---- konuşmayı yazıya çevir ---- */
function vaListenWeb(onPart){return new Promise((res,rej)=>{const r=new(SRC())();VA.rec=r;r.lang='tr-TR';r.interimResults=true;r.continuous=false;let fin='';
 r.onresult=e=>{let tmp='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t}onPart?.(fin||tmp)};
 r.onerror=e=>rej(new Error(e.error||'hata'));r.onend=()=>{VA.rec=null;res(fin.trim())};try{r.start()}catch(e){rej(e)}})}
async function vaListenServer(onPart){
 const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported?.(m))||'';
 const mr=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:32000}:{});const parts=[];VA.rec={stop:()=>mr.state!=='inactive'&&mr.stop()};
 /* sessizlik algılama: 1,4 sn sessizlik ya da 12 sn sonra kayıt biter */
 const ac=new(window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaStreamSource(stream),an=ac.createAnalyser();an.fftSize=512;src.connect(an);const buf=new Uint8Array(an.fftSize);
 let spoke=false,quietAt=0;const t0=Date.now();
 const tick=setInterval(()=>{an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));const loud=pk>10;onPart?.(loud?'●':'');
  if(loud){spoke=true;quietAt=0}else if(spoke){quietAt=quietAt||Date.now();if(Date.now()-quietAt>1400)VA.rec.stop()}
  if(Date.now()-t0>12000||(!spoke&&Date.now()-t0>6000))VA.rec.stop()},120);
 const done=new Promise(r=>{mr.ondataavailable=e=>e.data.size&&parts.push(e.data);mr.onstop=r});mr.start(250);await done;
 clearInterval(tick);stream.getTracks().forEach(t=>t.stop());ac.close?.();VA.rec=null;
 if(!spoke)return '';
 onPart?.('Anlamaya çalışıyorum…');
 const base=await pushUrl(),tok=await S.api.idToken?.();if(!base||!tok)throw new Error('sunucu');
 const r=await fetch(base+'/stt',{method:'POST',headers:{authorization:'Bearer '+tok,'content-type':mime||'audio/webm'},body:new Blob(parts,{type:mime||'audio/webm'})});
 if(!r.ok)throw new Error(r.status===429?'sinir':'sunucu');return (await r.json()).metin||''}
const vaListen=onPart=>vaWebSpeech()?vaListenWeb(onPart):vaListenServer(onPart);

/* ---- kişi bulma: takip ettiklerin ve sohbet ettiklerin arasında ---- */
const VA_EK=/(?:'|’)?(?:ya|ye|na|ne|yı|yi|yu|yü|nı|ni|nu|nü|ı|i|u|ü|a|e|la|le|yla|yle|ın|in|un|ün|nın|nin|nun|nün)$/;
function vaPeople(){const ids=new Set([...(S.me?.fol||[]),...(S.chats||[]).filter(c=>!c.g).map(c=>c.m?.find(x=>x!==ME()))].filter(Boolean));ids.delete(ME());return [...ids].map(id=>({id,h:vaTr(U(id).h||''),n:vaTr(U(id).n||'')}))}
function vaFind(raw){const q=vaTr(raw).replace(/^@/,'').trim();if(!q)return [];const qs=[q,q.replace(VA_EK,'')].filter(Boolean),first=s=>s.split(' ')[0];
 const sc=p=>{let b=0;for(const x of qs){if(p.h===x||p.n===x)b=Math.max(b,100);else if(first(p.n)===x)b=Math.max(b,90);else if(p.h.replace(/[._]/g,'')===x.replace(/\s/g,''))b=Math.max(b,85);else if(p.n.startsWith(x)||p.h.startsWith(x))b=Math.max(b,60);else if(x.length>2&&(p.n.includes(x)||p.h.includes(x)))b=Math.max(b,40)}return b};
 return vaPeople().map(p=>({...p,s:sc(p)})).filter(p=>p.s>0).sort((a,b)=>b.s-a.s)}

/* ---- komut çözümleme ---- */
function vaParse(text){let t=vaTr(text).replace(/^(hey |hi )?kare\b[ ,]*/,'');
 let m;
 if(m=t.match(/^(.+?)\s+(görüntülü)\s+ara(?:\s|$)/)||t.match(/^(.+?)\s+ara(?:\s|$)/))return{k:'call',who:m[1].replace(/^(beni|bana)\s+/,''),video:/görüntülü/.test(t)};
 m=t.match(/^(.+?)\s+(?:bir\s+)?(?:mesaj\s+)?(?:gönder|yolla|yaz|at)\s*(.*)$/);
 if(m&&!/^(mesaj|yeni)$/.test(m[1]))return{k:'msg',who:m[1].replace(/\s+mesaj$/,''),text:m[2]};
 m=t.match(/^(.+?(?:'|’)?(?:ya|ye|a|e))\s+(.+)\s+(?:de|diye yaz|de bakalım)$/);if(m)return{k:'msg',who:m[1],text:m[2]};
 if(m=t.match(/^(.+?)\s+(?:profilini|sayfasını)\s+aç/))return{k:'profile',who:m[1]};
 if(/mesaj(lar)?[ıi]? ?aç|sohbetler/.test(t))return{k:'tab',tab:'dms',say:'Mesajlar açılıyor'};
 if(/bildirim/.test(t))return{k:'tab',tab:'notif',say:'Bildirimler açılıyor'};
 if(/klip|reels/.test(t))return{k:'tab',tab:'reels',say:'Klipler açılıyor'};
 if(/profil(im)?/.test(t))return{k:'tab',tab:'me',say:'Profilin açılıyor'};
 if(/ana ?sayfa|akış/.test(t))return{k:'tab',tab:'home',say:'Ana sayfa'};
 if(/kamera|fotoğraf çek|video çek|paylaş/.test(t))return{k:'cam',say:'Kamera açılıyor'};
 if(/keşfet|ara(ma)?$/.test(t))return{k:'tab',tab:'explore',say:'Keşfet açılıyor'};
 return{k:'?'}}

/* ---- arayüz ---- */
const VA_IC='<svg class="i" viewBox="0 0 24 24"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>';
function vaSheet(){const s=sheet('Kare Asistan',`<div class="vabox"><div class="vawave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
 <p class="vatext" id="vaText">Dinliyorum…</p><div id="vaAct"></div>
 <p class="vahint">Örnek: “Ayşe'ye mesaj gönder akşam geliyorum” · “Mert'i ara” · “Zeynep'i görüntülü ara” · “bildirimleri aç”</p>
 <label class="vawake"><input type="checkbox" id="vaWake" ${VA.wakeOn?'checked':''} ${vaWebSpeech()?'':'disabled'}> Uygulama açıkken “Hey Kare” deyince dinle${vaWebSpeech()?'':'<small>Bu cihazda tarayıcı sürekli dinlemeye izin vermiyor.</small>'}</label>
 <small class="vanote">Uygulama kapalıyken dinleme şu an mümkün değil; bu, iPhone ve Android uygulamalarında ayrıca eklenmeli.</small></div>`);
 s.querySelector('#vaWake').addEventListener('change',e=>{VA.wakeOn=e.target.checked;ls.set(accountSettingKey('kare-hey'),VA.wakeOn?'1':'');VA.wakeOn?vaWakeStart():vaWakeStop()});
 VA.sheet=s;const ob=new MutationObserver(()=>{if(!s.isConnected||s.classList.contains('out')){ob.disconnect();VA.rec?.stop?.();VA.sheet=null;VA.busy=false;if(VA.wakeOn)setTimeout(vaWakeStart,600)}});ob.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 return s}
const vaSay=(t,cls='')=>{const e=VA.sheet?.querySelector('#vaText');if(e){e.textContent=t;e.className='vatext '+cls}};
const vaAct=h=>{const e=VA.sheet?.querySelector('#vaAct');if(e)e.innerHTML=h};
function vaSpeak(t){try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}

async function vaStart(prefill){if(VA.busy)return;VA.busy=true;vaWakeStop();
 if(!VA.sheet)vaSheet();VA.sheet.classList.add('listening');vaAct('');vaSay(prefill?'':'Dinliyorum…');
 let text=prefill||'';
 if(!text){try{text=await vaListen(p=>p&&p!=='●'?vaSay(p):0)}catch(e){VA.busy=false;VA.sheet?.classList.remove('listening');
  vaSay(e.message==='not-allowed'||e.name==='NotAllowedError'?'Mikrofon izni verilmedi. Ayarlardan Kare\'ye mikrofon izni verebilirsin.':e.message==='sinir'?'Çok fazla istek; biraz sonra tekrar dene.':'Ses anlaşılamadı.','err');vaRetry();return}}
 VA.sheet?.classList.remove('listening');
 if(!text){VA.busy=false;vaSay('Bir şey duyamadım.','err');vaRetry();return}
 vaSay('“'+text+'”');await vaRun(vaParse(text),text);VA.busy=false}
function vaRetry(){vaAct(`<div class="vabtns"><button class="btn pri" data-va="again">Tekrar dinle</button><button class="btn" data-va="type">Yazarak söyle</button></div>`)}

async function vaRun(c,raw){
 if(c.k==='tab'){vaSpeak(c.say);close(VA.sheet);return tab(c.tab)}
 if(c.k==='cam'){vaSpeak(c.say);close(VA.sheet);return openCamera()}
 if(c.k==='?'){vaSpeak('Bunu anlayamadım');vaAct('<p class="vaerr">Bunu anlayamadım. Kişi adıyla “mesaj gönder” ya da “ara” diyebilirsin.</p>');return vaRetry()}
 const hits=vaFind(c.who);
 if(!hits.length){vaSpeak(c.who+' adında birini bulamadım');vaAct(`<p class="vaerr">“${esc(c.who)}” takip ettiklerin ya da sohbetlerin arasında yok.</p>`);return vaRetry()}
 if(hits.length>1&&hits[0].s===hits[1].s){vaAct('<p>Hangisi?</p><div class="vapick">'+hits.slice(0,4).map(h=>`<button data-va-pick="${esc(h.id)}">${av(h.id,34,'no')}<span><b>${esc(U(h.id).n||handle(h.id))}</b><small>@${esc(handle(h.id))}</small></span></button>`).join('')+'</div>');
  VA.pend=c;return}
 return vaDo(c,hits[0].id)}

let vaTimer=null;
function vaDo(c,uid){const name=U(uid).n||handle(uid),cid=[ME(),uid].sort().join('_');
 if(c.k==='profile'){close(VA.sheet);return go('user',uid)}
 if(c.k==='call'){const what=c.video?'görüntülü':'sesli';vaSpeak(name+' '+what+' aranıyor');
  vaConfirm(`${av(uid,44,'no')}<div><b>${esc(name)}</b><small>${what} arama başlıyor…</small></div>`,'Ara',()=>{close(VA.sheet);go('chat',cid);setTimeout(()=>startCall(c.video?'video':'audio'),450)});return}
 if(c.k==='msg'){if(!c.text){vaSpeak('Ne yazayım?');vaSay('Ne yazayım?');VA.busy=false;
   vaAct(`<div class="vabtns"><button class="btn pri" data-va="dictate" data-uid="${esc(uid)}">Söyle</button></div>`);return}
  const msg=c.text.charAt(0).toLocaleUpperCase('tr')+c.text.slice(1);
  vaSpeak(name+' kişisine gönderiyorum: '+msg);
  vaConfirm(`${av(uid,44,'no')}<div><b>${esc(name)}</b><p class="vamsg">${esc(msg)}</p></div>`,'Gönder',async()=>{vaAct('<p>Gönderiliyor…</p>');const ok=await sendTo(cid,{k:'t',x:msg});
   if(ok!==false){vaSay('Gönderildi ✓','ok');vaSpeak('Gönderildi');setTimeout(()=>VA.sheet&&close(VA.sheet),1100)}else{vaSay('Gönderilemedi.','err');vaRetry()}})}}
/* onay: 3 sn içinde iptal edilmezse yapılır; "Hemen" ile beklemeden */
function vaConfirm(card,lbl,fn){clearInterval(vaTimer);let n=3;
 vaAct(`<div class="vacard">${card}</div><div class="vabtns"><button class="btn pri" data-va="go">${lbl} (${n})</button><button class="btn" data-va="cancel">İptal</button></div>`);
 VA.go=()=>{clearInterval(vaTimer);VA.go=null;fn()};
 vaTimer=setInterval(()=>{n--;const b=VA.sheet?.querySelector('[data-va=go]');if(!b){clearInterval(vaTimer);return}if(n<=0)VA.go?.();else b.textContent=lbl+' ('+n+')'},1000)}

document.addEventListener('click',e=>{
 if(e.target.closest('[data-act="voice"]')){e.preventDefault();e.stopPropagation();return vaStart()}
 const b=e.target.closest('[data-va],[data-va-pick]');if(!b||!VA.sheet?.contains(b))return;e.preventDefault();e.stopPropagation();
 if(b.dataset.vaPick){const c=VA.pend;VA.pend=null;return c&&vaDo(c,b.dataset.vaPick)}
 const k=b.dataset.va;
 if(k==='go')return VA.go?.();
 if(k==='cancel'){clearInterval(vaTimer);VA.go=null;vaSay('İptal edildi.');return vaAct('')}
 if(k==='again')return vaStart();
 if(k==='type'){const t=prompt('Kare\'ye ne yapmasını istersin?');if(t)vaStart(t);return}
 if(k==='dictate'){const uid=b.dataset.uid;VA.busy=true;VA.sheet.classList.add('listening');vaSay('Dinliyorum…');vaAct('');
  vaListen(p=>p&&p!=='●'?vaSay(p):0).then(t=>{VA.sheet?.classList.remove('listening');VA.busy=false;if(t)vaDo({k:'msg',text:t},uid);else{vaSay('Bir şey duyamadım.','err');vaRetry()}}).catch(()=>{VA.busy=false;vaSay('Ses anlaşılamadı.','err');vaRetry()})}
},true);

/* ---- "Hey Kare": yalnızca uygulama açık ve ön plandayken, tarayıcının sürekli tanıması varsa ---- */
function vaWakeStart(){if(!VA.wakeOn||!vaWebSpeech()||VA.wake||VA.busy||document.visibilityState!=='visible'||!ME())return;
 const r=new(SRC())();VA.wake=r;r.lang='tr-TR';r.continuous=true;r.interimResults=true;
 r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const t=vaTr(e.results[i][0].transcript),m=t.match(/(?:hey|hi|hay)\s*kare\b(.*)$/);if(m&&e.results[i].isFinal){vaWakeStop();const rest=m[1].trim();haptic?.();vaStart(rest.length>3?rest:'');return}}};
 r.onend=()=>{VA.wake=null;if(VA.wakeOn&&!VA.busy)setTimeout(vaWakeStart,800)};r.onerror=e=>{if(e.error==='not-allowed'){VA.wakeOn=false;ls.set(accountSettingKey('kare-hey'),'')}};
 try{r.start()}catch(e){VA.wake=null}}
function vaWakeStop(){try{VA.wake?.abort?.()}catch(e){}VA.wake=null}
document.addEventListener('visibilitychange',()=>document.visibilityState==='visible'?setTimeout(vaWakeStart,500):vaWakeStop());
setTimeout(()=>{VA.wakeOn=!!ls.get(accountSettingKey('kare-hey'));if(VA.wakeOn)vaWakeStart()},3000);
