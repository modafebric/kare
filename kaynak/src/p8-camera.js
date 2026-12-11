/* ---------- camera (Instagram-style, live WebGL effects) ---------- */
/* Efektler: önce günlük fotoğraf için doğal renk filtreleri, sonra yaratıcı efektler.
   Kaydırırken iki efekt arasında yumuşak geçiş (A→B, X), efekt gücü (S), ince film greni. */
const FX=['Normal','Canlı','Altın Saat','Pembe','Sahil','Ayaz','Pastel','Film','Mat','Siyah Beyaz','Vintage','Rüya','Işık Sızıntısı','Duotone','Neon','Çizgi Roman','Glitch','VHS','Ayna','Kaleydoskop','Termal','Piksel','Balık Gözü'];
/* doğal filtrelerde varsayılan güç biraz düşük: yüz ve ten daha doğal kalır */
const FX_STR=[1,.8,.8,.85,.85,.85,.85,.85,.85,1,.9,.85,.9,1,1,1,1,1,1,1,1,1,1];
const FX_VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FX_FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D T;uniform vec4 C;uniform float M,Z,E,B,X,S,t;uniform vec2 R;
vec2 sp(vec2 p){p=(p-.5)/Z+.5;p=clamp(p,0.,1.);if(M>.5)p.x=1.-p.x;return C.xy+p*C.zw;}
vec3 tx(vec2 p){return texture2D(T,sp(p)).rgb;}
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
/* yumuşak S eğrisi, siyahları kaldırma, beyazları yumuşatma, sıcaklık, doygunluk */
vec3 cv(vec3 c,float k){return mix(c,c*c*(3.-2.*c),k);}
vec3 lift(vec3 c,float l,float h){return l+c*(h-l);}
vec3 sat(vec3 c,float s){return mix(vec3(lu(c)),c,s);}
vec3 wb(vec3 c,float w,float g){return c*vec3(1.+w*.12,1.+g*.06,1.-w*.12);}
vec3 split(vec3 c,vec3 sh,vec3 hi){float l=lu(c);return c+sh*(1.-smoothstep(0.,.55,l))*.12+hi*smoothstep(.45,1.,l)*.1;}
vec3 ad(vec3 c,float b,float k,float s,float w,float f){c+=b;c=(c-.5)*(1.+k)+.5;c=mix(vec3(lu(c)),c,1.+s);c+=vec3(w,w*.3,-w)*.12;return c*(1.-f*.3)+f*.14;}
float vg(vec2 p,float a){return 1.-a*smoothstep(.4,1.,length((p-.5)*vec2(1.,1.25)));}
float gr(vec2 p){return rn(floor(p*R/1.5)+floor(t*24.))-.5;}
float ed(vec2 p){vec2 o=1.5/R;
 float a=lu(tx(p+vec2(-o.x,-o.y))),b=lu(tx(p+vec2(0.,-o.y))),c=lu(tx(p+vec2(o.x,-o.y))),d=lu(tx(p+vec2(-o.x,0.))),e=lu(tx(p+vec2(o.x,0.))),f=lu(tx(p+vec2(-o.x,o.y))),g=lu(tx(p+vec2(0.,o.y))),h=lu(tx(p+o));
 return length(vec2(-a-2.*d-f+c+2.*e+h,-a-2.*b-c+f+2.*g+h));}
vec3 fx(float E,vec2 p){vec3 c;
 if(E<.5)c=tx(p);
 else if(E<1.5){c=tx(p);c=cv(c,.22);c=sat(c,1.18);c=lift(c,.015,.99);c*=vg(p,.12);}
 else if(E<2.5){c=tx(p);c=wb(c,.9,.15);c=split(c,vec3(-.1,0.,.2),vec3(.3,.12,-.15));c=cv(c,.18);c=lift(c,.03,.98);c=sat(c,1.08);c*=vg(p,.22);}
 else if(E<3.5){c=tx(p);c=wb(c,.35,-.2);c=split(c,vec3(.05,0.,.12),vec3(.18,.05,.06));c=lift(c,.05,.97);c=sat(c,.92);c*=vg(p,.2);}
 else if(E<4.5){c=tx(p);c=wb(c,.55,0.);c=cv(c,.3);c=sat(c,1.22);c=lift(c,.01,1.);c*=vg(p,.18);}
 else if(E<5.5){c=tx(p);c=wb(c,-.7,.05);c=split(c,vec3(0.,.05,.15),vec3(.02,.04,.08));c=sat(c,.86);c=cv(c,.15);c=lift(c,.03,.99);}
 else if(E<6.5){c=tx(p);c=lift(c,.1,.97);c=sat(c,.78);c=split(c,vec3(.12,.02,.15),vec3(.15,.08,.1));c=wb(c,.15,0.);}
 else if(E<7.5){c=tx(p);c=split(c,vec3(-.05,.12,.1),vec3(.25,.12,-.08));c=cv(c,.25);c=lift(c,.06,.95);c=sat(c,.9);c+=gr(p)*.05;c*=vg(p,.3);}
 else if(E<8.5){c=tx(p);c=lift(c,.12,.92);c=sat(c,.72);c=cv(c,-.1);c=wb(c,.1,0.);}
 else if(E<9.5){float l=lu(tx(p));l=mix(l,l*l*(3.-2.*l),.45);l=.03+l*.95;c=vec3(l)+gr(p)*.045;c*=vg(p,.3);}
 else if(E<10.5){vec3 s=tx(p);c=vec3(dot(s,vec3(.393,.769,.189)),dot(s,vec3(.349,.686,.168)),dot(s,vec3(.272,.534,.131)));c=mix(s,c,.75);c=lift(c,.08,.94);c=cv(c,.15);c+=gr(p)*.06;c*=vg(p,.45);}
 else if(E<11.5){vec3 b=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*.5236;b+=tx(p+vec2(cos(a),sin(a))*.009)+tx(p+vec2(cos(a),sin(a))*.018);}b/=24.;vec3 o=tx(p);c=o+max(b-.45,0.)*.9;c=mix(c,b,.18);c=lift(c,.04,.99);c=wb(c,.25,0.);c=sat(c,1.05);}
 else if(E<12.5){c=tx(p);c=cv(c,.12);c=wb(c,.3,0.);float g=sin(p.x*2.2+p.y*1.3+t*.35)*.5+.5;c+=vec3(1.,.45,.15)*pow(g,4.)*.32*(1.-p.y*.6)+vec3(.9,.25,.5)*pow(1.-g,5.)*.14*p.y;c=lift(c,.02,1.);}
 else if(E<13.5){float l=smoothstep(.04,.96,lu(tx(p)));c=mix(vec3(.16,.05,.42),vec3(1.,.47,.66),l);}
 else if(E<14.5){float e=ed(p);vec3 h=.5+.5*cos(6.28*(p.y+t*.15+vec3(0.,.33,.67)));c=h*smoothstep(.12,.5,e)*1.6+tx(p)*.14;}
 else if(E<15.5){vec3 s=ad(tx(p),.04,.2,.45,0.,0.);s=floor(s*4.+.5)/4.;c=s*(1.-smoothstep(.25,.55,ed(p)));}
 else if(E<16.5){float row=floor(p.y*24.),k=floor(t*9.);float j=step(.85,rn(vec2(row,k)))*(rn(vec2(k,row))-.5)*.08;vec2 q=p+vec2(j,0.);float sh=.006+.005*sin(t*4.);c=vec3(tx(q+vec2(sh,0.)).r,tx(q).g,tx(q-vec2(sh,0.)).b);}
 else if(E<17.5){float k=floor(t*24.);vec2 q=p+vec2(sin(p.y*90.+t*6.)*.0014+(rn(vec2(floor(p.y*R.y/3.),k))-.5)*.003,0.);c=vec3(tx(q+vec2(.004,0.)).r,tx(q).g,tx(q-vec2(.003,0.)).b);c=ad(c,.02,.08,-.15,.2,.2);c*=.9+.1*sin(p.y*R.y*1.2);c+=gr(p)*.1;float bar=smoothstep(0.,.03,abs(fract(p.y-t*.12)-.5)-.47);c=mix(c+.12,c,bar);c*=vg(p,.35);}
 else if(E<18.5){vec2 q=p;if(q.x>.5)q.x=1.-q.x;c=tx(q);}
 else if(E<19.5){vec2 d=(p-.5)*vec2(R.x/R.y,1.);float r=length(d),a=atan(d.y,d.x)+t*.12,sg=1.0472;a=mod(a,sg);a=abs(a-sg*.5);c=tx(.5+vec2(cos(a),sin(a))*r*vec2(R.y/R.x,1.)*.9);}
 else if(E<20.5){float l=lu(tx(p));c=l<.25?mix(vec3(0.,0.,.3),vec3(.4,0.,.8),l*4.):l<.5?mix(vec3(.4,0.,.8),vec3(1.,0.,.2),(l-.25)*4.):l<.75?mix(vec3(1.,0.,.2),vec3(1.,.8,0.),(l-.5)*4.):mix(vec3(1.,.8,0.),vec3(1.),(l-.75)*4.);}
 else if(E<21.5){vec2 bs=vec2(16.)/R;c=tx((floor(p/bs)+.5)*bs);}
 else{vec2 d=p-.5;float r=length(d)*1.4142;c=tx(.5+d*mix(.6,1.,r))*vg(p,.45);}
 return c;}
