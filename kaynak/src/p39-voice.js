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
const vaWebSpeech=()=>!!SRC()&&!VA_IOS;
/* Tek mikrofon akışı: izin bir kez istenir, açık kaldığı sürece her dinleme aynı akışı kullanır.
   Uygulama arka plana geçince, kamera/arama açılınca ya da çıkışta kapatılır. */
async function vaMic(){const m=VA.mic;if(m&&m.getAudioTracks().some(t=>t.readyState==='live'))return m;
 if(VA.micP)return VA.micP;VA.diag.mic++;if(VA.diag.mic===3)vaDiag('mikrofon tekrar istendi');VA.micP=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(st=>{VA.mic=st;VA.micP=null;try{ls.set('kare-mic-ok','1')}catch(e){}return st},e=>{VA.micP=null;throw e});return VA.micP}
function vaMicDrop(){try{VA.mic?.getTracks().forEach(t=>t.stop())}catch(e){}VA.mic=null}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')vaMicDrop()});
setInterval(()=>{if(VA.mic&&(!ME()||CALL||document.querySelector('.camwrap,.cam')))vaMicDrop()},1000);
/* JS'de \\b Türkçe harflerde (ö, ı, ş…) çalışmaz; kelime kontrolü boşluklarla yapılır */
const vaHasWord=(t,ws)=>ws.some(w=>(' '+t+' ').includes(' '+w+' '));
/* sesli yanıt bitince bir düğmeye kendiliğinden bas (dokunmadan devam) */
const vaAfterSpeech=(sel,ms=400)=>{const w=()=>{if(!VA.sheet)return;if('speechSynthesis' in window&&speechSynthesis.speaking)return setTimeout(w,200);VA.sheet.querySelector(sel)?.click()};setTimeout(w,ms)};
const vaTr=s=>(s||'').toLocaleLowerCase('tr').replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();

/* ---- konuşmayı yazıya çevir ---- */
function vaListenWeb(onPart){return new Promise((res,rej)=>{const r=new(SRC())();VA.rec=r;r.lang='tr-TR';r.interimResults=true;r.continuous=false;let fin='';
 r.onresult=e=>{let tmp='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t}onPart?.(fin||tmp)};
 r.onerror=e=>rej(new Error(e.error||'hata'));r.onend=()=>{VA.rec=null;res(fin.trim())};try{r.start()}catch(e){rej(e)}})}
async function vaListenServer(onPart){
 const stream=await vaMic();
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported?.(m))||'';
 const mr=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:32000}:{});const parts=[];VA.rec={stop:()=>mr.state!=='inactive'&&mr.stop()};
 /* sessizlik algılama: 1,4 sn sessizlik ya da 12 sn sonra kayıt biter */
 const ac=new(window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaStreamSource(stream),an=ac.createAnalyser();an.fftSize=512;src.connect(an);const buf=new Uint8Array(an.fftSize);
 /* iPhone: dokunmadan açılan ses ölçer uyuyabiliyor (hep sessizlik okur). Uyandır; uyanmazsa ölçmeden 5 sn kaydet */
 try{ac.resume?.().catch?.(()=>{})}catch(e){}
 let spoke=false,quietAt=0;const t0=Date.now();
 const tick=setInterval(()=>{if(ac.state!=='running'){if(Date.now()-t0>5000){spoke=true;VA.rec?.stop?.()}return}an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));const loud=pk>10;onPart?.(loud?'●':'');
  if(loud){spoke=true;quietAt=0}else if(spoke){quietAt=quietAt||Date.now();if(Date.now()-quietAt>1400)VA.rec?.stop?.()}
  if(Date.now()-t0>12000||(!spoke&&Date.now()-t0>6000))VA.rec?.stop?.()},120);
 const done=new Promise(r=>{mr.ondataavailable=e=>e.data.size&&parts.push(e.data);mr.onstop=r});mr.start(250);await done;
 clearInterval(tick);ac.close?.();VA.rec=null;
 if(!spoke)return '';
 onPart?.('Anlamaya çalışıyorum…');
 const base=await pushUrl(),tok=await S.api.idToken?.();if(!base||!tok)throw new Error('sunucu');
 const r=await fetch(base+'/stt',{method:'POST',headers:{authorization:'Bearer '+tok,'content-type':mime||'audio/webm'},body:new Blob(parts,{type:mime||'audio/webm'})});
 if(!r.ok)throw new Error(r.status===429?'sinir':'sunucu');return (await r.json()).metin||''}
const vaListen=onPart=>vaWebSpeech()?vaListenWeb(onPart):vaListenServer(onPart);

