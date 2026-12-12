/* ---------- Çok klipli Klipler düzenleyici (GPT) ----------
   Klipleri cihazda canvas + MediaRecorder ile tek videoya dönüştürür.
   Kaynak dosyalar değişmeden kalır; her video için ayrı başlangıç/bitiş noktası tutulur.
   iOS'ta MP4 desteklenmiyorsa tarayıcının desteklediği WebM türüne düşer. */
const MC_MAX_CLIPS=8,MC_MAX_TOTAL=90,MC_IMAGE_SECONDS=3,MC_FPS=30;
function mcFmt(n){return (Math.floor(n/60))+':'+(n%60).toFixed(1).padStart(4,'0')}
function mcIsVideo(f){return /^video\//i.test(f.type||'')||/\.(mp4|mov|m4v|webm|3gp)$/i.test(f.name||'')}
function mcLoadClip(f){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(f),v=mcIsVideo(f),c={f,url,isV:v,s:0,e:MC_IMAGE_SECONDS,d:MC_IMAGE_SECONDS,speed:1,asset:null};let settled=false,mediaEl=null,imageEl=null;
 const finish=error=>{if(settled)return;settled=true;clearTimeout(timer);if(error){if(mediaEl){try{mediaEl.pause();mediaEl.removeAttribute('src');mediaEl.load()}catch(_){}}if(imageEl)imageEl.src='';URL.revokeObjectURL(url);reject(error)}else resolve(c)};
 const timer=setTimeout(()=>finish(new Error('Dosya zamanında açılamadı: '+(f.name||'medya'))),15000);
 if(v){const el=mediaEl=document.createElement('video');el.preload='metadata';el.muted=true;el.playsInline=true;el.setAttribute('playsinline','');el.addEventListener('loadedmetadata',()=>{if(!isFinite(el.duration)||el.duration<=0)return finish(new Error('Video süresi okunamadı: '+f.name));c.asset=el;c.d=el.duration;c.e=Math.min(el.duration,30);finish()},{once:true});el.addEventListener('error',()=>finish(new Error('Video açılamadı: '+f.name)),{once:true});el.src=url;
 }else{const im=imageEl=new Image();im.onload=()=>{c.asset=im;finish()};im.onerror=()=>finish(new Error('Fotoğraf açılamadı: '+f.name));im.src=url}
 })}
function mcReleaseClip(c){if(!c)return;try{if(c.isV&&c.asset){c.asset.pause();c.asset.playbackRate=1;c.asset.removeAttribute('src');c.asset.load()}else if(c.asset)c.asset.src=''}catch(_){}try{if(c.url)URL.revokeObjectURL(c.url)}catch(_){}c.asset=null;c.f=null;c.url=''}
function mcTotal(clips){return clips.reduce((n,c)=>n+Math.max(0,c.e-c.s)/(c.isV?Math.max(.5,Math.min(2,Number(c.speed)||1)):1),0)}
function mcSeek(video,time,timeout=1800){return new Promise(resolve=>{if(Math.abs((video.currentTime||0)-time)<.04)return resolve(true);let settled=false,timer;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);video.removeEventListener('seeked',onSeek);video.removeEventListener('error',onError);resolve(ok)};const onSeek=()=>done(true),onError=()=>done(false);video.addEventListener('seeked',onSeek,{once:true});video.addEventListener('error',onError,{once:true});timer=setTimeout(()=>done(false),timeout);try{video.currentTime=time}catch(_){done(false)}})}
function mcFit(ctx,src,W,H){const sw=src.videoWidth||src.naturalWidth||src.width,sh=src.videoHeight||src.naturalHeight||src.height;if(!sw||!sh)return;const k=Math.max(W/sw,H/sh),w=sw*k,h=sh*k;ctx.drawImage(src,(W-w)/2,(H-h)/2,w,h)}
function mcMime(){const a=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];return a.find(x=>window.MediaRecorder?.isTypeSupported?.(x))||''}
function mcDrawText(ctx,text,W,H,position='bottom'){const lines=String(text||'').trim().split('\n').slice(0,3);if(!lines.length||!lines[0])return;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 42px -apple-system,BlinkMacSystemFont,Arial';const lineH=52,anchor=position==='top'?H*.18:position==='center'?H*.5:H*.78,y=anchor-(lines.length-1)*lineH/2;lines.forEach((line,i)=>{const t=line.slice(0,70);ctx.lineWidth=7;ctx.strokeStyle='rgba(0,0,0,.68)';ctx.strokeText(t,W/2,y+i*lineH,W-60);ctx.fillStyle='#fff';ctx.fillText(t,W/2,y+i*lineH,W-60)});ctx.restore()}
/* kliplerin kendi sesi: videolar hoparlöre değil, yalnızca kayda gider (Web Audio). Desteklenmezse sessiz devam eder. */
function mcAudio(clips,stream){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;const ctx=clips._ac||(clips._ac=new AC()),dest=ctx.createMediaStreamDestination();
 clips.forEach(c=>{if(!c.isV||!c.asset)return;try{if(!c.asset._mcSrc){c.asset._mcSrc=ctx.createMediaElementSource(c.asset)}c.asset._mcSrc.connect(dest);c.asset.muted=false;c.asset.volume=1}catch(e){console.warn('KARE multi-clip audio:',e)}});
 ctx.resume?.().catch(()=>{});dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));return{close(){clips.forEach(c=>{try{c.asset?._mcSrc?.disconnect()}catch(_){}});dest.stream.getTracks().forEach(t=>t.stop())}}}catch(e){console.warn('KARE multi-clip audio:',e);return null}}