void main(){vec2 p=v;vec3 o=tx(p);vec3 c=fx(E,p);
 if(X>.002)c=mix(c,fx(B,p),X);
 c=mix(o,c,S);
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;

function glFx(cv){let gl=null;try{gl=cv.getContext('webgl',{preserveDrawingBuffer:true,alpha:false,antialias:false})||cv.getContext('experimental-webgl',{preserveDrawingBuffer:true})}catch(e){}if(!gl)return null;
 const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
 let pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,FX_VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FX_FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link')}catch(e){console.warn(e);return null}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const U={};['T','C','M','Z','E','B','X','S','t','R'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));gl.uniform1i(U.T,0);
 return{draw(src,sw,sh2,o){if(!sw||!sh2)return;const W=cv.width,H=cv.height;gl.viewport(0,0,W,H);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src)}catch(e){return}
   const va=sw/sh2,ca=W/H;let cr;if(va>ca){const k=ca/va;cr=[(1-k)/2,0,k,1]}else{const k=va/ca;cr=[0,(1-k)/2,1,k]}
   gl.uniform4f(U.C,...cr);gl.uniform1f(U.M,o.m?1:0);gl.uniform1f(U.Z,o.z||1);gl.uniform1f(U.E,o.e||0);gl.uniform1f(U.B,o.b??o.e??0);gl.uniform1f(U.X,o.x||0);gl.uniform1f(U.S,o.s??1);gl.uniform1f(U.t,o.t||0);gl.uniform2f(U.R,W,H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)},
  kill(){gl.getExtension('WEBGL_lose_context')?.loseContext()}}}

const DUAL_IC='<svg viewBox="0 0 24 24" class="i" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><rect x="6" y="6" width="7" height="9" rx="2"/></svg>';
/* yerli çift kamera desteği (yalnızca Android uygulaması; bir kez sorulur) */
let CK_VAR=null;
async function ckVar(){if(CK_VAR!==null)return CK_VAR;const CK=window.Capacitor?.Plugins?.CiftKamera;
 if(!CK||window.Capacitor?.getPlatform?.()!=='android'){CK_VAR=false;return false}
 try{CK_VAR=!!(await Promise.race([CK.destek(),new Promise((_,j)=>setTimeout(()=>j(0),4000))]))?.var}catch(e){CK_VAR=false}return CK_VAR}
/* yerli dosyayı parça parça (base64) okuyup File yapar: uzak siteden yerel dosya adresi açılamadığı için */
async function ckDosya(CK,r){const parts=[];let ofs=0,boyut=Infinity;const L=2*1024*1024;
 while(ofs<boyut){const o=await CK.oku({yol:r.yol,ofs,len:L});boyut=o.boyut;const bin=atob(o.veri||'');if(!bin.length)break;const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);parts.push(u);ofs+=u.length}
 const tur=r.tur||'image/jpeg';return new File(parts,'kare-cift-'+Date.now()+(tur.startsWith('video')?'.mp4':'.jpg'),{type:tur})}
const DUAL_PHOTO_ONLY=()=>!window.Capacitor?.Plugins?.CiftKamera&&/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document;
const DUAL_LBL=()=>DUAL_PHOTO_ONLY()?'Çift fotoğraf':'Çift çekim';
function dualRect(W,H){const w=Math.round(W*.34),h=Math.round(w*H/W);return{x:Math.round(W*.045),y:Math.round(H*.12),w,h,r:Math.round(w*.12),bw:Math.max(4,Math.round(W*.006))}}
function dualInset(x,v,W,H,mirror){const R=dualRect(W,H),vw=v.videoWidth,vh=v.videoHeight;if(!vw)return;const ra=R.w/R.h;let sw,sh;if(vw/vh>ra){sh=vh;sw=sh*ra}else{sw=vw;sh=sw/ra}
 const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
 x.save();rr(R.x,R.y,R.w,R.h,R.r);x.clip();if(mirror){x.translate(R.x*2+R.w,0);x.scale(-1,1)}x.drawImage(v,(vw-sw)/2,(vh-sh)/2,sw,sh,R.x,R.y,R.w,R.h);x.restore();x.lineWidth=R.bw;x.strokeStyle='#fff';rr(R.x,R.y,R.w,R.h,R.r);x.stroke()}
(()=>{const st=document.createElement('style');st.textContent='.cview video.cdual{position:absolute;inset:auto;left:4.5%;top:12%;width:34%;height:auto;aspect-ratio:9/16;object-fit:cover;border-radius:12%/6.75%;border:2px solid #fff;transform:scaleX(-1);opacity:1!important;z-index:3;box-shadow:0 6px 20px rgba(0,0,0,.4)}';document.head.append(st)})();
function dualCompose(a,b){const o=document.createElement('canvas');o.width=a.width;o.height=a.height;const x=o.getContext('2d');x.drawImage(a,0,0);
 const w=Math.round(o.width*.34),h=Math.round(w*o.height/o.width),px=Math.round(o.width*.045),py=Math.round(o.height*.12),r=Math.round(w*.12),bw=Math.max(4,Math.round(o.width*.006));
 const rr=(X,Y,W,H,R)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()};
 x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=30;rr(px-bw,py-bw,w+2*bw,h+2*bw,r+bw);x.fillStyle='#000';x.fill();x.restore();
 x.save();rr(px,py,w,h,r);x.clip();x.drawImage(b,px,py,w,h);x.restore();x.lineWidth=bw;x.strokeStyle='#fff';rr(px,py,w,h,r);x.stroke();return o}
