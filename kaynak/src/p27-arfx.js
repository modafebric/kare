/* ---------- Yüz takipli AR kamera efektleri (2D + gerçek 3D) ----------
   MediaPipe Face Landmarker (yüz noktaları + baş pozu + ifadeler) yalnızca bir efekt seçilince yüklenir.
   3D efektler Three.js ile ayrı bir WebGL tuvaline çizilir, sonra mevcut #carfx 2D katmanına kopyalanır:
   böylece fotoğraf/video kaydı ve remix eskisi gibi tek katmanı birleştirir.
   Baş pozu: MediaPipe'ın yüz dönüşüm matrisi (dönüş + uzaklık); konum: 2D göz noktaları. Kafa arkası
   görünmez bir elipsoidle örtülür (gözlük sapları, kulaklar kafanın arkasına gerçekten girer). */
let AR_VISION_PROMISE=null,AR_VISION_MOD=null,AR_THREE_PROMISE=null;
async function arFxLoad(){
 if(AR_VISION_PROMISE)return AR_VISION_PROMISE;
 AR_VISION_PROMISE=(async()=>{
  const vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');AR_VISION_MOD=vision;
  const files=await vision.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
  const model='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
  const opts={baseOptions:{modelAssetPath:model,delegate:'GPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true};
  try{return await vision.FaceLandmarker.createFromOptions(files,opts)}
  catch(e){console.warn('KARE AR GPU fallback:',e);opts.baseOptions.delegate='CPU';return vision.FaceLandmarker.createFromOptions(files,opts)}
 })().catch(e=>{AR_VISION_PROMISE=null;throw e});
 return AR_VISION_PROMISE
}
const arThree=()=>AR_THREE_PROMISE||(AR_THREE_PROMISE=import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js').catch(e=>{AR_THREE_PROMISE=null;throw e}));

/* efekt listesi: [anahtar, ad, simge, 3D mi] */
const AR_FX_LIST=[['','Kapalı','⊘',0],['glasses','Güneş gözlüğü','🕶️',1],['crown','Taç','👑',1],['dog','Köpek','🐶',1],['cat','Kedi','🐱',1],['hearts','Aşık gözler','😍',1],['halo','Melek','😇',1],['devil','Şeytan','😈',1],['neon','Neon maske','🌈',0],['makeup','Makyaj','💄',0],['beauty','Pürüzsüz cilt','✨',0]];
const AR_IS3D=k=>!!AR_FX_LIST.find(x=>x[0]===k)?.[3];

/* yüz noktası kümeleri (MediaPipe 468 nokta) */
const AR_OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
const AR_LIP_O=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185];
const AR_LIP_I=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191];

/* ---------- 3D sahne ---------- */
function ar3dScene(T){
 const cv=document.createElement('canvas'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
 R.setPixelRatio(1);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setClearColor(0,0);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,8000);cam.position.z=4000;
 scene.add(new T.HemisphereLight(0xffffff,0x3a3340,1.25));const key=new T.DirectionalLight(0xffffff,2.2);key.position.set(.4,1,1.2);scene.add(key);const rim=new T.DirectionalLight(0xffd2b0,.9);rim.position.set(-1,.2,-.6);scene.add(rim);
 /* yansımalar için yumuşak stüdyo ortamı (metal/cam malzemeler canlı görünsün) */
 const ec=document.createElement('canvas');ec.width=512;ec.height=256;const ex=ec.getContext('2d'),g=ex.createLinearGradient(0,0,0,256);
 g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#cfd6e6');g.addColorStop(.55,'#6b5a52');g.addColorStop(1,'#1a1414');ex.fillStyle=g;ex.fillRect(0,0,512,256);
 ex.fillStyle='rgba(255,255,255,.95)';[[90,40,70],[300,30,90],[430,70,40]].forEach(([x,y,r])=>{const rg=ex.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(1,'rgba(255,255,255,0)');ex.fillStyle=rg;ex.fillRect(x-r,y-r,r*2,r*2)});
 const et=new T.CanvasTexture(ec);et.mapping=T.EquirectangularReflectionMapping;et.colorSpace=T.SRGBColorSpace;const pm=new T.PMREMGenerator(R);scene.environment=pm.fromEquirectangular(et).texture;et.dispose();pm.dispose();
 /* yüz grubu: birim = santimetre, orijin iki göz ortası; x sağ, y yukarı, z kameraya doğru */
 const face=new T.Group();scene.add(face);
 const occ=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshBasicMaterial({colorWrite:false}));occ.scale.set(7.6,10.2,9.4);occ.position.set(0,.6,-8.6);occ.renderOrder=-1;face.add(occ);
 return{T,R,cv,scene,cam,face,fx:null,key:''}
}
/* yumuşak parıltı dokusu (kıvılcım, hale) */
function arGlowTex(T,c='255,240,200'){const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${c},1)`);g.addColorStop(.25,`rgba(${c},.55)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(s);t.colorSpace=T.SRGBColorSpace;return t}
function arSparkles(T,n,box,col){const g=new T.BufferGeometry(),p=new Float32Array(n*3),ph=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*box[0];p[i*3+1]=(Math.random()-.5)*box[1];p[i*3+2]=(Math.random()-.5)*box[2];ph[i]=Math.random()*6.28}
 g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({size:1.1,map:arGlowTex(T,col),transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true,opacity:.9});const pts=new T.Points(g,m);pts.userData.ph=ph;return pts}