async function mcRender(clips,canvas,text,textPosition,transition,onProgress,isCancelled){
 const W=720,H=1280,ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('Bu cihazda video tuvali açılamadı.');canvas.width=W;canvas.height=H;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
 if(!window.MediaRecorder||typeof canvas.captureStream!=='function')throw new Error('Bu tarayıcı video oluşturmayı desteklemiyor.');const stream=canvas.captureStream(MC_FPS);if(!stream||!stream.getVideoTracks?.().length){stream?.getTracks?.().forEach(t=>t.stop());throw new Error('Bu tarayıcı video akışı oluşturamadı.');}const mime=mcMime(),AU=mcAudio(clips,stream);
 let rec;try{rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:5000000}:{videoBitsPerSecond:5000000})}catch(e){AU?.close();stream.getTracks().forEach(t=>t.stop());throw new Error('Bu cihazda video kaydı başlatılamadı.')}
 const chunks=[];rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
 let recError=null,stopTimer=null;const stopped=new Promise((resolve,reject)=>{rec.onstop=()=>{clearTimeout(stopTimer);resolve()};rec.onerror=e=>{recError=new Error(e?.error?.message||'Video kaydı sırasında hata oluştu');try{if(rec.state!=='inactive')rec.stop()}catch(_){}stopTimer=setTimeout(()=>reject(recError),5000)}});
 const total=mcTotal(clips),fade=(transition==='fade'||transition==='cross')?.35:0,cross=transition==='cross';let done=0,raf=0;
 const drawLayer=(src,alpha=1)=>{ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,alpha));mcFit(ctx,src,W,H);ctx.restore()};const draw=(src,alpha=1)=>{ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);drawLayer(src,alpha);mcDrawText(ctx,text,W,H,textPosition)};const crossDraw=(a,b,p)=>{ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);drawLayer(a,1-p);drawLayer(b,p);mcDrawText(ctx,text,W,H,textPosition)};
 const waitFrame=()=>new Promise(resolve=>{let settled=false,timer;const done=()=>{if(settled)return;settled=true;clearTimeout(timer);document.removeEventListener('visibilitychange',onVisibility);resolve()};const onVisibility=()=>{if(document.hidden)done()};document.addEventListener('visibilitychange',onVisibility);raf=requestAnimationFrame(done);timer=setTimeout(done,1000)});
 try{rec.start(500);
  for(let i=0;i<clips.length;i++){
   if(document.hidden)throw new Error('Video hazırlanırken uygulama arka plana geçti. KARE’yi açık tutup yeniden dene.');if(isCancelled()||recError)break;const c=clips[i],speed=c.isV?Math.max(.5,Math.min(2,Number(c.speed)||1)):1,duration=(c.e-c.s)/speed,asset=c.asset,next=clips[i+1];if(cross&&next?.isV){next.asset.pause();const nextReady=await mcSeek(next.asset,next.s,1800);if(!nextReady)throw new Error('Sonraki klip hazırlanamadı: '+(next.f?.name||'video'));}
   if(c.isV){const v=asset;v.pause();try{v.playbackRate=speed}catch(_){}const seekReady=await mcSeek(v,c.s,1800);if(!seekReady)throw new Error('Video konumlandırılamadı: '+(c.f?.name||'klip'));
    if(isCancelled()||recError)break;try{await v.play()}catch(_){throw new Error('Video oynatılamadı: '+(c.f?.name||'klip')+'. Dosyayı yeniden seçmeyi dene.')}
    const start=performance.now();let lastMediaTime=v.currentTime,lastAdvance=start;while(!isCancelled()&&!recError&&!document.hidden&&v.currentTime<c.e-.025&&(performance.now()-start)<(duration+3)*1000){
     const now=performance.now();if(v.currentTime>lastMediaTime+.02){lastMediaTime=v.currentTime;lastAdvance=now}else if(now-lastAdvance>4500)throw new Error('Video oynatımı durdu: '+(c.f?.name||'klip')+'. Yeniden seçip dene.');const t=Math.max(0,Math.min(duration,(v.currentTime-c.s)/speed));let alpha=1;if(fade&&!cross&&t<fade)alpha=t/fade;if(fade&&!cross&&duration-t<fade)alpha=Math.min(alpha,(duration-t)/fade);if(cross&&next&&t>duration-fade)crossDraw(v,next.asset,Math.min(1,(t-(duration-fade))/fade));else draw(v,alpha);onProgress((done+t)/total);await waitFrame()
    }v.pause();draw(v,1)
   }else{const start=performance.now();while(!isCancelled()&&!recError&&!document.hidden&&(performance.now()-start)<duration*1000){const t=(performance.now()-start)/1000;let alpha=1;if(fade&&!cross&&t<fade)alpha=t/fade;if(fade&&!cross&&duration-t<fade)alpha=Math.min(alpha,(duration-t)/fade);if(cross&&next&&t>duration-fade)crossDraw(asset,next.asset,Math.min(1,(t-(duration-fade))/fade));else draw(asset,alpha);onProgress((done+t)/total);await waitFrame()}}
   done+=duration;onProgress(done/total)
  }
  if(recError){if(rec.state!=='inactive')try{rec.stop()}catch(_){};await stopped;throw recError}
  if(isCancelled()){if(rec.state!=='inactive')try{rec.stop()}catch(_){};await stopped;return null}
  if(document.hidden)throw new Error('Video hazırlanırken uygulama arka plana geçti. KARE’yi açık tutup yeniden dene.');draw(clips.at(-1).asset,1);await new Promise(r=>setTimeout(r,180));if(rec.state!=='inactive')rec.stop();await Promise.race([stopped,new Promise((_,reject)=>{stopTimer=setTimeout(()=>reject(new Error('Video kaydı zamanında tamamlanamadı. Yeniden dene.')),10000)})]);if(recError)throw recError;
  const type=(rec.mimeType||mime||'').split(';')[0].trim().toLowerCase();if(!type.startsWith('video/'))throw new Error('Tarayıcı oluşturulan videonun biçimini doğrulayamadı.');if(!/mp4|webm/.test(type))throw new Error('Bu tarayıcının video biçimi desteklenmiyor: '+type);const blob=new Blob(chunks,{type});if(blob.size<5000)throw new Error('Oluşturulan video boş. Klipleri yeniden seçip dene.');return{blob,type}
 }finally{clearTimeout(stopTimer);cancelAnimationFrame(raf);clips.forEach(c=>{if(c.isV&&c.asset){c.asset.pause();c.asset.playbackRate=1;c.asset.muted=true}});stream.getTracks().forEach(t=>t.stop());AU?.close()}
}
function mcEditorMarkup(clips){return `<div class="mc-editor">
 <div class="mc-preview"><video id="mc-preview" muted playsinline controls></video><img id="mc-image" alt="" hidden><div class="mc-text-preview bottom" id="mc-text-preview" aria-hidden="true" hidden></div><span id="mc-count">${clips.length} klip</span></div>
 <div class="mc-head"><b>Klip sırası</b><small>En fazla ${MC_MAX_CLIPS} klip · toplam ${MC_MAX_TOTAL} sn</small></div>
 <div id="mc-list"></div>
 <div class="mc-tools"><button class="btn" type="button" data-mc-add>＋ Klip ekle</button><button class="btn" type="button" data-mc-music>♫ Müzik ekle</button></div>
 <label class="mc-label">Videonun üzerine yazı <textarea id="mc-text" rows="2" maxlength="140" placeholder="Kısa bir başlık ekle…"></textarea></label>\n <label class="mc-label">Yazı konumu <select id="mc-text-position"><option value="top">Üst</option><option value="center">Orta</option><option value="bottom" selected>Alt</option></select></label>
 <label class="mc-label">Açıklama <textarea id="ncap" rows="2" maxlength="2200" placeholder="Klip açıklaması yaz… #etiket ve @kişi"></textarea><div id="nac"></div></label>
 <label class="mc-label">Klip geçişi <select id="mc-transition"><option value="cut">Kesme</option><option value="fade">Kararma</option><option value="cross">Çapraz geçiş</option></select></label>
 <div class="mc-total" id="mc-total"></div>
 <div class="prog"><i id="mc-progress"></i></div><p class="hint" id="mc-status">Kliplerini sırala, kırp ve videonu oluştur.</p>
 <div class="mc-actions"><button class="btn" type="button" data-mc-cancel>İptal</button><button class="btn pri big" type="button" data-mc-share>Videoyu oluştur</button></div>
 </div>`}