const CI={
 flash:'<svg class="i" viewBox="0 0 24 24"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/></svg>',
 flashOff:'<svg class="i" viewBox="0 0 24 24"><path d="M13 2 9.6 6.6M7.6 9.3 4.5 13.5H11L10 22l4.1-5.5M16.3 13.9l2.2-3.4H12L13 2M3 3l18 18"/></svg>',
 flip:'<svg class="i" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16m0 4v-4h-4"/></svg>',
 inf:'<svg class="i" viewBox="0 0 24 24"><path d="M12 12c-2-2.7-3.7-4-5.5-4a4 4 0 0 0 0 8c1.8 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.7 4 5.5 4a4 4 0 0 0 0-8c-1.8 0-3.5 1.3-5.5 4z"/></svg>',
 lay:'<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M11 3v18M11 12h10"/></svg>',
 hands:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/></svg>',
 timer:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/></svg>',
 gal:'<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="m21 15-5-5-11 11"/></svg>',
 dur:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 undo:'<svg class="i" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
 down:'<svg class="i" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'};
const LAYS={'2':[1,2],'2h':[2,1],'4':[2,2],'6':[2,3]};
const CREATE_BG=[['#833ab4','#fd1d1d','#fcb045'],['#4158d0','#c850c0','#ffcc70'],['#0f2027','#2c5364'],['#ff5f6d','#ffc371'],['#11998e','#38ef7d'],['#8e2de2','#4a00e0'],['#f7797d','#fbd786','#c6ffdd']];
const ROT_HTML=t=>`<div class="crot"><svg class="i" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/><path d="M21 9a5 5 0 0 0-3-4.6M3 15a5 5 0 0 0 3 4.6"/></svg><b>${t}</b></div>`,CAM_LAND=window.matchMedia?.('(orientation:landscape) and (max-height:540px)');
const CAM_MODES=['post','story','reel'],CAM_LBL={post:'GÖNDERİ',story:'HİKAYE',reel:'KLİP'};