function arHeartShape(T,s=1){const h=new T.Shape();h.moveTo(0,-1.05*s);h.bezierCurveTo(-.15*s,-.9*s,-1.2*s,-.25*s,-1.2*s,.35*s);h.bezierCurveTo(-1.2*s,.95*s,-.45*s,1.2*s,0,.62*s);h.bezierCurveTo(.45*s,1.2*s,1.2*s,.95*s,1.2*s,.35*s);h.bezierCurveTo(1.2*s,-.25*s,.15*s,-.9*s,0,-1.05*s);return h}
function arRRect(T,w,h,r,dx=0,dy=0){const s=new T.Shape(),x=-w/2+dx,y=-h/2+dy;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}

/* her 3D efekt: kökü yüz grubuna ekler, update(dur) ile canlanır */
function ar3dBuild(S3,key){
 const T=S3.T,root=new T.Group(),add=o=>(root.add(o),o),std=o=>new T.MeshStandardMaterial(o),phy=o=>new T.MeshPhysicalMaterial(o);let upd=()=>{};
 if(key==='glasses'){
  const frameM=phy({color:0x15151a,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08}),goldM=std({color:0xd9b46a,metalness:1,roughness:.2});
  const lensM=phy({color:0x22324a,metalness:.2,roughness:.04,transparent:true,opacity:.62,clearcoat:1,envMapIntensity:2.2,side:T.DoubleSide});
  [-1,1].forEach(sx=>{const outer=arRRect(T,5.7,4.4,1.7,sx*3.25,0),inner=arRRect(T,4.85,3.55,1.35,sx*3.25,0);outer.holes.push(inner);
   const fr=add(new T.Mesh(new T.ExtrudeGeometry(outer,{depth:.45,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:24}),frameM));fr.position.z=1.0;
   const ln=add(new T.Mesh(new T.ShapeGeometry(arRRect(T,4.9,3.6,1.37,sx*3.25,0),24),lensM));ln.position.z=1.2;
   const arm=add(new T.Mesh(new T.BoxGeometry(.32,.42,10.5),frameM));arm.position.set(sx*6.05,.9,-4.1);arm.rotation.y=sx*.06;
   const hinge=add(new T.Mesh(new T.CylinderGeometry(.2,.2,.7,12),goldM));hinge.position.set(sx*5.95,.9,1.0)});
  const br=add(new T.Mesh(new T.TorusGeometry(.75,.17,10,24,Math.PI),goldM));br.position.set(0,1.1,1.35);
 }else if(key==='crown'){
  const gold=std({color:0xffc84a,metalness:1,roughness:.18,envMapIntensity:1.6}),c=new T.Group();
  const band=new T.Mesh(new T.CylinderGeometry(6.1,6.5,2.2,64,1,true),gold);band.material.side=T.DoubleSide;c.add(band);
  const rimG=new T.TorusGeometry(6.5,.28,12,72);[[-1.05,6.5],[1.05,6.1]].forEach(([y,r])=>{const t=new T.Mesh(new T.TorusGeometry(r,.26,12,72),gold);t.rotation.x=Math.PI/2;t.position.y=y;c.add(t)});rimG.dispose();
  const gemC=[0xff2a5f,0x2a8bff,0x2cff9a,0xffffff];
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,sp=new T.Mesh(new T.ConeGeometry(.75,2.9,16),gold);sp.position.set(Math.sin(a)*6.15,2.5,Math.cos(a)*6.15);c.add(sp);
   const ball=new T.Mesh(new T.SphereGeometry(.38,16,12),gold);ball.position.set(Math.sin(a)*6.15,4.05,Math.cos(a)*6.15);c.add(ball);
   const gm=new T.Mesh(new T.OctahedronGeometry(.55),phy({color:gemC[i%4],metalness:0,roughness:.02,transmission:.2,clearcoat:1,emissive:gemC[i%4],emissiveIntensity:.35}));gm.position.set(Math.sin(a)*6.55,0,Math.cos(a)*6.55);gm.lookAt(0,0,0);c.add(gm)}
  c.position.set(0,8.6,-4.6);c.rotation.x=-.22;add(c);const sp=add(arSparkles(T,26,[15,7,14],'255,230,160'));sp.position.set(0,10.5,-4.6);
  upd=t=>{c.rotation.y=Math.sin(t*.7)*.04;arTwinkle(sp,t)}
 }else if(key==='dog'){
  const fur=std({color:0x8a5638,roughness:.92}),inner=std({color:0xe39a96,roughness:.8}),ears=[];
  [-1,1].forEach(sx=>{const e=new T.Group(),o=new T.Mesh(new T.SphereGeometry(1,24,16),fur);o.scale.set(1.75,3.9,.75);const i=new T.Mesh(new T.SphereGeometry(1,20,14),inner);i.scale.set(1.05,2.9,.4);i.position.z=.4;i.position.y=-.1;e.add(o,i);
   const pivot=new T.Group();pivot.position.set(sx*5.4,8.2,-3.8);e.position.y=-2.6;pivot.add(e);pivot.rotation.z=sx*.55;ears.push([pivot,sx]);add(pivot)});
  const nose=add(new T.Mesh(new T.SphereGeometry(1,24,16),phy({color:0x1b1416,roughness:.18,clearcoat:1})));nose.scale.set(1.25,.85,.8);nose.position.set(0,-3.4,3.6);
  const tongue=add(new T.Mesh(new T.CapsuleGeometry(1,1.4,8,16),std({color:0xf06d8c,roughness:.45})));tongue.scale.set(1.15,1,.35);tongue.position.set(0,-8.2,2.1);
  upd=(t,bs)=>{const j=Math.max(0,((bs.jawOpen||0)-.18)/.5);tongue.visible=j>.02;tongue.scale.y=Math.min(1.4,j*1.4);tongue.position.y=-7.2-j*1.6;ears.forEach(([p,sx])=>p.rotation.z=sx*(.55+Math.sin(t*4+sx)*.05+j*.15))}
 }else if(key==='cat'){
  const fur=std({color:0xf3eee9,roughness:.9}),pink=std({color:0xf2a0b2,roughness:.7}),dark=std({color:0x2b2b2b,roughness:.6});
  [-1,1].forEach(sx=>{const o=add(new T.Mesh(new T.ConeGeometry(2.3,4.2,4),fur));o.position.set(sx*4.3,9.4,-3.6);o.rotation.set(-.15,Math.PI/4,sx*-.35);
   const i=add(new T.Mesh(new T.ConeGeometry(1.35,2.8,4),pink));i.position.set(sx*4.3,9.1,-3.0);i.rotation.set(-.15,Math.PI/4,sx*-.35);
   for(let k=0;k<3;k++){const w=add(new T.Mesh(new T.CylinderGeometry(.045,.02,5.2,6),dark));w.rotation.z=Math.PI/2+sx*(k-1)*.14;w.position.set(sx*4.6,-4.6+(k-1)*.55,2.4)}});
  const nose=add(new T.Mesh(new T.SphereGeometry(.62,20,14),pink));nose.scale.set(1.2,.8,.8);nose.position.set(0,-3.2,3.5);
 }else if(key==='hearts'){
  const hm=phy({color:0xff1f5a,roughness:.18,clearcoat:1,emissive:0x7a0020,emissiveIntensity:.5}),geo=new T.ExtrudeGeometry(arHeartShape(T,1.25),{depth:.5,bevelEnabled:true,bevelSize:.18,bevelThickness:.18,bevelSegments:4,curveSegments:24});geo.center();
  const eyes=[-1,1].map(sx=>{const m=add(new T.Mesh(geo,hm));m.position.set(sx*3.25,0,1.8);return m});
  const pool=Array.from({length:14},()=>{const m=add(new T.Mesh(geo,hm.clone()));m.material.transparent=true;m.visible=false;m.userData={life:0};return m});let last=0;
  upd=(t,bs,dt)=>{const s=1+Math.sin(t*7)*.12;eyes.forEach(m=>{m.scale.setScalar(s);m.rotation.y=Math.sin(t*2)*.25});
   const smile=((bs.mouthSmileLeft||0)+(bs.mouthSmileRight||0))/2;if(smile>.35&&t-last>.16){last=t;const m=pool.find(x=>!x.visible);if(m){m.visible=true;m.userData={life:1,vx:(Math.random()-.5)*3,vr:(Math.random()-.5)*3};m.position.set((Math.random()-.5)*8,-5,2);m.scale.setScalar(.35+Math.random()*.3)}}
   pool.forEach(m=>{if(!m.visible)return;const u=m.userData;u.life-=dt*.55;if(u.life<=0){m.visible=false;return}m.position.y+=dt*7;m.position.x+=u.vx*dt;m.rotation.z+=u.vr*dt;m.material.opacity=Math.min(1,u.life*1.6)})}
 }else if(key==='halo'){
  const hm=std({color:0xfff3c4,emissive:0xffd66b,emissiveIntensity:2.2,metalness:.3,roughness:.3}),h=add(new T.Mesh(new T.TorusGeometry(4.6,.42,20,96),hm));h.position.set(0,12.2,-3.8);h.rotation.x=Math.PI/2-.35;
  const glow=add(new T.Sprite(new T.SpriteMaterial({map:arGlowTex(T,'255,225,140'),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.85})));glow.scale.set(17,9,1);glow.position.set(0,12.2,-4.2);
  const sp=add(arSparkles(T,34,[18,10,12],'255,245,210'));sp.position.set(0,11,-3);
  upd=t=>{h.position.y=12.2+Math.sin(t*1.8)*.35;glow.position.y=h.position.y;glow.material.opacity=.7+Math.sin(t*3)*.15;arTwinkle(sp,t)}
 }else if(key==='devil'){
  const red=phy({color:0xc8102e,roughness:.22,clearcoat:1,emissive:0x400008,emissiveIntensity:.6});
  [-1,1].forEach(sx=>{const pts=[];for(let i=0;i<=8;i++){const k=i/8;pts.push(new T.Vector3(sx*(3.4+k*2.6-k*k*1.2),6.6+k*4.6,-1.6-k*1.2))}
   const cur=new T.CatmullRomCurve3(pts),geo=new T.TubeGeometry(cur,40,1,20,false),pos=geo.attributes.position,uv=geo.attributes.uv,c=new T.Vector3();
   /* boynuz uca doğru incelir */
   for(let i=0;i<pos.count;i++){const k=uv.getX(i),p=cur.getPoint(k);c.fromBufferAttribute(pos,i).sub(p).multiplyScalar(1.05*(1-k)+.06);pos.setXYZ(i,p.x+c.x,p.y+c.y,p.z+c.z)}geo.computeVertexNormals();add(new T.Mesh(geo,red))});
  const sp=add(arSparkles(T,24,[16,8,10],'255,90,40'));sp.position.set(0,9,-3);upd=t=>arTwinkle(sp,t)
 }
 return{root,update:upd}
}
function arTwinkle(pts,t){pts.material.opacity=.65+Math.sin(t*5)*.25;pts.rotation.y=t*.2}

