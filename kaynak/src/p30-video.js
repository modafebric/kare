/* ---------- Telefonda video sığdırma ----------
   mediabunny (lib/, açık kaynak, MPL-2.0) + WebCodecs: video telefonun kendi video çipinde 720p H.264'e çevrilir.
   Gerçek zamandan çok daha hızlıdır; yükleme de küçülen dosya sayesinde kısalır.
   Desteklemeyen telefonda ya da herhangi bir hatada video olduğu gibi yüklenir (Cloudinary işler). */
let MB_P=null;
const mbLoad=()=>MB_P||(MB_P=import(new URL('lib/mediabunny.mjs',document.baseURI).href).catch(e=>{MB_P=null;throw e}));
const fastVideoOk=()=>typeof VideoEncoder!=='undefined'&&typeof VideoDecoder!=='undefined'&&typeof VideoFrame!=='undefined';
/* Kalite önceliği (Burak'ın isteği): video olduğu çözünürlükte yüklenir — 1080p 1080p, 4K 4K kalır.
   Yalnızca yükleme sınırını (Cloudinary ücretsiz planda 100 MB) aşan videolar, çözünürlüğü korunarak bit hızı düşürülüp sığdırılır;
   bit hızı bütçesi çok düşükse (uzun 4K) 1080p'ye inilir. */
const VID_LIMIT=95e6,VID_BUDGET=88e6;
const tooBig=f=>!!f&&(String(f.type||'').startsWith('video/')&&fastVideoOk()?f.size>6e8:f.size>VID_LIMIT);
async function fastVideoRun(file,onp){
 if(!file||!String(file.type||'').startsWith('video/')||file.preprocessed||!fastVideoOk())return file;
 if(file.size<=VID_LIMIT)return file; // sınırın altında: hiç dokunma, orijinal kalite
 const t0=performance.now();let conv=null,timer=null;
 try{const M=await mbLoad();
  if(!(await M.canEncodeVideo('avc')))return file;
  const input=new M.Input({source:new M.BlobSource(file),formats:M.ALL_FORMATS});
  const vt=await input.getPrimaryVideoTrack();if(!vt)return file;
  const w0=vt.displayWidth,h0=vt.displayHeight;if(!w0||!h0)return file;
  const dur=Math.max(1,await input.computeDuration().catch(()=>0)||file.size*8/20e6);
  const budget=Math.floor(VID_BUDGET*8/dur)-192000; // ses payı
  let k=Math.min(1,3840/Math.max(w0,h0));
  const need=Math.max(w0,h0)*k>=2560?9e6:Math.max(w0,h0)*k>=1600?4e6:2e6; // bu çözünürlük için makul en düşük bit hızı
  if(budget<need)k=Math.min(k,1920/Math.max(w0,h0)); // uzun 4K: 1080p'ye in
  if(budget<1.5e6)k=Math.min(k,1280/Math.max(w0,h0));
  const ev=x=>Math.max(2,Math.round(x/2)*2),W=ev(w0*k),H=ev(h0*k),px=W*H;
  const ideal=px>=6e6?20e6:px>=1.8e6?10e6:px>=8e5?5e6:2.5e6;
  const bitrate=Math.max(1e6,Math.min(ideal,budget));
  const output=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()});
  conv=await M.Conversion.init({input,output,video:{width:W,height:H,fit:'fill',codec:'avc',bitrate,forceTranscode:true}});
  if(!conv.isValid)return file;
  conv.onProgress=p=>{try{onp&&onp(Math.max(0,Math.min(1,p)))}catch(_){}};
  timer=setTimeout(()=>{try{conv.cancel()}catch(_){}},600000);
  await conv.execute();
  const buf=output.target.buffer;
  if(!buf||buf.byteLength<2000||buf.byteLength>=file.size)return file;
  const out=new File([buf],(String(file.name||'video').replace(/\.[^.]+$/,''))+'.mp4',{type:'video/mp4'});out.preprocessed=true;
  console.info('KARE video:',W+'x'+H,Math.round(bitrate/1e5)/10+'Mbps,',Math.round(file.size/1e6)+'MB →',Math.round(out.size/1e6)+'MB,',Math.round(performance.now()-t0)+'ms');
  return out}
 catch(e){console.warn('KARE video sığdırma başarısız:',e);try{window.Sentry?.captureException(e,{tags:{alan:'video-sigdirma'}})}catch(_){}return file}
 finally{clearTimeout(timer)}}
/* Arka planda başlat: video seçildiği anda küçültme başlar, kullanıcı açıklama yazarken biter.
   Yükleme anında hazırsa hiç beklenmez; hâlâ sürüyorsa kaldığı yerden ilerleme gösterilir. Videolar sırayla işlenir. */
const FV=new WeakMap();let FVQ=Promise.resolve();
const fvWorth=f=>f&&String(f.type||'').startsWith('video/')&&!f.preprocessed&&fastVideoOk()&&f.size>VID_LIMIT;
function prepVideo(f){if(!fvWorth(f))return null;let st=FV.get(f);if(st)return st.pr;st={p:0,subs:new Set()};
 st.pr=FVQ=FVQ.catch(()=>{}).then(()=>fastVideoRun(f,p=>{st.p=p;st.subs.forEach(fn=>{try{fn(p)}catch(_){}})}));FV.set(f,st);mbLoad().catch(()=>{});return st.pr}
async function fastVideo(f,onp){if(!fvWorth(f))return f;prepVideo(f);const st=FV.get(f);if(!st)return f;if(onp){onp(st.p);st.subs.add(onp)}try{return await st.pr}finally{if(onp)st.subs.delete(onp)}}
/* gönderi fotoğrafı: kırpılan alanın gerçek çözünürlüğünde (4K'ya kadar), 24 MP ve 9,5 MB sınırında */
function photoOutW(im,ar,cs){try{const r=cropRect(im.naturalWidth||im.width,im.naturalHeight||im.height,ar,cs);return Math.max(1080,Math.min(Math.round(r[2]),4096,Math.floor(Math.sqrt(IMG_MAX_PX*ar))))}catch(e){return 1080}}
async function jpegFit(c){for(const q of [.93,.88,.82,.75]){const b=await canvasBlob(c,'image/jpeg',q);if(b.size<=IMG_MAX_B||q===.75)return b}}