async function newReelMulti(files,mu0){
 if(!files?.length)return;files=[...files];
 files=files.filter(f=>f.type.startsWith('image/')||mcIsVideo(f));if(files.length>MC_MAX_CLIPS){toast('En fazla 8 klip seçebilirsin; ilk 8 klip kullanılacak.');files=files.slice(0,MC_MAX_CLIPS)}
 if(!files.length)return toast('Fotoğraf veya video seçmelisin.');
 if(files.some(f=>tooBig(f)))return toast('Bir dosya çok büyük (en fazla 95 MB).');
 const clips=[];for(const f of files){try{clips.push(await mcLoadClip(f))}catch(e){toast(e.message)}}
 if(!clips.length)return;
 let mu=mu0||null,cancelled=false,rendering=false,uploading=false,closed=false;
 const opts={hl:false,nc:false};
 const s=sheet('Çok klipli Klipler',mcEditorMarkup(clips));
 const pv=s.querySelector('#mc-preview'),im=s.querySelector('#mc-image'),list=s.querySelector('#mc-list'),totalEl=s.querySelector('#mc-total'),count=s.querySelector('#mc-count'),status=s.querySelector('#mc-status'),share=s.querySelector('[data-mc-share]'),progress=s.querySelector('#mc-progress');
 const cleanup=()=>{if(closed)return;closed=true;cancelled=true;if(pv){pv.pause();pv.removeAttribute('src');pv.load();pv.onloadedmetadata=null}if(im)im.removeAttribute('src');clips.forEach(mcReleaseClip);const ac=clips._ac;if(ac&&ac.state!=='closed')ac.close?.().catch(()=>{})};
 s.onclose=cleanup;
 const preview=()=>{const c=clips[active];if(!c)return;pv.pause();if(c.isV){im.hidden=true;pv.hidden=false;try{pv.playbackRate=c.speed||1}catch(_){}if(pv.src!==c.url){pv.src=c.url;pv.onloadedmetadata=()=>{try{pv.currentTime=c.s}catch(_){}try{pv.playbackRate=c.speed||1}catch(_){}pv.play().catch(()=>{})};pv.load()}else{try{pv.currentTime=c.s}catch(_){}pv.play().catch(()=>{})}}else{pv.hidden=true;im.hidden=false;im.src=c.url}};
 let active=0;pv.addEventListener('timeupdate',()=>{const c=clips[active];if(c?.isV&&pv.currentTime>=c.e-.06){try{pv.currentTime=c.s;pv.play().catch(()=>{})}catch(_){}}});
 const paint=()=>{if(closed)return;list.innerHTML=clips.map((c,i)=>`<div class="mc-row ${i===active?'on':''}" data-mc-row="${i}" draggable="true">
  <button type="button" class="mc-drag" data-mc-drag="${i}" aria-label="Sürükleyerek sırala">⋮⋮</button><button type="button" class="mc-thumb" data-mc-select="${i}">${c.isV?'<span>▶</span>':`<img src="${c.url}" alt="">`}<small>${i+1}</small></button>
  <div class="mc-detail"><b>${esc(c.f.name||('Klip '+(i+1)))}</b><small>${c.isV?'Video':'Fotoğraf'} · ${(c.e-c.s).toFixed(1)} sn${c.isV?' · '+(c.speed||1)+'x':''}</small>
   ${c.isV?`<div class="mc-range"><label>Başlangıç <input type="number" min="0" max="${c.d.toFixed(1)}" step=".1" value="${c.s.toFixed(1)}" data-mc-start="${i}"></label><label>Bitiş <input type="number" min="0" max="${c.d.toFixed(1)}" step=".1" value="${c.e.toFixed(1)}" data-mc-end="${i}"></label></div><label class="mc-speed">Hız <select data-mc-speed="${i}" aria-label="${i+1}. klip hızı"><option value="0.5" ${c.speed===.5?'selected':''}>0.5x</option><option value="1" ${c.speed===1?'selected':''}>1x</option><option value="2" ${c.speed===2?'selected':''}>2x</option></select></label>`:'<small>Fotoğraf süresi: 3 sn</small>'}
  </div><div class="mc-row-actions"><button type="button" data-mc-up="${i}" aria-label="Yukarı">↑</button><button type="button" data-mc-down="${i}" aria-label="Aşağı">↓</button><button type="button" data-mc-remove="${i}" aria-label="Kaldır">×</button></div></div>`).join('');
  count.textContent=clips.length+' klip';const t=mcTotal(clips);totalEl.textContent='Toplam süre: '+t.toFixed(1)+' / '+MC_MAX_TOTAL+' saniye';totalEl.classList.toggle('bad',t>MC_MAX_TOTAL);preview()};
 paint();bindAuto(s.querySelector('#ncap'),s.querySelector('#nac'));
 const textInput=s.querySelector('#mc-text'),textPosition=s.querySelector('#mc-text-position'),textPreview=s.querySelector('#mc-text-preview');
 const paintTextPreview=()=>{const value=textInput.value.trim();textPreview.textContent=value;textPreview.hidden=!value;textPreview.className='mc-text-preview '+textPosition.value};
 textInput.addEventListener('input',paintTextPreview);textPosition.addEventListener('change',paintTextPreview);paintTextPreview();
 s.addEventListener('click',async e=>{
  const b=e.target.closest('[data-mc-select]');if(b){active=+b.dataset.mcSelect;paint();return}
  const up=e.target.closest('[data-mc-up]'),dn=e.target.closest('[data-mc-down]'),rm=e.target.closest('[data-mc-remove]');
  if((up||dn||rm||e.target.closest('[data-mc-add]'))&&(rendering||uploading))return;if(up||dn){const i=+(up||dn).dataset[up?'mcUp':'mcDown'],j=i+(up?-1:1);if(j<0||j>=clips.length)return;[clips[i],clips[j]]=[clips[j],clips[i]];active=j;paint();return}
  if(rm){const i=+rm.dataset.mcRemove;const [x]=clips.splice(i,1);mcReleaseClip(x);if(!clips.length){close(s);return}active=Math.min(active,clips.length-1);paint();return}
  if(e.target.closest('[data-mc-add]')){const more=await pick(true,'image/*,video/*');if(closed||cancelled)return;for(const f of more){if(closed||cancelled)break;if(clips.length>=MC_MAX_CLIPS)break;if(tooBig(f)){toast('95 MB üzerindeki dosya atlandı');continue}try{const loaded=await mcLoadClip(f);if(closed||cancelled)mcReleaseClip(loaded);else clips.push(loaded)}catch(er){if(!closed)toast(er.message)}}if(closed||cancelled)return;active=clips.length-1;paint();return}
  if(e.target.closest('[data-mc-music]')){const m=await musicSheet();if(closed||cancelled)return;if(m)mu=m;return}
  if(e.target.closest('[data-mc-cancel]')){if(rendering){cancelled=true;status.textContent='İşlem iptal ediliyor…';share.disabled=true}else if(uploading){status.textContent='Yükleme sürüyor; tamamlanınca kapatabilirsin.'}else close(s);return}
  if(e.target.closest('[data-mc-share]')){if(rendering||uploading)return;if(!clips.length)return toast('En az bir klip ekle');const duration=mcTotal(clips);if(duration>MC_MAX_TOTAL)return toast('Toplam video süresi 90 saniyeyi geçemez');if(duration<1)return toast('Video en az 1 saniye olmalı');
   rendering=true;cancelled=false;share.disabled=true;status.textContent='Video hazırlanıyor…';const cv=document.createElement('canvas');
   try{const out=await mcRender(clips,cv,textInput.value,textPosition.value,s.querySelector('#mc-transition').value,p=>{if(!closed)progress.style.width=Math.round(p*75)+'%'},()=>cancelled||closed);cv.width=0;cv.height=0;
    if(closed)return;
    if(!out){status.textContent='İşlem iptal edildi.';share.disabled=false;rendering=false;return}
    if(cancelled){status.textContent='İşlem iptal edildi.';share.disabled=false;rendering=false;return}
    const ext=out.type.includes('mp4')?'mp4':'webm',file=new File([out.blob],'kare-multiclip-'+Date.now()+'.'+ext,{type:out.type});
    if(tooBig(file))throw new Error('Oluşturulan video 95 MB sınırını aştı.');
    uploading=true;rendering=false;status.textContent='Video yükleniyor…';const uploaded=await upload(file,p=>{if(closed)return;progress.style.width=(75+Math.round(p*25))+'%';status.textContent='Yükleniyor %'+Math.round(p*100)});
    if(closed||cancelled)return;
    if(uploaded.type!=='video')throw new Error('Video sunucuya yüklenemedi.');
    const m=mu?await uploadMusic(mu):null;if(closed||cancelled)return;const cap=s.querySelector('#ncap')?.value.trim().slice(0,2200)||'',t=Date.now(),id=await S.api.createPost({kind:'reel',media:[{url:uploaded.url,type:'video'}],f:'',cap,loc:'',t,...visFor(t,'reel'),tags:hashtags(cap),ar:'9:16',pp:[],pu:[],alt:'',hl:opts.hl,nc:opts.nc,...(m?{mu:m}:{})});
    notifyNew(cap,id,{url:uploaded.url,type:'video'});close(s);tab(S.me.priv?'me':'reels');toast('Çok klipli Klip paylaşıldı');
   }catch(er){cv.width=0;cv.height=0;console.warn('KARE multi-clip:',er);if(!closed){err(er);share.disabled=false;rendering=false;uploading=false;status.textContent='Bir hata oluştu. Yeniden deneyebilirsin.'}}
  }
 });
 s.addEventListener('change',e=>{const speed=e.target.closest('[data-mc-speed]');if(speed){const i=+speed.dataset.mcSpeed,c=clips[i];if(!c?.isV)return;c.speed=[.5,1,2].includes(Number(speed.value))?Number(speed.value):1;active=i;paint();return}const a=e.target.closest('[data-mc-start],[data-mc-end]');if(!a)return;const i=+(a.dataset.mcStart??a.dataset.mcEnd),c=clips[i];if(!c)return;let v=Math.max(0,Math.min(c.d,Number(a.value)||0));if(a.hasAttribute('data-mc-start'))c.s=Math.min(v,c.e-1);else c.e=Math.max(v,c.s+1);if(c.e>c.d)c.e=c.d;if(c.e-c.s<1)c.s=Math.max(0,c.e-1);paint()});
 /* Drag-and-drop sıralama: masaüstünde HTML drag, dokunmatik cihazlarda yukarı/aşağı kontrolleri. */
 let dragIndex=-1,touchDrag=-1;list.addEventListener('dragstart',e=>{const r=e.target.closest('[data-mc-row]');if(!r)return;dragIndex=+r.dataset.mcRow;e.dataTransfer?.setData('text/plain',String(dragIndex))});
 list.addEventListener('dragover',e=>{if(e.target.closest('[data-mc-row]'))e.preventDefault()});
 list.addEventListener('drop',e=>{const r=e.target.closest('[data-mc-row]');if(!r||dragIndex<0)return;e.preventDefault();const to=+r.dataset.mcRow,[x]=clips.splice(dragIndex,1);clips.splice(to,0,x);active=to;dragIndex=-1;paint()});
 list.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-mc-drag]');if(!h)return;e.preventDefault();touchDrag=+h.dataset.mcDrag;try{h.setPointerCapture(e.pointerId)}catch(_){}});
 list.addEventListener('pointerup',e=>{if(touchDrag<0)return;const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-mc-row]'),to=target?+target.dataset.mcRow:touchDrag;if(to!==touchDrag){const [x]=clips.splice(touchDrag,1);clips.splice(to,0,x);active=to;paint()}touchDrag=-1});
 list.addEventListener('pointercancel',()=>{touchDrag=-1});
 if(mu){status.textContent='Müzik seçildi: '+mu.n}
}