/* ---- kişi bulma: takip ettiklerin ve sohbet ettiklerin arasında ---- */
const VA_EK=/(?:'|’)?(?:ya|ye|na|ne|yı|yi|yu|yü|nı|ni|nu|nü|ı|i|u|ü|a|e|la|le|yla|yle|ın|in|un|ün|nın|nin|nun|nün)$/;
/* Türkçe harfleri sadeleştir: ses tanıma "Ayşe"yi "Ayse", "Çağrı"yı "Cagri" yazabiliyor */
const vaFold=s=>vaTr(s).replace(/[ş]/g,'s').replace(/[ı]/g,'i').replace(/[ğ]/g,'g').replace(/[ç]/g,'c').replace(/[ö]/g,'o').replace(/[ü]/g,'u').replace(/[âà]/g,'a').replace(/[^a-z0-9 ._]/g,'');
function vaLev(a,b){if(a===b)return 0;if(!a.length||!b.length)return Math.max(a.length,b.length);let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
function vaPeople(){const ids=new Set([...(S.me?.fol||[]),...(S.chats||[]).filter(c=>!c.g).map(c=>c.m?.find(x=>x!==ME()))].filter(Boolean));ids.delete(ME());
 const ppl=[...ids].map(id=>({id,h:vaFold(U(id).h||''),n:vaFold(U(id).n||'')}));
 const grp=(S.chats||[]).filter(c=>c.g&&c.n).map(c=>({id:'g:'+c.id,cid:c.id,g:1,h:'',n:vaFold(c.n)}));return [...ppl,...grp]}
function vaFind(raw){const r0=vaTr(raw).replace(/^@/,'').replace(/\b(grubu(na|nu)?|grub(a|u))\b/,'').trim();if(!r0)return [];
 const qs=[...new Set([r0,r0.replace(VA_EK,'')].map(vaFold).filter(Boolean))],first=s=>s.split(' ')[0];
 const sc=p=>{let b=0;for(const x of qs){const xs=x.replace(/[\s._]/g,'');
  if(p.h===x||p.n===x)b=Math.max(b,100);else if(first(p.n)===x)b=Math.max(b,90);else if(p.h.replace(/[._]/g,'')===xs)b=Math.max(b,85);
  else if(p.n.startsWith(x)||p.h.startsWith(x))b=Math.max(b,60);else if(x.length>2&&(p.n.includes(x)||p.h.includes(x)))b=Math.max(b,40);
  else if(x.length>3){const d=Math.min(vaLev(x,first(p.n)),vaLev(x,p.n),vaLev(first(x),first(p.n))+(x.includes(' ')?0:0),vaLev(xs,p.h.replace(/[._]/g,'')));if(d<=1)b=Math.max(b,55);else if(d===2&&x.length>5)b=Math.max(b,30)}}return b};
 return vaPeople().map(p=>({...p,s:sc(p)})).filter(p=>p.s>0).sort((a,b)=>b.s-a.s)}

/* ---- komut çözümleme ---- */
function vaParse(text){let t=vaTr(text).replace(/^(hey |hi )?kare\b[ ,]*/,'');
 let m;
 if(/^(teşekkürler|teşekkür ederim|sağ ol|tamam|kapat|bu kadar|yok|hiçbir şey|gerek yok)$/.test(t))return{k:'bye'};
 if(/neler yapabilirsin|ne yapabiliyorsun|yardım|komutlar/.test(t))return{k:'help'};
 if(/^(tekrar|bir daha|yeniden)\s*(oku|söyle|et)?$/.test(t))return{k:'repeat'};
 if(/^(sesli mesajı\s+)?(oynat|dinlet|çal)$/.test(t)||/^sesli mesajı dinle$/.test(t))return{k:'play'};
 if(/karanlık|gece mod/.test(t))return{k:'theme',v:'dark'};
 if(/aydınlık|açık mod|gündüz mod/.test(t))return{k:'theme',v:'light'};
 if(m=t.match(/^(.+?)\s+sesli\s+mesaj\s+(?:gönder|at|yolla)/)||t.match(/^(.+?)\s+ses\s+kaydı\s+(?:gönder|at)/))return{k:'voice',who:m[1]};
 if(m=t.match(/^(.+?)\s+hikaye(?:si|sini|lerini)?\s*(?:aç|göster|izle)|^(.+?)\s+hikâye(?:si|sini|lerini)?\s*(?:aç|göster|izle)/))return{k:'story',who:m[1]||m[2]};
 if(/hikaye|hikâye/.test(t)&&/(izle|aç|göster)/.test(t))return{k:'stories'};
 if(/^(saat kaç|saat)$/.test(t))return{k:'time'};
 if(/(okunmamış|yeni) mesaj|mesajlar[ıi]m[ıi]? oku|kim yazdı|mesaj var m[ıi]/.test(t))return{k:'unread'};
 if(m=t.match(/^(?:cevap|yanıt)la\s*[:,]?\s*(.+)$/)||t.match(/^(?:cevap|yanıt)\s+(?:ver|yaz|gönder)?\s*[:,]?\s*(.+)$/))return{k:'reply',text:m[1]};
 if(m=t.match(/^(.+?)\s+(?:ne yazmış|ne demiş|ne dedi)$/)||t.match(/^(.+?)\s+(?:son\s+)?mesaj[ıi]n[ıi]?\s+oku$/))return{k:'read',who:m[1].replace(/(?:'|’)?n[ıi]n$|(?:'|’)?[ıi]n$/,'')};
 if(m=t.match(/^(.+?)\s+takip\s+et$/))return{k:'follow',who:m[1]};
 if(m=t.match(/^(.+?)\s+(görüntülü)\s+(?:ara|konuş)(?:\s|$)/)||t.match(/^(.+?)\s+(?:ara|telefon et|çal)(?:\s|$)/))return{k:'call',who:m[1].replace(/^(beni|bana)\s+/,''),video:/görüntülü/.test(t)};
 m=t.match(/^(.+?)\s+(?:bir\s+)?(?:mesaj\s+)?(?:gönder|yolla|yaz|at)(?:\s+(.*)|$)/);
 if(m&&!/^(mesaj|yeni)$/.test(m[1]))return{k:'msg',who:m[1].replace(/\s+mesaj$/,''),text:(m[2]||'').replace(/^(ki|diye|şunu|şöyle)(\s+(yaz|de|söyle))?\s+/,'').trim()};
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
 <p class="vatext" id="vaText" aria-live="polite">Dinliyorum…</p><div id="vaAct"></div>
 <p class="vahint">“Neler yapabilirsin?” diye sorabilirsin. Örnek: “Ayşe'ye mesaj gönder akşam geliyorum” · “Mert'e sesli mesaj gönder” · “mesajlarımı oku”</p>
 <label class="vawake"><input type="checkbox" id="vaWake" ${VA.wakeOn?'checked':''}><span>“Hey Kare” deyince dinle<small>Uygulama açıkken kendiliğinden dinler; dokunmana gerek yok. ${vaWebSpeech()?'Ses tanıma cihazında yapılır.':'Bu cihazda konuşma algılanan kısa parçalar Kare sunucusunda yazıya çevrilir, ses saklanmaz.'}</small>${VA.denied?'<small style="color:#e8365b">Mikrofon izni verilmemiş; telefonun ayarlarından izin ver.</small>':''}</span></label>
 <div class="vawake vaseg"><span>Gelen mesajları sesli oku<small>Uygulama açıkken yeni mesaj gelince okur, sonra seni dinler: söylediğin cümle cevap olarak gider. “oynat”, “aç”, “sonra” da diyebilirsin.</small></span>
 <div class="vaseg-b" role="radiogroup">${[['full','Kim + mesaj'],['name','Sadece kim'],['off','Kapalı']].map(([v,t])=>`<button role="radio" aria-checked="${vaReadMode()===v}" class="${vaReadMode()===v?'on':''}" data-vread="${v}">${t}</button>`).join('')}</div>
 <div class="vakim" ${vaReadMode()==='off'?'hidden':''}><span class="vakim-l">Kimlerin mesajı okunsun?</span>
 <div class="vaseg-b" role="radiogroup">${[['all','Herkes'],['sel','Seçtiğim kişiler']].map(([v,t])=>`<button role="radio" aria-checked="${vaKimMode()===v}" class="${vaKimMode()===v?'on':''}" data-vkim="${v}">${t}</button>`).join('')}</div>
 <div class="vakim-box" ${vaKimMode()==='sel'?'':'hidden'}><input class="vakim-q" type="search" placeholder="Kişi ya da grup ara" aria-label="Kişi ara"><div class="vakim-list"></div><small class="vakim-n"></small></div></div></div>
 <small class="vanote">Uygulama kapalıyken dinleme şu an mümkün değil; bu, iPhone ve Android uygulamalarında ayrıca eklenmeli.</small></div>`);
 vaKimBind(s);
 s.querySelectorAll('[data-vread]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.vread;s.querySelector('.vakim').hidden=v==='off';ls.set(accountSettingKey('kare-hey-oku-v2'),v==='off'?'0':v==='name'?'name':'1');s.querySelectorAll('[data-vread]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)})}));
 s.querySelector('#vaWake').addEventListener('change',e=>{VA.wakeOn=e.target.checked;ls.set(accountSettingKey('kare-hey-v2'),VA.wakeOn?'1':'0');VA.wakeOn?vaWakeStart():vaWakeStop()});
 VA.sheet=s;const ob=new MutationObserver(()=>{if(!s.isConnected||s.classList.contains('out')){ob.disconnect();VA.rec?.stop?.();VA.sheet=null;VA.busy=false;clearInterval(vaTimer);if(VA.wakeOn)setTimeout(vaWakeStart,600)}});ob.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 return s}
const vaSay=(t,cls='')=>{const e=VA.sheet?.querySelector('#vaText');if(e){e.textContent=t;e.className='vatext '+cls}};
const vaAct=h=>{const e=VA.sheet?.querySelector('#vaAct');if(e)e.innerHTML=h};
/* Tek konuşma noktası. iPhone'da mikrofon açıkken telefon sesi ahizeye/sessize alıyor: konuşmadan önce mikrofonu bırak.
   iOS'ta cancel()'dan hemen sonra speak() bazen yutuluyor; kısa bekle. Takılı kalan 'speaking' durumunu temizle. */
VA.diag={mic:0,said:0,ok:0,err:0,sent:0};
function vaDiag(kind,extra){try{if(window.KARE_MOCK||!window.Sentry||VA.diag.sent>=4)return;VA.diag.sent++;Sentry.captureMessage('sesli-asistan: '+kind,{level:'info',extra:{...VA.diag,...extra,ios:VA_IOS,standalone:VA_STANDALONE(),voices:speechSynthesis?.getVoices?.().length,tr:!!speechSynthesis?.getVoices?.().find(v=>/^tr/i.test(v.lang)),unlocked:!!VA.ttsOk,micLive:!!VA.mic,as:navigator.audioSession?.type||'-',v:'18.3'}})}catch(e){}}
function vaTTS(t,done){if(!('speechSynthesis' in window)){done?.();return}
 /* iPhone ana ekran uygulamasında, uygulama açıldıktan sonra hiç dokunulmadıysa ses çıkmaz: okumayı ilk dokunuşa bırak */
 if(VA_IOS&&!VA.ttsOk){if(VA.ttsPend){const o=VA.ttsPend;VA.ttsPend=null;o.done?.(false)}VA.ttsPend={t,done};clearTimeout(VA.pendT);vaInState('🔊 Ekrana dokun, okuyayım');
  VA.pendT=setTimeout(()=>{const p=VA.ttsPend;VA.ttsPend=null;p?.done?.(false)},20000);return}
 vaTTSNow(t,done)}
function vaTTSNow(t,done){
 /* iPhone sessiz modu (zil kapalı) web sesini kısıyor: konuşurken ses oturumunu 'oynatma'ya al, böylece sessiz modda da duyulur.
    Mikrofon açıksa oturum zaten kayıt+oynatma; mikrofonu bırakmıyoruz (bırakınca iPhone her seferinde izin soruyor). */
 try{if(navigator.audioSession&&!VA.mic)navigator.audioSession.type='playback'}catch(e){}
 VA.diag.said++;
 let fin=false;const end=ok=>{if(fin)return;fin=true;VA.speaking=false;try{if(navigator.audioSession&&navigator.audioSession.type==='playback')navigator.audioSession.type='auto'}catch(e){}clearTimeout(VA.ttsT);ok?VA.diag.ok++:VA.diag.err++;done?.(ok)};
 const go=()=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;u.rate=1.02;u.volume=1;
  let started=false;u.onstart=()=>{started=true;VA.ttsOk=true};u.onend=()=>end(started||true);u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')vaDiag('konuşma hatası',{e:e.error});end(false)};
  VA.speaking=true;speechSynthesis.speak(u);try{speechSynthesis.resume()}catch(e){}
  VA.ttsT=setTimeout(()=>{if(!started){VA.ttsOk=false;vaDiag('konuşma başlamadı',{len:t.length})}end(started)},Math.min(16000,2500+t.length*95))}catch(e){end(false)}};
 if(speechSynthesis.speaking||speechSynthesis.pending){try{speechSynthesis.cancel()}catch(e){}VA.tap?go():setTimeout(go,120)}else go()}
function vaSpeak(t){VA.last=t;vaTTS(t)}

async function vaStart(prefill,follow){if(VA.busy){/* takip dinlemesi sürerken yeni komut gelirse onu bırak, yenisini çalıştır */if(VA.following&&(prefill||!follow)){VA.followAbort=true;try{VA.rec?.stop?.()}catch(e){}setTimeout(()=>vaStart(prefill,follow),200)}return}VA.busy=true;VA.following=!!follow&&!prefill;VA.followAbort=false;vaWakeStop();if(VA.inBusy){VA.inCancel=true;VA.inBusy=false;try{VA.inRec?.stop?.()}catch(e){}vaInClose()}
 if(!VA.sheet)vaSheet();VA.sheet.classList.add('listening');if(!follow){vaAct('');vaSay(prefill?'':'Dinliyorum…')}
 let text=prefill||'';
 if(!text){try{text=await vaListen(p=>p&&p!=='●'?(follow?0:vaSay(p)):0)}catch(e){VA.busy=false;VA.sheet?.classList.remove('listening');VA.following=false;if(VA.followAbort){VA.followAbort=false;return}if(follow)return;
  vaSay(e.message==='not-allowed'||e.name==='NotAllowedError'?'Mikrofon izni verilmedi. Ayarlardan Kare\'ye mikrofon izni verebilirsin.':e.message==='sinir'?'Çok fazla istek; biraz sonra tekrar dene.':'Ses anlaşılamadı.','err');vaRetry();return}}
 VA.sheet?.classList.remove('listening');VA.following=false;
 if(VA.followAbort){VA.followAbort=false;VA.busy=false;return}
 if(!text){VA.busy=false;if(follow){vaSay('Başka bir şey olursa “Hey Kare” de.');return}vaSay('Bir şey duyamadım.','err');vaRetry();return}
 vaSay('“'+text+'”');await vaRun(vaParse(text),text);VA.busy=false}
function vaRetry(){vaAct(`<div class="vabtns"><button class="btn pri" data-va="again">Tekrar dinle</button><button class="btn" data-va="type">Yazarak söyle</button></div>`)}

/* konuşmaya uygun metin: emojiler ve bağlantılar okunmaz, tür ne olursa olsun anlaşılır cümle */
const vaClean=x=>String(x||'').replace(/https?:\/\/\S+/g,'bir bağlantı').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').replace(/\s+/g,' ').trim();
function vaKind(l){const k=l?.k||'t';return k==='t'?null:k==='img'?'bir fotoğraf gönderdi':k==='video'?'bir video gönderdi':k==='voice'?'sesli mesaj gönderdi':k==='poll'?'bir anket gönderdi':k==='post'?'bir gönderi paylaştı':k==='story'?'hikâyene yanıt verdi':k==='call'?(vaClean(l.x)||'aradı'):k==='like'?'mesajını beğendi':k==='sys'?null:'bir mesaj gönderdi'}
const vaPrev=c=>{const l=c?.last;if(!l)return'';const k=vaKind(l),x=vaClean(l.x);return k?(k+(x&&['poll','story'].includes(l.k)?': '+x:'')):(x||(l.x?'bir emoji gönderdi':'bir mesaj'))};
const vaOther=c=>c?.m?.find(x=>x!==ME());
function vaUnreadList(){return (S.chats||[]).filter(c=>c.last&&c.last.from!==ME()&&(c.seen?.[ME()]||0)<c.last.t&&!c.mu?.[ME()]).sort((a,b)=>b.last.t-a.last.t)}
const VA_HELP='Şunları yapabilirim: birine mesaj veya sesli mesaj gönderirim, sesli ya da görüntülü ararım, okunmamış mesajlarını okurum ve cevap veririm, birini takip ederim, hikâyeleri açarım, bildirimleri, mesajları, klipleri ya da kamerayı açarım, saati söylerim, karanlık moda geçerim.';
async function vaRun(c,raw){
 if(c.k==='bye'){vaSpeak('Tamam');return close(VA.sheet)}
 if(c.k==='help'){vaSay('Neler yapabilirim?','ok');vaAct('<ul class="vahelp"><li>“Ayşe\'ye mesaj gönder akşam geliyorum”</li><li>“Mert\'e sesli mesaj gönder”</li><li>“Zeynep\'i görüntülü ara”</li><li>“Mesajlarımı oku” → “cevap ver tamam”</li><li>“Lise ekibine yaz yarın 8\'de”</li><li>“Can\'ın hikâyesini aç”</li><li>“Karanlık moda geç”, “saat kaç”</li></ul>');vaSpeak(VA_HELP);return vaFollowUp()}
 if(c.k==='play'){const cid=VA.ctx||(cur.v==='chat'?cur.a:null);if(!cid){vaSay('Hangi sesli mesajı oynatayım?','err');return vaRetry()}close(VA.sheet);return vaPlayLast(cid)}
 if(c.k==='repeat'){if(VA.last){vaSay(VA.last);vaSpeak(VA.last)}else vaSay('Tekrar edecek bir şey yok.');return}
 if(c.k==='theme'){ls.set('kare-theme',c.v);applyTheme();vaSay(c.v==='dark'?'Karanlık mod açık':'Aydınlık mod açık','ok');vaSpeak(c.v==='dark'?'Karanlık moda geçtim':'Aydınlık moda geçtim');return draw?.(true)}
 if(c.k==='stories'){const st=(S.stories||[]).filter(x=>x.u!==ME());if(!st.length){vaSay('Şu an izlenecek hikâye yok.');return vaSpeak('Şu an hikâye yok')}close(VA.sheet);tab('home');setTimeout(()=>document.querySelector('.stories [data-story]:not([data-story="'+ME()+'"]),.stories .st:not(.me) button')?.click(),400);return}
 if(c.k==='time'){const t='Saat '+new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});vaSay(t,'ok');vaSpeak(t);return}
 if(c.k==='unread'){const l=vaUnreadList();if(!l.length){vaSay('Okunmamış mesajın yok.','ok');vaSpeak('Okunmamış mesajın yok');return}
  const top=l.slice(0,3),who=x=>x.g?(x.n||'Grup'):(U(vaOther(x)).n||handle(vaOther(x)));
  const txt=(l.length>3?l.length+' sohbette yeni mesaj var. ':'')+top.map(x=>who(x)+': '+vaPrev(x)).join('. ');
  VA.ctx=top[0].id;vaSay(l.length+' okunmamış sohbet','ok');
  vaAct('<div class="valist">'+top.map(x=>`<button data-va-open="${esc(x.id)}"><b>${esc(who(x))}</b><span>${esc(vaPrev(x))}</span></button>`).join('')+'</div><p class="vahint">“Cevap ver …” dersen '+esc(who(top[0]))+' kişisine yanıt yazarım.</p>');
  vaSpeak(txt+'. Cevap vermek için, cevap ver de.');return vaFollowUp()}
 if(c.k==='reply'){const cid=VA.ctx||(cur.v==='chat'?cur.a:null);if(!cid){vaSay('Kime cevap vereceğimi bilmiyorum.','err');vaSpeak('Önce kimin mesajını okuyayım?');return vaRetry()}
  const ci=(S.chats||[]).find(x=>x.id===cid);return vaSendMsg(cid,ci?.g?(ci.n||'Grup'):(U(vaOther(ci)||cid.split('_').find(x=>x!==ME())).n||'kişi'),c.text,ci&&!ci.g?vaOther(ci):null)}
 if(c.k==='tab'){vaSpeak(c.say);close(VA.sheet);return tab(c.tab)}
 if(c.k==='cam'){vaSpeak(c.say);close(VA.sheet);return openCamera()}
 if(c.k==='?'){vaSpeak('Bunu anlayamadım');vaAct('<p class="vaerr">Bunu anlayamadım. Kişi adıyla “mesaj gönder” ya da “ara” diyebilirsin.</p>');return vaRetry()}
 const hits=vaFind(c.who);
 if(!hits.length){vaSpeak(c.who+' adında birini bulamadım');vaAct(`<p class="vaerr">“${esc(c.who)}” takip ettiklerin ya da sohbetlerin arasında yok.</p>`);return vaRetry()}
 if(hits[0].g){const cid=hits[0].cid,gn=(S.chats||[]).find(x=>x.id===cid)?.n||'Grup';
  if(c.k==='msg'){if(!c.text){vaSay('Ne yazayım?');vaSpeak('Ne yazayım?');vaAct(`<div class="vabtns"><button class="btn pri" data-va="dictateg" data-cid="${esc(cid)}">Söyle</button></div>`);return vaAfterSpeech('[data-va=dictateg]')}return vaSendMsg(cid,gn,c.text,null)}
  if(c.k==='voice')return vaVoiceNote(cid,gn,null);
  close(VA.sheet);return go('chat',cid)}
 if(hits.length>1&&hits[0].s===hits[1].s){vaAct('<p>Hangisi?</p><div class="vapick">'+hits.slice(0,4).map(h=>`<button data-va-pick="${esc(h.id)}">${av(h.id,34,'no')}<span><b>${esc(U(h.id).n||handle(h.id))}</b><small>@${esc(handle(h.id))}</small></span></button>`).join('')+'</div>');
  VA.pend=c;return}
 return vaDo(c,hits[0].id)}

let vaTimer=null;
function vaDo(c,uid){const name=U(uid).n||handle(uid),cid=[ME(),uid].sort().join('_');
 if(c.k==='voice')return vaVoiceNote(cid,name,uid);
 if(c.k==='story'){const st=(S.stories||[]).filter(x=>x.u===uid);if(!st.length){vaSay(name+' kişisinin güncel hikâyesi yok.');return vaSpeak(name+' hikâye paylaşmamış')}close(VA.sheet);tab('home');setTimeout(()=>document.querySelector('.stories [data-story="'+uid+'"]')?.click(),400);return}
 if(c.k==='profile'){close(VA.sheet);return go('user',uid)}
 if(c.k==='follow'){if(isFol(uid)||pending(uid)){vaSay(name+' zaten takipte.','ok');return vaSpeak(name+' zaten takip ediliyor')}toggleFollow(uid);vaSay(name+' takip edildi ✓','ok');return vaSpeak(name+' takip edildi')}
 if(c.k==='read'){const ci=(S.chats||[]).find(x=>x.id===cid);if(!ci?.last){vaSay(name+' ile henüz mesajın yok.','err');return vaSpeak(name+' ile mesajın yok')}
  const mine=ci.last.from===ME(),t=(mine?'Son mesajı sen yazdın: ':name+' yazmış: ')+vaPrev(ci);VA.ctx=cid;
  vaAct(`<div class="vacard">${av(uid,44,'no')}<div><b>${esc(name)}</b><p class="vamsg">${esc(vaPrev(ci))}</p></div></div><div class="vabtns"><button class="btn" data-va-open="${esc(cid)}">Sohbeti aç</button></div>`);
  vaSpeak(t);return vaFollowUp()}
 if(c.k==='call'){if(CALL){vaSay('Zaten bir aramadasın.','err');return vaSpeak('Zaten bir aramadasın')}if(blocked(uid)||blockedMe(uid)){vaSay('Bu kişiyi arayamazsın.','err');return vaSpeak('Bu kişiyi arayamazsın')}const what=c.video?'görüntülü':'sesli';vaSpeak(name+' '+what+' aranıyor');
  vaConfirm(`${av(uid,44,'no')}<div><b>${esc(name)}</b><small>${what} arama başlıyor…</small></div>`,'Ara',()=>{close(VA.sheet);go('chat',cid);setTimeout(()=>startCall(c.video?'video':'audio'),450)});return}
 if(c.k==='msg'){if(!c.text){vaSpeak('Ne yazayım?');vaSay('Ne yazayım?');VA.busy=false;
   vaAct(`<div class="vabtns"><button class="btn pri" data-va="dictate" data-uid="${esc(uid)}">Söyle</button></div>`);vaAfterSpeech('[data-va=dictate]');return}
  return vaSendMsg(cid,name,c.text,uid)}}
function vaSendMsg(cid,name,text,uid){if(uid&&(blocked(uid)||blockedMe(uid))){vaSay('Bu kişiyle mesajlaşamazsın.','err');return vaSpeak('Bu kişiyle mesajlaşamazsın')}
 const msg=String(text||'').trim().replace(/^./,ch=>ch.toLocaleUpperCase('tr'));if(!msg){vaSay('Mesaj boş.','err');return vaRetry()}
 vaSpeak(name+' kişisine gönderiyorum: '+msg);
 vaConfirm(`${uid?av(uid,44,'no'):''}<div><b>${esc(name)}</b><p class="vamsg">${esc(msg)}</p></div>`,'Gönder',async()=>{vaAct('<p>Gönderiliyor…</p>');const ok=await sendTo(cid,{k:'t',x:msg});
  if(ok!==false){VA.ctx=cid;vaSay('Gönderildi ✓','ok');vaSpeak('Gönderildi');setTimeout(()=>VA.sheet&&close(VA.sheet),1300)}else{vaSay('Gönderilemedi.','err');vaRetry()}})}
/* "Ayşe'ye sesli mesaj gönder": konuşma bitince (1,5 sn sessizlik ya da 60 sn) kaydı gönderir */
async function vaVoiceNote(cid,name,uid){vaSpeak(name+' için sesli mesajı dinliyorum. Bitirince sus.');
 let stream;try{stream=await vaMic()}catch(e){vaSay('Mikrofon izni yok.','err');return vaRetry()}
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m))||'';const mr=new MediaRecorder(stream,mime?{mimeType:mime}:{});const parts=[];
 const ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.fftSize);
 let spoke=false,quiet=0,cancel=false;const t0=Date.now();VA.sheet?.classList.add('listening');
 vaAct(`<div class="vacard">${uid?av(uid,44,'no'):''}<div><b>${esc(name)}</b><small id="vaRecT">Kayıt: 0 sn — konuş</small></div></div><div class="vabtns"><button class="btn pri" data-va="recstop">Bitir ve gönder</button><button class="btn" data-va="reccancel">İptal</button></div>`);
 VA.recStop=c=>{cancel=!!c;mr.state!=='inactive'&&mr.stop()};
 const iv=setInterval(()=>{an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));if(pk>12){spoke=true;quiet=0}else if(spoke)quiet=quiet||Date.now();
  const sec=Math.round((Date.now()-t0)/1000),el=VA.sheet?.querySelector('#vaRecT');if(el)el.textContent='Kayıt: '+sec+' sn'+(spoke?'':' — konuş');
  if((spoke&&quiet&&Date.now()-quiet>1600)||Date.now()-t0>60000||(!spoke&&Date.now()-t0>8000))VA.recStop(!spoke)},120);
 mr.ondataavailable=e=>e.data.size&&parts.push(e.data);
 mr.onstop=()=>{clearInterval(iv);ac.close?.();VA.sheet?.classList.remove('listening');VA.recStop=null;
  const dur=Math.round((Date.now()-t0)/1000-(quiet?(Date.now()-quiet)/1000:0));
  if(cancel||dur<1){vaSay(cancel?'Sesli mesaj iptal edildi.':'Çok kısa.');return vaAct('')}
  const f=new File(parts,'ses.'+((mime||'').includes('mp4')?'m4a':'webm'),{type:(mime||'audio/webm').split(';')[0]});
  try{sendVoice(f,Math.max(1,dur),cid);VA.ctx=cid;vaSay('Sesli mesaj gönderiliyor ✓','ok');vaAct('');vaSpeak('Gönderdim');setTimeout(()=>VA.sheet&&close(VA.sheet),1400)}catch(e){vaSay('Gönderilemedi.','err');vaRetry()}};
 mr.start(250)}
/* okuduktan sonra kısa süre "cevap ver ..." komutunu bekle (yalnızca cihazda ses tanıma varsa; yoksa düğme) */
function vaFollowUp(){if(!VA.sheet)return;const box=VA.sheet.querySelector('#vaAct');box?.insertAdjacentHTML('beforeend','<div class="vabtns" style="margin-top:8px"><button class="btn pri" data-va="again">Cevap ver / yeni komut</button></div>');
 /* konuşma modu: okuma bitince 1 kez daha dinle — "cevap ver …" ya da yeni komut için "Hey Kare" demeye gerek yok */
 const wait=()=>{if(!VA.sheet||VA.busy)return;if('speechSynthesis' in window&&speechSynthesis.speaking)return setTimeout(wait,300);setTimeout(()=>VA.sheet&&!VA.busy&&vaStart('',true),250)};setTimeout(wait,600)}
/* onay sırasında sesle "evet/gönder" (hemen) ya da "hayır/iptal" — yalnızca cihazda ses tanıma varsa */
/* sayaç sürerken sesli "evet/iptal". Dönüş: 1 yapıldı, -1 iptal, 0 anlaşılmadı */
function vaYnHear(t,run){t=vaTr(t||'');if(!VA.go||VA.go!==run)return 1;
 if(vaHasWord(t,['hayır','iptal','dur','vazgeç','gönderme','arama','bekle'])){clearInterval(vaTimer);VA.go=null;vaSay('İptal edildi.');vaAct('');vaSpeak('İptal ettim');return -1}
 if(vaHasWord(t,['evet','gönder','tamam','ara','olur','hemen','yolla','tabii'])){VA.go();return 1}return 0}
function vaYesNo(){try{VA.yn?.abort?.()}catch(e){}VA.ynHold=0;const run=VA.go;if(!run||VA.denied)return;
 /* kendi sesli yanıtımızı ("…gönderiyorum") onay sanmamak için konuşma bitince dinlemeye başla */
 const go=()=>{if(VA.go!==run||!VA.sheet)return;if(VA.speaking||('speechSynthesis' in window&&speechSynthesis.speaking))return setTimeout(go,150);
  if(!vaWebSpeech()){/* iPhone: kaydı sunucuda çöz. Konuşma duyulunca sayaç bekler, yoksa "iptal" yetişmezdi */
   let dead=false;VA.yn={abort:()=>{dead=true;VA.ynHold=0;try{mine?.stop?.()}catch(e){}}};const me=VA.yn;let mine=null;
   vaListenServer(p=>{mine=mine||VA.rec;if(p&&!dead)VA.ynHold=Date.now()}).then(t=>{if(!dead)vaYnHear(t,run)}).catch(()=>{}).finally(()=>{if(VA.yn===me){VA.yn=null;VA.ynHold=0}});return}
  const r=new(SRC())();VA.yn=r;r.lang='tr-TR';r.interimResults=true;r.continuous=false;
  r.onresult=e=>{if(vaYnHear(Array.from(e.results).map(x=>x[0].transcript).join(' '),run))try{r.abort()}catch(_){}};
  r.onend=()=>{if(VA.yn===r)VA.yn=null};try{r.start()}catch(e){}};setTimeout(go,250)}
/* onay: 3 sn içinde iptal edilmezse yapılır; "Hemen" ile beklemeden */
function vaConfirm(card,lbl,fn){clearInterval(vaTimer);let n=VA.passive?5:3;VA.passive=false;
 vaAct(`<div class="vacard">${card}</div><div class="vabtns"><button class="btn pri" data-va="go">${lbl} (${n})</button><button class="btn" data-va="cancel">İptal</button></div>`);
 VA.go=()=>{clearInterval(vaTimer);VA.go=null;try{VA.yn?.abort?.()}catch(e){}VA.yn=null;VA.ynHold=0;fn()};vaYesNo();
 vaTimer=setInterval(()=>{const b=VA.sheet?.querySelector('[data-va=go]');if(!b){clearInterval(vaTimer);return}if(VA.speaking||('speechSynthesis' in window&&speechSynthesis.speaking)||(VA.ynHold&&Date.now()-VA.ynHold<8000))return;n--;if(n<=0)VA.go?.();else b.textContent=lbl+' ('+n+')'},1000)}

document.addEventListener('click',e=>{
 if(e.target.closest('[data-act="voice"]')){e.preventDefault();e.stopPropagation();return vaStart()}
 const b=e.target.closest('[data-va],[data-va-pick],[data-va-open]');if(!b||!VA.sheet?.contains(b))return;e.preventDefault();e.stopPropagation();
 if(b.dataset.vaPick){const c=VA.pend;VA.pend=null;return c&&vaDo(c,b.dataset.vaPick)}
 if(b.dataset.vaOpen){const id=b.dataset.vaOpen;close(VA.sheet);return go('chat',id)}
 const k=b.dataset.va;
 if(k==='go')return VA.go?.();
 if(k==='recstop')return VA.recStop?.(false);
 if(k==='reccancel')return VA.recStop?.(true);
 if(k==='dictateg'){const cid=b.dataset.cid,gn=(S.chats||[]).find(x=>x.id===cid)?.n||'Grup';VA.busy=true;VA.sheet.classList.add('listening');vaSay('Dinliyorum…');vaAct('');
  return vaListen(p=>p&&p!=='●'?vaSay(p):0).then(t=>{VA.sheet?.classList.remove('listening');VA.busy=false;if(t)vaSendMsg(cid,gn,t,null);else{vaSay('Bir şey duyamadım.','err');vaRetry()}}).catch(()=>{VA.busy=false;vaRetry()})}
 if(k==='cancel'){clearInterval(vaTimer);VA.go=null;try{VA.yn?.abort?.()}catch(e){}VA.yn=null;vaSay('İptal edildi.');return vaAct('')}
 if(k==='again')return vaStart();
 if(k==='type'){try{VA.rec?.stop?.()}catch(e){}vaAct('<form class="vatype"><input name="t" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Örn. Ayşe\'ye geliyorum yaz" aria-label="Komut yaz"><button class="btn pri">Tamam</button></form>');
  const f=VA.sheet?.querySelector('.vatype');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const t=f.t.value.trim();if(!t)return;f.querySelector('button').disabled=true;const run=n=>{if(VA.busy&&n<30)return setTimeout(()=>run(n+1),100);vaStart(t)};run(0)});f.t.focus();return}
 if(k==='dictate'){const uid=b.dataset.uid;VA.busy=true;VA.sheet.classList.add('listening');vaSay('Dinliyorum…');vaAct('');
  vaListen(p=>p&&p!=='●'?vaSay(p):0).then(t=>{VA.sheet?.classList.remove('listening');VA.busy=false;if(t)vaDo({k:'msg',text:t},uid);else{vaSay('Bir şey duyamadım.','err');vaRetry()}}).catch(()=>{VA.busy=false;vaSay('Ses anlaşılamadı.','err');vaRetry()})}
},true);

/* ---- "Hey Kare": uygulama açık ve ön plandayken kendiliğinden dinler (dokunmaya gerek yok) ----
   Varsayılan açık; asistan ekranından kapatılabilir. Kamera, arama ve sesli mesaj kaydı sırasında durur.
   Tarayıcıda ses tanıma varsa (Android Chrome, iPhone Safari sekmesi) cihazın kendi tanıması kullanılır.
   Yoksa (iPhone ana ekran uygulaması, uygulama içi WebView) yalnızca konuşma algılanan kısa parçalar sunucuya
   gönderilir, "Hey Kare" ile başlamıyorsa atılır; ses saklanmaz. */
const vaBlocked=()=>!!(VA.sheet||VA.inBusy||CALL||document.querySelector('.camwrap,.cam')||(typeof rec!=='undefined'&&rec)||VA.busy||document.visibilityState!=='visible'||!ME());
const VA_WAKE_RE=/(?:^|\s)(?:hey|hi|hay|ey|hei)\s*(?:kare|kar[ae]|care)(?=$|[\s,])(.*)$/;
function vaWakeHit(t){const m=vaTr(t).match(VA_WAKE_RE);return m?{rest:m[1].trim()}:null}
function vaDot(on){document.querySelectorAll('[data-act="voice"]').forEach(b=>b.classList.toggle('vaon',!!on))}
function vaWakeStart(){if(!VA.wakeOn||VA.wake||vaBlocked())return;
 if(vaWebSpeech()&&!/Android/i.test(navigator.userAgent)){const r=new(SRC())();VA.wake=r;r.lang='tr-TR';r.continuous=true;r.interimResults=true;
  r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const h=vaWakeHit(e.results[i][0].transcript);if(h&&e.results[i].isFinal){vaWakeStop();haptic?.();vaStart(h.rest.length>3?h.rest:'');return}}};
  r.onend=()=>{VA.wake=null;vaDot(false);if(VA.wakeOn)setTimeout(vaWakeStart,700)};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){VA.denied=true;VA.wakeOn=false}};
  try{r.start();vaDot(true)}catch(e){VA.wake=null}return}
 vaWakeServer()}
async function vaWakeServer(){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return;
 let stream;try{stream=await vaMic()}catch(e){VA.denied=true;VA.wakeOn=false;return}
 if(!VA.wakeOn||vaBlocked()){return}
 const ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.fftSize);
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m))||'';
 let mr=null,parts=[],t0=0,quiet=0,stopped=false,noise=6;
 const W={stop(){stopped=true;clearInterval(iv);try{mr&&mr.state!=='inactive'&&mr.stop()}catch(e){}ac.close?.();vaDot(false)}};VA.wake=W;vaDot(true);
 const send=async blob=>{if(blob.size<3000)return;try{const base=await pushUrl(),tok=await S.api.idToken?.();if(!base||!tok)return;
   const r=await fetch(base+'/stt?w=1',{method:'POST',headers:{authorization:'Bearer '+tok,'content-type':mime||'audio/webm'},body:blob});if(!r.ok){if(r.status===429)VA.cool=Date.now()+60e3;return}
   const h=vaWakeHit((await r.json()).metin||'');if(h&&!stopped&&!VA.busy){W.stop();VA.wake=null;haptic?.();vaStart(h.rest.length>3?h.rest:'')}}catch(e){}};
 const iv=setInterval(()=>{if(stopped)return;if(vaBlocked()||!VA.wakeOn){W.stop();VA.wake=null;return}
  an.getByteTimeDomainData(buf);let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v-128));
  if(!mr){noise=noise*0.98+Math.min(pk,30)*0.02;
   if(pk>Math.max(12,noise*2.2)&&!(VA.cool>Date.now())){parts=[];mr=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:24000}:{});mr.ondataavailable=e=>e.data.size&&parts.push(e.data);
    const m0=mr;m0.onstop=()=>send(new Blob(parts,{type:mime||'audio/webm'}));m0.start(200);t0=Date.now();quiet=0}}
  else{const loud=pk>Math.max(10,noise*1.8);if(loud)quiet=0;else quiet=quiet||Date.now();
   /* "Hey Kare, Ayşe'ye mesaj gönder …" tam cümle: 1 sn sessizlik ya da 10 sn sonunda parça kapanır */
   if((quiet&&Date.now()-quiet>1000)||Date.now()-t0>10000){const m0=mr;mr=null;try{m0.stop()}catch(e){}}}},100)}
function vaWakeStop(){try{VA.wake?.abort?VA.wake.abort():VA.wake?.stop?.()}catch(e){}VA.wake=null;vaDot(false)}
document.addEventListener('visibilitychange',()=>document.visibilityState==='visible'?setTimeout(vaWakeStart,600):vaWakeStop());
/* kamera/arama/kayıt bitince yeniden başlat */
setInterval(()=>{if(VA.wakeOn&&!VA.wake&&!vaBlocked())vaWakeStart()},4000);
setTimeout(()=>{const v=ls.get(accountSettingKey('kare-hey-v2'));VA.wakeOn=v==='1';vaWakeStart()},2500);

/* ---- Gelen mesajları sesli okuma ----
   Uygulama açıkken yeni mesaj gelince: kim yazdı + mesaj (ya da tür: fotoğraf, sesli mesaj…) okunur, ekranda küçük bir
   kart çıkar. Ardından birkaç saniye "Hey Kare" demeden komut beklenir: "cevap ver …", "oynat", "aç", "sonra".
   Okuma modu: tam (kim + mesaj) · yalnızca kim · kapalı. Varsayılan: tam. Sessize alınmış sohbetler, o an açık sohbet,
   arama/kamera sırasında okunmaz; art arda gelenler sıraya alınır, aynı kişiden çok mesaj tek seferde özetlenir. */
VA.inSeen={};VA.inQ=[];VA.inInit=false;
/* kimlerin mesajı okunsun: 'all' ya da seçilen kişi/grup kimlikleri (grup: 'g:'+sohbet) */
const vaKimSel=()=>{const v=ls.json(accountSettingKey('kare-hey-kim'));return Array.isArray(v)?v:null};
const vaKimMode=()=>vaKimSel()?'sel':'all';
const vaKimOk=c=>{const sel=vaKimSel();if(!sel)return true;return c.g?sel.includes('g:'+c.id):sel.includes(c.last?.from)};
function vaKimCands(){const out=[],seen=new Set();
 const chats=[...(S.chats||[])].sort((a,b)=>(b.last?.t||0)-(a.last?.t||0));
 for(const c of chats){if(c.g){const id='g:'+c.id;if(!seen.has(id)){seen.add(id);out.push({id,n:c.n||'Grup',g:1,c})}}else{const u=c.m?.find(x=>x!==ME());if(u&&!seen.has(u)&&!blocked(u)){seen.add(u);out.push({id:u,n:U(u).n||handle(u),h:handle(u)})}}}
 for(const u of S.me?.fol||[]){if(u&&u!==ME()&&!seen.has(u)&&!blocked(u)){seen.add(u);out.push({id:u,n:U(u).n||handle(u),h:handle(u)})}}
 return out}
function vaKimBind(s){const box=s.querySelector('.vakim-box'),list=s.querySelector('.vakim-list'),q=s.querySelector('.vakim-q'),cnt=s.querySelector('.vakim-n');if(!box)return;
 const save=a=>ls.set(accountSettingKey('kare-hey-kim'),a===null?'':JSON.stringify(a));
 const draw=()=>{const sel=vaKimSel()||[],f=vaFold(q.value.trim().toLowerCase());let c=vaKimCands();
  if(f)c=c.filter(x=>vaFold((x.n||'').toLowerCase()).includes(f)||vaFold((x.h||'').toLowerCase()).includes(f));
  c.sort((a,b)=>(sel.includes(b.id)?1:0)-(sel.includes(a.id)?1:0));
  list.innerHTML=c.slice(0,40).map(x=>`<label class="vakim-p"><input type="checkbox" data-kid="${esc(x.id)}" ${sel.includes(x.id)?'checked':''}>${x.g?groupAv(chatInfo(x.c.id),32):av(x.id,32,'no')}<span><b>${esc(x.n)}</b>${x.g?'<small>Grup</small>':x.h?`<small>@${esc(x.h)}</small>`:''}</span></label>`).join('')||'<small class="vakim-e">Henüz mesajlaştığın ya da takip ettiğin kimse yok.</small>';
  cnt.textContent=sel.length?sel.length+' kişi/grup seçili. Sadece onların mesajları okunur.':'Kimse seçili değil: hiçbir mesaj okunmaz. Listeden seç.'};
 list.addEventListener('change',e=>{const i=e.target.closest('[data-kid]');if(!i)return;const sel=new Set(vaKimSel()||[]);i.checked?sel.add(i.dataset.kid):sel.delete(i.dataset.kid);save([...sel]);cnt.textContent=sel.size?sel.size+' kişi/grup seçili. Sadece onların mesajları okunur.':'Kimse seçili değil: hiçbir mesaj okunmaz. Listeden seç.'});
 q.addEventListener('input',draw);
 s.querySelectorAll('[data-vkim]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.vkim;save(v==='sel'?(vaKimSel()||[]):null);box.hidden=v!=='sel';s.querySelectorAll('[data-vkim]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});if(v==='sel')draw()}));
 if(!box.hidden)draw()}
const vaReadMode=()=>{const v=ls.get(accountSettingKey('kare-hey-oku-v2'));return v==='1'?'full':v==='name'?'name':'off'};
/* hesap başına ayrı takip: bir hesaptan yazıp diğerine geçince o mesaj yeni hesapta okunur
   (sohbet kimliği iki hesapta aynı olduğu için tek ortak liste mesajı 'görüldü' sanıyordu) */
VA.inSeenBy={};
function vaInCollect(){const me=ME();if(!me||!S.chats)return;const first=!VA.inInit;VA.inInit=true;
 if(VA.inMe!==me){VA.inQ=VA.inQ.filter(x=>x.me===me);VA.inMe=me}
 const seen=VA.inSeenBy[me]||(VA.inSeenBy[me]={});
 for(const c of S.chats){const l=c.last,lt=l?.t||0,prev=seen[c.id];seen[c.id]=Math.max(prev||0,lt);
  if(first||!l||!arr(c,'m').includes(me)||l.from===me||l.k==='sys')continue;
  /* bu hesapta ilk kez görülen sohbet: yalnızca okunmamış ve 3 dakikadan yeni ise oku */
  if(prev===undefined){if((c.seen?.[me]||0)>=lt||Date.now()-lt>180000)continue}
  else if(lt<=prev||Date.now()-lt>90000)continue;
  if(!vaKimOk(c)||hidden(l.from)||hiddenWord(l.x)||c.mu?.[me]||(cur.v==='chat'&&cur.a===c.id&&document.visibilityState==='visible'))continue;
  const req=chatReq(c),q=VA.inQ.find(x=>x.cid===c.id);if(q){q.n++;q.c=c;q.req=req}else VA.inQ.push({cid:c.id,c,n:1,me,req})}}
function vaInSpeakable(){return vaReadMode()!=='off'&&document.visibilityState==='visible'&&!CALL&&!VA.sheet&&!VA.busy&&!VA.inBusy&&!document.querySelector('.camwrap,.cam')&&!(typeof rec!=='undefined'&&rec)&&!VA.speaking}
function vaSpeakP(t){return new Promise(res=>{VA.last=t;if(!('speechSynthesis' in window))return setTimeout(res,1200);vaTTS(t,ok=>{if(VA.diag.said<=2||!ok)vaDiag(ok?'mesaj okundu':'mesaj okunamadı');setTimeout(res,150)})})}
async function vaInNext(){vaInCollect();if(!VA.inQ.length||!vaInSpeakable())return;
 const it=VA.inQ.shift(),c=(S.chats||[]).find(x=>x.id===it.cid)||it.c,l=c.last,from=l.from;if(!l)return;
 const name=U(from).n||handle(from),where=c.g?(c.n||'grup'):'',mode=vaReadMode();
 const head=(c.g?where+' grubunda '+name:name)+(it.n>1?', '+it.n+' mesaj gönderdi':'');
 const body=mode==='name'?(it.n>1?'':' sana yazdı'):(it.n>1?'. Sonuncusu: ':' ')+(vaKind(l)?vaPrev(c):'yazdı: '+vaPrev(c));
 const say=mode==='name'?head+body:head+body;
 if(it.req){VA.inBusy=true;vaInCard(c,from,name,'mesaj isteği',l,it.n);await vaSpeakP(name+' sana mesaj isteği gönderdi');VA.inBusy=false;setTimeout(()=>{if(!VA.inBusy)vaInClose()},6000);return}
 VA.ctx=c.id;VA.inBusy=true;vaInCard(c,from,name,where,l,it.n);
 await vaSpeakP(say);
 /* okuduktan sonra doğrudan dinle: söylediğin cümle o kişiye cevap olarak gider ("cevap ver" demeye gerek yok).
    Kısa komutlar ayrıca çalışır: "oynat", "aç", "sonra/geç/kapat". Gönderim yine 3 sn sayaçla ve "iptal" ile durdurulabilir. */
 if(!VA.denied&&document.visibilityState==='visible'&&!VA.sheet&&!it.req){const first=name.split(' ')[0];
  vaInState('🎙 Konuş, cevabın '+first+"'e gider… (“oynat”, “aç”, “sonra” da diyebilirsin)");vaWakeStop();vaInCardOn(true);
  VA.inCancel=false;let t='',heard=false;const lp=vaListen(p=>{if(p){heard=true;if(p!=='●')vaInState('“'+p+'”')}});VA.inRec=VA.rec;
  const stopper=new Promise(r=>{const t0=Date.now();const iv=setInterval(()=>{const lim=heard?20000:8000;if(Date.now()-t0>lim||VA.inCancel){clearInterval(iv);try{VA.inRec?.stop?.()}catch(e){}setTimeout(()=>r(''),600)}},250);lp.finally(()=>clearInterval(iv))});
  try{t=await Promise.race([lp,stopper])}catch(e){t=''}
  VA.inRec=null;vaInCardOn(false);if(VA.inCancel||VA.sheet){VA.inCancel=false;return}
  const raw=String(t||'').trim();t=vaTr(raw);VA.inBusy=false;
  if(t){const w=t.split(' ').length;
   if(w<=2&&vaHasWord(t,['sonra','geç','boşver','kapat','vazgeç','iptal'])){vaInClose();return}
   if(w<=3&&vaHasWord(t,['oynat','dinle','dinlet','çal'])){vaInClose();return vaPlayLast(c.id)}
   if(w<=2&&vaHasWord(t,['aç','göster'])){vaInClose();return go('chat',c.id)}
   /* "cevap ver …/yanıtla …" denirse ön ek atılır; geri kalan her şey cevap metnidir */
   const reply=raw.replace(/^\s*(cevap\s+ver|yanıtla|cevapla|yaz|de\s*ki)[\s,:]*/i,'').trim();
   if(reply.replace(/[^\p{L}\p{N}]/gu,'').length>=2){vaInClose();VA.ctx=c.id;VA.passive=true;return vaStart('cevap ver '+reply)}}
  vaInState(t?'Anlayamadım. “Cevap ver”e dokunabilirsin.':'Bir şey duymadım.');setTimeout(()=>{if(!VA.inBusy)vaInClose()},5000);return}
 VA.inBusy=false;setTimeout(()=>{if(!VA.inBusy)vaInClose()},6000)}
function vaInCard(c,from,name,where,l,n){vaInClose();document.querySelector('.mbanner')?.remove();vaClearSysNotif(c.id);const d=document.createElement('div');d.className='vain';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
 d.innerHTML=`${av(from,40,'no')}<div class="vain-t"><b>${esc(name)}${where?' · '+esc(where):''}${n>1?` <i>${n}</i>`:''}</b><span>${esc(vaPrev(c))}</span><small class="vain-s"></small></div>
 <div class="vain-b">${l.k==='voice'?'<button data-vin="play">Oynat</button>':''}<button data-vin="reply">Cevap ver</button><button data-vin="open">Aç</button><button data-vin="x" aria-label="Kapat">✕</button></div>`;
 d.dataset.cid=c.id;document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'))}
const vaInCardOn=on=>document.querySelector('.vain')?.classList.toggle('lis',on);
const vaInState=t=>{const e=document.querySelector('.vain .vain-s');if(e)e.textContent=t};
function vaInClose(){document.querySelectorAll('.vain').forEach(d=>{d.classList.remove('on');setTimeout(()=>d.remove(),250)})}
function vaPlayLast(cid){go('chat',cid);let n=0;const t=setInterval(()=>{const bs=[...document.querySelectorAll('.bub.vb[data-play]:not(.me)')];if(bs.length){clearInterval(t);bs[bs.length-1].click()}else if(++n>25)clearInterval(t)},200)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vin]');if(!b)return;if(VA.ttsPend){clearTimeout(VA.pendT);const p=VA.ttsPend;VA.ttsPend=null;p.done?.(false)}e.preventDefault();e.stopPropagation();const cid=b.closest('.vain')?.dataset.cid,k=b.dataset.vin;VA.rec?.stop?.();VA.inBusy=false;vaInClose();
 if(k==='play')return vaPlayLast(cid);if(k==='open')return go('chat',cid);if(k==='reply'){VA.ctx=cid;return vaStart('',true)}},true);
setInterval(()=>{vaInCollect();vaInNext()},1200);

/* iPhone/Safari: sesli okuma ilk kez bir dokunuşla başlatılmazsa sonradan gelen okumalar sessiz kalır; ilk dokunuşta sessizce kilidi aç */
(()=>{const un=e=>{try{if(!('speechSynthesis' in window))return;
  if(VA.ttsPend){if(e?.target?.closest?.('[data-vin]'))return;const p=VA.ttsPend;VA.ttsPend=null;clearTimeout(VA.pendT);VA.tap=true;try{vaTTSNow(p.t,p.done)}finally{VA.tap=false}return}
  if(!VA.unlockTried){VA.unlockTried=true;VA.ttsOk=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='tr-TR';speechSynthesis.speak(u)}}catch(e){}};
 ['touchend','click','keydown','pointerup'].forEach(ev=>window.addEventListener(ev,un,{capture:true,passive:true}))})();

/* Okuma açıkken uygulamanın üst bildirimi çıkmasın; tek bildirim alttaki okuma kartı olsun */
function vaInOwns(c){try{return vaReadMode()!=='off'&&vaKimOk(c)&&!CALL&&document.visibilityState==='visible'}catch(e){return false}}
/* Uygulama açıkken ve sesli okuma açıkken telefon bildirimi (üstten gelen) gönderilmesin: sunucuya "ön plandayım" bilgisi.
   Seçili kişi modunda yalnızca o kişilerin bildirimleri bastırılır. Uygulama kapanınca/arka plana geçince silinir. */
VA.fgAt=0;VA.fgKey='';
setInterval(()=>{try{if(!ME()||!S.api?.setFg)return;const vis=document.visibilityState==='visible';const on=vis&&vaReadMode()!=='off';
 const sel=vaKimSel();const key=on?JSON.stringify(sel||'all'):'';const n=Date.now();
 if(key!==VA.fgKey||(on&&n-VA.fgAt>40000)){VA.fgKey=key;VA.fgAt=n;S.api.setFg(on?{t:n,all:!sel,sel:(sel||[]).slice(0,60)}:null).catch(()=>{})}}catch(e){}},2500);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&VA.fgKey&&S.api?.setFg){VA.fgKey='';S.api.setFg(null).catch(()=>{})}});

/* aynı mesajın telefon bildirimi zaten geldiyse kaldır: tek bildirim kalsın */
function vaClearSysNotif(cid){try{navigator.serviceWorker?.ready?.then(r=>r.getNotifications?.()).then(ns=>(ns||[]).forEach(n=>{if(n.tag===cid||n.data?.c===cid)n.close()})).catch(()=>{})}catch(e){}}
