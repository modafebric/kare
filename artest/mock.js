window.KARE_MUSIC=async q=>[{url:'https://audio-ssl.itunes.apple.com/x.m4a',n:'Deneme Şarkı '+q,ar:'Sanatçı',cv:'',dur:30},{url:'https://audio-ssl.itunes.apple.com/y.m4a',n:'İkinci Şarkı',ar:'Başka',cv:'',dur:30}];
(()=>{
const db={},subs=new Set();let authCb=null,user=null,seq=0;
const fire=()=>setTimeout(()=>subs.forEach(f=>f()),0);
const coll=p=>Object.entries(db).filter(([k])=>k.startsWith(p+'/')&&k.split('/').length===p.split('/').length+1).map(([k,v])=>({id:k.split('/').pop(),...JSON.parse(JSON.stringify(v))}));
const watch=(fn,cb)=>{const f=()=>cb(fn());subs.add(f);setTimeout(f,0);return()=>subs.delete(f)};
const id=()=>'id'+(++seq);
const uid=()=>user.uid;
// a second user
db['users/other']={h:'ayse',n:'Ayşe Kaya',bio:'Selam',av:'',fol:['me'],ok:[],blk:[],priv:false,t:1};db['users/third']={h:'mert',n:'Mert',av:'',fol:[],ok:[],blk:[],priv:false,t:1};db['handles/mert']={uid:'third'};db['posts/tp']={u:'third',kind:'post',media:[{url:'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=',type:'image'}],cap:'Mert gönderisi',t:Date.now()-86400e3*2,pt:Date.now()-86400e3*2,rt:0,pub:true,tags:[],likes:[],cc:0};db['users/other'].note={x:'Bugün kahve ☕',t:Date.now()-600e3};db['users/other'].rp=[{p:'tp',t:Date.now()-60e3}];db['users/gizli']={h:'gizli.can',n:'Can',bio:'',av:'',fol:['me'],ok:[],blk:[],priv:true,t:1};db['posts/gp']={u:'gizli',kind:'post',media:[{url:'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=',type:'image'}],cap:'gizli foto',t:Date.now()-5000,pt:0,rt:0,pub:false,likes:[],cc:0};db['posts/ap']={u:'other',kind:'post',media:[{url:'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=',type:'image'}],cap:'Deniz kenarı #yaz #tatil @burak.d',loc:'Kaş',t:Date.now()-3600e3,pt:Date.now()-3600e3,rt:0,pub:true,tags:['yaz','tatil'],likes:['gizli'],cc:0};db['chats/me_other']={m:['me','other'],by:'other',t:Date.now(),last:{x:'selam! naber',k:'t',from:'other',t:Date.now()},seen:{},acc:{other:true}};db['chats/me_other/msgs/m1']={k:'t',x:'selam! naber',from:'other',t:Date.now()-1000};
db['stories/s0']={u:'other',url:'blob:x',type:'image',t:Date.now()-1000,day:'x',cf:false,aud:[]};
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
HTMLMediaElement.prototype.play=function(){return Promise.resolve()};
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