function arFxCreate(video,canvas){
 let selected='',landmarker=null,loading=null,lastDetect=0,lastVideoTime=-1,points=null,smoothed=null,mat=null,bs={},dead=false,ctx=canvas.getContext('2d'),S3=null,t0=performance.now(),lastT=0,mx=null;
 const clear=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}ctx.clearRect(0,0,w,h);return{w,h,d}};
 const set=async key=>{
  selected=key||'';points=null;smoothed=null;mat=null;lastDetect=0;lastVideoTime=-1;if(!selected){clear();return}
  const jobs=[];
  if(!landmarker)jobs.push(loading||(loading=arFxLoad().then(x=>{if(!dead)landmarker=x;return x}).finally(()=>{loading=null})));
  if(AR_IS3D(selected))jobs.push(arThree().then(T=>{if(dead)return;if(!S3)S3=ar3dScene(T);if(S3.key!==selected){if(S3.fx){S3.face.remove(S3.fx.root);arFree(S3.fx.root)}S3.fx=ar3dBuild(S3,selected);S3.face.add(S3.fx.root);S3.key=selected}}));
  await Promise.all(jobs)
 };
 /* video noktası → ekran (önizlemedeki "cover" kırpması ve yakınlaştırmayla aynı) */
 const crop=(W,H,zoom)=>{const vw=video.videoWidth||1,vh=video.videoHeight||1,va=vw/vh,ca=W/H;let cw,ch;if(va>ca){ch=vh;cw=vh*ca}else{cw=vw;ch=vw/ca}const z=Math.max(1,Math.min(5,Number(zoom)||1));cw/=z;ch/=z;return{vw,vh,cw,ch,ox:(vw-cw)/2,oy:(vh-ch)/2}};
 const map=(p,W,H,mirror,zoom=1)=>{const c=crop(W,H,zoom);let x=(p.x*c.vw-c.ox)*(W/c.cw),y=(p.y*c.vh-c.oy)*(H/c.ch);if(mirror)x=W-x;return{x,y}};
 const detect=()=>{const now=performance.now();if(now-lastDetect<33||video.currentTime===lastVideoTime)return;lastDetect=now;lastVideoTime=video.currentTime;
  try{const res=landmarker.detectForVideo(video,now),raw=res.faceLandmarks?.[0]||null;if(!raw){points=null;smoothed=null;mat=null;return}
   /* hareket hızına göre yumuşatma: durunca titremez, hızlı harekette geride kalmaz */
   if(!smoothed||smoothed.length!==raw.length)smoothed=raw.map(q=>({x:q.x,y:q.y,z:q.z||0}));
   else{const mv=Math.hypot(raw[1].x-smoothed[1].x,raw[1].y-smoothed[1].y),a=Math.min(.85,.3+mv*28);raw.forEach((q,i)=>{const v=smoothed[i];v.x+=(q.x-v.x)*a;v.y+=(q.y-v.y)*a;v.z+=((q.z||0)-v.z)*a})}
   points=smoothed;const m=res.facialTransformationMatrixes?.[0]?.data;if(m)mat=mat?mat.map((v,i)=>v+(m[i]-v)*.5):Array.from(m);
   bs={};(res.faceBlendshapes?.[0]?.categories||[]).forEach(c=>bs[c.categoryName]=c.score)}catch(e){console.warn('KARE face tracking:',e);points=null;smoothed=null}};
 const draw3d=(W,H,mirror,zoom)=>{
  if(!S3?.fx||!mat)return;const T=S3.T,c=crop(W,H,zoom),vw=c.vw,vh=c.vh,sc=Math.min(1,960/Math.max(vw,vh)),rw=Math.round(vw*sc),rh=Math.round(vh*sc);
  if(S3.cv.width!==rw||S3.cv.height!==rh){S3.R.setSize(rw,rh,false)}
  const cam=S3.cam;cam.left=-vw/2;cam.right=vw/2;cam.top=vh/2;cam.bottom=-vh/2;cam.updateProjectionMatrix();
  /* poz: matristen dönüş + uzaklık; konum: iki göz ortası */
  mx=mx||new T.Matrix4();mx.fromArray(mat);const pos=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();mx.decompose(pos,q,s);
  const P=points,ex=(P[33].x+P[133].x+P[263].x+P[362].x)/4,ey=(P[33].y+P[133].y+P[263].y+P[362].y)/4;
  const f=(vh/2)/Math.tan(63*Math.PI/360),eye=Math.hypot((P[263].x-P[33].x)*vw,(P[263].y-P[33].y)*vh)/9.2,ppc=pos.z<-5?f/Math.abs(pos.z):eye;
  S3.face.position.set(ex*vw-vw/2,vh/2-ey*vh,0);S3.face.quaternion.copy(q);S3.face.scale.setScalar(ppc);
  const t=(performance.now()-t0)/1000,dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;S3.fx.update(t,bs,dt);
  S3.R.render(S3.scene,cam);
  ctx.save();if(mirror){ctx.translate(W,0);ctx.scale(-1,1)}ctx.drawImage(S3.cv,c.ox*sc,c.oy*sc,c.cw*sc,c.ch*sc,0,0,W,H);ctx.restore()};
 const path=(ids,W,H,mirror,zoom)=>{ctx.beginPath();ids.forEach((i,k)=>{const p=map(points[i],W,H,mirror,zoom);k?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.closePath()};
 const draw=(base,mirror,zoom=1)=>{
  const {w:W,h:H}=clear();if(!selected||!landmarker||video.readyState<2||!video.videoWidth)return;
  detect();if(!points)return;
  if(AR_IS3D(selected))return draw3d(W,H,mirror,zoom);
  const p=i=>map(points[i],W,H,mirror,zoom),L=p(234),Rr=p(454),faceW=Math.hypot(Rr.x-L.x,Rr.y-L.y);
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(selected==='beauty'){
   path(AR_OVAL,W,H,mirror,zoom);ctx.clip();ctx.filter=`blur(${Math.max(1.2,faceW/170).toFixed(2)}px) saturate(1.08) brightness(1.04)`;ctx.globalAlpha=.5;ctx.drawImage(base,0,0,W,H);ctx.filter='none';
   /* gözler ve dudak net kalsın */
   ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';[[33,160,158,133,153,144],[362,385,387,263,373,380]].forEach(e=>{path(e,W,H,mirror,zoom);ctx.lineWidth=faceW*.05;ctx.fill();ctx.stroke()});path(AR_LIP_O,W,H,mirror,zoom);ctx.fill()
  }else if(selected==='makeup'){
   ctx.save();path(AR_LIP_O,W,H,mirror,zoom);AR_LIP_I.slice().reverse().forEach((i,k)=>{const q=p(i);k?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)});ctx.closePath();ctx.fillStyle='rgba(196,24,74,.42)';ctx.filter=`blur(${(faceW/260).toFixed(2)}px)`;ctx.fill('evenodd');ctx.restore();
   [[50,'205'],[280,'205']].forEach(([i])=>{const c=p(i),r=faceW*.16,g=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,r);g.addColorStop(0,'rgba(255,92,120,.28)');g.addColorStop(1,'rgba(255,92,120,0)');ctx.fillStyle=g;ctx.fillRect(c.x-r,c.y-r,r*2,r*2)});
   [[33,246,161,160,159,158,157,173,133],[263,466,388,387,386,385,384,398,362]].forEach(e=>{ctx.beginPath();e.forEach((i,k)=>{const q=p(i);k?ctx.lineTo(q.x,q.y-faceW*.004):ctx.moveTo(q.x,q.y)});ctx.strokeStyle='rgba(20,10,20,.75)';ctx.lineWidth=Math.max(1.2,faceW*.008);ctx.stroke()})
  }else if(selected==='neon'){
   const conn=AR_VISION_MOD?.FaceLandmarker?.FACE_LANDMARKS_TESSELATION||[],hue=(performance.now()/20)%360;
   ctx.lineWidth=Math.max(.6,faceW/420);ctx.shadowBlur=faceW/30;ctx.globalCompositeOperation='lighter';
   for(let k=0;k<2;k++){ctx.strokeStyle=`hsla(${(hue+k*120)%360},100%,${k?70:60}%,${k?.35:.55})`;ctx.shadowColor=ctx.strokeStyle;ctx.beginPath();for(let i=k;i<conn.length;i+=2){const a=p(conn[i].start),b=p(conn[i].end);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}ctx.stroke()}
  }
  ctx.restore()
 };
 const dispose=()=>{dead=true;selected='';points=null;smoothed=null;clear();if(S3){if(S3.fx)arFree(S3.fx.root);S3.R.dispose();S3.R.forceContextLoss?.();S3=null}};
 return{set,draw,dispose,get selected(){return selected}}
}
function arFree(o){o.traverse?.(x=>{x.geometry?.dispose?.();const m=x.material;(Array.isArray(m)?m:m?[m]:[]).forEach(mm=>{mm.map?.dispose?.();mm.dispose?.()})})}
function arFxSheet(current,onPick){
 const s=sheet('Yüz efektleri',`<div class="arfx-grid">${AR_FX_LIST.map(([k,n,em,d3])=>`<button type="button" data-ar-pick="${k}" class="${current===k?'on':''}"><span>${em}</span><b>${n}</b>${d3?'<i>3D</i>':''}</button>`).join('')}</div><p class="hint">Yüz takibi cihazında çalışır; yüz görüntüsü sunucuya gönderilmez. İlk kullanımda internet gerekir. İpucu: köpekte ağzını aç, aşık gözlerde gülümse 😊</p>`);
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-ar-pick]');if(!b)return;const key=b.dataset.arPick;close(s);try{await onPick(key)}catch(er){console.warn(er);toast('Yüz efekti yüklenemedi. İnternet bağlantını kontrol et.')}});
}