async function openCamera(mode,opts={}){
 mode=CAM_MODES.includes(mode)?mode:(ls.get('kare-cam')||'story');
 const C={rmx:opts.remix||null,mu:opts.mu||null,mode:opts.remix?'reel':mode,fx:0,z:1,face:ls.get('kare-face')||'user',flash:false,timer:0,hands:false,tool:'',lay:null,dur:90,rec:null,vstream:null,astream:null,raf:0,busy:false,dead:false,t0:performance.now()};
 /* efekt gücü: kullanıcının ayarı, yoksa efektin varsayılanı */
 try{C.fs=JSON.parse(localStorage.getItem('kare-fxs')||'{}')||{}}catch(_){C.fs={}}
 const fxStr=i=>{const u=C.fs?.[i];return typeof u==='number'?u:(FX_STR[i]??1)};
 const w=document.createElement('div');w.className='camwrap';document.body.append(w);document.body.classList.add('noscroll');
 w.innerHTML=`<div class="cam"><div class="cview" id="cview"><video id="cvid" playsinline muted autoplay></video><canvas id="ccv" width="1080" height="1920"></canvas><canvas id="carfx" class="clay"></canvas><canvas id="clay" class="clay"></canvas><div class="cflash" id="cflash"></div>
  <div class="ctop"><button class="cib" data-c="x" aria-label="Kapat">${I.x}</button><span class="cmid" id="cmid"></span><button class="cib" data-c="flash" aria-label="Flaş" id="cfl">${CI.flashOff}</button></div>
  <div class="crec" id="crec"><i></i><span>0:00</span></div>
  <div class="cside" id="cside"></div><div class="csub" id="csub"></div>
  <div class="cfxn" id="cfxn"></div><div class="cfxs" id="cfxs"><input type="range" min="0" max="100" aria-label="Efekt gücü"></div><div class="ccount" id="ccount"></div><div class="cbusy" id="cbusy"><i></i><span></span></div>
  <div class="cperm" id="cperm" hidden></div>
  <div class="cbot"><div class="cfx" id="cfx">${FX.map((n,i)=>`<button class="fxi" data-fx="${i}" aria-label="${n}"><span><canvas width="132" height="132"></canvas></span></button>`).join('')}</div>
   <div class="cshut" id="cshut" role="button" aria-label="Çek"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="38" class="r0"/><circle cx="42" cy="42" r="38" class="r1" id="cring"/></svg><i></i></div></div></div>
  <div class="cmodes"><button class="cgal" data-c="gal" aria-label="Galeri">${S.camThumb?`<img src="${S.camThumb}" alt="">`:CI.gal}</button><div class="cmtw"><div class="cmt" id="cmt">${CAM_MODES.map(m=>`<button data-m="${m}">${CAM_LBL[m]}</button>`).join('')}<button data-m="live">CANLI</button></div></div><button class="cflip" data-c="flip" aria-label="Kamerayı çevir">${CI.flip}</button></div></div>${ROT_HTML('Kamerayı kullanmak için telefonunu dik tut')}`;
 const $c=s=>w.querySelector(s),vid=$c('#cvid'),cv=$c('#ccv'),arCanvas=$c('#carfx'),lay=$c('#clay'),view=$c('#cview'),fxBox=$c('#cfx');
 let G=glFx(cv),g2=G?null:cv.getContext('2d'),AR=arFxCreate(vid,arCanvas);
 const RV=C.rmx?rmxVideo(view,C.rmx,w):null;if(!G)w.classList.add('nofx');
 const vw=()=>vid.videoWidth,vh=()=>vid.videoHeight;
 const render=()=>{if(vid.readyState<2)return;const A=C.fxA??C.fx,Bx=C.fxB??A,X=C.fxX||0,o={e:A,b:Bx,x:X,s:fxStr(A)*(1-X)+fxStr(Bx)*X,t:(performance.now()-C.t0)/1000,z:C.z,m:C.face==='user'};
  if(G)G.draw(vid,vw(),vh(),o);else{const W=cv.width,H=cv.height,va=vw()/vh(),ca=W/H;let sw,sh;if(va>ca){sh=vh();sw=sh*ca}else{sw=vw();sh=sw/ca}sw/=C.z;sh/=C.z;g2.save();if(o.m){g2.translate(W,0);g2.scale(-1,1)}g2.drawImage(vid,(vw()-sw)/2,(vh()-sh)/2,sw,sh,0,0,W,H);g2.restore()}
  if(C.arFx)AR.draw(cv,C.face==='user',C.z);else arCanvas.getContext('2d').clearRect(0,0,arCanvas.width,arCanvas.height)};
 const loop=()=>{if(C.dead)return;render();C.raf=requestAnimationFrame(loop)};
 const snap=(W,H)=>{const ow=cv.width,oh=cv.height;cv.width=W;cv.height=H;if(g2)g2=cv.getContext('2d');render();const o=document.createElement('canvas');o.width=W;o.height=H;const ox=o.getContext('2d');ox.drawImage(cv,0,0);if(C.arFx)ox.drawImage(arCanvas,0,0,W,H);cv.width=ow;cv.height=oh;if(g2)g2=cv.getContext('2d');render();return o};
 const toBlob=(c,t='image/jpeg',q=.92)=>new Promise(r=>{try{c.toBlob(b=>{if(b&&b.size>1000)return r(b);fetch(c.toDataURL(t,q)).then(x=>x.blob()).then(r,()=>r(null))},t,q)}catch(e){r(null)}});

 /* --- streams --- */
 const perm=(kind)=>{const p=$c('#cperm');p.hidden=false;p.innerHTML=`<div>${CI.gal}<b>${kind==='none'?'Kamera bulunamadı':'Kamerana erişmemize izin ver'}</b><p>${kind==='none'?'Bu cihazda kullanılabilir bir kamera yok. Galeriden seçerek paylaşabilirsin.':'Fotoğraf ve video çekmek için kamera izni gerekiyor. iPhone’da <b>Ayarlar → Safari → Kamera</b> bölümünden “İzin Ver”i seç, sonra tekrar dene.'}</p>${kind==='none'?'':'<button class="btn pri" data-c="retry">Tekrar dene</button>'}<button class="btn" data-c="gal">Galeriden seç</button></div>`};
 const stopV=()=>{C.vstream?.getTracks().forEach(t=>t.stop());C.vstream=null};
 const start=async()=>{$c('#cperm').hidden=true;if(!navigator.mediaDevices?.getUserMedia)return perm('none');stopV();const sq=C.sq=(C.sq||0)+1;
  const vc={facingMode:C.face,width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}};let st=null;
  try{st=await navigator.mediaDevices.getUserMedia({video:vc})}
  catch(e){console.warn(e);if(C.dead||sq!==C.sq)return;if(e.name==='OverconstrainedError'){try{st=await navigator.mediaDevices.getUserMedia({video:true})}catch(e2){if(C.dead||sq!==C.sq)return;return perm(e2.name==='NotFoundError'?'none':'deny')}}else return perm(e.name==='NotFoundError'?'none':'deny')}
  // a newer start() (fast flip / returning from background) or closing the camera wins: never leave an orphan stream running
  if(C.dead||sq!==C.sq){st.getTracks().forEach(t=>t.stop());return}
  C.vstream=st;vid.srcObject=st;try{await vid.play()}catch(e){}
  const tr=st.getVideoTracks()[0];C.torch=!!tr?.getCapabilities?.().torch;setTimeout(()=>thumbs(true),700)};
 const torch=on=>{const tr=C.vstream?.getVideoTracks()[0];if(C.torch&&tr)return tr.applyConstraints({advanced:[{torch:on}]}).catch(()=>{})};
 /* efekt simgeleri: kamera görüntüsü yerine her efekti aynı örnek manzaraya (gün batımı, deniz, tepeler) uygulayıp
    bir kez çizer; böylece efektler birbirinden ayırt edilir ve pil/işlemci harcanmaz */
 const fxScene=()=>{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');
  let g=x.createLinearGradient(0,0,0,110);g.addColorStop(0,'#3b6fd8');g.addColorStop(.55,'#f39a6b');g.addColorStop(1,'#ffd27a');x.fillStyle=g;x.fillRect(0,0,180,110);
  g=x.createRadialGradient(118,78,2,118,78,34);g.addColorStop(0,'#fff8e0');g.addColorStop(.35,'#ffd77a');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(60,30,120,100);
  g=x.createLinearGradient(0,100,0,180);g.addColorStop(0,'#2b7fa8');g.addColorStop(1,'#0e3550');x.fillStyle=g;x.fillRect(0,100,180,80);
  x.fillStyle='rgba(255,220,150,.55)';for(let k=0;k<7;k++)x.fillRect(100+((k*13)%30),108+k*8,40-k*4,2);
  x.fillStyle='#2f6b3f';x.beginPath();x.moveTo(0,118);x.quadraticCurveTo(40,78,82,112);x.quadraticCurveTo(110,128,0,140);x.fill();
  x.fillStyle='#1f4a2c';x.beginPath();x.moveTo(0,140);x.quadraticCurveTo(50,112,96,150);x.lineTo(96,180);x.lineTo(0,180);x.fill();
  x.fillStyle='#e8c39e';x.beginPath();x.arc(44,128,11,0,7);x.fill();x.fillStyle='#c0392b';x.beginPath();x.ellipse(44,160,16,20,0,0,7);x.fill();
  x.fillStyle='#3a2416';x.beginPath();x.arc(44,124,11,Math.PI,0);x.fill();return c};
 let fxDone=false;const thumbs=()=>{if(fxDone||!G||C.dead)return;fxDone=true;const off=document.createElement('canvas');off.width=off.height=132;const g=glFx(off);if(!g)return;const sc=fxScene();
  fxBox.querySelectorAll('.fxi canvas').forEach((cv2,i)=>{g.draw(sc,180,180,{e:i,s:FX_STR[i]??1,t:1.3,z:1,m:false});cv2.getContext('2d').drawImage(off,0,0)});g.kill()};
 C.ti=0;setTimeout(thumbs,60);

 /* --- UI state --- */
 const side=()=>{const T=[];const tb=(k,ic,l,on)=>`<button class="cst${on?' on':''}" data-t="${k}"><span>${ic}</span><b>${l}</b></button>`;
  if(C.mode==='story')T.push(tb('create','<em>Aa</em>','Oluştur'),tb('boom',CI.inf,'Döngü',C.tool==='boom'),tb('layout',CI.lay,'Yerleşim',C.tool==='layout'),tb('dual',DUAL_IC,DUAL_LBL(),C.tool==='dual'),tb('hands',CI.hands,'Eller Serbest',C.hands));
  if(C.mode==='post')T.push(tb('dual',DUAL_IC,DUAL_LBL(),C.tool==='dual'));
  if(C.mode==='reel')T.push(tb('music',I.note,C.mu?esc(C.mu.n):'Ses',!!C.mu),tb('dur',CI.dur,C.dur+' sn'),tb('hands',CI.hands,'Eller Serbest',C.hands));
  T.push(tb('arfx','✨','Yüz filtresi',!!C.arFx));T.push(tb('timer',CI.timer,C.timer?C.timer+' sn':'Zamanlayıcı',!!C.timer));
  const sd=$c('#cside');sd.innerHTML=T.join('');clearTimeout(C.mt);if(C.tool==='layout')sd.classList.add('mini');else{sd.classList.remove('mini');C.mt=setTimeout(()=>sd.classList.add('mini'),3500)}
  $c('#cmid').innerHTML=C.mode==='reel'?`<button class="cmus" data-t="music">${I.note}<span>${C.mu?esc(C.mu.n):'Ses ekle'}</span></button>`:C.mode==='post'&&S.draftCount?`<button class="cmus" data-t="drafts">${I.edit}<span>Taslaklar (${S.draftCount})</span></button>`:'';
  $c('#csub').innerHTML=C.tool==='layout'?Object.keys(LAYS).map(k=>`<button class="${C.lay?.g===k?'on':''}" data-lay="${k}" aria-label="Düzen ${k}">${layIc(k)}</button>`).join('')+(C.lay?.cells.length?`<button data-lay="undo" aria-label="Son hücreyi geri al">${CI.undo}</button>`:''):'';
  $c('#cfl').innerHTML=C.flash?CI.flash:CI.flashOff;w.classList.toggle('boom',C.tool==='boom');w.classList.toggle('hands',C.hands)};
 const layIc=k=>{const [c,r]=LAYS[k];let h='';for(let y=0;y<r;y++)for(let x=0;x<c;x++)h+=`<rect x="${3+x*18/c+1}" y="${3+y*18/r+1}" width="${18/c-2}" height="${18/r-2}" rx="1.5"/>`;return`<svg class="i" viewBox="0 0 24 24">${h}</svg>`};
 const setMode=m=>{C.mode=m;ls.set('kare-cam',m);if(m!=='story'){C.tool='';C.lay=null;drawLay()}C.max=m==='reel'?C.dur:60;
  const mt=$c('#cmt');mt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));requestAnimationFrame(centerMode);side()};
 const centerMode=()=>{const mt=$c('#cmt'),b=mt.querySelector(`[data-m="${C.mode}"]`);if(b)mt.style.transform=`translateX(${mt.parentElement.clientWidth/2-(b.offsetLeft+b.offsetWidth/2)}px)`};
 // rotation: landscape shows the "hold upright" cover; stop a running recording/countdown (shutter is hidden), re-measure everything on the way back
 let rsT;const onRs=()=>{if(C.dead)return;if(CAM_LAND?.matches){if(C.rec)recStop();C.cd?.cancel()}clearTimeout(rsT);rsT=setTimeout(()=>{if(C.dead)return;drawLay();centerMode();if(vid.paused&&C.vstream)vid.play().catch(()=>{});thumbs(true)},250)};
 addEventListener('resize',onRs);CAM_LAND?.addEventListener?.('change',onRs);
 const fxName=()=>{const n=$c('#cfxn');n.textContent=FX[C.fx];n.classList.remove('show');void n.offsetWidth;n.classList.add('show')};
 const ITEM=78;let fxT,fxR=-1;
 /* kaydırırken iki efekt arasında canlı geçiş: konuma göre A→B karışımı (yumuşatılmış) */
 fxBox.addEventListener('scroll',()=>{const f=Math.max(0,Math.min(FX.length-1,fxBox.scrollLeft/ITEM)),a=Math.floor(f),x=f-a;
  C.fxA=a;C.fxB=Math.min(FX.length-1,a+1);C.fxX=x*x*(3-2*x);const r=Math.round(f);if(r!==fxR){if(fxR>=0)haptic(6);fxR=r}
  fxSlider(false);clearTimeout(fxT);fxT=setTimeout(()=>{const i=Math.max(0,Math.min(FX.length-1,Math.round(fxBox.scrollLeft/ITEM)));C.fxA=i;C.fxB=i;C.fxX=0;if(i!==C.fx){C.fx=i;fxName()}fxSlider(true)},90)},{passive:true});
 /* efekt gücü: her efekt için ayrı hatırlanır */
 const fxS=$c('#cfxs'),fxSlider=show=>{if(!fxS)return;const on=show&&C.fx>0;fxS.classList.toggle('on',on);if(on){const r=fxS.querySelector('input'),v=Math.round(fxStr(C.fx)*100);r.value=v;r.style.setProperty('--v',v+'%')}};
 fxS?.querySelector('input').addEventListener('input',e=>{C.fs=C.fs||{};C.fs[C.fx]=e.target.value/100;e.target.style.setProperty('--v',e.target.value+'%');try{localStorage.setItem('kare-fxs',JSON.stringify(C.fs))}catch(_){}},{passive:true});

 /* --- layout --- */
 const drawLay=()=>{const r=view.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);lay.width=r.width*d;lay.height=r.height*d;const x=lay.getContext('2d');x.clearRect(0,0,lay.width,lay.height);if(!C.lay)return;
  const [cols,rows]=LAYS[C.lay.g],n=cols*rows,cw=lay.width/cols,ch=lay.height/rows;
  for(let i=0;i<n;i++){const cx=(i%cols)*cw,cy=Math.floor(i/cols)*ch;if(C.lay.cells[i])x.drawImage(C.lay.cells[i],cx,cy,cw,ch);else if(i!==C.lay.cells.length){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(cx,cy,cw,ch)}}
  x.strokeStyle='#fff';x.lineWidth=2*d;for(let c=1;c<cols;c++){x.beginPath();x.moveTo(c*cw,0);x.lineTo(c*cw,lay.height);x.stroke()}for(let rr=1;rr<rows;rr++){x.beginPath();x.moveTo(0,rr*ch);x.lineTo(lay.width,rr*ch);x.stroke()}
  const k=C.lay.cells.length;if(k<n){x.lineWidth=4*d;x.strokeRect((k%cols)*cw+2*d,Math.floor(k/cols)*ch+2*d,cw-4*d,ch-4*d)}};
 const layoutShot=async()=>{const [cols,rows]=LAYS[C.lay.g],n=cols*rows,k=C.lay.cells.length;const full=await photoCanvas();const cw=1080/cols,ch=1920/rows,o=document.createElement('canvas');o.width=cw;o.height=ch;o.getContext('2d').drawImage(full,(k%cols)*cw,Math.floor(k/cols)*ch,cw,ch,0,0,cw,ch);C.lay.cells.push(o);drawLay();side();
  if(C.lay.cells.length===n){const f=document.createElement('canvas');f.width=1080;f.height=1920;const x=f.getContext('2d');C.lay.cells.forEach((c,i)=>x.drawImage(c,(i%cols)*cw,Math.floor(i/cols)*ch));x.fillStyle='#fff';for(let c=1;c<cols;c++)x.fillRect(c*cw-3,0,6,1920);for(let r=1;r<rows;r++)x.fillRect(0,r*ch-3,1080,6);
   finish(new File([await toBlob(f)],'yerlesim.jpg',{type:'image/jpeg'}))}};

 /* --- capture --- */
 const photoCanvas=async()=>{if(C.flash){if(C.torch){await torch(true);await new Promise(r=>setTimeout(r,450))}else if(C.face==='user'){const f=$c('#cflash');f.classList.add('on');await new Promise(r=>setTimeout(r,320))}}
  const o=snap(1080,1920);$c('#cflash').classList.remove('on');if(C.flash&&C.torch)torch(false);const f=$c('#cflash');f.classList.add('shot');setTimeout(()=>f.classList.remove('shot'),180);return o};
 const flipTo=async f=>{if(C.face===f)return;C.face=f;C.z=1;await start();const t0=performance.now();while(!C.dead&&(vid.readyState<2||!vid.videoWidth)&&performance.now()-t0<3000)await new Promise(r=>setTimeout(r,60));await new Promise(r=>setTimeout(r,350))};
 /* iki kamera aynı anda: yalnızca destekleyen cihazlarda (bazı Android'ler); bir kez denenir, sonuç cihazda saklanır */
 /* Android uygulamasında yerli ekran: ön ve arka kamera gerçekten aynı anda (fotoğraf + video) */
 const nativeDual=async()=>{const CK=window.Capacitor?.Plugins?.CiftKamera;if(!CK)return;dualClose();stopV();busy(true,'');let r=null;
  try{r=await CK.ac({maxSn:Math.round(C.mode==='reel'?C.dur:60)});const f=await ckDosya(CK,r);if(C.dead)return;haptic?.(20);busy(false);finish(f)}
  catch(e){const m=String(e?.message||e||'');busy(false);C.tool='';side();if(!/iptal/i.test(m))toast(m&&m.length<90?m:'Çift kamera açılamadı');if(!C.dead)await start().catch(()=>{})}
  finally{if(r?.yol)CK.sil({yol:r.yol}).catch(()=>{})}};
 const dualClose=()=>{if(C.s2){C.s2.getTracks().forEach(t=>t.stop());C.s2=null}if(C.v2){C.v2.remove();C.v2=null}};
 const dualOpen=async()=>{if(C.v2)return true;const K='kare-dual-live';if(ls.get(K)==='0'||/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document)return false;let s2=null;
  try{if(C.face!=='environment'){C.face='environment';await start()}
   s2=await navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:'user'},width:{ideal:1280},height:{ideal:720}}});
   const v2=document.createElement('video');v2.className='cdual';v2.muted=true;v2.playsInline=true;v2.setAttribute('playsinline','');v2.srcObject=s2;view.append(v2);await v2.play().catch(()=>{});
   const t0=vid.currentTime;await new Promise(r=>setTimeout(r,900));
   const m=C.vstream?.getVideoTracks()[0],ok=!C.dead&&m&&m.readyState==='live'&&!m.muted&&s2.getVideoTracks()[0].readyState==='live'&&v2.videoWidth>0&&vid.videoWidth>0&&vid.currentTime>t0;
   if(ok&&C.tool==='dual'){C.s2=s2;C.v2=v2;ls.set(K,'1');return true}
   v2.remove();s2.getTracks().forEach(t=>t.stop());if(!ok)ls.set(K,'0');if(!C.dead)await start();return false}
  catch(e){s2?.getTracks().forEach(t=>t.stop());ls.set(K,'0');if(!C.dead)await start().catch(()=>{});return false}};
 const dualShot=async()=>{if(C.v2&&C.v2.videoWidth){busy(true,'');try{const a=await photoCanvas();const o=document.createElement('canvas');o.width=a.width;o.height=a.height;const x=o.getContext('2d');x.drawImage(a,0,0);dualInset(x,C.v2,o.width,o.height,true);const bl=await toBlob(o);if(!bl)throw new Error('blob');haptic?.(20);finish(new File([bl],'kare-cift-'+Date.now()+'.jpg',{type:'image/jpeg'}))}catch(e){console.warn(e);toast('Çift çekim yapılamadı')}finally{busy(false)}return}
  const f0=C.face;busy(true,'');try{const a=await photoCanvas();if(C.dead)return;
   const tip=$c('#ccount');tip.innerHTML=`<span style="font-size:30px">${f0==='user'?'Şimdi önün! 📸':'Şimdi sen! 😄'}</span>`;w.classList.add('cnt');
   await flipTo(f0==='user'?'environment':'user');if(C.dead)return;busy(false);await new Promise(r=>setTimeout(r,500));busy(true,'');const b=await photoCanvas();tip.textContent='';w.classList.remove('cnt');
   const o=f0==='user'?dualCompose(b,a):dualCompose(a,b),bl=await toBlob(o);flipTo(f0).catch(()=>{});if(!bl)throw new Error('blob');haptic?.(20);finish(new File([bl],'kare-cift-'+Date.now()+'.jpg',{type:'image/jpeg'}))}
  catch(e){console.warn(e);toast('Çift çekim yapılamadı');flipTo(f0).catch(()=>{})}finally{busy(false);const tip=$c('#ccount');if(tip&&tip.textContent.includes('Şimdi'))tip.textContent='';w.classList.remove('cnt')}};
 const photo=async()=>{busy(true);try{const c=await photoCanvas(),bl=await toBlob(c);if(!bl)throw new Error('blob');finish(new File([bl],'kare-'+Date.now()+'.jpg',{type:'image/jpeg'}))}finally{busy(false)}};
 const pickMime=()=>['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>window.MediaRecorder?.isTypeSupported?.(x))||'';
 const canRec=()=>!!(window.MediaRecorder&&cv.captureStream);
 const getMic=async()=>{if(C.astream||C.noMic)return;try{C.astream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){C.noMic=true;toast('Mikrofon izni yok, video sessiz kaydedilecek')}};
 const recStart=async()=>{if(C.rec||C.busy)return;if(C.arLoading)return toast('Yüz filtresi hazırlanıyor…');if(!canRec()){toast('Bu cihaz kamerayla video kaydını desteklemiyor, galeriden seçebilirsin');return}C.busy=true;await getMic();C.busy=false;if(C.dead){C.astream?.getTracks().forEach(t=>t.stop());C.astream=null;return}if(C.rec)return;if(C.wantStop){C.wantStop=false;return}
  if(RV){C.max=Math.min(C.max,RV.duration>1?RV.duration:C.max)}let recCanvas=null;const vs=(C.arFx||RV||C.v2)?(recCanvas=document.createElement('canvas'),recCanvas.width=cv.width,recCanvas.height=cv.height,recCanvas.captureStream(30)):cv.captureStream(30),ms=new MediaStream([...vs.getVideoTracks(),...(RV?rmxAudio(RV,C.astream):(C.astream?C.astream.getAudioTracks():[]))]),mt=pickMime();let r;try{r=new MediaRecorder(ms,mt?{mimeType:mt,videoBitsPerSecond:10e6}:{})}catch(e){try{r=new MediaRecorder(ms)}catch(e2){vs.getTracks().forEach(t=>t.stop());return toast('Video kaydı başlatılamadı')}}
  const chunks=[];r.ondataavailable=e=>e.data.size&&chunks.push(e.data);C.rec={r,chunks,t0:performance.now(),mt:r.mimeType||mt,recCanvas,videoStream:vs};r.onerror=()=>{if(C.rec?.r===r){C.rec=null;cancelAnimationFrame(C.recRAF);vs.getTracks().forEach(t=>t.stop());w.classList.remove('rec');toast('Video kaydında hata oluştu')}};try{r.start(250)}catch(e){C.rec=null;vs.getTracks().forEach(t=>t.stop());return toast('Video kaydı başlatılamadı')}if(recCanvas){const rx=recCanvas.getContext('2d');const composite=()=>{if(!C.rec)return;rx.clearRect(0,0,recCanvas.width,recCanvas.height);if(RV){rmxDraw(rx,RV,cv,arCanvas,recCanvas.width,recCanvas.height);C.recRAF=requestAnimationFrame(composite);return}rx.drawImage(cv,0,0,recCanvas.width,recCanvas.height);if(C.v2)dualInset(rx,C.v2,recCanvas.width,recCanvas.height,true);rx.drawImage(arCanvas,0,0,recCanvas.width,recCanvas.height);rx.drawImage(lay,0,0,recCanvas.width,recCanvas.height);C.recRAF=requestAnimationFrame(composite)};composite()}if(C.flash)torch(true);
  if(RV)rmxPlay(RV,()=>recStop());if(C.mode==='reel'&&C.mu&&!RV){const muUrl=C.mu.remote||URL.createObjectURL(C.mu.file);C.mua=new Audio(muUrl);if(!C.mu.remote)C.mua._u=muUrl;try{C.mua.currentTime=C.mu.start||0}catch(e){};C.mua.play().catch(()=>{})}
  w.classList.add('rec');haptic(15);const ring=$c('#cring'),L=2*Math.PI*38,lbl=$c('#crec span');ring.style.strokeDasharray=L;
  const tick=()=>{if(!C.rec)return;const s=(performance.now()-C.rec.t0)/1000;ring.style.strokeDashoffset=L*(1-Math.min(1,s/C.max));lbl.textContent=fmtT(s);if(s>=C.max)return recStop();C.rt=requestAnimationFrame(tick)};tick()};
 const recStop=()=>{const R=C.rec;if(!R){if(C.busy)C.wantStop=true;return}C.rec=null;if(RV)rmxPause(RV);cancelAnimationFrame(C.rt);cancelAnimationFrame(C.recRAF);w.classList.remove('rec');torch(false);if(C.mua){C.mua.pause();if(C.mua._u)URL.revokeObjectURL(C.mua._u);C.mua=null}C.z=1;
  const dur=(performance.now()-R.t0)/1000,release=()=>R.videoStream?.getTracks().forEach(t=>{try{t.stop()}catch(e){}});R.r.onstop=()=>{try{if(dur<.6){toast('Video için basılı tut');return}const type=(R.mt||'video/webm').split(';')[0],bl=new Blob(R.chunks,{type});if(bl.size<2000){toast('Video kaydedilemedi, tekrar dene ya da galeriden seç');return}finish(new File([bl],'kare-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm'),{type}))}finally{release()}};R.r.onerror=()=>{release();toast('Video kaydında hata oluştu')};try{R.r.requestData?.()}catch(e){}try{R.r.stop()}catch(e){release();toast('Video kaydı durdurulamadı')}};
 const busy=(on,t)=>{C.busy=on;const b=$c('#cbusy');b.classList.toggle('on',on);b.querySelector('span').textContent=t||''};
 const boomerang=async()=>{if(!canRec())return toast('Bu cihaz Döngü’ı desteklemiyor');busy(true,'');w.classList.add('rec');const fr=[],t0=performance.now(),W=540,H=960;
  await new Promise(res=>{const grab=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(cv,0,0,W,H);fr.push(c);if(performance.now()-t0<1000&&fr.length<40)requestAnimationFrame(grab);else res()};requestAnimationFrame(grab)});
  w.classList.remove('rec');busy(true,'Döngü hazırlanıyor…');const half=fr.filter((_,i)=>i%2===0),seq=[...half,...half.slice(1,-1).reverse()],all=[];for(let k=0;k<4;k++)all.push(...seq);
  const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d');x.drawImage(all[0],0,0);const mt=pickMime();const r=new MediaRecorder(out.captureStream(30),mt?{mimeType:mt,videoBitsPerSecond:8e6}:{});const ch=[];r.ondataavailable=e=>e.data.size&&ch.push(e.data);
  const done=new Promise(res=>r.onstop=res);r.start(200);let i=0;await new Promise(res=>{const iv=setInterval(()=>{x.drawImage(all[i],0,0);if(++i>=all.length){clearInterval(iv);setTimeout(res,120)}},1000/30)});r.stop();await done;r.stream.getTracks().forEach(t=>t.stop());busy(false);
  const type=(r.mimeType||mt||'video/webm').split(';')[0];finish(new File([new Blob(ch,{type})],'boomerang-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm'),{type}))};
 const countdown=n=>new Promise(res=>{const el=$c('#ccount');w.classList.add('cnt');C.cd={cancel:()=>{clearTimeout(C.cd?.t);C.cd=null;el.textContent='';w.classList.remove('cnt');res(false)}};const step=()=>{if(C.dead||!C.cd)return;if(n===0){C.cd=null;el.textContent='';w.classList.remove('cnt');return res(true)}el.innerHTML=`<span>${n}</span>`;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');haptic();n--;C.cd.t=setTimeout(step,1000)};step()});
 const shoot=async()=>{try{await shoot0()}catch(e){console.warn(e);busy(false);toast('Çekim yapılamadı, tekrar dene')}};
 const shoot0=async()=>{if(C.cd)return C.cd.cancel();if(C.busy)return;if(C.arLoading)return toast('Yüz filtresi hazırlanıyor…');if(C.rec)return recStop();if(vid.readyState<2)return toast('Kamera hazırlanıyor…');
  if(C.timer){const ok=await countdown(C.timer);if(!ok||C.dead)return}
  if(C.tool==='dual')return dualShot();if(C.tool==='boom')return boomerang();if(C.tool==='layout'&&C.lay)return layoutShot();if(C.hands)return recStart();photo()};

 /* --- finish / close --- */
 const shut=()=>{if(C.dead)return;C.dead=true;dualClose();if(RV)rmxDispose(RV);AR.dispose();cancelAnimationFrame(C.raf);cancelAnimationFrame(C.rt);clearInterval(C.ti);clearTimeout(C.mt);removeEventListener('resize',onRs);CAM_LAND?.removeEventListener?.('change',onRs);clearTimeout(C.cd?.t);C.cd=null;if(C.rec){const R=C.rec;C.rec=null;cancelAnimationFrame(C.recRAF);R.r.onstop=null;R.r.onerror=null;R.videoStream?.getTracks().forEach(t=>{try{t.stop()}catch(e){}});try{R.r.stop()}catch(e){}}stopV();C.astream?.getTracks().forEach(t=>t.stop());if(C.mua){C.mua.pause();if(C.mua._u)URL.revokeObjectURL(C.mua._u);C.mua=null}G?.kill();w.classList.add('out');setTimeout(()=>w.remove(),220);document.removeEventListener('visibilitychange',vis);if(!document.querySelector('.sheet:not(.out),.camwrap:not(.out)'))document.body.classList.remove('noscroll')};
 const thumbOfFile=async f=>{try{if(f.type.startsWith('image/')){const im=await fileImage(f),c=document.createElement('canvas');c.width=c.height=96;const k=Math.max(96/im.width,96/im.height);c.getContext('2d').drawImage(im,(96-im.width*k)/2,(96-im.height*k)/2,im.width*k,im.height*k);S.camThumb=c.toDataURL('image/jpeg',.7)}}catch(e){}};
 const route=(files,mode,mu)=>{try{if(typeof prepVideo==='function')files.forEach(f=>prepVideo(f))}catch(_){}const back=()=>openCamera(mode,opts);if(mode==='story')return addStory({file:files[0],back,ov:opts.ov?opts.ov.map(o=>({...o})):undefined});if(mode==='post')return newPost(files);return newReel(files[0],mu)};
 async function finish(file){if(C.dead)return;if(C.rmx)S.rmx={p:C.rmx.id,u:C.rmx.u,t:Date.now()};if(tooBig(file))return toast('Dosya çok büyük (en fazla 95 MB)');thumbOfFile(file);const m=C.mode,mu=C.mu;shut();route([file],m,mu)}
 const gallery=async()=>{const m=C.mode,mu=C.mu;const files=await pick(m==='post',m==='reel'?'video/*':'image/*,video/*');if(!files.length)return;if(files.some(f=>tooBig(f)))return toast('Dosya çok büyük (en fazla 95 MB)');thumbOfFile(files[0]);shut();route(m==='post'?files:[files[0]],m,mu)};
 const vis=()=>{if(document.hidden){if(C.rec)recStop();return}if(C.dead)return;const tr=C.vstream?.getVideoTracks()[0];if(!tr||tr.readyState==='ended'||tr.muted)return start();if(vid.paused)vid.play().catch(()=>{})};document.addEventListener('visibilitychange',vis);

 /* --- events --- */
 w.addEventListener('click',async e=>{const c=e.target.closest('[data-c]')?.dataset.c,t=e.target.closest('[data-t]')?.dataset.t,m=e.target.closest('[data-m]')?.dataset.m,fx=e.target.closest('[data-fx]'),ly=e.target.closest('[data-lay]')?.dataset.lay;
  if(C.rec&&c!=='x')return;
  if(c==='x')return shut();
  if(c==='flash'){C.flash=!C.flash;toast(C.flash?'Flaş açık':'Flaş kapalı');return side()}
  if(c==='flip'){if(C.v2){dualClose();C.tool='';side()}C.face=C.face==='user'?'environment':'user';ls.set('kare-face',C.face);C.z=1;w.classList.add('flipping');await start();setTimeout(()=>w.classList.remove('flipping'),250);return}
  if(c==='gal')return gallery();
  if(c==='retry')return start();
  if(m==='live'){shut();return liveStart()}if(m&&m!==C.mode)return setMode(m);
  if(fx){fxBox.scrollTo({left:+fx.dataset.fx*ITEM,behavior:'smooth'});return}
  if(ly){if(ly==='undo'){C.lay.cells.pop()}else C.lay={g:ly,cells:[]};drawLay();return side()}
  if(t==='arfx')return arFxSheet(C.arFx,async key=>{C.arFx=key;C.arLoading=!!key;if(key)toast('Yüz takibi hazırlanıyor…');if(!C.dead)side();try{await AR.set(key)}catch(e){C.arFx='';await AR.set('');if(!C.dead)side();throw e}finally{C.arLoading=false;if(!C.dead)side()}});
   if(t==='create'){const cols=CREATE_BG[Math.floor(Math.random()*CREATE_BG.length)];shut();return addStory({bg:`linear-gradient(160deg,${cols.join(',')})`,cols,text:true,back:()=>openCamera('story')})}
  if(t==='dual'){C.tool=C.tool==='dual'?'':'dual';C.lay=null;C.hands=false;drawLay();side();if(C.tool&&await ckVar())return nativeDual();if(C.tool){const live=await dualOpen();toast(live?'Çift kamera açık: dokun fotoğraf, basılı tut video':'Çift çekim açık: dokununca iki kamerayla art arda çekilecek 📸')}else dualClose();return}
  if(t!=='dual'&&t!=='timer'&&t!=='flash'&&C.v2&&['boom','layout','hands','create','music'].includes(t))dualClose();
  if(t==='boom'){C.tool=C.tool==='boom'?'':'boom';C.lay=null;C.hands=false;drawLay();return side()}
  if(t==='layout'){if(C.tool==='layout'){C.tool='';C.lay=null}else{C.tool='layout';C.lay={g:'4',cells:[]};C.hands=false}drawLay();return side()}
  if(t==='hands'){C.hands=!C.hands;if(C.hands&&C.tool){C.tool='';C.lay=null;drawLay()}toast(C.hands?'Eller serbest: kaydı başlatmak ve durdurmak için dokun':'Eller serbest kapalı');return side()}
  if(t==='timer'){C.timer=C.timer===0?3:C.timer===3?10:0;return side()}
  if(t==='dur'){const L=[15,30,60,90];C.dur=L[(L.indexOf(C.dur)+1)%L.length];C.max=C.dur;return side()}
  if(t==='drafts'){return draftsSheet(()=>shut())}
  if(t==='music'){const mm=await musicSheet();if(mm){C.mu=mm;side()}return}
  if(e.target.closest('.cside.mini'))$c('#cside').classList.remove('mini')});
 // shutter: tap = photo, hold = video, drag up while recording = zoom
 const sh=$c('#cshut');let hold=null,held=false,y0=0,z0=1;
 sh.addEventListener('pointerdown',e=>{if(C.cd){e.preventDefault();return}if(C.busy||vid.readyState<2)return;e.preventDefault();sh.setPointerCapture?.(e.pointerId);held=false;y0=e.clientY;z0=C.z;sh.classList.add('down');
  if(!C.rec&&!C.hands&&(!C.tool||C.tool==='dual')&&!C.timer)hold=setTimeout(()=>{if(C.tool==='dual'&&!C.v2&&DUAL_PHOTO_ONLY()){toast('iPhone tarayıcısı iki kamerayla aynı anda video çekemiyor; çift fotoğraf için dokun');return}held=true;recStart()},280)});
 sh.addEventListener('pointermove',e=>{if(C.rec&&held)C.z=Math.max(1,Math.min(5,z0+(y0-e.clientY)/70))});
 const up=()=>{sh.classList.remove('down');clearTimeout(hold);if(held){held=false;return recStop()}};
 sh.addEventListener('pointerup',e=>{const wasHeld=held;up();if(!wasHeld&&(!C.busy||C.cd))shoot()});sh.addEventListener('pointercancel',up);sh.addEventListener('contextmenu',e=>e.preventDefault());
 // preview gestures: pinch zoom, double-tap flip, swipe to change mode
 let tg=null,lastTap=0;
 view.addEventListener('touchstart',e=>{if(e.target.closest('.cbot,.cside,.ctop,.csub,.cperm'))return tg=null;if(e.touches.length===2){const [a,b]=e.touches;tg={pinch:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z:C.z}}else tg={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now(),mv:false}},{passive:true});
 view.addEventListener('touchmove',e=>{if(!tg)return;if(tg.pinch&&e.touches.length===2){const [a,b]=e.touches;C.z=Math.max(1,Math.min(5,tg.z*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/tg.pinch));return}if(!tg.pinch&&e.touches[0]){const dx=e.touches[0].clientX-tg.x,dy=e.touches[0].clientY-tg.y;if(Math.abs(dx)>12||Math.abs(dy)>12)tg.mv={dx,dy}}},{passive:true});
 view.addEventListener('touchend',e=>{if(!tg||tg.pinch||e.touches.length){if(!e.touches.length)tg=null;return}const g=tg;tg=null;if(C.rec)return;
  if(g.mv&&Math.abs(g.mv.dx)>60&&Math.abs(g.mv.dy)<60){const i=CAM_MODES.indexOf(C.mode)+(g.mv.dx<0?1:-1);if(CAM_MODES[i])setMode(CAM_MODES[i]);return}
  if(!g.mv&&Date.now()-g.t<260){if(Date.now()-lastTap<300){lastTap=0;w.querySelector('[data-c=flip]').click()}else lastTap=Date.now()}});
 view.addEventListener('dblclick',e=>{if(!e.target.closest('.cbot,.cside,.ctop,.csub'))w.querySelector('[data-c=flip]').click()});
 const strip=$c('#cmt').parentElement;let sx=null;strip.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});strip.addEventListener('touchend',e=>{if(sx===null||C.rec)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)<40)return;const i=CAM_MODES.indexOf(C.mode)+(dx<0?1:-1);if(CAM_MODES[i])setMode(CAM_MODES[i])},{passive:true});

 setMode(mode);drawLay();loop();if(mode==='post')syncDrafts().then(()=>{if(!C.dead&&C.mode==='post')side()});await start();if(!C.dead&&G)setTimeout(()=>thumbs(true),1500)}
