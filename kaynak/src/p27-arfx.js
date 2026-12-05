/* ---------- Yüz takipli AR kamera filtreleri ----------
   MediaPipe Face Landmarker yalnızca kullanıcı bir AR filtresi seçtiğinde yüklenir.
   Algılama video karesine göre en fazla ~30 FPS çalışır; çizim ayrı overlay canvas'ındadır. */
let AR_VISION_PROMISE=null;
async function arFxLoad(){
 if(AR_VISION_PROMISE)return AR_VISION_PROMISE;
 AR_VISION_PROMISE=(async()=>{
  const vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
  const wasm='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm';
  const files=await vision.FilesetResolver.forVisionTasks(wasm);
  const model='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
  const opts={baseOptions:{modelAssetPath:model,delegate:'GPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:false,outputFacialTransformationMatrixes:false};
  try{return await vision.FaceLandmarker.createFromOptions(files,opts)}
  catch(e){console.warn('KARE AR GPU fallback:',e);opts.baseOptions.delegate='CPU';return vision.FaceLandmarker.createFromOptions(files,opts)}
 })().catch(e=>{AR_VISION_PROMISE=null;throw e});
 return AR_VISION_PROMISE
}
function arFxCreate(video,canvas){
 let selected='',landmarker=null,loading=null,lastDetect=0,lastVideoTime=-1,points=null,smoothed=null,dead=false,ctx=canvas.getContext('2d');
 const clear=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}ctx.clearRect(0,0,w,h);return{w,h,d}};
 const set=async key=>{
  selected=key||'';points=null;smoothed=null;lastDetect=0;lastVideoTime=-1;if(!selected){clear();return}
  if(landmarker)return;
  if(loading)return loading;
  loading=arFxLoad().then(x=>{if(dead)return null;landmarker=x;return x}).finally(()=>{loading=null});
  return loading
 };
 const map=(p,W,H,mirror,zoom=1)=>{
  const vw=video.videoWidth||1,vh=video.videoHeight||1,va=vw/vh,ca=W/H;let cw,ch;
  if(va>ca){ch=vh;cw=vh*ca}else{cw=vw;ch=vw/ca}
  const z=Math.max(1,Math.min(4,Number(zoom)||1));cw/=z;ch/=z;
  let x=(p.x*vw-(vw-cw)/2)*(W/cw),y=(p.y*vh-(vh-ch)/2)*(H/ch);if(mirror)x=W-x;return{x,y}
 };
 const draw=(base,mirror,zoom=1)=>{
  const {w:W,h:H}=clear();if(!selected||!landmarker||video.readyState<2||!video.videoWidth)return;
  const now=performance.now();
  if(now-lastDetect>=33&&now>lastDetect&&video.currentTime!==lastVideoTime){lastDetect=now;lastVideoTime=video.currentTime;try{const res=landmarker.detectForVideo(video,now),raw=res.faceLandmarks?.[0]||null;if(!raw){points=null;smoothed=null}else{if(!smoothed||smoothed.length!==raw.length)smoothed=raw.map(q=>({x:q.x,y:q.y,z:q.z||0}));else raw.forEach((q,i)=>{const v=smoothed[i];v.x=v.x*.62+q.x*.38;v.y=v.y*.62+q.y*.38;v.z=(v.z||0)*.62+(q.z||0)*.38});points=smoothed}}catch(e){console.warn('KARE face tracking:',e);points=null;smoothed=null}}
  if(!points)return;
  const p=i=>map(points[i],W,H,mirror,zoom),outerL=p(33),outerR=p(263),nose=p(1),top=p(10),chin=p(152),left=p(234),right=p(454),innerL=p(133),innerR=p(362),a={x:(outerL.x+innerL.x)/2,y:(outerL.y+innerL.y)/2},b={x:(outerR.x+innerR.x)/2,y:(outerR.y+innerR.y)/2},eyeL=innerL,eyeR=innerR;
  const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(selected==='glasses'){
   const lensW=dist*.47,lensH=dist*.29;
   [a,b].forEach(q=>{ctx.save();ctx.translate(q.x,q.y);ctx.rotate(angle);ctx.fillStyle='rgba(35,45,65,.35)';ctx.strokeStyle='#d9f4ff';ctx.lineWidth=Math.max(2,dist*.018);ctx.beginPath();ctx.ellipse(0,0,lensW/2,lensH/2,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore()});
   ctx.strokeStyle='#d9f4ff';ctx.lineWidth=Math.max(2,dist*.025);ctx.beginPath();ctx.moveTo(a.x+Math.cos(angle)*lensW*.48,a.y+Math.sin(angle)*lensW*.48);ctx.lineTo(b.x-Math.cos(angle)*lensW*.48,b.y-Math.sin(angle)*lensW*.48);ctx.stroke();
   ctx.beginPath();ctx.moveTo(a.x-lensW*.45*Math.cos(angle),a.y-lensW*.45*Math.sin(angle));ctx.lineTo(eyeL.x-dist*.48*Math.cos(angle),eyeL.y-dist*.48*Math.sin(angle));ctx.moveTo(b.x+lensW*.45*Math.cos(angle),b.y+lensW*.45*Math.sin(angle));ctx.lineTo(eyeR.x+dist*.48*Math.cos(angle),eyeR.y+dist*.48*Math.sin(angle));ctx.stroke()
  }else if(selected==='dog'){
   const size=Math.max(28,dist*.31),ear=(x,y,r)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle='#8a5638';ctx.strokeStyle='#f6d6b5';ctx.lineWidth=Math.max(1.5,dist*.018);ctx.beginPath();ctx.ellipse(0,0,size*.23,size*.48,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#e8a4a0';ctx.beginPath();ctx.ellipse(0,size*.05,size*.11,size*.32,0,0,Math.PI*2);ctx.fill();ctx.restore()};
   ear(top.x-dist*.55,top.y+size*.05,angle-.42);ear(top.x+dist*.55,top.y+size*.05,angle+.42);
   ctx.fillStyle='#30232a';ctx.beginPath();ctx.ellipse(nose.x,nose.y+size*.12,size*.17,size*.12,angle,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(nose.x-size*.045,nose.y+size*.08,size*.025,0,Math.PI*2);ctx.fill()
  }else if(selected==='hearts'){
   const size=Math.max(26,dist*.28);ctx.font=`${Math.round(size)}px Apple Color Emoji,Segoe UI Emoji,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('💖',a.x,a.y);ctx.fillText('💖',b.x,b.y)
  }else if(selected==='beauty'){
   const rx=Math.max(1,Math.hypot(right.x-left.x, right.y-left.y)*.58),ry=Math.max(1,Math.hypot(chin.y-top.y,chin.x-top.x)*.58),mx=(left.x+right.x)/2,my=(top.y+chin.y)/2;
   ctx.beginPath();ctx.ellipse(mx,my,rx,ry,angle,0,Math.PI*2);ctx.clip();ctx.filter='blur(1.35px) saturate(1.13) brightness(1.025)';ctx.globalAlpha=.34;ctx.drawImage(base,0,0,W,H);ctx.filter='none';ctx.globalAlpha=1
  }
  ctx.restore()
 };
 const dispose=()=>{dead=true;selected='';points=null;smoothed=null;clear()};
 return{set,draw,dispose,get selected(){return selected}}
}
function arFxSheet(current,onPick){
 const items=[['','Kapalı','×'],['glasses','Havalı gözlük','🕶️'],['dog','Köpek','🐶'],['hearts','Kalp gözler','💖'],['beauty','Yumuşak cilt','✨']];
 const s=sheet('Yüz filtreleri',`<div class="arfx-grid">${items.map(([k,n,em])=>`<button type="button" data-ar-pick="${k}" class="${current===k?'on':''}"><span>${em}</span><b>${n}</b></button>`).join('')}</div><p class="hint">Yüz takibi, filtre seçince cihazına yüklenir ve görüntü cihazında işlenir; yüz görüntüsü sunucuya gönderilmez. İlk kullanımda internet gerekir.</p>`);
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-ar-pick]');if(!b)return;const key=b.dataset.arPick;close(s);try{await onPick(key)}catch(er){console.warn(er);toast('Yüz filtreleri yüklenemedi. İnternet bağlantını kontrol et.')}});
}
