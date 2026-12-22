/* ===================== Firebase veri katmanı ===================== */
/* perf: realtime callbacks run inside SNAP; soft draws requested there are coalesced into one draw per frame
   (startup used to do ~25 full feed renders as each listener delivered its first snapshot) */
let SNAP=0,drawQ=0;
function drawSoon(){if(!drawQ)drawQ=requestAnimationFrame(()=>{drawQ=0;draw(true)})}
function snapBatch(api){if(typeof filterApi==='function')filterApi(api);if(typeof pushApi==='function')pushApi(api);for(const k of Object.keys(api))if(/^watch/.test(k)&&typeof api[k]==='function'){const f=api[k];api[k]=(...a)=>f(...a.map(x=>typeof x==='function'?(...v)=>{SNAP++;try{return x(...v)}finally{SNAP--}}:x))}return api}
/* 5000+ kullanıcı: akış ve reels canlı dinlenmez (her beğeni/gönderi herkese okuma demekti).
   Açılışta bir kez yüklenir; dakikada bir yalnızca yeni gönderiler sorulur; 5 dk'da bir ya da öne gelince tam yenilenir.
   Beğeni/yorum/düzenlemeden sonra yalnızca o gönderi yeniden okunur (POLLS.patch). */
const POLLS=new Set();
let FB_MODS=null;const FB_APPS={};
async function firebaseApi(slot=0){
 const B=new URL('vendor/firebase/',document.baseURI).href;/* Firebase SDK kendi sunucumuzdan (vendor/) */
 FB_MODS=FB_MODS||await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);const [{initializeApp},A,F]=FB_MODS;
 const app=FB_APPS[slot]||(FB_APPS[slot]=slot?initializeApp(CONFIG.firebase,'acct'+slot):initializeApp(CONFIG.firebase)),auth=A.getAuth(app);auth.languageCode='tr';const db=F.getFirestore(app);
 const {collection:col,doc,onSnapshot:on,query:q,where:w,orderBy:ob,limit:lim,limitToLast:limL,startAfter,getDocs,getDoc,setDoc,addDoc,updateDoc,deleteDoc,writeBatch,arrayUnion,arrayRemove,increment,deleteField,documentId,startAt,endAt}=F;
 const list=s=>s.docs.map(d=>({id:d.id,...d.data()})),uid=()=>auth.currentUser.uid;
 const pollPosts=(field,n,cb,er)=>{let items=[],dead=false,top=0,full=0;const P={};
  const fullLoad=async()=>{try{const l=list(await getDocs(q(col(db,'posts'),w(field,'>',0),ob(field,'desc'),lim(n))));if(dead)return;items=l;top=l[0]?.[field]||top;full=Date.now();cb(items)}catch(e){er?er(e):console.warn(e)}};
  const inc=async()=>{if(dead||document.visibilityState!=='visible')return;if(Date.now()-full>900000)return fullLoad();try{const l=list(await getDocs(q(col(db,'posts'),w(field,'>',top),ob(field,'desc'),lim(20))));if(!l.length||dead)return;const ids=new Set(l.map(x=>x.id));items=[...l,...items.filter(x=>!ids.has(x.id))].slice(0,n+40);top=l[0][field];cb(items)}catch(e){console.warn('KARE feed poll:',e)}};
  P.full=fullLoad;P.inc=inc;P.patch=(id,d)=>{const i=items.findIndex(x=>x.id===id);if(i<0&&!d)return;if(!d){items.splice(i,1)}else if(i>=0){items[i]={id,...d}}else return;cb(items.slice())};
  POLLS.add(P);fullLoad();const T=setInterval(inc,60000),vis=()=>{if(document.visibilityState==='visible')inc()};document.addEventListener('visibilitychange',vis);
  return()=>{dead=true;clearInterval(T);document.removeEventListener('visibilitychange',vis);POLLS.delete(P)}};
 const touchPost=async id=>{if(!id||!POLLS.size)return;try{const d=await getDoc(doc(db,'posts',id));POLLS.forEach(P=>P.patch(id,d.exists()?d.data():null))}catch(e){}};
 const batchRun=async(ops)=>{for(let i=0;i<ops.length;i+=400){const b=writeBatch(db);ops.slice(i,i+400).forEach(f=>f(b));await b.commit()}};
 return snapBatch({
  /* auth */
  onAuth:cb=>A.onAuthStateChanged(auth,cb),
  signUp:(e,p)=>A.createUserWithEmailAndPassword(auth,e,p),
  signIn:(e,p)=>A.signInWithEmailAndPassword(auth,e,p),
  google:()=>{const pr=new A.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});return A.signInWithPopup(auth,pr)},
  sendVerify:()=>A.sendEmailVerification(auth.currentUser),
  reload:async()=>{await A.reload(auth.currentUser);if(auth.currentUser.emailVerified)await auth.currentUser.getIdToken(true);return auth.currentUser},
  reset:e=>A.sendPasswordResetEmail(auth,e),
  signOut:()=>A.signOut(auth),
  deleteAuth:()=>auth.currentUser.delete(),
  /* users */
  watchUsers:(cb,er)=>on(col(db,'users'),s=>cb(list(s)),er),
  /* 5000+ kullanıcı: tüm kullanıcılar indirilmez; yalnızca kendi belgen canlı, diğerleri ihtiyaç anında toplu */
  refreshFeed:()=>Promise.all([...POLLS].map(P=>P.full())),
  watchUser:(id,cb,er)=>{let u0=null,pl={},r=0;const emit=()=>{if(r===3)cb(u0?{...u0,...pl}:null)};
   const a=on(doc(db,'users',id),d=>{if(!d.exists()&&d.metadata?.fromCache){er&&er(Object.assign(new Error('offline'),{code:'unavailable'}));return}u0=d.exists()?{id:d.id,...d.data()}:null;if(u0)u0.__pubPv=['mut','fav','hw','dis','rej','rejT'].filter(k=>k in u0);r|=1;emit()},er);if(id!==uid()){r|=2;return a}
   const b=on(doc(db,'users',id,'priv','lists'),d=>{pl=d.exists()?d.data():{};r|=2;emit()},()=>{r|=2;emit()});return()=>{a();b()}},
  getUsers:async ids=>{const out=[];for(let i=0;i<ids.length;i+=30){const s=await getDocs(q(col(db,'users'),w(documentId(),'in',ids.slice(i,i+30))));out.push(...list(s))}return out},
  /* yönetici istatistikleri: belgeleri indirmeden sunucuda sayar (her sayım 1 okuma kadar) */
  stats:async()=>{const N=Date.now(),D=864e5,C=x=>F.getCountFromServer(x).then(s=>s.data().count).catch(()=>null),U=col(db,'users'),P=col(db,'posts');
   const [users,new1,new7,act1,act7,posts,posts1,posts7,reels]=await Promise.all([C(U),C(q(U,w('t','>=',N-D))),C(q(U,w('t','>=',N-7*D))),C(q(U,w('ls','>=',N-D))),C(q(U,w('ls','>=',N-7*D))),C(P),C(q(P,w('t','>=',N-D))),C(q(P,w('t','>=',N-7*D))),C(q(P,w('kind','==','reel')))]);
   return {users,new1,new7,act1,act7,posts,posts1,posts7,reels,at:N}},
  /* Salla ve bul: kaba bölge kodu + kısa ömürlü kayıt */
  shakePut:d=>setDoc(doc(db,'shakes',uid()),d),
  shakeFind:async cells=>list(await getDocs(q(col(db,'shakes'),w('g','in',cells.slice(0,10)),lim(60)))),
  shakeDel:()=>deleteDoc(doc(db,'shakes',uid())),
  /* ---------- Zaman kapsülü ----------
     Kilit sunucuda: anılar açılış anına kadar kurallarca kimseye okunmaz (sahibi dahil, sunucu saatiyle).
     Medya telefonda şifrelenir; anahtarı kilitli anı kaydındadır. Davet kodunun yalnızca SHA-256 özeti saklanır. */
  notifsSince:async since=>list(await getDocs(q(col(db,'users',uid(),'notifs'),w('t','>=',since),ob('t','desc'),lim(1500)))),
  capsuleCreate:async({title,description,openAt})=>{const me=uid(),r=doc(col(db,'capsules')),t=Date.now(),b=writeBatch(db);
   b.set(r,{owner:me,title:String(title).slice(0,60),desc:String(description||'').slice(0,240),openAt:Math.round(openAt),t,n:0,m:1});
   b.set(doc(db,'capsules',r.id,'members',me),{uid:me,t,role:'owner'});b.set(doc(db,'users',me,'caps',r.id),{t});await b.commit();return r.id},
  capsuleList:async()=>{const me=uid(),ids=list(await getDocs(q(col(db,'users',me,'caps'),lim(100))));
   const out=await Promise.all(ids.map(x=>getDoc(doc(db,'capsules',x.id)).then(d=>d.exists()?{id:d.id,...d.data(),count:d.data().n||0}:(deleteDoc(doc(db,'users',me,'caps',x.id)).catch(()=>{}),null)).catch(e=>{if(e?.code==='permission-denied')deleteDoc(doc(db,'users',me,'caps',x.id)).catch(()=>{});return null})));
   return out.filter(Boolean).sort((a,b)=>(a.openAt<=Date.now())-(b.openAt<=Date.now())||a.openAt-b.openAt)},
  capsuleWatch:(id,cb,er)=>{let cap=null,items=[],uI=null,tm=null,dead=false,retry=null;
   const emit=()=>{if(!dead&&cap)cb({...cap,items,locked:cap.openAt>Date.now()})};
   const sub=()=>{if(uI||dead)return;uI=on(q(col(db,'capsules',id,'items'),ob('t','asc'),lim(300)),s=>{items=list(s);emit()},e=>{uI=null;/* telefon saati sunucudan ileride olabilir: biraz sonra yeniden dene */if(e?.code==='permission-denied'&&!dead)retry=setTimeout(sub,15000);else er?.(e)})};
   const uC=on(doc(db,'capsules',id),d=>{if(!d.exists()){cap=null;er?.(Object.assign(new Error('Kapsül bulunamadı'),{code:'not-found'}));return}cap={id:d.id,...d.data()};
    clearTimeout(tm);const left=cap.openAt-Date.now();if(left<=0)sub();else if(left<2147e6)tm=setTimeout(()=>{sub();emit()},left+1500);emit()},e=>er?.(e));
   return()=>{dead=true;clearTimeout(tm);clearTimeout(retry);uC();uI&&uI()}},
  capsuleMembers:async id=>list(await getDocs(q(col(db,'capsules',id,'members'),lim(60)))),
  capsuleInvite:async(id,hash,exp)=>{await setDoc(doc(db,'capsInv',hash),{c:id,by:uid(),exp,t:Date.now()})},
  capsuleJoinHash:async hash=>{const me=uid(),s=await getDoc(doc(db,'capsInv',hash));if(!s.exists())throw new Error('Davet kodu geçersiz.');const v=s.data();
   if(v.exp<Date.now())throw new Error('Bu davetin süresi dolmuş. Arkadaşından yeni kod iste.');
   const m=await getDoc(doc(db,'capsules',v.c,'members',me)).catch(()=>null);if(m?.exists()){await setDoc(doc(db,'users',me,'caps',v.c),{t:Date.now()});return v.c}
   const t=Date.now(),b=writeBatch(db);b.set(doc(db,'capsules',v.c,'members',me),{uid:me,t,inv:hash});b.update(doc(db,'capsules',v.c),{m:increment(1)});b.set(doc(db,'users',me,'caps',v.c),{t});await b.commit();return v.c},
  capsuleItem:async(id,data)=>{const b=writeBatch(db);b.set(doc(col(db,'capsules',id,'items')),{...data,by:uid(),t:Date.now()});b.update(doc(db,'capsules',id),{n:increment(1)});await b.commit()},
  capsuleLeave:async id=>{const me=uid(),b=writeBatch(db);b.delete(doc(db,'capsules',id,'members',me));b.update(doc(db,'capsules',id),{m:increment(-1)});b.delete(doc(db,'users',me,'caps',id));await b.commit()},
  capsuleDelete:async id=>{const me=uid();await deleteDoc(doc(db,'capsules',id));await deleteDoc(doc(db,'users',me,'caps',id)).catch(()=>{})},
  invitedBy:async id=>list(await getDocs(q(col(db,'users'),w('ref','==',id),lim(500)))),
  followersOf:async id=>list(await getDocs(q(col(db,'users'),w('fol','array-contains',id),lim(1000)))),
  searchUsers:async p=>p?list(await getDocs(q(col(db,'users'),ob('h'),startAt(p),endAt(p+'\uf8ff'),lim(25)))):[],
  recentUsers:async n=>list(await getDocs(q(col(db,'users'),ob('t','desc'),lim(n||30)))),
  uidByHandle:async h=>{const d=await getDoc(doc(db,'handles',h));return d.exists()?d.data().uid:null},
  handleTaken:async h=>(await getDoc(doc(db,'handles',h))).exists(),
  createProfile:async d=>{const b=writeBatch(db);b.set(doc(db,'handles',d.h),{uid:uid()});b.set(doc(db,'users',uid()),d);await b.commit()},
  changeHandle:async(oldH,newH)=>{const b=writeBatch(db);b.set(doc(db,'handles',newH),{uid:uid()});b.update(doc(db,'users',uid()),{h:newH});if(oldH)b.delete(doc(db,'handles',oldH));await b.commit()},
  /* only-me lists live in users/{uid}/priv/lists (rule: owner only); any public copy is removed on the next write */
  updateMe:async p=>{const PV=['mut','fav','hw','dis','rej','rejT'],pub={},pv={};for(const k of Object.keys(p)){if(PV.includes(k)){pv[k]=p[k];pub[k]=deleteField()}else pub[k]=p[k]}const b=writeBatch(db);b.update(doc(db,'users',uid()),pub);if(Object.keys(pv).length)b.set(doc(db,'users',uid(),'priv','lists'),pv,{merge:true});await b.commit()},
  getCF:async()=>{const s=await getDoc(doc(db,'users',uid(),'priv','cf'));return s.exists()?(s.data().list||[]):[]},
  setCF:l=>setDoc(doc(db,'users',uid(),'priv','cf'),{list:l}),
  /* posts */
  watchPosts:(cb,er)=>pollPosts('pt',40,cb,er),
  morePosts:async after=>list(await getDocs(q(col(db,'posts'),w('pt','>',0),ob('pt','desc'),startAfter(after),lim(30)))),
  watchReels:(cb,er)=>pollPosts('rt',60,cb,er),
  watchUserPosts:(u,cb,er)=>on(q(col(db,'posts'),w('u','==',u)),s=>cb(list(s)),er),
  userPosts:async u=>list(await getDocs(q(col(db,'posts'),w('u','==',u)))),
 coPosts:async u=>list(await getDocs(q(col(db,'posts'),w('co','==',u),w('coOk','==',true),w('pub','==',true)))),
  tagPosts:async t=>list(await getDocs(q(col(db,'posts'),w('pub','==',true),w('tags','array-contains',t),lim(200)))),
  placePosts:async l=>list(await getDocs(q(col(db,'posts'),w('pub','==',true),w('loc','==',l),lim(200)))),
  getPost:async id=>{const s=await getDoc(doc(db,'posts',id));return s.exists()?{id,...s.data()}:null},
  createPost:d=>addDoc(col(db,'posts'),{...d,u:uid(),likes:[],cc:0}).then(r=>{setTimeout(()=>POLLS.forEach(P=>P.inc()),300);return r.id}),
  updatePost:(id,p)=>updateDoc(doc(db,'posts',id),p).then(()=>{touchPost(id)}),
  batchPosts:items=>batchRun(items.map(([id,p])=>b=>b.update(doc(db,'posts',id),p))),
  deletePost:id=>deleteDoc(doc(db,'posts',id)).then(()=>{POLLS.forEach(P=>P.patch(id,null))}),
  like:(id,y)=>updateDoc(doc(db,'posts',id),{likes:y?arrayUnion(uid()):arrayRemove(uid())}).then(()=>{touchPost(id)}),
  /* comments */
  watchComments:(pid,cb,er)=>on(q(col(db,'posts',pid,'comments'),ob('t','asc'),limL(200)),s=>cb(list(s)),er),
  addComment:async(pid,c)=>{const r=doc(col(db,'posts',pid,'comments')),b=writeBatch(db);b.set(r,{...c,u:uid(),likes:[]});b.update(doc(db,'posts',pid),{cc:increment(1),lc:r.id});await b.commit();touchPost(pid);return r.id},
  delComment:async(pid,cid)=>{const b=writeBatch(db);b.delete(doc(db,'posts',pid,'comments',cid));b.update(doc(db,'posts',pid),{cc:increment(-1),lc:cid});await b.commit();touchPost(pid)},
  likeComment:(pid,cid,y)=>updateDoc(doc(db,'posts',pid,'comments',cid),{likes:y?arrayUnion(uid()):arrayRemove(uid())}),
  /* saved, notifs, reports */
  watchSaved:cb=>on(col(db,'users',uid(),'saved'),s=>cb(list(s))),
  setSaved:(pid,y)=>y?setDoc(doc(db,'users',uid(),'saved',pid),{t:Date.now()}):deleteDoc(doc(db,'users',uid(),'saved',pid)),
  watchNotifs:cb=>on(q(col(db,'users',uid(),'notifs'),ob('t','desc'),lim(150)),s=>cb(list(s))),
  notify:(to,d)=>addDoc(col(db,'users',to,'notifs'),{...d,from:uid(),t:Date.now()}),
  report:d=>addDoc(col(db,'reports'),{...d,from:uid(),t:Date.now()}),
  /* moderasyon (yalnızca yönetici; kurallar isAdmin ile korur) */
  listReports:async()=>list(await getDocs(q(col(db,'reports'),ob('t','desc'),lim(150)))),
  setReport:(id,st)=>updateDoc(doc(db,'reports',id),{st,by:uid(),at:Date.now()}),
  getStory:async id=>{const s=await getDoc(doc(db,'stories',id));return s.exists()?{id,...s.data()}:null},
  getComment:async(pid,cid)=>{const s=await getDoc(doc(db,'posts',pid,'comments',cid));return s.exists()?{id:cid,...s.data()}:null},
  savePushToken:(tok,plat)=>setDoc(doc(db,'users',uid(),'priv','push'),{tokens:arrayUnion(String(tok).slice(0,400)),plat:String(plat||'').slice(0,10),t:Date.now()},{merge:true}),
  setFg:v=>!auth.currentUser?Promise.resolve():setDoc(doc(db,'users',uid(),'priv','push'),{fg:v||deleteField()},{merge:true}),
  setChatPresence:c=>setDoc(doc(db,'users',uid(),'priv','push'),{in:c?{c:String(c).slice(0,128),t:Date.now()}:deleteField()},{merge:true}),
  savePushSub:(sub,rkh)=>setDoc(doc(db,'users',uid(),'priv','push'),{subs:arrayUnion(String(sub).slice(0,1000)),...(rkh?{rks:arrayUnion(String(rkh).slice(0,64))}:{}),plat:'webpush',t:Date.now()},{merge:true}),
  dropPushSub:sub=>updateDoc(doc(db,'users',uid(),'priv','push'),{subs:arrayRemove(String(sub))}),
  dropPushToken:tok=>updateDoc(doc(db,'users',uid(),'priv','push'),{tokens:arrayRemove(tok)}),
  idToken:()=>auth.currentUser?auth.currentUser.getIdToken():Promise.resolve(null),
  /* web anlık bildirim (Ana Ekran'a eklenmiş Kare / tarayıcı): Firebase Cloud Messaging belirteci */
  webPushToken:async reg=>{const M=await import(B+'firebase-messaging.js');if(!(await M.isSupported()))return null;return M.getToken(M.getMessaging(app),{serviceWorkerRegistration:reg})},
  getBan:async id=>{const s=await getDoc(doc(db,'bans',id));return s.exists()?s.data():null},
  ban:(id,why)=>setDoc(doc(db,'bans',id),{t:Date.now(),by:uid(),why:String(why||'').slice(0,200)}),
  unban:id=>deleteDoc(doc(db,'bans',id)),
  /* stories */
  /* hikâyeler: yalnızca takip ettiklerin + sen (eskiden herkesin herkese açık hikâyesi); 15'li gruplar */
  watchStories:(days,cb,people)=>{const ids=[...new Set((people||[]).filter(x=>typeof x==='string'&&x))].slice(0,300),chunks=[];for(let i=0;i<ids.length;i+=30)chunks.push(ids.slice(i,i+30));
   /* her gün ayrı sorgu: tek 'in' + eşitlikler, bileşik indeks gerekmez */
   const qs=[...chunks.flatMap(c=>(days||[]).map(d=>q(col(db,'stories'),w('cf','==',false),w('u','in',c),w('day','==',d)))),q(col(db,'stories'),w('aud','array-contains',uid())),q(col(db,'stories'),w('u','==',uid()))];
   const parts=qs.map(()=>[]),f=()=>{const m=new Map();parts.flat().forEach(s=>m.set(s.id,s));cb([...m.values()])};
   const us=qs.map((qq,i)=>on(qq,s=>{parts[i]=list(s);f()},e=>console.warn(e)));return()=>us.forEach(x=>x())},
  addStory:d=>addDoc(col(db,'stories'),{...d,u:uid()}),
  delStory:id=>deleteDoc(doc(db,'stories',id)),
  addView:sid=>setDoc(doc(db,'stories',sid,'views',uid()),{t:Date.now()}),
  views:async sid=>list(await getDocs(col(db,'stories',sid,'views'))),
  vote:(sid,o)=>setDoc(doc(db,'stories',sid,'votes',uid()),{o,t:Date.now()}),
  votes:async sid=>list(await getDocs(col(db,'stories',sid,'votes'))),
  answer:(sid,x)=>setDoc(doc(db,'stories',sid,'answers',uid()),{x,t:Date.now()}),
  answers:async sid=>list(await getDocs(col(db,'stories',sid,'answers'))),
  /* highlights */
  highlights:async u=>list(await getDocs(q(col(db,'highlights'),w('u','==',u)))),
  addHighlight:d=>addDoc(col(db,'highlights'),{...d,u:uid()}),
  updateHighlight:(id,p)=>updateDoc(doc(db,'highlights',id),p),
 delHighlight:id=>deleteDoc(doc(db,'highlights',id)),
  /* chats */
  watchChats:(cb,er)=>on(q(col(db,'chats'),w('m','array-contains',uid())),s=>cb(list(s)),er||(e=>console.warn(e))),
  watchMsgs:(cid,cb,er)=>on(q(col(db,'chats',cid,'msgs'),ob('t','asc'),limL(500)),s=>cb(list(s)),er),
  sendMsg:async(cid,m,msg,extra={},mid)=>{if(extra.by){try{const ex=await getDoc(doc(db,'chats',cid));if(ex.exists()){const{by,...rest}=extra;extra=rest}}catch(e){}}await setDoc(doc(db,'chats',cid),{m,...extra,t:msg.t,last:{x:msg.x||'',k:msg.k,from:uid(),t:msg.t},seen:{[uid()]:msg.t},acc:{[uid()]:true}},{merge:true});/* sabit kimlik: onay kaybolup tekrar denenirse aynı belge yeniden yazılır, kopya oluşmaz */if(mid){await setDoc(doc(db,'chats',cid,'msgs',mid),{...msg,from:uid()});return mid}return (await addDoc(col(db,'chats',cid,'msgs'),{...msg,from:uid()})).id},
  newGroup:async(m,name)=>{const r=doc(col(db,'chats')),t=Date.now();await setDoc(r,{m,g:true,adm:uid(),by:uid(),name,t,last:{x:'Grup oluşturuldu',k:'sys',from:uid(),t},seen:{[uid()]:t},acc:{[uid()]:true}});return r.id},
  setMembers:(cid,m)=>updateDoc(doc(db,'chats',cid),{m}),
  renameGroup:(cid,name)=>updateDoc(doc(db,'chats',cid),{name}),
  chatFlag2:(cid,k,v)=>updateDoc(doc(db,'chats',cid),{[k]:v===null?deleteField():v}),
 chatFlag:(cid,k,v)=>updateDoc(doc(db,'chats',cid),{[k+'.'+uid()]:v===null?deleteField():v}),
  seen:(cid,t)=>updateDoc(doc(db,'chats',cid),{['seen.'+uid()]:t}),
  typing:cid=>updateDoc(doc(db,'chats',cid),{['ty.'+uid()]:Date.now()}),
  editMsg:(cid,mid,x)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{x,ed:Date.now()}),
 setSavedCol:(pid,c)=>setDoc(doc(db,'users',uid(),'saved',pid),{c},{merge:true}),
 callCreate:async d=>{const r=doc(col(db,'calls'));await setDoc(r,{...d,from:uid(),t:Date.now()});return r.id},
 callUpdate:(id,p)=>updateDoc(doc(db,'calls',id),p),
 callWatch:(id,cb)=>on(doc(db,'calls',id),s=>cb(s.exists()?{id:s.id,...s.data()}:null),()=>{}),
 callCand:(id,side,c)=>addDoc(col(db,'calls',id,side),c),
 /* canlı yayın (p24): liveRooms/{id} + viewers/{uid}/{hostIce|viewerIce}, signals/{uid}, comments, hearts/{uid} */
 liveCreate:async d=>(await addDoc(col(db,'liveRooms'),d)).id,
 liveUpdate:(id,p)=>updateDoc(doc(db,'liveRooms',id),p),
 liveWatch:(id,cb)=>on(doc(db,'liveRooms',id),s=>cb(s.exists()?{id:s.id,...s.data()}:null),()=>cb(null)),
 liveList:cb=>on(q(col(db,'liveRooms'),w('state','==','live'),w('visibility','==','public'),lim(50)),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>cb([])),
 liveJoin:id=>setDoc(doc(db,'liveRooms',id,'viewers',uid()),{uid:uid(),state:'joined',joinedAt:Date.now(),lastSeen:Date.now()}),
 liveSeen:id=>setDoc(doc(db,'liveRooms',id,'viewers',uid()),{lastSeen:Date.now()},{merge:true}),
 liveLeave:(id,u)=>setDoc(doc(db,'liveRooms',id,'viewers',u),{uid:u,state:'left',lastSeen:Date.now()},{merge:true}),
 liveWatchViewers:(id,cb)=>on(col(db,'liveRooms',id,'viewers'),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>cb([])),
 liveSignal:(id,u,d,replace)=>replace?setDoc(doc(db,'liveRooms',id,'signals',u),d):setDoc(doc(db,'liveRooms',id,'signals',u),d,{merge:true}),
 liveWatchSignal:(id,u,cb)=>on(doc(db,'liveRooms',id,'signals',u),s=>cb(s.exists()?s.data():null),()=>{}),
 liveIce:(id,u,side,c)=>addDoc(col(db,'liveRooms',id,'viewers',u,side==='host'?'hostIce':'viewerIce'),{...c,t:Date.now()}),
 liveWatchIce:(id,u,side,cb)=>on(q(col(db,'liveRooms',id,'viewers',u,side==='host'?'hostIce':'viewerIce'),ob('t')),s=>cb(s.docs.map(d=>{const{t,...c}=d.data();return c})),()=>{}),
 liveComment:(id,c)=>setDoc(doc(db,'liveRooms',id,'comments',uid()+'_'+Math.floor(c.t/2000)),c),
 liveWatchComments:(id,cb)=>on(q(col(db,'liveRooms',id,'comments'),ob('t'),limL(80)),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>cb([])),
 liveWatchHearts:(id,cb)=>on(col(db,'liveRooms',id,'hearts'),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),()=>{}),
 liveHeart:id=>setDoc(doc(db,'liveRooms',id,'hearts',uid()),{t:Date.now()}),
 callCands:(id,side,cb)=>on(col(db,'calls',id,side),s=>s.docChanges().forEach(ch=>ch.type==='added'&&cb(ch.doc.data())),()=>{}),
 watchIncoming:cb=>on(q(col(db,'calls'),w('to','==',uid()),w('st','==','ring')),s=>cb(list(s)),e=>console.warn(e)),
 viewOnce:(cid,mid)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{['vw.'+uid()]:increment(1)}),
 stripMsg:(cid,mid)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{url:''}),
 pollVote:(cid,mid,i)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{['pv.'+uid()]:i==null?deleteField():i}),react:(cid,mid,e)=>updateDoc(doc(db,'chats',cid,'msgs',mid),{['re.'+uid()]:e||deleteField()}),
  unsend:(cid,mid)=>deleteDoc(doc(db,'chats',cid,'msgs',mid)),
  /* account deletion */
  deleteAccount:async(h)=>{const me=uid();const ps=list(await getDocs(q(col(db,'posts'),w('u','==',me))));const st=list(await getDocs(q(col(db,'stories'),w('u','==',me))));const hl=list(await getDocs(q(col(db,'highlights'),w('u','==',me))));
   await batchRun([...ps.map(p=>b=>b.delete(doc(db,'posts',p.id))),...st.map(s=>b=>b.delete(doc(db,'stories',s.id))),...hl.map(x=>b=>b.delete(doc(db,'highlights',x.id))),b=>b.delete(doc(db,'users',me,'priv','lists')),b=>b.delete(doc(db,'users',me)),...(h?[b=>b.delete(doc(db,'handles',h))]:[])]);
   await auth.currentUser.delete()}
 })}
