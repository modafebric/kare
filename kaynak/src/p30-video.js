/* ---------- Telefonda hızlı video küçültme ----------
   mediabunny (lib/, açık kaynak, MPL-2.0) + WebCodecs: video telefonun kendi video çipinde 720p H.264'e çevrilir.
   Gerçek zamandan çok daha hızlıdır; yükleme de küçülen dosya sayesinde kısalır.
   Desteklemeyen telefonda ya da herhangi bir hatada video olduğu gibi yüklenir (Cloudinary işler). */
let MB_P=null;
const mbLoad=()=>MB_P||(MB_P=import(new URL('lib/mediabunny.mjs',document.baseURI).href).catch(e=>{MB_P=null;throw e}));
const fastVideoOk=()=>typeof VideoEncoder!=='undefined'&&typeof VideoDecoder!=='undefined'&&typeof VideoFrame!=='undefined';
async function fastVideoRun(file,onp){
 if(!file||!String(file.type||'').startsWith('video/')||file.preprocessed||!fastVideoOk())return file;
 if(file.size<5e6&&/mp4/i.test(file.type))return file; // zaten küçük ve uyumlu
 const t0=performance.now();let conv=null,timer=null;
 try{const M=await mbLoad();
  if(!(await M.canEncodeVideo('avc')))return file;
  const input=new M.Input({source:new M.BlobSource(file),formats:M.ALL_FORMATS});
  const vt=await input.getPrimaryVideoTrack();if(!vt)return file;
  const w0=vt.displayWidth,h0=vt.displayHeight;if(!w0||!h0)return file;
  const k=Math.min(1,1280/Math.max(w0,h0)),ev=x=>Math.max(2,Math.round(x/2)*2);
  const output=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()});
  conv=await M.Conversion.init({input,output,video:{width:ev(w0*k),height:ev(h0*k),fit:'fill',codec:'avc',bitrate:2_500_000,forceTranscode:true}});
  if(!conv.isValid)return file;
  conv.onProgress=p=>{try{onp&&onp(Math.max(0,Math.min(1,p)))}catch(_){}};
  timer=setTimeout(()=>{try{conv.cancel()}catch(_){}},180000);
  await conv.execute();
  const buf=output.target.buffer;
  if(!buf||buf.byteLength<2000||buf.byteLength>=file.size*.95)return file;
  const out=new File([buf],(String(file.name||'video').replace(/\.[^.]+$/,''))+'.mp4',{type:'video/mp4'});out.preprocessed=true;
  console.info('KARE video:',Math.round(file.size/1e6*10)/10+'MB →',Math.round(out.size/1e6*10)/10+'MB,',Math.round(performance.now()-t0)+'ms');
  return out}
 catch(e){console.warn('KARE video küçültme atlandı:',e);try{window.Sentry?.captureException(e,{tags:{alan:'video-kucultme'}})}catch(_){}return file}
 finally{clearTimeout(timer)}}
/* Arka planda başlat: video seçildiği anda küçültme başlar, kullanıcı açıklama yazarken biter.
   Yükleme anında hazırsa hiç beklenmez; hâlâ sürüyorsa kaldığı yerden ilerleme gösterilir. Videolar sırayla işlenir. */
const FV=new WeakMap();let FVQ=Promise.resolve();
const fvWorth=f=>f&&String(f.type||'').startsWith('video/')&&!f.preprocessed&&fastVideoOk()&&!(f.size<5e6&&/mp4/i.test(f.type));
function prepVideo(f){if(!fvWorth(f))return null;let st=FV.get(f);if(st)return st.pr;st={p:0,subs:new Set()};
 st.pr=FVQ=FVQ.catch(()=>{}).then(()=>fastVideoRun(f,p=>{st.p=p;st.subs.forEach(fn=>{try{fn(p)}catch(_){}})}));FV.set(f,st);mbLoad().catch(()=>{});return st.pr}
async function fastVideo(f,onp){if(!fvWorth(f))return f;prepVideo(f);const st=FV.get(f);if(!st)return f;if(onp){onp(st.p);st.subs.add(onp)}try{return await st.pr}finally{if(onp)st.subs.delete(onp)}}
