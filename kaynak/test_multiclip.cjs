/* Çok klipli Reels yardımcı fonksiyonları için tarayıcıdan bağımsız regresyon testleri.
   Derleme tamamlandıktan sonra node kaynak/test_multiclip.cjs ile çalıştırılır. */
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const bundle=fs.readFileSync(require('node:path').join(__dirname,'..','app.js'),'utf8');
const names=['mcSeek','mcMime','mcTotal','mcReleaseClip'];
const snippets=[];
for(const name of names){
 const re=new RegExp('(?:function|async function) '+name+'\\([\\s\\S]*?(?=\\nfunction |\\nasync function |\\nconst |\\n/\\*|$)');
 const match=bundle.match(re);
 assert.ok(match,'Derlenmiş app.js içinde '+name+' bulunamadı');
 snippets.push(match[0]);
}
class FakeVideo{
 constructor(){this.currentTime=0;this.listeners={};this.paused=false;this.playbackRate=1;this.muted=false;this.src=''}
 addEventListener(name,fn){(this.listeners[name]??=[]).push(fn)}
 removeEventListener(name,fn){this.listeners[name]=(this.listeners[name]||[]).filter(x=>x!==fn)}
 fire(name){for(const fn of [...(this.listeners[name]||[])])fn({type:name})}
 pause(){this.paused=true}
 removeAttribute(){this.src=''}
 load(){this.loaded=true}
}
const revoked=[];
const context={
 window:{MediaRecorder:{isTypeSupported:type=>type==='video/mp4'}},
 URL:{revokeObjectURL:url=>revoked.push(url)},
 setTimeout,clearTimeout,Math
};
vm.createContext(context);
vm.runInContext(snippets.join('\\n')+'\\nthis.api={mcSeek,mcMime,mcTotal,mcReleaseClip}',context);
(async()=>{
 const video=new FakeVideo();
 const seek= context.api.mcSeek(video,3,100);
 video.currentTime=3;video.fire('seeked');
 assert.equal(await seek,true,'seeked olayı başarılı arama döndürmeli');
 assert.equal(await context.api.mcSeek(new FakeVideo(),2,10),false,'seek timeout başarısız dönmeli');
 const errored=new FakeVideo(),errorSeek=context.api.mcSeek(errored,4,100);
 errored.fire('error');
 assert.equal(await errorSeek,false,'medya hatası başarısız arama döndürmeli');
 assert.equal(context.api.mcMime(),'video/mp4','desteklenen MP4 MIME türü seçilmeli');
 context.window.MediaRecorder={};
 assert.equal(context.api.mcMime(),'','desteklenmeyen MIME zorla seçilmemeli');
 assert.equal(context.api.mcTotal([{s:0,e:4,isV:true,speed:2},{s:0,e:3,isV:false}]),5,'hız ayarı toplam oynatma süresine yansıtılmalı');
 const asset=new FakeVideo(),clip={isV:true,asset,url:'blob:test'};
 context.api.mcReleaseClip(clip);
 assert.deepEqual(revoked,['blob:test'],'object URL serbest bırakılmalı');
 assert.equal(clip.asset,null,'medya öğesi referansı bırakılmalı');
 assert.equal(clip.url,'','klip URL referansı temizlenmeli');
 console.log('PASS mcSeek: başarı, timeout ve medya hatası');
 console.log('PASS mcMime: desteklenen biçim ve güvenli fallback');
 console.log('PASS mcTotal: hızlandırılmış klip süresi');
 console.log('PASS mcReleaseClip: medya öğesi ve object URL temizliği');
})().catch(error=>{console.error(error);process.exitCode=1});
