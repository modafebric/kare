window.KARE_MUSIC=async q=>[{url:'https://audio-ssl.itunes.apple.com/x.m4a',n:'Deneme Şarkı '+q,ar:'Sanatçı',cv:'',dur:30},{url:'https://audio-ssl.itunes.apple.com/y.m4a',n:'İkinci Şarkı',ar:'Başka',cv:'',dur:30}];
(()=>{
const db={},subs=new Set();let authCb=null,user={uid:'me',email:'demo@kare.app',emailVerified:true},seq=0;
const fire=()=>setTimeout(()=>subs.forEach(f=>f()),0);
const coll=p=>Object.entries(db).filter(([k])=>k.startsWith(p+'/')&&k.split('/').length===p.split('/').length+1).map(([k,v])=>({id:k.split('/').pop(),...JSON.parse(JSON.stringify(v))}));
const watch=(fn,cb)=>{const f=()=>cb(fn());subs.add(f);setTimeout(f,0);return()=>subs.delete(f)};
const id=()=>'id'+(++seq);
const uid=()=>user.uid;

const T=Date.now(),H=3600e3,BL={};
const blobOf=(p,type)=>{if(BL[p])return BL[p];try{const x=new XMLHttpRequest();x.open('GET',p,false);x.overrideMimeType('text/plain; charset=x-user-defined');x.send();const s=x.responseText,a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i)&255;return BL[p]=URL.createObjectURL(new Blob([a],{type}))}catch(e){return ''}};
const IMG=n=>blobOf('img/'+n+'.jpg','image/jpeg'),VID=n=>blobOf('vid/'+n+'.mp4','video/mp4');
const U=(id,h,n,av,bio,fol)=>{db['users/'+id]={h,n,av:av?IMG(av):'',bio,fol,ok:[],blk:[],priv:false,t:T-86400e3*30};db['handles/'+h]={uid:id}};
U('me','deniz.ay','Deniz Ay','','Kahve ☕ · Fotoğraf 📸',['elif','mert']);
U('elif','elif.yildiz','Elif Yıldız','','İstanbul · seyahat ✈️',['me','zeynep','mert']);
U('mert','mert.kaya','Mert Kaya','','Kahvaltı uzmanı 🍳',['me','elif']);
U('zeynep','zeynep.deniz','Zeynep Deniz','','Gün batımı avcısı 🌅',['elif','me']);
U('can','can.okur','Can Okur','','Kitap & konser 🎸',['elif','mert']);
const P=(id,u,img,cap,loc,ago,likes,cc,kind)=>{db['posts/'+id]={u,kind:kind||'post',media:[{url:img,type:kind==='reel'?'video':'image',w:1080,h:kind==='reel'?1920:1350}],cap,loc:loc||'',t:T-ago,pt:T-ago,rt:kind==='reel'?T-ago:0,pub:true,tags:(cap.match(/#[\wçğıöşüÇĞİÖŞÜ]+/g)||[]).map(x=>x.slice(1)),likes,cc}};
P('p1','elif',IMG('p1015'),'Bu manzara için 3 saat yürüdük 💙 #doğa','',40*60e3,['mert','zeynep','can'],12);
P('p2','mert',IMG('p1080'),'Pazar sabahı çilek keyfi 🍓','Kadıköy',3*H,['elif','can'],5);
P('p3','zeynep',IMG('p1067'),'Şehrin ışıkları 🌆 #günbatımı','',6*H,['elif','mert','can'],21);
P('p4','can',IMG('p1039'),'Şelale yürüyüşü bitti, bacaklar da bitti 😅','',9*H,['elif'],8);
P('p5','elif',IMG('p1025'),'Yeni arkadaşımızla tanışın: Pamuk 🐶','',26*H,['mert','zeynep'],17);
P('r1','zeynep',VID('sea'),'Bu renkler gerçek mi? 🌊 #4K','Fethiye',2*H,['elif','mert','can'],9,'reel');
P('r2','mert',VID('cafe'),'Kafede kahkaha molası ☕😂','Moda',5*H,['elif'],4,'reel');
db['stories/s1']={u:'elif',url:IMG('p225'),type:'image',t:T-30*60e3,day:'x',cf:false,aud:[]};
db['stories/s2']={u:'mert',url:IMG('p429'),type:'image',t:T-2*H,day:'x',cf:false,aud:[]};
db['stories/s3']={u:'zeynep',url:IMG('p1067'),type:'image',t:T-3*H,day:'x',cf:false,aud:[]};
db['users/elif'].note={x:'Kahve isteyen? ☕',t:T-600e3};
db['chats/elif_me']={m:['elif','me'],by:'elif',t:T-20*60e3,last:{x:'Fotoğraflar harika olmuş 😍',k:'t',from:'elif',t:T-20*60e3},seen:{me:T-20*60e3},acc:{elif:true,me:true}};
db['chats/elif_me/msgs/a1']={k:'t',x:'Selam! Yürüyüş fotoğraflarını gördün mü? 🏞️',from:'elif',t:T-60*60e3};
db['chats/elif_me/msgs/a2']={k:'t',x:'Gördüm, harika çıkmış!',from:'me',t:T-50*60e3};
db['chats/elif_me/msgs/a3']={k:'t',x:'Fotoğraflar harika olmuş 😍',from:'elif',t:T-20*60e3};
db['chats/mert_me']={m:['mert','me'],by:'mert',t:T-3*H,last:{x:'Yarın kahvaltı? 🍳',k:'t',from:'mert',t:T-3*H},seen:{me:T-3*H},acc:{mert:true,me:true}};
db['chats/mert_me/msgs/b1']={k:'t',x:'Yarın kahvaltı? 🍳',from:'mert',t:T-3*H};
db['users/me/notifs/n1']={k:'like',p:'p1',from:'zeynep',t:T-15*60e3};
db['users/me/notifs/n2']={k:'follow',from:'can',t:T-2*H};
window.__demoReply=(c,x,from)=>{db['chats/'+c+'/msgs/z'+Date.now()]={k:'t',x,from,t:Date.now()};Object.assign(db['chats/'+c],{t:Date.now(),last:{x,k:'t',from,t:Date.now()}});fire()};

window.__mock={get db(){return db},fire:()=>fire()};
window.KARE_MOCK={
 onAuth:cb=>{authCb=cb;setTimeout(()=>cb(user),0)},
 signUp:async(e,p)=>{user={uid:'me',email:e,emailVerified:false};authCb(user)},
 signIn:async()=>{},google:async()=>{},sendVerify:async()=>{},
 reload:async()=>{user.emailVerified=true;return user},reset:async()=>{},signOut:async()=>{user=null;authCb(null)},
 watchUsers:cb=>watch(()=>coll('users'),cb),
 handleTaken:async h=>!!db['handles/'+h],
 createProfile:async d=>{db['handles/'+d.h]={uid:uid()};db['users/'+uid()]=d;fire()},
 updateMe:async p=>{Object.assign(db['users/'+uid()],p);fire()},
 getCF:async()=>[],setCF:async()=>{},
 watchPosts:cb=>watch(()=>coll('posts').filter(p=>p.pt>0).sort((a,b)=>b.t-a.t),cb),
 morePosts:async after=>coll('posts').filter(p=>p.pt>0&&p.pt<after).sort((a,b)=>b.pt-a.pt).slice(0,30),
 tagPosts:async t=>coll('posts').filter(p=>p.pub&&(p.tags||[]).includes(t)),placePosts:async l=>coll('posts').filter(p=>p.pub&&p.loc===l),
 changeHandle:async(o,n)=>{db['handles/'+n]={uid:uid()};delete db['handles/'+o];db['users/'+uid()].h=n;fire()},deleteAccount:async()=>{},deleteAuth:async()=>{},
 vote:async(sid,o)=>{db['stories/'+sid+'/votes/'+uid()]={o}},votes:async sid=>coll('stories/'+sid+'/votes'),answer:async(sid,x)=>{db['stories/'+sid+'/answers/'+uid()]={x,t:Date.now()}},answers:async sid=>coll('stories/'+sid+'/answers'),
 renameGroup:async(c,n)=>{db['chats/'+c].name=n;fire()},chatFlag:async(c,k,v)=>{const x=db['chats/'+c];x[k]=x[k]||{};if(v===null)delete x[k][uid()];else x[k][uid()]=v;fire()},unsend:async(c,m)=>{delete db['chats/'+c+'/msgs/'+m];fire()},
 chatFlag2:async(c,k,v)=>{if(v===null)delete db['chats/'+c][k];else db['chats/'+c][k]=v;fire()},
 updateHighlight:async(id,p)=>{Object.assign(db['highlights/'+id],p);fire()},
 viewOnce:async(c,m)=>{const x=db['chats/'+c+'/msgs/'+m];x.vw={...(x.vw||{}),[uid()]:((x.vw||{})[uid()]||0)+1};fire()},stripMsg:async(c,m)=>{db['chats/'+c+'/msgs/'+m].url='';fire()},
 coPosts:async u=>coll('posts').filter(p=>p.co===u&&p.coOk&&p.pub),
 editMsg:async(c,m,x)=>{Object.assign(db['chats/'+c+'/msgs/'+m],{x,ed:Date.now()});fire()},setSavedCol:async(p,c)=>{db['users/'+uid()+'/saved/'+p]={...(db['users/'+uid()+'/saved/'+p]||{}),c};fire()},
 watchUserPosts:(u,cb)=>watch(()=>coll('posts').filter(p=>p.u===u),cb),
 updatePost:async(i,p)=>{Object.assign(db['posts/'+i],p);fire()},batchPosts:async it=>{it.forEach(([i,p])=>Object.assign(db['posts/'+i],p));fire()},
 report:async d=>{window.__rep=d},addView:async sid=>{db['stories/'+sid+'/views/'+uid()]={t:Date.now()}},views:async sid=>coll('stories/'+sid+'/views').concat([{id:'other',t:Date.now()}]),
 newGroup:async(m,name)=>{const i=id();db['chats/'+i]={m,g:true,adm:uid(),name,t:Date.now(),last:{x:'Grup oluşturuldu',k:'sys',from:uid(),t:Date.now()},seen:{}};fire();return i},setMembers:async(c,m)=>{db['chats/'+c].m=m;fire()},typing:async c=>{},pollVote:async(c,m,i)=>{const x=db['chats/'+c+'/msgs/'+m];x.pv=x.pv||{};if(i==null)delete x.pv[uid()];else x.pv[uid()]=i;fire()},react:async(c,m,e)=>{const x=db['chats/'+c+'/msgs/'+m];x.re=x.re||{};if(e)x.re[uid()]=e;else delete x.re[uid()];fire()},
 watchReels:cb=>watch(()=>coll('posts').filter(p=>p.rt>0),cb),
 userPosts:async u=>coll('posts').filter(p=>p.u===u),
 getPost:async i=>db['posts/'+i]?{id:i,...db['posts/'+i]}:null,
 createPost:async d=>{const i=id();db['posts/'+i]={...d,u:uid(),likes:[],cc:0};fire();return i},
 deletePost:async i=>{delete db['posts/'+i];fire()},
 like:async(i,y)=>{const p=db['posts/'+i];p.likes=y?[...new Set([...p.likes,uid()])]:p.likes.filter(x=>x!==uid());fire()},
 watchComments:(pid,cb)=>watch(()=>coll('posts/'+pid+'/comments').sort((a,b)=>a.t-b.t),cb),
 addComment:async(pid,c)=>{db['posts/'+pid+'/comments/'+id()]={...c,u:uid(),likes:[]};db['posts/'+pid].cc++;fire()},
 delComment:async(pid,cid)=>{delete db['posts/'+pid+'/comments/'+cid];db['posts/'+pid].cc--;fire()},
 likeComment:async(pid,cid,y)=>{const c=db['posts/'+pid+'/comments/'+cid];c.likes=y?[uid()]:[];fire()},
 watchSaved:cb=>watch(()=>coll('users/'+uid()+'/saved'),cb),
 setSaved:async(pid,y)=>{y?db['users/'+uid()+'/saved/'+pid]={t:1}:delete db['users/'+uid()+'/saved/'+pid];fire()},
 watchNotifs:cb=>watch(()=>coll('users/'+uid()+'/notifs'),cb),
 notify:async(to,d)=>{db['users/'+to+'/notifs/'+id()]={...d,from:uid(),t:Date.now()};fire()},
 watchStories:(days,cb)=>watch(()=>coll('stories'),cb),
 addStory:async d=>{const i=id();db['stories/'+i]={...d,u:uid()};fire();return{id:i}},
 delStory:async i=>{delete db['stories/'+i];fire()},
 highlights:async u=>coll('highlights').filter(h=>h.u===u),
 addHighlight:async d=>{db['highlights/'+id()]={...d,u:uid()};fire()},
 delHighlight:async()=>{},
 watchChats:cb=>watch(()=>coll('chats').filter(c=>c.m.includes(uid())),cb),
 watchMsgs:(cid,cb)=>watch(()=>coll('chats/'+cid+'/msgs').sort((a,b)=>a.t-b.t),cb),
 sendMsg:async(cid,m,msg,extra={})=>{db['chats/'+cid]={...(db['chats/'+cid]||{}),...extra,acc:{...((db['chats/'+cid]||{}).acc||{}),[uid()]:true},m,t:msg.t,last:{x:msg.x,k:msg.k,from:uid(),t:msg.t},seen:{[uid()]:msg.t}};db['chats/'+cid+'/msgs/'+id()]={...msg,from:uid()};fire()},
 seen:async()=>{},
 upload:async(f,onp)=>{window.__up=(window.__up||0)+1;onp&&onp(.5);return{url:URL.createObjectURL(f),type:f.type.startsWith('video')?'video':'image',dur:3}}
};
window.__db=db;

})();


(()=>{const t=setInterval(()=>{const m=window.KARE_MOCK,M=window.__mock;if(!m||!M)return;clearInterval(t);const db=()=>M.db;
 const users=()=>Object.entries(db()).filter(([k])=>/^users\/[^/]+$/.test(k)).map(([k,v])=>({id:k.slice(6),...JSON.parse(JSON.stringify(v))}));
 window.__reads=0;const cnt=l=>{window.__reads+=Math.max(1,l.length);return l};
 const subs=new Set();const _fire=M.fire;
 Object.assign(m,{
  watchUser:(id,cb)=>{let last='';const f=()=>{const u=db()['users/'+id];const j=JSON.stringify(u||null);if(j!==last){last=j;window.__reads++;cb(u?{id,...JSON.parse(j)}:null)}};const iv=setInterval(f,50);setTimeout(f,0);return()=>clearInterval(iv)},
  getUsers:async ids=>cnt(users().filter(u=>ids.includes(u.id))),
  followersOf:async id=>cnt(users().filter(u=>(u.fol||[]).includes(id))),
  searchUsers:async p=>cnt(users().filter(u=>(u.h||'').startsWith(p)).slice(0,25)),
  recentUsers:async n=>cnt(users().sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,n)),
  uidByHandle:async h=>{window.__reads++;return db()['handles/'+h]?.uid||users().find(u=>u.h===h)?.id||null}})},1)})();
