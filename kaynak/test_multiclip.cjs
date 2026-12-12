/* KARE çok klipli Reels — regresyon ve kaynak yaşam döngüsü testleri.
   Çalıştırma: python3 kaynak/build.py .. && node kaynak/test_multiclip.cjs
   Tarayıcı API'leri küçük sahtelerle taklit edilir; gerçek cihaz testi yerine geçmez. */
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const bundle=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const names=['mcFmt','mcIsVideo','mcLoadClip','mcReleaseClip','mcTotal','mcSeek','mcFit','mcMime','mcDrawText'];
const snippets=[];
for(const name of names){
 const re=new RegExp('(?:function|async function) '+name+'\\([\\s\\S]*?(?=\\nfunction |\\nasync function |\\nconst |\\n/\\*|$)');
 const match=bundle.match(re);
 assert.ok(match,'Derlenmiş app.js içinde '+name+' bulunamadı');
 snippets.push(match[0]);
}
const revoked=[],created=[],elements=[];
class FakeVideo{
 constructor(){this.currentTime=0;this.duration=0;this.videoWidth=640;this.videoHeight=360;this.listeners={};this.paused=false;this.playbackRate=1;this.muted=false;this.src='';this.removed=false}
 addEventListener(name,fn,opts){(this.listeners[name]??=[]).push({fn,once:!!opts?.once})}
 removeEventListener(name,fn){this.listeners[name]=(this.listeners[name]||[]).filter(x=>x.fn!==fn)}
 fire(name){for(const x of [...(this.listeners[name]||[])]){x.fn({type:name});if(x.once)this.removeEventListener(name,x.fn)}}
 pause(){this.paused=true}
 setAttribute(){}
 removeAttribute(name){if(name==='src')this.src='';this.removed=true}
 load(){this.loaded=true}
}
class ThrowVideo extends FakeVideo{get currentTime(){return 0}set currentTime(_){throw new Error('seek denied')}}
class FakeImage{
 constructor(){this.naturalWidth=800;this.naturalHeight=600;this._src='';this.onload=null;this.onerror=null}
 set src(v){this._src=v;if(v)queueMicrotask(()=>this.onload?.())}
 get src(){return this._src}
}
const nativeSetTimeout=setTimeout;
const context={
 window:{MediaRecorder:{isTypeSupported:type=>type==='video/mp4;codecs=avc1.42E01E'||type==='video/mp4'}},
 URL:{createObjectURL:file=>{const u='blob:test-'+(created.length+1);created.push({u,file});return u},revokeObjectURL:u=>revoked.push(u)},
 document:{createElement:tag=>{assert.equal(tag,'video');const el=new FakeVideo();elements.push(el);return el}},
 Image:FakeImage,
 setTimeout:(fn,ms,...args)=>nativeSetTimeout(fn,ms===15000?15:ms,...args),
 clearTimeout,Math,Number,String,isFinite
};
vm.createContext(context);
vm.runInContext(snippets.join('\n')+'\nthis.api={mcFmt,mcIsVideo,mcLoadClip,mcReleaseClip,mcTotal,mcSeek,mcFit,mcMime,mcDrawText}',context);
(async()=>{
 const a=context.api;
 assert.equal(a.mcFmt(65.25),'1:05.3','dakika/saniye biçimi doğru olmalı');
 assert.equal(a.mcIsVideo({type:'video/quicktime',name:'clip'}),true,'video MIME türü tanınmalı');
 assert.equal(a.mcIsVideo({type:'',name:'clip.MOV'}),true,'MIME eksik olsa da video uzantısı tanınmalı');
 assert.equal(a.mcIsVideo({type:'image/jpeg',name:'photo.jpg'}),false,'fotoğraf video sayılmamalı');

 const videoLoad=a.mcLoadClip({type:'video/mp4',name:'ok.mp4'});
 const sourceVideo=elements.at(-1);sourceVideo.duration=12;sourceVideo.fire('loadedmetadata');
 const loaded=await videoLoad;
 assert.equal(loaded.isV,true,'video klip olarak sınıflandırılmalı');
 assert.equal(loaded.e,12,'varsayılan bitiş video süresini aşmamalı');
 assert.equal(loaded.asset,sourceVideo,'video öğesi klibe bağlanmalı');

 const failedLoad=a.mcLoadClip({type:'video/mp4',name:'bad.mp4'});
 const failedVideo=elements.at(-1);failedVideo.fire('error');
 await assert.rejects(failedLoad,/Video açılamadı/,'bozuk video açık hata vermeli');
 assert.equal(failedVideo.removed,true,'hatalı video öğesinin src temizlenmeli');
 assert.ok(revoked.includes(created.at(-1).u),'hatalı video object URL serbest bırakılmalı');

 const timeoutLoad=a.mcLoadClip({type:'video/mp4',name:'timeout.mp4'});
 await assert.rejects(timeoutLoad,/Dosya zamanında açılamadı/,'metadata gelmezse yükleme zaman aşımına uğramalı');
 assert.ok(revoked.includes(created.at(-1).u),'zaman aşımında object URL serbest bırakılmalı');

 const imageLoad=await a.mcLoadClip({type:'image/jpeg',name:'photo.jpg'});
 assert.equal(imageLoad.isV,false,'fotoğraf klip olarak sınıflandırılmalı');
 assert.equal(imageLoad.asset.naturalWidth,800,'fotoğraf varlığı yüklenmeli');

 const seekVideo=new FakeVideo();
 const seek=a.mcSeek(seekVideo,3,100);
 seekVideo.currentTime=3;seekVideo.fire('seeked');
 assert.equal(await seek,true,'seeked olayı başarılı arama döndürmeli');
 assert.equal(await a.mcSeek(new FakeVideo(),2,10),false,'seek timeout başarısız dönmeli');
 const errored=new FakeVideo(),errorSeek=a.mcSeek(errored,4,100);errored.fire('error');
 assert.equal(await errorSeek,false,'medya hatası başarısız arama döndürmeli');
 assert.equal(await a.mcSeek(new ThrowVideo(),4,100),false,'currentTime atama hatası güvenli başarısız dönmeli');

 assert.equal(a.mcMime(),'video/mp4;codecs=avc1.42E01E','tercih edilen destekli MP4 codec seçilmeli');
 context.window.MediaRecorder={isTypeSupported:type=>type==='video/webm;codecs=vp9'};
 assert.equal(a.mcMime(),'video/webm;codecs=vp9','MP4 yoksa destekli WebM seçilmeli');
 context.window.MediaRecorder={};
 assert.equal(a.mcMime(),'','desteklenmeyen MIME zorla seçilmemeli');

 assert.equal(a.mcTotal([{s:0,e:4,isV:true,speed:2},{s:0,e:3,isV:false}]),5,'hız ayarı toplam oynatma süresine yansıtılmalı');
 assert.equal(a.mcTotal([{s:0,e:4,isV:true,speed:.1},{s:1,e:4,isV:true,speed:4}]),9.5,'oynatma hızı 0.5x–2x aralığında sınırlandırılmalı');

 const drawCalls=[],fakeCtx={drawImage:(...args)=>drawCalls.push(args)};
 const source={videoWidth:100,videoHeight:200};
 a.mcFit(fakeCtx,source,200,200);
 assert.equal(drawCalls.length,1,'geçerli kaynak canvas üzerine çizilmeli');
 assert.deepEqual(drawCalls[0],[source,0,-100,200,400],'kaynak oranı bozulmadan merkezden kırpılmalı');
 a.mcFit(fakeCtx,{videoWidth:0,videoHeight:0},200,200);
 assert.equal(drawCalls.length,1,'boyutu olmayan kaynak çizilmemeli');

 const textCalls=[],textCtx={save(){},restore(){},strokeText:(...x)=>textCalls.push(x),fillText(){}};
 a.mcDrawText(textCtx,'bir\niki\nüç\ndört',720,1280,'center');
 assert.equal(textCalls.length,3,'ekran yazısı en fazla üç satır olmalı');
 assert.ok(textCalls.every(x=>x[0].length<=70),'her satır 70 karakterle sınırlandırılmalı');

 const before=revoked.length;
 a.mcReleaseClip(loaded);
 assert.equal(loaded.asset,null,'video varlık referansı temizlenmeli');
 assert.equal(loaded.url,'','video object URL referansı temizlenmeli');
 assert.equal(sourceVideo.loaded,true,'video öğesi unload edilmeli');
 a.mcReleaseClip(loaded);
 assert.equal(revoked.length,before+1,'tekrarlı cleanup URLyi ikinci kez revoke etmemeli');
 const imageUrl=imageLoad.url;a.mcReleaseClip(imageLoad);
 assert.ok(revoked.includes(imageUrl),'fotoğraf object URL serbest bırakılmalı');

 console.log('PASS biçimlendirme ve medya türü sınıflandırması');
 console.log('PASS video metadata, bozuk medya, zaman aşımı ve object URL temizliği');
 console.log('PASS fotoğraf yükleme ve kaynak temizliği');
 console.log('PASS seek başarı, timeout, medya hatası ve setter hatası');
 console.log('PASS MP4/WebM MIME önceliği ve güvenli fallback');
 console.log('PASS klip süresi ve oynatma hızı sınırları');
 console.log('PASS canvas oran koruma ve metin satır sınırları');
 console.log('PASS idempotent medya cleanup');
 console.log('TÜM ÇOK KLİPLİ REGRESYON TESTLERİ BAŞARILI');
})().catch(error=>{console.error(error);process.exitCode=1});
