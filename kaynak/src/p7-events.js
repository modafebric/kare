/* ===================== Olaylar ve başlangıç ===================== */
let lastTap=0,lastTapEl=null,lpT=null,lpFired=false,lpXY=null;
document.addEventListener('pointerdown',e=>{lpFired=false;const b=e.target.closest('.chat [data-mid]');if(!b)return;lpXY=[e.clientX,e.clientY];clearTimeout(lpT);lpT=setTimeout(()=>{lpFired=true;haptic(10);msgMenu(b.dataset.mid)},450)});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>clearTimeout(lpT)));
/* the click that follows a long press must not hit the menu that just opened under the finger */
addEventListener('click',e=>{if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault()}},true);
/* measured from the start point: iOS Safari doesn't report movementX/Y for touch pointers */
document.addEventListener('pointermove',e=>{if(lpXY&&Math.abs(e.clientX-lpXY[0])+Math.abs(e.clientY-lpXY[1])>8)clearTimeout(lpT)});
/* reels: hold to pause */
let rhold=null;document.addEventListener('pointerdown',e=>{const r=e.target.closest('.reel');if(!r||e.target.closest('button,a'))return;rhold=setTimeout(()=>{const v=r.querySelector('video');v.pause();r.classList.add('held');rhold='held'},260)});
document.addEventListener('pointerup',e=>{if(rhold==='held'){const r=document.querySelector('.reel.held');if(r){r.classList.remove('held');r.querySelector('video').play().catch(()=>{})}rhold='skip';setTimeout(()=>rhold=null,50);return}clearTimeout(rhold);rhold=null});

const pushRecent=r=>{const l=ls.json(accountSettingKey('kare-recent'),[]).filter(x=>x!==r);l.unshift(r);ls.set(accountSettingKey('kare-recent'),JSON.stringify(l.slice(0,15)))};
document.addEventListener('click',async e=>{
 const t=e.target,c=s=>t.closest(s);
 if(c('.sheet')||c('.story')||c('.tmodal'))return;
 if(lpFired){lpFired=false;return}
 if(rhold==='skip'||Date.now()-(S.fastEnd||0)<450)return;
 const rc=c('[data-recent]');if(rc)pushRecent(rc.dataset.recent);
 if(c('[data-go-auth]')){cur={v:c('[data-go-auth]').dataset.goAuth};return draw()}
 const act=c('[data-act]')?.dataset.act;
 if(act==='google'){try{await S.api.google()}catch(er){err(er)}return}
 if(act==='showpw'){const i=c('label').querySelector('input');i.type=i.type==='password'?'text':'password';return}
 if(act==='verified'){const b=c('[data-act]');b.disabled=true;try{const u=await S.api.reload();if(u.emailVerified){S.au=u;afterAuth()}else toast('Henüz doğrulanmamış. Gmail\'indeki bağlantıya dokundun mu?')}catch(er){err(er)}b.disabled=false;return}
 if(act==='resend'){try{await S.api.sendVerify();toast('Doğrulama bağlantısı tekrar gönderildi')}catch(er){err(er)}return}
 if(act==='logout')return confirmSheet('Çıkış yapılsın mı?',accts().length>1?'Bu hesaptan çıkacaksın, diğer hesabına geçilecek.':'','Çıkış yap',logoutCurrent);
 if(c('#pav')){const [f]=await pick(false,'image/*');if(f){pAv=f;c('#pav').querySelector('.av').innerHTML=`<img src="${esc(URL.createObjectURL(f))}" alt="">`}return}
 /* chat bubbles */
 const mb=c('.chat [data-mid]');
 if(mb&&!c('[data-go]')&&!c('video')){const n=Date.now();if(n-lastTap<320&&lastTapEl===mb){lastTap=0;const m=chatMsgs.find(x=>x.id===mb.dataset.mid);if(!m)return;S.api.react(cur.a,mb.dataset.mid,m?.re?.[ME()]==='❤️'?null:'❤️').catch(err);return}lastTap=n;lastTapEl=mb;
  if(c('[data-play]'))return playVoice(c('[data-play]').dataset.play);if(c('[data-view]')){const u=c('[data-view]').dataset.view;return viewImage(u)}return}
 if(c('[data-back]'))return back();
 if(c('[data-tab]'))return tab(c('[data-tab]').dataset.tab);
 if(c('[data-mention]')){uidOfHandle(c('[data-mention]').dataset.mention).then(u=>{if(u)u===ME()?tab('me'):go('user',u);else toast('Kullanıcı bulunamadı')});return}
 if(c('[data-hashtag]'))return go('tag',c('[data-hashtag]').dataset.hashtag);
 if(c('[data-place]'))return go('place',c('[data-place]').dataset.place);
 if(c('[data-sugg]'))return go('people',{t:'Senin için öneriler',sugg:1,l:[]});
 if(c('[data-dis]')){const u=c('[data-dis]').dataset.dis;S.me.dis=[...arr(S.me,'dis'),u];draw(true);S.api.updateMe({dis:arr(S.me,'dis').slice(-200)}).catch(()=>{});return}
 if(c('[data-go]')){const g=c('[data-go]');if(g.dataset.go==='user'&&g.dataset.a===ME())return tab('me');if(g.dataset.go==='user')ptab='grid';return go(g.dataset.go,g.dataset.a)}
 if(c('[data-story]'))return openStory(c('[data-story]').dataset.story);
 if(c('[data-hl]')){const u=c('[data-hl]').dataset.u,h=(S.hl[u]||[]).find(x=>x.id===c('[data-hl]').dataset.hl);if(!h)return;return openStory(u,h)}
 if(c('[data-sarc]')){const st=S.stories.find(x=>x.id===c('[data-sarc]').dataset.sarc);if(st)openStory(ME(),null,st);return}
 if(c('[data-arct]')){cur.a=c('[data-arct]').dataset.arct;return draw(true)}
 if(c('[data-dmt]')){cur.a=c('[data-dmt]').dataset.dmt;return draw(true)}
 if(c('[data-st]')){cur.st=c('[data-st]').dataset.st;return draw()}
 if(c('[data-tm]')){cur.tm=c('[data-tm]').dataset.tm;return draw(true)}
 if(c('[data-recdel]')){const r=c('[data-recdel]').dataset.recdel;ls.set(accountSettingKey('kare-recent'),JSON.stringify(ls.json(accountSettingKey('kare-recent'),[]).filter(x=>x!==r)));return draw()}
 if(c('[data-follow]'))return toggleFollow(c('[data-follow]').dataset.follow);
 if(c('[data-acc]')){const u=c('[data-acc]').dataset.acc;try{await S.api.updateMe({ok:[...new Set([...arr(S.me,'ok'),u])]});S.api.notify(u,{k:'acc'}).catch(()=>{});toast(handle(u)+' artık seni takip ediyor')}catch(er){err(er)}return}
 if(c('[data-rej]')){const u=c('[data-rej]').dataset.rej;try{await S.api.updateMe({rej:[...new Set([...arr(S.me,'rej'),u])],rejT:{...(S.me.rejT||{}),[u]:Date.now()}})}catch(er){err(er)}return}
 if(c('[data-rmf]')){const u=c('[data-rmf]').dataset.rmf;confirmSheet('Takipçi çıkarılsın mı?',esc(handle(u))+' artık gönderilerini göremeyecek. Çıkarıldığına dair bildirim almaz.','Çıkar',async()=>{try{await S.api.updateMe({ok:arr(S.me,'ok').filter(x=>x!==u),rej:[...new Set([...arr(S.me,'rej'),u])],rejT:{...(S.me.rejT||{}),[u]:Date.now()}});cur.a.l=cur.a.l.filter(x=>x!==u);draw(true)}catch(er){err(er)}});return}
 if(c('[data-unblock]'))return unblock(c('[data-unblock]').dataset.unblock);
 if(c('[data-unmute]'))return toggleMute(c('[data-unmute]').dataset.unmute);
 if(c('[data-hwdel]')){const w=c('[data-hwdel]').dataset.hwdel;try{await S.api.updateMe({hw:arr(S.me,'hw').filter(x=>x!==w)})}catch(er){err(er)}return}
 if(c('[data-cft]')){const u=c('[data-cft]').dataset.cft;S.cf=S.cf.includes(u)?S.cf.filter(x=>x!==u):[...S.cf,u];draw(true);try{await S.api.setCF(S.cf)}catch(er){err(er)}return}
 if(c('[data-pt]')){ptab=c('[data-pt]').dataset.pt;return draw(true)}
 if(c('[data-qe]')){const f=c('form'),i=f.querySelector('input');i.value+=c('[data-qe]').dataset.qe;i.focus();return}
 if(act==='feedmode')return menuSheet([{t:(S.feedMode==='fy'?'✓ ':'')+'Senin için',ic:I.star,f:()=>{S.feedMode='fy';ls.set(accountSettingKey('kare-feed'),'fy');draw()}},{t:(S.feedMode==='fl'?'✓ ':'')+'Takip ettiklerin',ic:I.users,f:()=>{S.feedMode='fl';ls.set(accountSettingKey('kare-feed'),'fl');draw()}},{t:(S.feedMode==='fav'?'✓ ':'')+'Favoriler',ic:I.star,f:()=>{S.feedMode='fav';ls.set(accountSettingKey('kare-feed'),'fav');draw()}},{t:'Favorileri düzenle',ic:I.edit,f:favSheet}]);
 if(act==='favedit')return favSheet();
 if(act==='fymode'){S.feedMode='fy';ls.set(accountSettingKey('kare-feed'),'fy');return draw()}
 if(act==='totop'){S.newPill=false;scrollTo({top:0,behavior:'smooth'});return draw(true)}
 if(act==='qclear'){cur.q='';cur.focus=false;return draw()}
 if(act==='recclear'){ls.set(accountSettingKey('kare-recent'),'[]');return draw()}
 if(act==='create')return openCamera();
 if(act==='newreel')return newReel();
 if(act==='addstory')return openCamera('story');
 if(act==='mystory')return openStory(ME());
 if(act==='edit')return editProfile();
 if(act==='acctinfo')return acctSheet();
 if(act==='timemgmt')return timeSheet();
 if(act==='umenu')return userMenu(cur.a);
 if(act==='similar')return similarSheet(c('[data-act]').dataset.u);
 if(act==='newhl')return newHighlight();
 if(act==='sharelink')return copyLink();
 if(act==='shareprof')return qrSheet();
 if(act==='qr')return qrSheet();
 if(act==='instx'){ls.set('kare-inst','1');return draw(true)}
 if(act==='chatinfo')return chatInfoSheet();
 if(act==='recstart')return startRec();
 if(act==='recsend')return stopRec(true);
 if(act==='reccancel')return stopRec(false);
 if(act==='rpcancel'){replyTo=null;paintReply();return}
 if(act==='dmimg'){const f=await pick(true,'image/*,video/*');return f.length===1?sendMediaSheet(f):sendMedia(f)}
 if(act==='dmcam'){const f=await pick(false,'image/*,video/*','environment');return sendMediaSheet(f)}
 if(act==='reqacc'){const cid=cur.a;await S.api.chatFlag(cid,'acc',true).catch(err);const l=chatInfo(cid).c?.last;if(l&&l.from!==ME())S.api.seen(cid,l.t).catch(()=>{});return}
 if(act==='reqdel'){await S.api.chatFlag(cur.a,'hid',Date.now()).catch(err);return back()}
 if(act==='reqblock'){const ci=chatInfo(cur.a);return confirmBlock(ci.other)}
 if(act==='newdm')return newChatSheet();
 if(act==='gosaved'){ptab='saved';return tab('me')}
 if(act==='pwreset')return S.api.reset(S.au.email).then(()=>toast('Şifre sıfırlama bağlantısı Gmail\'ine gönderildi'),err);
 if(act==='tgas'){const v=S.me.as===false;try{await S.api.updateMe({as:v})}catch(er){err(er)}return}
 if(act==='tgpriv')return S.me.priv?confirmSheet('Herkese açık hesaba geçilsin mi?','Herkes gönderilerini görebilir. Bekleyen takip isteklerin otomatik olarak onaylanır.','Herkese açık yap',()=>setPrivate(false),false):confirmSheet('Gizli hesaba geçilsin mi?','Sadece onayladığın takipçiler gönderilerini görebilir. Mevcut takipçilerin kalır.','Gizli yap',()=>setPrivate(true),false);
 if(act==='theme'){const th=ls.get('kare-theme')||'';return menuSheet([['','Sistem'],['light','Açık'],['dark','Koyu']].map(([k,n])=>({t:(th===k?'✓ ':'')+n,f:()=>{ls.set('kare-theme',k);applyTheme();draw(true)}})))}
 if(act==='delacct')return deleteAccount();
 if(act==='fs'||act==='fg'){const u=c('[data-act]').dataset.u;if(!canSee(u))return;return go('people',{t:act==='fs'?'Takipçiler':'Takip edilenler',l:act==='fs'?followers(u):following(u),own:act==='fs'&&u===ME()})}
 const a=c('.post')||c('.reel');if(!a)return;const p=findP(a.dataset.id);if(!p)return;
 if(act==='expand'){a.querySelector('.cp').innerHTML=rich(p.cap);c('[data-act]').remove();return}
 if(act==='rcap'){c('[data-act]').classList.toggle('open');return}
 if(act==='likers'){if(p.hl&&p.u!==ME())return;return go('people',{t:'Beğenenler',l:arr(p,'likes')})}
 if(act==='pmenu')return postMenu(p);
 if(act==='sharepost')return sharePost(p);
 if(c('[data-like]'))return toggleLike(p);
 if(c('[data-cm]'))return comments(p.id);
 if(c('[data-save]'))return toggleSave(p);
 if(c('.mbtn')){if(!S.muted&&S.playing===p.id){S.muted=true;setSound(null)}else{S.muted=false;setSound(p.id)}return}
 if(c('.tagic')){a.querySelector('.slide .ptags')?.parentElement&&a.querySelectorAll('.ptags').forEach(x=>x.classList.toggle('show'));return}
 if(c('[data-dbl]')||(a.classList.contains('reel')&&!c('button'))){const n=Date.now();if(n-lastTap<300&&lastTapEl===a){lastTap=0;clearTimeout(S.tapT);toggleLike(p,true);const pp=a.querySelector('.pop');if(pp){pp.classList.remove('go');void pp.offsetWidth;pp.classList.add('go')}}
  else{lastTap=n;lastTapEl=a;clearTimeout(S.tapT);S.tapT=setTimeout(()=>{if(a.classList.contains('reel')){S.muted=!S.muted;const v=a.querySelector('video');v.muted=S.muted||!!p.mu;if(p.mu&&muOk(p.mu.url)){if(S.muted)mus.pause();else{mus.dataset.p='';playMu(p.mu,'r'+p.id)}}const mi=a.querySelector('.mute-ind');mi.innerHTML=`<span>${S.muted?I.mute:I.vol}</span>`;mi.classList.add('on');setTimeout(()=>mi.classList.remove('on'),700)}else{a.querySelectorAll('.ptags').forEach(x=>x.classList.toggle('show'))}},300)}}
});
function viewImage(u){const s=document.createElement('div');s.className='lightbox';s.innerHTML=`<img src="${esc(tf(u,'c_limit,w_1600,q_auto,f_auto'))}" alt=""><button class="ib" aria-label="Kapat">${I.x}</button>`;s.onclick=()=>s.remove();document.body.appendChild(s)}
document.addEventListener('submit',async e=>{const f=e.target;e.preventDefault();
 if(f.matches('[data-addc]')){const i=f.querySelector('input'),x=i.value.trim();if(!x)return;i.value='';i.blur();if(!await addComment(f.closest('.post').dataset.id,x)&&!i.value)i.value=x;return}
 if(f.id==='cform'){const i=$('#cin');if(!i)return;const x=i.value.trim();if(!x)return;i.value='';await sendTo(cur.a,{k:'t',x:x.slice(0,1000)});return}
 if(f.id==='hwf'){const w=$('#hwi').value.trim().slice(0,30);if(!w)return;try{await S.api.updateMe({hw:[...new Set([...arr(S.me,'hw'),w])].slice(0,200)})}catch(er){err(er)}return}
 const b=f.querySelector('button:not([type=button])');
 if(f.id==='fIn'){b.disabled=true;try{await S.api.signIn($('#ie').value.trim().toLowerCase(),$('#ip').value)}catch(er){err(er)}b.disabled=false}
 if(f.id==='fUp'){if(!$('#utos')?.checked){$('#uerr').textContent='Devam etmek için Kullanım Koşulları\'nı kabul etmelisin';return}const em=$('#ue').value.trim().toLowerCase();if(!validE(em)){$('#uerr').textContent='Geçerli bir @gmail.com adresi yaz';return}if($('#up').value.length<6){$('#uerr').textContent='Şifre en az 6 karakter olmalı';return}
  b.disabled=true;try{await S.api.signUp(em,$('#up').value);try{await S.api.sendVerify()}catch(x){}}catch(er){err(er)}b.disabled=false}
 if(f.id==='fRs'){b.disabled=true;try{await S.api.reset($('#re').value.trim().toLowerCase());toast('Bağlantı gönderildi, Gmail\'ini kontrol et');cur={v:'welcome'};draw()}catch(er){err(er)}b.disabled=false}
 if(f.id==='fPr'){const h=$('#ph').value.trim().toLowerCase(),er=$('#perr');if(!/^[a-z0-9._]{3,24}$/.test(h)){er.textContent='3-24 karakter: küçük harf, rakam, nokta veya alt çizgi';return}
  b.disabled=true;b.textContent='Kontrol ediliyor…';try{if(await S.api.handleTaken(h)){er.textContent='Bu kullanıcı adı alınmış';b.disabled=false;b.textContent='Başla';return}
   let avu='';if(pAv){b.textContent='Fotoğraf yükleniyor…';const cv=document.createElement('canvas'),im=await fileImage(pAv),m=Math.min(im.width,im.height);cv.width=cv.height=640;cv.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,640,640);avu=(await uploadBlob(await canvasBlob(cv))).url}
   await S.api.createProfile({h,n:$('#pn').value.trim().slice(0,30),bio:'',av:avu,fol:[],ok:[],rej:[],blk:[],mut:[],hw:[],priv:false,as:true,t:Date.now()});pAv=null}catch(x){err(x);b.disabled=false;b.textContent='Başla'}}
});
document.addEventListener('input',e=>{const id=e.target.id;
 if(id==='q'){cur.q=e.target.value;const el=e.target;draw(true,1);if(document.activeElement!==el){const q=$('#q');if(q){const pos=el.selectionStart;q.focus();q.setSelectionRange(pos,pos)}}}
 if(id==='pq'||id==='cfq'||id==='dq'){if(id==='pq')cur.a.q=e.target.value;if(id==='cfq')cur.q2=e.target.value;if(id==='dq')cur.q3=e.target.value;const el=e.target;draw(true,1);if(document.activeElement!==el){const q=$('#'+id);if(q){const pos=el.selectionStart;q.focus();q.setSelectionRange(pos,pos)}}}
 if(id==='ph'){e.target.value=e.target.value.toLowerCase().replace(/[^a-z0-9._]/g,'')}
 if(id==='cin'&&Date.now()-tyT>3000&&S.chats.some(c=>c.id===cur.a)){tyT=Date.now();S.api.typing(cur.a).catch(()=>{})}});
document.addEventListener('focusin',e=>{if(e.target.id==='q'&&!cur.q&&!cur.focus){cur.focus=true;const el=e.target;draw(true,1);if(document.activeElement!==el)$('#q')?.focus()}});
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.pend&&!document.activeElement?.matches('input,textarea'))draw(true)},60));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(SV)closeStory();else{const s=[...document.querySelectorAll('.sheet')].pop();if(s)close(s);else if(cur.v==='explore'&&cur.focus){cur.focus=false;cur.q='';draw()}}}if(SV&&e.key==='ArrowRight')step(1);if(SV&&e.key==='ArrowLeft')step(-1)});
function routeHash(){const h=decodeURIComponent(location.hash||'');let m;if((m=h.match(/^#p-([A-Za-z0-9]+)$/)))return{v:'post',a:m[1]};if((m=h.match(/^#u-([a-z0-9._]{3,24})$/))){const u=byHandle(m[1]);if(u)return u===ME()?{v:'me'}:{v:'user',a:u}}return null}
addEventListener('hashchange',()=>{if(!S.me)return;const r=routeHash(),h=decodeURIComponent(location.hash||'').match(/^#u-([a-z0-9._]{3,24})$/);if(r){history.replaceState(null,'',location.pathname);go(r.v,r.a)}else if(h){history.replaceState(null,'',location.pathname);uidOfHandle(h[1]).then(u=>{if(!u)return toast('Kullanıcı bulunamadı');u===ME()?tab('me'):go('user',u)})}});
/* pull to refresh */
let ptr=null;document.addEventListener('touchstart',e=>{if(cur.v!=='home'||scrollY>0||document.querySelector('.sheet,.story'))return;ptr={y:e.touches[0].clientY,d:0}},{passive:true});
document.addEventListener('touchmove',e=>{if(!ptr)return;ptr.d=e.touches[0].clientY-ptr.y;const el=$('#ptr');if(el){el.style.height=Math.max(0,Math.min(70,ptr.d*.5))+'px';el.classList.toggle('ready',ptr.d>120)}},{passive:true});
document.addEventListener('touchend',async()=>{if(!ptr)return;const d=ptr.d;ptr=null;const el=$('#ptr');if(d>120&&el){el.classList.add('spin');S.older=[];S.olderDone=false;S._aff=null;S.newPill=false;S.fresh=new Set();await Promise.all([S.api.refreshFeed?.().catch(()=>{}),new Promise(r=>setTimeout(r,700))]);el.classList.remove('spin','ready');el.style.height='0';draw(true)}else if(el)el.style.height='0'});
/* new posts pill */
addEventListener('scroll',()=>{if(scrollY<200&&S.newPill){S.newPill=false;const p=$('.newpill');p&&p.remove()}},{passive:true});

/* ---------- start ---------- */
function stopAll(){if(CALL)endCall(true);unsub.splice(0).forEach(f=>{try{f()}catch(e){}});Object.values(S.privSubs).forEach(f=>{try{f()}catch(e){}});S.privSubs={};S.privPosts={};chatSub&&chatSub();chatSub=null;chatFor=null;migrated=false;clearInterval(S.presT);resetSession()}
let usersReady=false;
function afterAuth(){
 const u=S.au;if(!u.emailVerified){cur={v:'verify'};return draw()}
 stopAll();usersReady=false;cur={v:'load'};draw();
 const lazy=!!S.api.watchUser;
 const userSub=lazy?(cb,er)=>S.api.watchUser(u.uid,me=>{if(me)usersPut([me]);else delete USERS_RAW[u.uid];cb(me)},er):(cb,er)=>S.api.watchUsers(list=>{usersPut(list);cb(USERS_RAW[u.uid]||null)},er);
 unsub.push(userSub(me=>{S.me=me||null;if(S.me&&S.storyDays)watchStoriesFor();
  if(!usersReady){usersReady=true;if(!S.me){cur={v:'profile'};return draw()}startData()}
  else if(cur.v==='profile'&&S.me){startData()}else{if(S.me)syncPrivSubs();if(cur.v!=='chat'&&cur.v!=='reels')draw(true)}},e=>{console.warn('KARE user sync:',e);if(usersReady)return;const fail=()=>{if(usersReady)return;err(e);cur={v:'welcome'};draw()};kareOfflineInit().then(()=>{if(usersReady)return;if(S.me){usersReady=true;cur={v:'home'};startData()}else fail()}).catch(fail)}));
}
/* hikâye dinleyicisi takip listesi değişince yeniden kurulur */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.me&&S.storyDays)watchStoriesFor()});setInterval(()=>{if(S.me&&S.storyDays)watchStoriesFor()},300000);
function watchStoriesFor(days){const n0=Date.now();S.storyDays=[dayKey(n0),dayKey(n0-DAY)];const people=[ME(),...arr(S.me,'fol')].filter(Boolean),key=S.storyDays.join(',')+'|'+people.slice().sort().join(',');if(key===S.storyKey&&S.storyUnsub)return;S.storyKey=key;try{S.storyUnsub?.()}catch(e){}
 S.storyUnsub=S.api.watchStories(S.storyDays,l=>{S.stories=l;if(!['chat','reels'].includes(cur.v))draw(true)},people);unsub.push(()=>{try{S.storyUnsub?.()}catch(e){}S.storyUnsub=null;S.storyKey=''})}
function startData(){rememberAcct();watchCalls();kareOfflineInit();banCheck();setTimeout(pushSetup,2500);if(isAdminMe())setTimeout(()=>admLoad(),3000);
 /* gizli listeleri (sessize alınanlar, favoriler, gizli kelimeler…) herkese açık profil belgesinden yalnızca sana açık priv/lists'e taşı (bir kez) */
 const pvk=S.me?.__pubPv||[];if(pvk.length&&S.api.watchUser)S.api.updateMe(Object.fromEntries(pvk.map(k=>[k,S.me[k]]))).catch(e=>console.warn('KARE priv migrate:',e));
 /* öneriler için son katılanlar; takip ettiklerinin profilleri 10 dk'da bir tazelenir (canlı dinleme yerine) */
 S.api.recentUsers?.(40).then(l=>{usersPut(l.filter(u=>!USERS_RAW[u.id]));drawSoon()}).catch(()=>{});
 clearInterval(S.urT);S.urT=setInterval(()=>{if(document.visibilityState!=='visible'||!S.me||!S.api.getUsers)return;const ids=arr(S.me,'fol').filter(x=>UID_OK.test(x)).slice(0,300);if(ids.length)S.api.getUsers(ids).then(l=>{usersPut(l);drawSoon()}).catch(()=>{})},600000);
 const d0=dayKey(Date.now()),d1=dayKey(Date.now()-DAY);migrateAccountSettings();S.feedMode=ls.get(accountSettingKey('kare-feed'))||'fy';
 unsub.push(S.api.watchPosts(l=>{const top=S.posts[0]?.t||0;S.posts=l.filter(p=>!S.hide?.has(p.id));kareOfflinePersist();if(S.postsReady){const nw=l.filter(p=>p.t>top&&p.u!==ME());if(nw.length){S.fresh=S.fresh||new Set();nw.forEach(p=>S.fresh.add(p.id));if(scrollY>500&&cur.v==='home')S.newPill=true}}S.postsReady=true;if(cur.v!=='reels')draw(true)},e=>{console.warn(e);S.postsReady=true;draw(true)}));
 unsub.push(S.api.watchReels(l=>{S.reels=l;if(cur.v!=='reels')draw(true)},e=>console.warn(e)));
 unsub.push(S.api.watchSaved(l=>{S.saved=Object.fromEntries(l.map(x=>[x.id,x]));if(cur.v==='me')draw(true)}));
 let nt0=0;unsub.push(S.api.watchNotifs(l=>{const nt=nt0;nt0=Math.max(nt0,...l.map(n=>n.t||0));if(nt&&S.api.getUsers){const acc=[...new Set(l.filter(n=>n.k==='acc'&&n.t>nt).map(n=>n.from))].filter(x=>UID_OK.test(x));if(acc.length)S.api.getUsers(acc).then(x=>{usersPut(x);syncPrivSubs();drawSoon()}).catch(()=>{})}if(l.some(n=>(n.k==='req'||n.k==='follow')&&n.t>(FOLS[ME()]?.t||0)))folsNeed(ME(),true);S.notifs=l;if(!['chat','reels'].includes(cur.v))draw(true)}));
 S.storyKey='';watchStoriesFor([d0,d1]);
 unsub.push(S.api.watchChats(l=>{msgBanner(l);S.chats=l;kareOfflinePersist();if(S.chatStart&&chatFor&&l.some(c=>c.id===chatFor)){const f=S.chatStart;S.chatStart=null;f()}if(cur.v==='chat'){if(!l.some(c=>c.id===cur.a)&&chatFor===cur.a&&chatSub){chatSub();chatSub=null;chatFor=null;return tab('home')}const ci=chatInfo(cur.a);if(ci.c&&!ci.req&&$('.reqbar'))draw(true);else if(chatSig(ci)!==S.chatSig){if(!vanishOn(ci.c))$('.vanbar')?.remove();draw(true,1)}else renderChat()}else if(cur.v!=='reels')draw(true)},e=>{console.warn(e);toast('Mesajlar yüklenemedi, bağlantını kontrol et')}));
 {const me0=ME();S.api.getCF().then(l=>{if(ME()===me0)S.cf=l}).catch(()=>{})}
 syncPrivSubs();
 const ping=()=>{if(document.visibilityState==='visible'&&S.me&&S.me.as!==false)S.api.updateMe({ls:Date.now()}).catch(()=>{})};ping();S.presT=setInterval(ping,240000);if(S.pingH)document.removeEventListener('visibilitychange',S.pingH);S.pingH=ping;document.addEventListener('visibilitychange',ping);
 const r=routeHash(),rh=!r&&/^#u-[a-z0-9._]{3,24}$/.test(decodeURIComponent(location.hash||''))?decodeURIComponent(location.hash).slice(3):'';if(r||rh)history.replaceState(null,'',location.pathname);cur=r||{v:'home'};draw();if(rh)uidOfHandle(rh).then(u=>{if(!u)return toast('Kullanıcı bulunamadı');u===ME()?tab('me'):go('user',u)});
}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.Capacitor?.isNativePlatform?.()){const T0=Date.now();let rl=false,hadSW=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{const chk=()=>r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setInterval(chk,10*60e3)}).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{/* first install (clients.claim) is not an update: don't reload a fresh page */if(!hadSW){hadSW=true;return}if(rl)return;if(Date.now()-T0<15000){rl=true;location.reload();return}clearTimeout(toastT);const t=$('#toast');t.innerHTML='Kare güncellendi ✨ <button id="tupd">Yenile</button>';t.classList.add('on');$('#tupd').onclick=()=>{rl=true;location.reload()}})}
(async()=>{
 try{if(window.KARE_MOCK)S.api=snapBatch(window.KARE_MOCK);else S.api=await firebaseApi(acctSlot())}
 catch(e){console.error(e);cur={v:'setup'};draw();return}
 bindAuth();
})();

/* swipe right from the left edge of the feed opens the camera (like Instagram) */
{let ex=null;document.addEventListener('touchstart',e=>{ex=(cur?.v==='home'&&S.me&&!document.querySelector('.sheet,.camwrap')&&e.touches.length===1&&e.touches[0].clientX<28)?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
 document.addEventListener('touchend',e=>{if(!ex)return;const t=e.changedTouches[0],dx=t.clientX-ex.x,dy=Math.abs(t.clientY-ex.y);ex=null;if(dx>70&&dy<60)openCamera('story')},{passive:true})}
