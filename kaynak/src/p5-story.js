/* ===================== Hikâyeler: düzenleyici ve izleyici ===================== */
S.seenIds=new Set(ls.json('kare-seen',[]));
const allSeen=uid=>{const l=liveStories(uid);return l.length>0&&l.every(s=>S.seenIds.has(s.id))};
function markSeen(id){if(S.seenIds.has(id))return;S.seenIds.add(id);const keep=new Set(S.stories.map(s=>s.id));ls.set('kare-seen',JSON.stringify([...S.seenIds].filter(x=>keep.has(x)).slice(-500)))}
const FONTS=[['Klasik','800 {s}px Inter, system-ui, sans-serif','Inter,system-ui,sans-serif','font-weight:800;font-style:normal;'],['Zarif','italic 700 {s}px Fraunces, Georgia, serif','Fraunces,Georgia,serif','font-weight:700;font-style:italic;'],['Daktilo','700 {s}px "Space Mono", ui-monospace, monospace','"Space Mono",ui-monospace,Menlo,monospace','font-weight:700;font-style:normal;'],['Neon','800 {s}px Inter, system-ui, sans-serif','Inter,system-ui,sans-serif','font-weight:800;font-style:normal;'],
 ['Güçlü','400 {s}px Anton, Impact, sans-serif','Anton,Impact,sans-serif','font-weight:400;font-style:normal;',1],['Poster','400 {s}px "Bebas Neue", Impact, sans-serif','"Bebas Neue",Impact,sans-serif','font-weight:400;font-style:normal;',1],['El Yazısı','400 {s}px Pacifico, cursive','Pacifico,cursive','font-weight:400;font-style:normal;'],['Fırça','400 {s}px "Caveat Brush", cursive','"Caveat Brush",cursive','font-weight:400;font-style:normal;'],
 ['Romantik','700 {s}px "Dancing Script", cursive','"Dancing Script",cursive','font-weight:700;font-style:normal;'],['Edebi','italic 800 {s}px "Playfair Display", serif','"Playfair Display",Georgia,serif','font-weight:800;font-style:italic;'],['Retro','400 {s}px Righteous, sans-serif','Righteous,sans-serif','font-weight:400;font-style:normal;'],['Balon','400 {s}px Bungee, sans-serif','Bungee,sans-serif','font-weight:400;font-style:normal;']];
const SCOLS=['#ffffff','#111111','#ff3047','#ff8a00','#ffd60a','#1fc05a','#1f6bff','#8e5cff','#ff5fa2','#00d1c1','#7cd94a','#a0522d','#ff7f6b','#ffe7a3','#b5e3ff','#c9a0ff','#8a8a8a','#3a2a1a'];
const EMO=['😍','🔥','😂','❤️','✨','🎉','👍','😎','🥳','💯','📍','🎵','🌙','☀️','💪','🙏','😭','🤩','🫶','👀','💥','🌸','🍕','⚽'];
const contrast=c=>{const h=okCol(c).slice(1),r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return(r*299+g*587+b*114)/1000>150?'#111111':'#ffffff'};
const tbg=c=>contrast(c)==='#111111'?'rgba(0,0,0,.6)':'rgba(255,255,255,.8)';
function ovItemHTML(o,i,edit){const x=num(o.x,0,100,50),y=num(o.y,0,100,50),s=num(o.s,2,60,8),rot=num(o.r,-180,180,0),st=`left:${x}%;top:${y}%;--s:${s};transform:translate(-50%,-50%) rotate(${rot}deg)`,di=edit?` data-oi="${i}"`:'';
 if(o.k==='t'){const f=num(o.f,0,FONTS.length-1,0),c=okCol(o.c),bg=o.bg===true?1:num(o.bg,0,2,0),ta=o.a==='l'?'left':o.a==='r'?'right':'center';return `<div class="ovt f${f}${bg?' bg':''}"${di} style="${st};font-size:calc(var(--s)*1cqw);text-align:${ta};${bg===1?`background:${c};color:${contrast(c)}`:bg===2?`background:${tbg(c)};color:${c}`:`color:${c}`}">${esc(String(o.v||'').slice(0,200))}</div>`}
 if(o.k==='e')return `<div class="ove"${di} style="${st};font-size:calc(var(--s)*1cqw)">${esc(String(o.v||'').slice(0,8))}</div>`;
 if(o.k==='poll'){const v=S.votes[o.sid],tot=v?v.c[0]+v.c[1]:0,pc=j=>tot?Math.round(v.c[j]/tot*100):0;return `<div class="stk poll"${di} style="${st}"><b>${esc(String(o.q||'').slice(0,80))}</b><div class="popts">${[0,1].map(j=>`<button data-vote="${j}" class="${v&&v.mine===j?'mine':''}">${v?`<i style="width:${pc(j)}%"></i>`:''}<span>${esc(String(o.o?.[j]||'').slice(0,24))}</span>${v?`<em>${pc(j)}%</em>`:''}</button>`).join('')}</div></div>`}
 if(o.k==='quiz'){const v=S.votes[o.sid],opts=(o.o||[]).slice(0,4),tot=v?v.c.reduce((a,b)=>a+b,0):0,pc=j=>tot?Math.round(v.c[j]/tot*100):0,ans=num(o.a,0,3,0);return `<div class="stk quiz${v?' done':''}${v&&v.mine!==null&&v.mine!==ans?' wrong':''}"${di} style="${st}"><b>${esc(String(o.q||'Test').slice(0,80))}</b>${opts.map((t,j)=>`<button data-vote="${j}" class="qopt${v&&j===ans?' ok':''}${v&&v.mine===j&&j!==ans?' no':''}"><span class="ql">${v?(j===ans?'✓':v.mine===j?'✕':'ABCD'[j]):'ABCD'[j]}</span><span class="qt">${esc(String(t).slice(0,30))}</span>${v?`<em>${pc(j)}%</em>`:''}</button>`).join('')}</div>`}
 if(o.k==='sld'){const v=S.votes[o.sid],avg=v&&v.l?.length?Math.round(v.l.reduce((a,x)=>a+(+x.o||0),0)/v.l.length):null,mine=v?.mine;return `<div class="stk sld"${di} style="${st}"><b>${esc(String(o.q||'').slice(0,80))}</b><div class="sltrack" data-sld><i class="slfill" style="width:${mine??0}%"></i>${avg!==null?`<span class="slavg" style="left:${avg}%">${av(o.u||ME(),18,'no')}</span>`:''}<span class="slknob" style="left:${mine??0}%">${esc(String(o.e||'😍').slice(0,4))}</span></div>${avg!==null?`<small>Ortalama %${avg} · ${v.l.length} kişi</small>`:''}</div>`}
 if(o.k==='cd'){const at=+o.at||0;return `<div class="stk cdown"${di} style="${st}"><b>${esc(String(o.q||'Geri sayım').slice(0,40))}</b><div class="cdv" data-cd="${at}">${cdText(at)}</div><small>${at?new Date(at).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):''}</small></div>`}
 if(o.k==='add')return `<div class="stk addy"${di} style="${st}"><span class="adt">Senin sıran</span><b>${esc(String(o.q||'').slice(0,80))}</b><button class="addb" data-addy>${I.plus} Ekle</button></div>`;
 if(o.k==='q')return `<div class="stk qbox\"${di} style="${st}"><div class="qh">${av(o.u||ME(),26,'no')}</div><b>${esc(String(o.q||'Bana bir soru sor').slice(0,80))}</b><button class="qin" data-qask>Bir şey yaz…</button></div>`;
 if(o.k==='men')return `<button class="stk chipk"${di} data-smen="${esc(o.u)}" style="${st}">@${esc(handle(o.u)).toUpperCase()}</button>`;
 if(o.k==='link'){const u=okLink(o.url);return u?`<a class="stk chipk lnkc"${di} ${edit?'':`href="${esc(u)}" target="_blank" rel="noopener nofollow"`} style="${st}">${I.link.replace('class="i"','class="i" style="width:16px;height:16px"')} ${esc(u.replace(/^https:\/\/(www\.)?/,'').split('/')[0].toUpperCase().slice(0,30))}</a>`:''}
 if(o.k==='post'){const p=findP(o.p);return `<button class="stk postc"${di} data-spost="${esc(o.p)}" style="${st}"><span class="pch">${p?av(p.u,22,'no')+esc(handle(p.u)):'Gönderi'}</span>${p?thumb(p.media?.[0],400):'<div class="sk" style="aspect-ratio:1"></div>'}</button>`}
 return ''}
const ovLayer=(ov,edit)=>Array.isArray(ov)&&ov.length?ov.slice(0,20).map((o,i)=>ovItemHTML(o,i,edit)).join(''):'';

/* ---------- editor ---------- */
async function addStory(preset){loadStoryFonts();let file=preset?.file||null;const bgp=preset&&!preset.file?preset:null;if(!preset){[file]=await pick(false);if(!file)return;if(file.size>95e6)return toast('Dosya çok büyük')}
 const isV=file?file.type.startsWith('video/'):false,url=file?URL.createObjectURL(file):null;let im=null;if(file&&!isV){try{im=await loadImage(url)}catch(e){if(url)URL.revokeObjectURL(url);return toast('Fotoğraf açılamadı')}}
 const E={ov:preset?.ov||[],strokes:[],mode:'',col:'#ffffff',font:0,bg:false,pen:6,mu:null,sel:-1};
 const s=sheet('',`<div class="sedit"><div class="sted" id="sted">${bgp?`<div class="pbg" style="background:${bgp.bg}"></div>`:isV?`<video src="${url}" muted playsinline autoplay loop></video>`:`<img src="${url}" alt="">`}<canvas id="drw"></canvas><div class="ovl edit" id="ovl"></div><div class="trash" id="trash">${I.trash}</div>
  <div class="stop2"><button class="ib" data-se="close" aria-label="Kapat">${I.x}</button><span class="sp"></span><button class="ib" data-se="text" aria-label="Yazı">${I.text}</button><button class="ib" data-se="stk" aria-label="Çıkartma">${I.smile}</button><button class="ib" data-se="draw" aria-label="Çiz">${I.pen}</button><button class="ib" data-se="music" aria-label="Müzik">${I.note}</button><button class="ib" data-se="save" aria-label="Telefona kaydet"><svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg></button></div>
  <div class="dbar" id="dbar"></div><div class="mtagS" id="mtagS"></div></div>
  <div class="sbot"><button class="sbtn" data-se="post" data-cf="0"><span>${av(ME(),26,'no')}</span>Hikâyen</button><button class="sbtn cf" data-se="post" data-cf="1"><span class="star">★</span>Yakın Arkadaşlar</button></div><div class="prog" style="margin:0 16px"><i></i></div>${ROT_HTML('Hikâyeni düzenlemek için telefonunu dik tut')}</div>`,{full:true,pad:0});
 const onRs=()=>requestAnimationFrame(()=>{if(box.isConnected&&box.clientWidth)fit()});addEventListener('resize',onRs);
 s.onclose=()=>{url&&URL.revokeObjectURL(url);edAudio(null);removeEventListener('resize',onRs)};if(preset?.mu){E.mu=preset.mu;setTimeout(()=>edAudio(E.mu),400)}if(preset?.text)setTimeout(()=>s.querySelector('[data-se=text]')?.click(),350);
 const box=s.querySelector('#sted'),lay=s.querySelector('#ovl'),dc=s.querySelector('#drw'),trash=s.querySelector('#trash');
 const fit=()=>{const r=box.getBoundingClientRect();dc.width=Math.round(r.width*2);dc.height=Math.round(r.height*2);redraw()};
 const redraw=()=>{const x=dc.getContext('2d');x.clearRect(0,0,dc.width,dc.height);x.lineCap='round';x.lineJoin='round';for(const st of E.strokes){x.strokeStyle=st.c;x.lineWidth=st.w*dc.width/360;if(st.neon){x.shadowColor=st.c;x.shadowBlur=12}else x.shadowBlur=0;x.beginPath();st.p.forEach(([px,py],k)=>{const X=px*dc.width,Y=py*dc.height;k?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}};
 const paint=()=>{lay.innerHTML=ovLayer(E.ov,true);if(E.sel>=0&&lay.children[E.sel])lay.children[E.sel].classList.add('sel');s.querySelector('#mtagS').innerHTML=E.mu?musChip(E.mu,true):''};
 requestAnimationFrame(()=>{fit();paint()});
 const dbar=()=>{const d=s.querySelector('#dbar');if(E.mode!=='draw'){d.innerHTML='';box.classList.remove('drawing');return}box.classList.add('drawing');
  d.innerHTML=`<div class="cols">${SCOLS.map(c=>`<button data-pc="${c}" class="${c===E.col?'on':''}" style="background:${c}" aria-label="Renk"></button>`).join('')}</div><input type="range" id="pw" min="2" max="24" value="${E.pen}" aria-label="Kalem kalınlığı"><div class="drow"><button class="btn sm" data-se="neon">${E.neon?'Neon ✓':'Neon'}</button><button class="btn sm" data-se="undo">Geri al</button><button class="btn sm pri" data-se="done">Bitti</button></div>`};
 /* drawing */
 let stroke=null;
 dc.addEventListener('pointerdown',e=>{if(E.mode!=='draw')return;dc.setPointerCapture(e.pointerId);const r=dc.getBoundingClientRect();stroke={c:E.col,w:E.pen,neon:!!E.neon,p:[[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]]};E.strokes.push(stroke)});
 dc.addEventListener('pointermove',e=>{if(!stroke)return;const r=dc.getBoundingClientRect();stroke.p.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);redraw()});
 dc.addEventListener('pointerup',()=>stroke=null);dc.addEventListener('pointercancel',()=>stroke=null);
 /* move / pinch / rotate overlay items — two fingers anywhere on the canvas resize & rotate the selected item */
 const pts=new Map();let g0=null,g0p=null;const elOf=i=>lay.querySelector(`[data-oi="${i}"]`);
 const startPinch=()=>{const [a,b]=[...pts.values()],o=E.ov[g0.i];g0={i:g0.i,pinch:1,moved:true,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),s:o.s||8,r:o.r||0,mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2,ox:o.x,oy:o.y}};
 const pick1=i=>{if(E.sel===i)return;E.sel=i;lay.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));elOf(i)?.classList.add('sel')};
 box.addEventListener('pointerdown',e=>{if(E.mode==='draw'||e.target.closest('.stop2,.dbar,.tmodal'))return;const el=e.target.closest('[data-oi]');
  if(!g0){let i=el?+el.dataset.oi:-1;
   if(i<0){if(e.pointerType==='mouse'||!E.ov.length)return;if(!g0p||g0p.id===e.pointerId){g0p={id:e.pointerId,p:[e.clientX,e.clientY]};return}
    const mx=(g0p.p[0]+e.clientX)/2,my=(g0p.p[1]+e.clientY)/2,hit=document.elementFromPoint(mx,my)?.closest?.('[data-oi]');
    if(hit)i=+hit.dataset.oi;else if(E.sel>=0&&E.ov[E.sel])i=E.sel;else{let bd=1e9;lay.querySelectorAll('[data-oi]').forEach(x=>{const q=x.getBoundingClientRect(),d=Math.hypot(q.left+q.width/2-mx,q.top+q.height/2-my);if(d<bd){bd=d;i=+x.dataset.oi}})}
    if(i<0)return;e.preventDefault();pick1(i);pts.set(g0p.id,g0p.p);pts.set(e.pointerId,[e.clientX,e.clientY]);try{box.setPointerCapture(e.pointerId);box.setPointerCapture(g0p.id)}catch(_){}g0={i};g0p=null;startPinch();return}e.preventDefault();pick1(i);const o=E.ov[i];pts.set(e.pointerId,[e.clientX,e.clientY]);try{box.setPointerCapture(e.pointerId)}catch(_){}
   g0={i,x0:e.clientX,y0:e.clientY,ox:o.x,oy:o.y,t:el?Date.now():0,moved:!el};return}
  if(pts.size>=2)return;e.preventDefault();pts.set(e.pointerId,[e.clientX,e.clientY]);try{box.setPointerCapture(e.pointerId)}catch(_){}startPinch()});
 box.addEventListener('pointermove',e=>{if(g0p?.id===e.pointerId)g0p.p=[e.clientX,e.clientY];if(!pts.has(e.pointerId)||!g0)return;pts.set(e.pointerId,[e.clientX,e.clientY]);const o=E.ov[g0.i],el=elOf(g0.i);if(!o||!el)return;const r=box.getBoundingClientRect();
  if(g0.pinch){if(pts.size<2)return;const [a,b]=[...pts.values()];o.s=Math.min(60,Math.max(2,g0.s*Math.hypot(a[0]-b[0],a[1]-b[1])/g0.d));let rr=g0.r+(Math.atan2(b[1]-a[1],b[0]-a[0])-g0.ang)*180/Math.PI;const sn=Math.round(rr/90)*90;if(Math.abs(rr-sn)<5)rr=sn;o.r=Math.round(rr);
   o.x=num(g0.ox+((a[0]+b[0])/2-g0.mx)/r.width*100,2,98,50);o.y=num(g0.oy+((a[1]+b[1])/2-g0.my)/r.height*100,2,98,50);el.style.setProperty('--s',o.s);el.style.left=o.x+'%';el.style.top=o.y+'%';el.style.transform=`translate(-50%,-50%) rotate(${o.r}deg)`;box.classList.add('moving');return}
  if(!g0.moved&&Math.hypot(e.clientX-g0.x0,e.clientY-g0.y0)<6)return;if(!g0.moved){g0.moved=true;box.classList.add('moving')}
  let nx=g0.ox+(e.clientX-g0.x0)/r.width*100;const snap=Math.abs(nx-50)<1.6;if(snap)nx=50;if(snap!==box.classList.contains('gx')){box.classList.toggle('gx',snap);if(snap)haptic()}
  o.x=num(nx,2,98,50);o.y=num(g0.oy+(e.clientY-g0.y0)/r.height*100,2,98,50);el.style.left=o.x+'%';el.style.top=o.y+'%';
  const over=o.y>88;trash.classList.add('on');if(over!==trash.classList.contains('hot')){trash.classList.toggle('hot',over);el.classList.toggle('dying',over);if(over)haptic()}});
 const up=e=>{if(g0p?.id===e.pointerId)g0p=null;if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
  if(pts.size===1&&g0?.pinch){const [p]=[...pts.values()],o=E.ov[g0.i];g0={i:g0.i,x0:p[0],y0:p[1],ox:o.x,oy:o.y,t:0,moved:true};return}
  if(pts.size)return;box.classList.remove('moving','gx');trash.classList.remove('on');const o=g0&&E.ov[g0.i];
  if(o&&o.y>88&&trash.classList.contains('hot')){const el=elOf(g0.i);trash.classList.remove('hot');const k=g0.i;g0=null;if(el){el.classList.add('gone');setTimeout(()=>{E.ov.splice(k,1);E.sel=-1;paint()},160)}else{E.ov.splice(k,1);E.sel=-1;paint()}return}
  trash.classList.remove('hot');
  if(g0&&g0.t&&!g0.moved&&Date.now()-g0.t<300&&o?.k==='t'){const i=g0.i;g0=null;return textModal(E.ov[i],v=>{if(v)Object.assign(E.ov[i],v);else E.ov.splice(i,1);paint()})}g0=null};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  const textModal=(o,done)=>{loadStoryFonts();const m=document.createElement('div');m.className='tmodal';
  let f=num(o?.f??E.font??0,0,FONTS.length-1,0),bg=o?(o.bg===true?1:num(o.bg,0,2,0)):(E.bg===true?1:num(E.bg,0,2,0)),col=o?.c||E.col,sz=num(o?.s??E.tsz??9,3,30,9),al=o?.a||E.al||'c';
  const AL={c:'<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M5 18h14"/></svg>',l:'<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h14"/></svg>',r:'<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M10 12h10M6 18h14"/></svg>'};
  m.innerHTML=`<div class="tmtop"><button type="button" class="tmb" data-tm="al" aria-label="Hizalama"></button><button type="button" class="tmb" data-tm="bg" aria-label="Arka plan"><b>A</b></button><span class="sp"></span><button type="button" class="tmdone" data-tm="ok">Bitti</button></div>
  <div class="tmmid"><div class="tmsz" id="tsz" aria-label="Yazı boyutu"><i></i></div><textarea id="tmi" rows="1" maxlength="200" autocapitalize="sentences">${esc(o?.v||'')}</textarea></div>
  <div class="tmbot"><div class="tmfonts" id="tmf">${FONTS.map(([n],j)=>`<button type="button" data-tf="${j}" class="f${j}">${n}</button>`).join('')}</div><div class="cols tmcols">${SCOLS.map(c=>`<button type="button" data-tc="${c}" style="background:${c}" aria-label="Renk"></button>`).join('')}</div></div>`;
  const ta=m.querySelector('#tmi'),knob=m.querySelector('#tsz i');
  const ap=()=>{ta.className='f'+f+(bg?' bg':'');ta.style.textAlign=al==='l'?'left':al==='r'?'right':'center';ta.style.fontSize=`calc(${sz} * 0.92vw)`;
   ta.style.color=bg===1?contrast(col):col;ta.style.background=bg===1?col:bg===2?tbg(col):'transparent';ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight+2,innerHeight*.42)+'px';
   m.querySelector('[data-tm=al]').innerHTML=AL[al];m.querySelector('[data-tm=bg]').className='tmb bg'+bg;
   m.querySelectorAll('[data-tf]').forEach(b=>b.classList.toggle('on',+b.dataset.tf===f));m.querySelectorAll('[data-tc]').forEach(b=>b.classList.toggle('on',b.dataset.tc===col));
   knob.style.top=(100-(sz-3)/27*100)+'%';E.font=f;E.bg=bg;E.col=col;E.tsz=sz;E.al=al};
  let finished=false;const fin=()=>{if(finished)return;finished=true;const v=ta.value.trim();ta.blur();m.classList.add('out');setTimeout(()=>m.remove(),180);done(v?{k:'t',v,f,bg,c:col,a:al,x:o?.x??50,y:o?.y??42,s:sz,r:o?.r??0}:null)};
  m.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-tf],[data-tc],[data-tm]');if(b){e.preventDefault();haptic();
    if(b.dataset.tf!==undefined){f=+b.dataset.tf;b.scrollIntoView({inline:'center',behavior:'smooth',block:'nearest'})}
    else if(b.dataset.tc)col=b.dataset.tc;else if(b.dataset.tm==='al')al={c:'l',l:'r',r:'c'}[al];else if(b.dataset.tm==='bg')bg=(bg+1)%3;else if(b.dataset.tm==='ok')return fin();
    return ap()}
   if(e.target===m||e.target.classList.contains('tmmid')){e.preventDefault();fin()}});
  m.addEventListener('click',e=>{const b=e.target.closest('[data-tm=ok]');if(b)fin()});
  const sl=m.querySelector('#tsz');let sd=false;const setSz=y=>{const r=sl.getBoundingClientRect();sz=Math.round((3+(1-Math.min(1,Math.max(0,(y-r.top)/r.height)))*27)*2)/2;ap()};
  sl.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();sd=true;try{sl.setPointerCapture(e.pointerId)}catch(_){}sl.classList.add('on');setSz(e.clientY)});sl.addEventListener('pointermove',e=>{if(sd)setSz(e.clientY)});
  ['pointerup','pointercancel'].forEach(t=>sl.addEventListener(t,()=>{sd=false;sl.classList.remove('on')}));
  ta.addEventListener('input',ap);s.querySelector('.sedit').appendChild(m);ap();ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);setTimeout(()=>m.querySelector('.tmfonts .on')?.scrollIntoView({inline:'center',block:'nearest'}),60)};
 s.addEventListener('click',async e=>{const t=e.target,se=t.closest('[data-se]')?.dataset.se;
  if(t.closest('[data-pc]')){E.col=t.closest('[data-pc]').dataset.pc;return dbar()}
  if(se==='close'){const quit=()=>{close(s);preset?.back&&preset.back()};return E.ov.length||E.strokes.length?confirmSheet('Hikâye silinsin mi?','Düzenlemelerin kaybolacak.','Sil',quit):quit()}
  if(se==='text')return textModal(null,v=>{if(v){E.ov.push(v);E.sel=E.ov.length-1;paint()}});
  if(se==='draw'){E.mode=E.mode==='draw'?'':'draw';return dbar()}
  if(se==='done'){E.mode='';return dbar()}
  if(se==='undo'){E.strokes.pop();return redraw()}
  if(se==='neon'){E.neon=!E.neon;return dbar()}
  if(se==='music'){edAudio(null);const m=await musicSheet();if(m){E.mu=m;paint()}if(E.mu)edAudio(E.mu);return}
  if(se==='mudel'){E.mu=null;edAudio(null);paint();return}
  if(se==='stk')return stickerSheet(E,paint);
  /* Instagram gibi: hikâyeyi yazı, çıkartma ve çizimle birlikte telefona kaydet */
  if(se==='save'){const sb=t.closest('[data-se]');if(sb.disabled)return;sb.disabled=true;try{let blob,name;
    if(bgp||!isV){const W=1080,H2=1920,c=document.createElement('canvas');c.width=W;c.height=H2;const x=c.getContext('2d');const flat=E.ov.filter(o=>['t','e'].includes(o.k));
     if(bgp){const gr=x.createLinearGradient(0,0,W,H2);(bgp.cols||['#ff5a36','#e0246b']).forEach((cc,j,a)=>gr.addColorStop(j/(a.length-1||1),cc));x.fillStyle=gr;x.fillRect(0,0,W,H2)}
     else{const r=Math.max(W/im.width,H2/im.height),w=im.width*r,h=im.height*r;x.fillStyle='#000';x.fillRect(0,0,W,H2);x.drawImage(im,(W-w)/2,(H2-h)/2,w,h)}
     await fontsReady(flat);if(E.strokes.length)x.drawImage(dc,0,0,W,H2);drawOverlays(x,W,H2,flat);blob=await canvasBlob(c,'image/jpeg',.92);name='kare-hikaye-'+Date.now()+'.jpg'}
    else{blob=file;name='kare-hikaye-'+Date.now()+'.'+((file.type||'').includes('mp4')?'mp4':(file.type||'').includes('quicktime')?'mov':'webm')}
    await saveToDevice(blob,name);haptic()}catch(e){if(e?.name!=='AbortError')toast('Kaydedilemedi')}finally{sb.disabled=false}return}
  if(se==='post'){const cf=t.closest('[data-se]').dataset.cf==='1';if(cf&&!S.cf.length)return confirmSheet('Yakın arkadaş listen boş','Önce listene kişi eklemen gerekiyor.','Listeyi düzenle',()=>{close(s);go('cf')},false);
   s.querySelectorAll('[data-se=post]').forEach(b=>b.disabled=true);const bar=s.querySelector('.prog i');
   try{const t2=Date.now(),restricted=cf||!!S.me.priv,aud=cf?S.cf:arr(S.me,'ok');let main,dr='';
    const inter=E.ov.filter(o=>!['t','e'].includes(o.k)),flat=E.ov.filter(o=>['t','e'].includes(o.k));
    if(bgp||!isV){const W=1080,H2=1920,c=document.createElement('canvas');c.width=W;c.height=H2;const x=c.getContext('2d');
     if(bgp){const gr=x.createLinearGradient(0,0,W,H2);(bgp.cols||['#ff5a36','#e0246b']).forEach((cc,j,a)=>gr.addColorStop(j/(a.length-1||1),cc));x.fillStyle=gr;x.fillRect(0,0,W,H2)}
     else{const r=Math.max(W/im.width,H2/im.height),w=im.width*r,h=im.height*r;x.fillStyle='#000';x.fillRect(0,0,W,H2);x.drawImage(im,(W-w)/2,(H2-h)/2,w,h)}
     await fontsReady(flat);if(E.strokes.length)x.drawImage(dc,0,0,W,H2);drawOverlays(x,W,H2,flat);
     main=await uploadBlob(await canvasBlob(c,'image/jpeg',.9),f=>bar.style.width=f*90+'%')}
    else{main=await upload(file,f=>bar.style.width=f*80+'%');if(E.strokes.length){const pc=document.createElement('canvas');pc.width=720;pc.height=1280;pc.getContext('2d').drawImage(dc,0,0,720,1280);const r=await uploadBlob(await canvasBlob(pc,'image/png'));dr=r.url}}
    const m=await uploadMusic(E.mu);bar.style.width='100%';
    const st=inter.map(o=>({k:o.k,x:Math.round(o.x*10)/10,y:Math.round(o.y*10)/10,s:Math.round((o.s||8)*10)/10,r:o.r||0,...(o.q?{q:o.q}:{}),...(o.o?{o:o.o}:{}),...(o.a!==undefined?{a:o.a}:{}),...(o.e?{e:o.e}:{}),...(o.at?{at:o.at}:{}),...(o.u?{u:o.u}:{}),...(o.url?{url:o.url}:{}),...(o.p?{p:o.p}:{})}));
    const ov=isV&&!bgp?flat.map(o=>({k:o.k,v:o.v,x:o.x,y:o.y,s:o.s,r:o.r||0,c:o.c||'#ffffff',f:o.f||0,bg:o.bg===true?1:num(o.bg,0,2,0),a:o.a||'c'})):[];
    const sid=(await S.api.addStory({url:main.url,type:isV&&!bgp?'video':'image',dur:Math.min(60,main.dur||0),t:t2,day:dayKey(t2),cf:restricted,gr:cf,aud:restricted?aud.slice(0,500):[],ov,st,...(dr?{dr}:{}),...(m?{mu:m}:{})}))?.id;
    st.filter(o=>o.k==='men'&&o.u&&o.u!==ME()).forEach(o=>S.api.notify(o.u,{k:'smention',th:tf(main.url,'c_fill,ar_1:1,w_120')}).catch(()=>{}));
    s._ok=true;close(s);toast(cf?'Yakın arkadaşlarınla paylaşıldı':'Hikâyen paylaşıldı')}
   catch(er){err(er);s.querySelectorAll('[data-se=post]').forEach(b=>b.disabled=false)}}});
 s.addEventListener('input',e=>{if(e.target.id==='pw')E.pen=+e.target.value})}
function drawOverlays(x,W,H2,ov){for(const o of ov){const px=o.x/100*W,py=o.y/100*H2,fs=(o.s||8)/100*W;x.save();x.translate(px,py);x.rotate((o.r||0)*Math.PI/180);x.textAlign='center';x.textBaseline='middle';
 if(o.k==='e'){x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.fillText(o.v,0,0)}
 else{const f=num(o.f,0,FONTS.length-1,0),bg=o.bg===true?1:num(o.bg,0,2,0),txt=FONTS[f][4]?String(o.v).toLocaleUpperCase('tr'):String(o.v);x.font=FONTS[f][1].replace('{s}',Math.round(fs));const lines=wrapText(x,txt,W*.86),lh=fs*1.2,h=lines.length*lh,w=Math.max(...lines.map(l=>x.measureText(l).width)),ax=o.a==='l'?-w/2:o.a==='r'?w/2:0;x.textAlign=o.a==='l'?'left':o.a==='r'?'right':'center';
  if(bg){x.fillStyle=bg===1?okCol(o.c):tbg(o.c);roundRect(x,-w/2-fs*.35,-h/2-fs*.2,w+fs*.7,h+fs*.4,fs*.3);x.fill();x.fillStyle=bg===1?contrast(o.c):okCol(o.c)}else{x.fillStyle=okCol(o.c);x.shadowColor=f===3?okCol(o.c):'rgba(0,0,0,.45)';x.shadowBlur=f===3?fs*.6:fs*.18}
  lines.forEach((l,i)=>x.fillText(l,ax,-h/2+lh*(i+.5)))}x.restore()}}
function wrapText(x,t,max){const out=[];for(const para of t.split('\n')){let line='';for(const w of para.split(' ')){const tryL=line?line+' '+w:w;if(x.measureText(tryL).width>max&&line){out.push(line);line=w}else line=tryL}out.push(line)}return out}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cdText(at){const d=Math.max(0,at-Date.now());if(!at)return'—';if(!d)return'Bitti 🎉';const D=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60,s2=Math.floor(d/1e3)%60,p=n=>String(n).padStart(2,'0');return(D?`<span>${D}</span><small>gün</small> `:'')+`<span>${p(h)}</span>:<span>${p(m)}</span>:<span>${p(s2)}</span>`}
setInterval(()=>document.querySelectorAll('[data-cd]').forEach(el=>{el.innerHTML=cdText(+el.dataset.cd)}),1000);
function stickerForm2(k,E,paint){const EM=['😍','🔥','😂','😮','😢','👏','💯','❤️','🤩','😎'];
 const f=k==='quiz'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" placeholder="Bir soru sor…"></label><p class="hint">Doğru cevabı seçmek için yanındaki daireye dokun.</p>${[0,1,2,3].map(j=>`<div class="qform"><button type="button" class="chk${j===0?' on g':''}" data-qa="${j}">${I.check}</button><input id="qo${j}" maxlength="30" placeholder="${j<2?'Seçenek '+'ABCD'[j]:'Seçenek '+'ABCD'[j]+' (isteğe bağlı)'}"></div>`).join('')}`
  :k==='sld'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" placeholder="Ne kadar seviyorsun?"></label><p class="sec" style="padding:6px 0">Emoji</p><div class="emrow">${EM.map((e,j)=>`<button type="button" data-sem="${e}" class="${j?'':'on'}">${e}</button>`).join('')}</div>`
  :k==='cd'?`<label class="fld"><span>Başlık</span><input id="sq" maxlength="40" placeholder="Doğum günüm 🎂"></label><label class="fld"><span>Bitiş zamanı</span><input id="sat" type="datetime-local"></label>`
  :`<label class="fld"><span>Ne paylaşılsın?</span><input id="sq" maxlength="80" placeholder="Bugünkü manzaran 🌅"></label><p class="hint">Hikâyeni görenler “Ekle”ye dokunarak aynı konuda kendi hikâyelerini paylaşabilir.</p>`;
 const m=sheet({quiz:'Test',sld:'Emoji kaydırıcı',cd:'Geri sayım',add:'Senin sıran'}[k],f+'<button class="btn pri big w" data-ok>Ekle</button>');let ans=0,em=EM[0];
 if(k==='cd'){const d=new Date(Date.now()+864e5);d.setMinutes(0,0,0);const p=n=>String(n).padStart(2,'0');m.querySelector('#sat').value=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:00`}
 m.addEventListener('click',e=>{const a=e.target.closest('[data-qa]');if(a){ans=+a.dataset.qa;m.querySelectorAll('[data-qa]').forEach(x=>x.classList.toggle('on',x===a));m.querySelectorAll('[data-qa]').forEach(x=>x.classList.toggle('g',x===a))}const se=e.target.closest('[data-sem]');if(se){em=se.dataset.sem;m.querySelectorAll('[data-sem]').forEach(x=>x.classList.toggle('on',x===se))}});
 setTimeout(()=>m.querySelector('#sq')?.focus(),300);
 m.querySelector('[data-ok]').onclick=()=>{const q=m.querySelector('#sq').value.trim();
  if(k==='quiz'){const o=[0,1,2,3].map(j=>m.querySelector('#qo'+j).value.trim());const keep=o.map((t,j)=>[t,j]).filter(([t])=>t);if(keep.length<2)return toast('En az 2 seçenek yaz');if(!o[ans])return toast('Doğru cevap boş olamaz');E.ov.push({k:'quiz',q:q||'Test',o:keep.map(x=>x[0]),a:keep.findIndex(x=>x[1]===ans),x:50,y:55,s:8})}
  else if(k==='sld')E.ov.push({k:'sld',q,e:em,u:ME(),x:50,y:55,s:8});
  else if(k==='cd'){const at=new Date(m.querySelector('#sat').value).getTime();if(!at||at<Date.now())return toast('Gelecekte bir zaman seç');E.ov.push({k:'cd',q:q||'Geri sayım',at,x:50,y:55,s:8})}
  else{if(!q)return toast('Bir konu yaz');E.ov.push({k:'add',q,x:50,y:62,s:8})}
  close(m);paint()}}
function stickerSheet(E,paint){const s=sheet('Çıkartmalar',`<div class="stkgrid"><button data-sk="poll">${I.poll} Anket</button><button data-sk="q">${I.quest} Sorular</button><button data-sk="men">${I.at} Bahset</button><button data-sk="link">${I.link} Bağlantı</button><button data-sk="quiz">✅ Test</button><button data-sk="sld">😍 Emoji kaydırıcı</button><button data-sk="cd">⏳ Geri sayım</button><button data-sk="add">🔁 Senin sıran</button></div>${emojiGridHTML()}`);s.classList.add('emosheet');bindEmojiGrid(s,()=>{});
 s.addEventListener('click',e=>{const b=e.target.closest('[data-emo],[data-sk]');if(!b)return;
  if(b.dataset.emo){close(s);E.ov.push({k:'e',v:b.dataset.emo,x:50,y:50,s:18});return paint()}
  const k=b.dataset.sk;close(s);
  if(['poll','quiz','sld'].includes(k)&&E.ov.some(o=>['poll','quiz','sld'].includes(o.k)))return toast('Bir hikâyede tek bir anket, test ya da kaydırıcı olabilir');
  if(k==='quiz'||k==='sld'||k==='cd'||k==='add')return stickerForm2(k,E,paint);
  if(k==='men')return pickUser('Kimden bahsetmek istiyorsun?',u=>{E.ov.push({k:'men',u,x:50,y:60,s:8});paint()});
  const f=k==='poll'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" placeholder="Bir soru sor…"></label><label class="fld"><span>1. seçenek</span><input id="so1" maxlength="24" value="Evet"></label><label class="fld"><span>2. seçenek</span><input id="so2" maxlength="24" value="Hayır"></label>`:k==='q'?`<label class="fld"><span>Soru</span><input id="sq" maxlength="80" value="Bana bir soru sor"></label>`:`<label class="fld"><span>Bağlantı (https://…)</span><input id="sl" type="url" inputmode="url" autocapitalize="none" placeholder="https://"></label>`;
  const m=sheet(k==='poll'?'Anket':k==='q'?'Soru kutusu':'Bağlantı',f+'<button class="btn pri big w" data-ok>Ekle</button>');
  m.querySelector('[data-ok]').onclick=()=>{if(k==='poll'){const q=m.querySelector('#sq').value.trim(),a=m.querySelector('#so1').value.trim()||'Evet',b2=m.querySelector('#so2').value.trim()||'Hayır';E.ov.push({k:'poll',q,o:[a,b2],x:50,y:55,s:8})}
   else if(k==='q')E.ov.push({k:'q',q:m.querySelector('#sq').value.trim()||'Bana bir soru sor',u:ME(),x:50,y:55,s:8});
   else{const u=okLink(m.querySelector('#sl').value.trim());if(!u)return toast('Bağlantı https:// ile başlamalı');E.ov.push({k:'link',url:u,x:50,y:70,s:8})}close(m);paint()}})}

/* ---------- viewer ---------- */
let SV=null;
function storyQueue(start){const users=[...new Set(S.stories.filter(s=>s.u!==ME()&&Date.now()-s.t<DAY&&S.users[s.u]&&!hidden(s.u)&&!muted(s.u)).map(s=>s.u))].sort((a,b)=>allSeen(a)-allSeen(b)||(liveStories(b).at(-1)?.t||0)-(liveStories(a).at(-1)?.t||0));const i=users.indexOf(start);return i<0?[start]:users.slice(i)}
function openStory(uid,hl,single){loadStoryFonts();const hlRef=hl||null;
 let list;if(hl)list=[{u:uid,hl:1,items:hl.items.map((x,i)=>({...x,id:x.sid||hl.id+'_'+i,u:uid}))}];
 else if(single)list=[{u:uid,hl:1,items:[single]}];
 else list=(uid===ME()?[uid]:storyQueue(uid)).map(u=>({u,items:liveStories(u)}));
 list=list.filter(x=>x.items.length);if(!list.length)return;
 const el=document.createElement('div');el.className='story';el.innerHTML='<div class="sw"></div>';document.body.appendChild(el);document.body.classList.add('noscroll');
 const g0=list[0],firstUnseen=g0.hl?0:Math.max(0,g0.items.findIndex(s=>!S.seenIds.has(s.id)));
 SV={hlRef,el,list,ui:0,i:g0.u===ME()?0:firstUnseen,t0:performance.now(),e:0,paused:false};showSeg();
 let p0=null;el.addEventListener('pointerdown',e=>{if(e.target.closest('input,button,form,a,.stk'))return;p0={x:e.clientX,y:e.clientY,t:performance.now()};pause(true)});
 el.addEventListener('pointermove',e=>{if(!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y,sw=el.querySelector('.sw');
  if(!p0.ax){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;p0.ax=Math.abs(dx)>Math.abs(dy)?'x':'y'}
  if(p0.ax==='y'){if(dy>0)sw.style.transform=`translateY(${dy*.6}px) scale(${1-Math.min(.15,dy/2000)})`;return}
  const W=innerWidth,edge=(dx<0&&SV.ui>=SV.list.length-1)||(dx>0&&SV.ui<=0),pr=Math.min(1,Math.abs(dx)/W)*(edge?.35:1);
  sw.style.transition='none';sw.style.transformOrigin=dx<0?'100% 50%':'0 50%';sw.style.transform=`translateX(${Math.sign(dx)*pr*W}px) rotateY(${(dx<0?85:-85)*pr}deg)`;sw.style.filter=`brightness(${1-pr*.45})`;p0.lx=e.clientX;p0.lt=performance.now()});
 el.addEventListener('pointerup',e=>{if(!SV||!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y,dt=performance.now()-p0.t,ax=p0.ax,vel=p0.lt?(e.clientX-p0.lx)/Math.max(8,performance.now()-p0.lt):0;p0=null;const sw=el.querySelector('.sw');
  if(ax==='x'){const W=innerWidth,d=dx<0?1:-1,nx=SV.ui+d,ok=nx>=0&&nx<SV.list.length,go=Math.abs(dx)>W*.28||(Math.abs(dx)>30&&Math.abs(vel)>.45&&Math.sign(vel)===Math.sign(dx));
   const cur0=sw.style.transform;sw.style.filter='';
   if(go&&ok){const a=sw.animate([{transform:cur0,filter:sw.style.filter||'brightness(1)'},{transform:`translateX(${-d*W}px) rotateY(${d*85}deg)`,filter:'brightness(.5)'}],{duration:Math.max(120,260*(1-Math.abs(dx)/W)),easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'});
    a.onfinish=()=>{a.cancel();sw.style.transform='';sw.style.transformOrigin='';sw.style.transition='';pause(false);jumpUser(d);haptic()};return}
   if(go&&!ok&&d>0){sw.style.transform='';return closeStory()}
   sw.animate([{transform:cur0},{transform:'none'}],{duration:320,easing:'cubic-bezier(.32,.72,0,1)'});sw.style.transform='';sw.style.transformOrigin='';sw.style.transition='';pause(false);return}
  sw.style.transform='';
  if(dy>100&&Math.abs(dy)>Math.abs(dx))return closeStory();if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)){pause(false);return jumpUser(dx<0?1:-1)}
  pause(false);if(dt<250)e.clientX<innerWidth/3?step(-1):step(1)});
 // iOS cancels the pointer on system gestures (Control Center, home bar): don't leave the story paused/half-swiped
 el.addEventListener('pointercancel',()=>{if(!SV||!p0)return;p0=null;const sw=el.querySelector('.sw');sw.style.transform='';sw.style.transformOrigin='';sw.style.transition='';sw.style.filter='';pause(false)});
 requestAnimationFrame(tick)}
document.addEventListener('visibilitychange',()=>{if(!SV)return;if(document.hidden){pause(true);SV.bg=true}else if(SV.bg){SV.bg=false;pause(false)}});
function pause(y){if(!SV)return;if(y&&!SV.paused){SV.paused=true;SV.e=performance.now()-SV.t0;SV.el.querySelector('.sw>video')?.pause();mus.pause()}else if(!y&&SV.paused&&!SV.hold){SV.paused=false;SV.t0=performance.now()-SV.e;SV.el.querySelector('.sw>video')?.play().catch(()=>{});if(SV.cur?.mu)mus.play().catch(()=>{})}}
function segDur(it){return it.type==='video'?Math.max(3,Math.min(60,it.dur||15))*1000:it.st?.length?8000:5500}
function jumpUser(d){const n=SV.ui+d;if(n<0||n>=SV.list.length)return closeStory();SV.ui=n;const g=SV.list[n];SV.i=g.hl?0:Math.max(0,g.items.findIndex(s=>!S.seenIds.has(s.id)));showSeg();const sw=SV.el.querySelector('.sw');sw.classList.remove('cubeL','cubeR');void sw.offsetWidth;sw.classList.add(d>0?'cubeL':'cubeR')}
async function loadVotes(it){const p=(it.st||[]).find(o=>['poll','quiz','sld'].includes(o.k));if(!p)return;try{const l=await S.api.votes(it.id),c=[0,0,0,0];let mine=null;l.forEach(v=>{if(v.o>=0&&v.o<=3&&p.k!=='sld')c[v.o]++;if(v.id===ME())mine=v.o});if(mine!==null||it.u===ME()){S.votes[it.id]={c,mine,l};if(SV?.cur===it)paintStk(it)}}catch(e){}}
function paintStk(it){const box=SV?.el.querySelector('.ovl.ovst');if(!box)return;(it.st||[]).forEach(o=>{if(o.k==='post'&&o.p&&!findP(o.p)&&!(o.p in S.single)){S.single[o.p]=null;S.api.getPost(o.p).then(x=>{S.single[o.p]=x||{gone:1};if(SV?.cur===it)paintStk(it)}).catch(()=>{S.single[o.p]={gone:1}})}});box.innerHTML=ovLayer((it.st||[]).map(o=>({...o,sid:it.id,u:o.k==='q'?it.u:o.u})))}
function showSeg(){const g=SV.list[SV.ui],it=g.items[SV.i];if(!it)return closeStory();const u=g.u,mine=u===ME();SV.cur=it;
 if(!g.hl){markSeen(it.id);if(!mine&&!S.viewed.has(it.id)){S.viewed.add(it.id);S.api.addView(it.id).catch(()=>{})}}
 const media=it.type==='video'?`<video src="${esc(tf(it.url,'q_auto'))}" playsinline autoplay ${it.mu||S.sMute?'muted':''}></video>`:`<img src="${esc(tf(it.url,'c_limit,w_1080,q_auto,f_auto'))}" alt="">`;
 SV.el.querySelector('.sw').innerHTML=`${okUrl(it.url)?media:''}${okUrl(it.dr)?`<img class="drl" src="${esc(it.dr)}" alt="">`:''}<div class="ovl">${ovLayer(it.ov)}</div><div class="ovl ovst"></div>${it.mu?`<div class="vmus">${musChip(it.mu)}</div>`:''}<div class="bars">${g.items.map((_,j)=>`<div><i style="width:${j<SV.i?100:0}%"></i></div>`).join('')}</div>
 <div class="stop"><button data-sgo="${esc(u)}" class="sgo">${av(u,32,'no')}<div><b>${esc(handle(u))}</b> <small>${ago(it.t)}</small> ${it.gr??(it.cf&&!U(u).priv)?'<span class="cfb">★</span>':''}${it.mu?`<small class="mtag">♪ ${esc(it.mu.n)}${it.mu.ar?' · '+esc(it.mu.ar):''}</small>`:''}</div></button><span class="sp"></span>${it.mu||it.type==='video'?`<button class="ib" data-smute aria-label="Ses">${S.sMute?I.mute:I.vol}</button>`:''}<button class="ib" data-smenu aria-label="Seçenekler">${I.dots}</button><button class="ib" data-sx aria-label="Kapat">${I.x}</button></div>
 ${mine&&!g.hl?`<button class="vw" data-views>${I.eye} Etkinlik</button>`:!mine?`<div class="qrx" id="qrx">${['😂','😮','😍','😢','👏','🔥','🎉','💯'].map(e=>`<button data-qrx="${e}">${e}</button>`).join('')}</div><form class="srep"><input placeholder="Mesaj gönder…" maxlength="500" enterkeyhint="send"><button type="button" class="ib" data-slk aria-label="Beğen">${I.heart}</button><button class="ib" aria-label="Gönder">${I.send}</button></form>`:''}`;
 paintStk(it);loadVotes(it);
 const v=SV.el.querySelector('.sw>video');if(v)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});
 if(it.mu&&muOk(it.mu.url)){mus.dataset.p='';mus.muted=!!S.sMute;playMu(it.mu,'s'+it.id)}else mus.pause();
 const f=SV.el.querySelector('.srep');
 if(f){const inp=f.querySelector('input'),q=SV.el.querySelector('#qrx');inp.onfocus=()=>{SV.hold=true;pause(true);q.classList.add('on')};inp.onblur=()=>{setTimeout(()=>{q.classList.remove('on');if(SV){SV.hold=false;pause(false)}},150)};
  f.onsubmit=e=>{e.preventDefault();const x=inp.value.trim();if(!x)return;sendDM(u,{k:'story',x:x.slice(0,500),url:it.url});inp.value='';inp.blur();toast('Mesaj gönderildi')};
  f.querySelector('[data-slk]').onclick=e=>{const b=e.currentTarget;if(b.classList.contains('liked'))return;b.classList.add('liked');S.api.notify(u,{k:'slike',th:tf(it.url,'c_fill,ar_1:1,w_120')}).catch(()=>{})}}
 SV.t0=performance.now();SV.e=0;SV.paused=false;SV.hold=false}
function step(d){SV.i+=d;const g=SV.list[SV.ui];if(SV.i>=g.items.length){SV.ui++;SV.i=0;if(SV.ui>=SV.list.length)return closeStory();const n=SV.list[SV.ui];SV.i=n.hl?0:Math.max(0,n.items.findIndex(s=>!S.seenIds.has(s.id)))}else if(SV.i<0){if(SV.ui>0){SV.ui--;SV.i=SV.list[SV.ui].items.length-1}else SV.i=0}showSeg()}
function tick(){if(!SV)return;const e=SV.paused?SV.e:performance.now()-SV.t0,d=segDur(SV.cur||{}),b=SV.el.querySelectorAll('.bars i')[SV.i];if(b)b.style.width=Math.min(100,e/d*100)+'%';if(e>=d)step(1);requestAnimationFrame(tick)}
function closeStory(){if(!SV)return;{const el=SV.el;el.classList.add('out');setTimeout(()=>el.remove(),240)}SV=null;mus.pause();mus.muted=false;if(!document.querySelector('.sheet:not(.out)'))document.body.classList.remove('noscroll');draw(true)}
function storySheet(html,title){pause(true);SV.hold=true;const s=sheet(title,html);s.style.zIndex=70;s.onclose=()=>{if(SV){SV.hold=false;pause(false)}};return s}
document.addEventListener('click',async e=>{if(!SV||!e.target.closest('.story'))return;const t=e.target,c=x=>t.closest(x),it=SV.cur,g=SV.list[SV.ui],u=g.u;
 if(c('[data-sx]'))return closeStory();
 if(c('[data-sgo]')){closeStory();return u===ME()?tab('me'):go('user',u)}
 if(c('[data-smen]')){const m=c('[data-smen]').dataset.smen;closeStory();return m===ME()?tab('me'):go('user',m)}
 if(c('[data-spost]')){const p=c('[data-spost]').dataset.spost;closeStory();return go('post',p)}
 if(c('[data-qrx]')){const em=c('[data-qrx]').dataset.qrx;sendDM(u,{k:'story',x:em,url:it.url});const fx=document.createElement('div');fx.className='burst';fx.textContent=em;SV.el.appendChild(fx);setTimeout(()=>fx.remove(),900);SV.el.querySelector('.srep input')?.blur();return}
 if(c('[data-vote]')){if(u===ME()||S.votes[it.id])return;const o=+c('[data-vote]').dataset.vote;haptic();try{await S.api.vote(it.id,o);await loadVotes(it);if(!S.votes[it.id]){const cc=[0,0,0,0];cc[o]=1;S.votes[it.id]={c:cc,mine:o,l:[{id:ME(),o}]};paintStk(it)}const qz=(it.st||[]).find(x=>x.k==='quiz');if(qz)toast(o===num(qz.a,0,3,0)?'Doğru cevap! 🎉':'Yanlış cevap 😅')}catch(er){err(er)}return}
 if(c('[data-addy]')){const ad=(it.st||[]).find(x=>x.k==='add');closeStory();return openCamera('story',{ov:[{k:'add',q:ad?.q||'',x:50,y:72,s:8}]})}
 if(c('[data-qask]')){if(u===ME())return showActivity(it);const s=storySheet(`<label class="fld"><span>${esc((it.st||[]).find(o=>o.k==='q')?.q||'Soru')}</span><textarea id="qa" rows="3" maxlength="200" placeholder="Yanıtını yaz…"></textarea></label><button class="btn pri big w" data-ok>Gönder</button>`,'Yanıtla');setTimeout(()=>s.querySelector('#qa').focus(),300);
  s.querySelector('[data-ok]').onclick=async()=>{const x=s.querySelector('#qa').value.trim();if(!x)return;try{await S.api.answer(it.id,x);S.api.notify(u,{k:'ans',x:x.slice(0,80),th:tf(it.url,'c_fill,ar_1:1,w_120')}).catch(()=>{});close(s);toast('Yanıtın gönderildi')}catch(er){err(er)}};return}
 if(c('[data-views]'))return showActivity(it);
 if(c('[data-smenu]')){pause(true);SV.hold=true;const items=u===ME()&&g.hl&&SV.hlRef?[{t:'Öne çıkanı düzenle',ic:I.edit,f:()=>{const h=SV.hlRef;closeStory();hlEdit(u,h)}}]:u===ME()&&!g.hl?[{t:'Etkinlik',ic:I.eye,f:()=>showActivity(it)},{t:'Öne çıkanlara ekle',ic:I.star,f:()=>addToHighlight(it)},{t:'Fotoğrafı kaydet',ic:I.arch,f:()=>{window.open(tf(it.url,'fl_attachment'),'_blank')}},{t:'Sil',ic:I.trash,cls:'red',f:()=>confirmSheet('Hikâye silinsin mi?','','Sil',()=>{S.api.delStory(it.id).then(()=>toast('Hikâye silindi'),err);closeStory()})}]
  :[u!==ME()?{t:muted(u)?'Sesi aç':'Sessize al',ic:I.bellOff,f:()=>toggleMute(u)}:null,u!==ME()?{t:'Şikâyet et',ic:I.flag,cls:'red',f:()=>reportSheet('story',it.id)}:null,{t:'Profile git',ic:I.users,f:()=>{closeStory();u===ME()?tab('me'):go('user',u)}}];
  const m=menuSheet(items);m.style.zIndex=70;m.onclose=()=>{if(SV){SV.hold=false;pause(false)}}}});
async function showActivity(it){const s=storySheet('<div class="empty">Yükleniyor…</div>','Etkinlik');try{const [vw,vt,an]=await Promise.all([S.api.views(it.id),(it.st||[]).some(o=>['poll','quiz','sld'].includes(o.k))?S.api.votes(it.id):[],(it.st||[]).some(o=>o.k==='q')?S.api.answers(it.id):[]]);
 {const miss=[...new Set([...vw,...vt,...an].map(x=>x.id))].filter(x=>UID_OK.test(x)&&!(x in USERS_RAW));if(miss.length&&S.api.getUsers)try{usersPut(await S.api.getUsers(miss))}catch(_){}}
 const poll=(it.st||[]).find(o=>o.k==='poll'),quiz=(it.st||[]).find(o=>o.k==='quiz'),sld=(it.st||[]).find(o=>o.k==='sld');const vl=vw.filter(x=>S.users[x.id]).sort((a,b)=>b.t-a.t);
 s.querySelector('.cbody').innerHTML=(quiz?`<p class="sec" style="padding:4px 0">Test: ${esc(quiz.q||'')}</p>${(quiz.o||[]).map((t,j)=>`<div class="pres"><b>${j===num(quiz.a,0,3,0)?'✓ ':''}${esc(t)}</b> · ${vt.filter(v=>v.o===j).length} kişi<div class="stack2">${vt.filter(v=>v.o===j&&S.users[v.id]).slice(0,8).map(v=>av(v.id,24,'no')).join('')}</div></div>`).join('')}`:'')+(sld?`<p class="sec" style="padding:4px 0">${esc(sld.e||'😍')} ${esc(sld.q||'Kaydırıcı')} · ortalama %${vt.length?Math.round(vt.reduce((a,v)=>a+(+v.o||0),0)/vt.length):0}</p><div class="ul" style="margin:0 -16px">${vt.filter(v=>S.users[v.id]).sort((a,b)=>b.o-a.o).map(v=>`<div>${av(v.id,32,'no')}<div class="tx"><b>${esc(handle(v.id))}</b></div><span class="slres"><i style="width:${+v.o||0}%"></i></span><b>%${+v.o||0}</b></div>`).join('')}</div>`:'')+(poll?`<p class="sec" style="padding:4px 0">Anket: ${esc(poll.q||'')}</p>${[0,1].map(j=>`<div class="pres"><b>${esc(poll.o?.[j]||'')}</b> · ${vt.filter(v=>v.o===j).length} oy<div class="stack2">${vt.filter(v=>v.o===j&&S.users[v.id]).slice(0,8).map(v=>av(v.id,24,'no')).join('')}</div></div>`).join('')}`:'')+
 (an.length?`<p class="sec" style="padding:12px 0 4px">Yanıtlar (${an.length})</p><div class="ul" style="margin:0 -16px">${an.filter(a=>S.users[a.id]).map(a=>`<div>${av(a.id,40,'no')}<div class="tx"><b>${esc(handle(a.id))}</b><small style="color:var(--ink)">${esc(a.x)}</small></div><button class="btn sm" data-ansrep="${esc(a.id)}|${esc(a.x)}">Yanıtla</button></div>`).join('')}</div>`:'')+
 `<p class="sec" style="padding:12px 0 4px">${I.eye.replace('class="i"','class="i" style="display:inline;width:18px;height:18px;vertical-align:-3px"')} ${vl.length} kişi gördü</p>`+(vl.length?`<div class="ul" style="margin:0 -16px">${vl.map(x=>`<div>${av(x.id,40,'no')}<div class="tx"><b>${esc(handle(x.id))}</b><small>${ago(x.t)}</small></div>${arr(it,'likers').includes(x.id)?'<span style="color:var(--red)">♥</span>':''}<button class="ib" data-go2="${esc(cidOf(x.id))}" aria-label="Mesaj">${I.send}</button></div>`).join('')}</div>`:'<p class="mute">Henüz kimse görmedi.</p>');
 s.addEventListener('click',e=>{const b=e.target.closest('[data-go2]');if(b){close(s);closeStory();go('chat',b.dataset.go2)}const r=e.target.closest('[data-ansrep]');if(r){const ar=r.dataset.ansrep,k=ar.indexOf('|'),uid=ar.slice(0,k),x=ar.slice(k+1);close(s);closeStory();go('chat',cidOf(uid));setTimeout(()=>{const i=$('#cin');if(i){i.value='“'+x.slice(0,60)+'” → ';i.focus()}},400)}})}catch(e){s.querySelector('.cbody').innerHTML='<div class="empty">Yüklenemedi.</div>'}}

/* ---------- highlights ---------- */
async function addToHighlight(it){if(!S.hl[ME()])await loadHl(ME(),true);if(!SV)return;const mine=S.hl[ME()]||[];const s=storySheet(`<div class="ul" style="margin:0 -16px"><button data-nh>${`<span class="hic">${I.plus}</span>`}<div class="tx"><b>Yeni öne çıkan</b></div></button>${mine.map(h=>`<button data-hid="${esc(h.id)}"><span class="hlc">${thumb(h.cover||h.items?.[0],120)}</span><div class="tx"><b>${esc(h.title)}</b><small>${(h.items||[]).length} hikâye</small></div></button>`).join('')}</div>`,'Öne çıkanlara ekle');
 const item={sid:it.id,url:it.url,type:it.type,t:it.t,...(it.mu?{mu:it.mu}:{}),...(it.ov?.length?{ov:it.ov}:{}),...(it.st?.length?{st:it.st}:{}),...(it.dr?{dr:it.dr}:{})};
 s.addEventListener('click',async e=>{if(e.target.closest('[data-nh]')){close(s);const t=await promptSheet('Öne çıkan adı','Örn: Tatil',16);if(!t)return;try{await S.api.addHighlight({title:t,items:[item],t:Date.now()});delete S.hl[ME()];loadHl(ME());toast('Öne çıkanlara eklendi')}catch(er){err(er)}return}
  const b=e.target.closest('[data-hid]');if(!b)return;const h=mine.find(x=>x.id===b.dataset.hid);close(s);try{await S.api.updateHighlight(h.id,{items:[...(h.items||[]),item].slice(-100)});delete S.hl[ME()];loadHl(ME());toast(h.title+' öne çıkanına eklendi')}catch(er){err(er)}})}
function promptSheet(title,ph,max=60,val=''){return new Promise(res=>{const s=sheet(title,`<input class="pin1" id="pi" maxlength="${max}" placeholder="${esc(ph)}" value="${esc(val)}"><button class="btn pri big w" data-ok>Tamam</button>`);let done=false;s.onclose=()=>{if(!done)res(null)};setTimeout(()=>s.querySelector('#pi').focus(),300);
 s.querySelector('[data-ok]').onclick=()=>{done=true;const v=s.querySelector('#pi').value.trim();close(s);res(v||null)};s.querySelector('#pi').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();s.querySelector('[data-ok]').click()}})})}
async function newHighlight(){const mine=S.stories.filter(s=>s.u===ME()).sort((a,b)=>b.t-a.t);if(!mine.length)return toast('Önce bir hikâye paylaş, sonra öne çıkanlara ekleyebilirsin');const sel=[];
 const s=sheet('Yeni öne çıkan',`<label class="fld"><span>Başlık</span><input id="ht" maxlength="16" placeholder="Örn: Tatil"></label><span class="hint">Hikâyeleri seç. İlk seçtiğin kapak olur.</span><div class="pick">${mine.map(x=>`<button data-sid="${esc(x.id)}">${thumb(x,300,'9:16')}<span class="pdate">${new Date(x.t).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</span><b class="pn"></b></button>`).join('')}</div>`,{nx:'<button class="nx" data-ok>Ekle</button>'});
 s.addEventListener('click',async e=>{const b=e.target.closest('[data-sid]');if(b){const id=b.dataset.sid,k=sel.indexOf(id);k<0?sel.push(id):sel.splice(k,1);s.querySelectorAll('[data-sid]').forEach(x=>{const n=sel.indexOf(x.dataset.sid);x.classList.toggle('on',n>=0);x.querySelector('.pn').textContent=n>=0?n+1:''});return}
  const ok=e.target.closest('[data-ok]');if(!ok||ok.disabled)return;if(!sel.length)return toast('En az bir hikâye seç');const title=s.querySelector('#ht').value.trim()||'Öne çıkan';ok.disabled=true;
  try{const items=sel.map(id=>mine.find(x=>x.id===id)).map(x=>({sid:x.id,url:x.url,type:x.type,t:x.t,...(x.mu?{mu:x.mu}:{}),...(x.ov?.length?{ov:x.ov}:{}),...(x.st?.length?{st:x.st}:{}),...(x.dr?{dr:x.dr}:{})}));await S.api.addHighlight({title:title.slice(0,16),cover:items[0],items,t:Date.now()});close(s);delete S.hl[ME()];loadHl(ME());toast('Öne çıkanlara eklendi')}catch(er){err(er);ok.disabled=false}})}

/* emoji slider interaction in the story viewer */
document.addEventListener('pointerdown',e=>{const tr=e.target.closest('.story [data-sld]');if(!tr||!SV)return;const it=SV.cur,g=SV.list[SV.ui];if(g.u===ME()||S.votes[it.id])return;e.preventDefault();e.stopPropagation();pause(true);SV.hold=true;
 const knob=tr.querySelector('.slknob'),fill=tr.querySelector('.slfill');let v=0;const set=x=>{const r=tr.getBoundingClientRect();v=Math.round(Math.min(1,Math.max(0,(x-r.left)/r.width))*100);knob.style.left=v+'%';fill.style.width=v+'%';knob.style.transform=`translate(-50%,-50%) scale(${1+v/120})`};set(e.clientX);try{tr.setPointerCapture(e.pointerId)}catch(_){}
 const mv=ev=>set(ev.clientX),up=async()=>{tr.removeEventListener('pointermove',mv);tr.removeEventListener('pointerup',up);tr.removeEventListener('pointercancel',up);SV.hold=false;pause(false);haptic();
  try{await S.api.vote(it.id,v);await loadVotes(it);if(!S.votes[it.id]){S.votes[it.id]={c:[0,0,0,0],mine:v,l:[{id:ME(),o:v}]};paintStk(it)}}catch(er){err(er)}};
 tr.addEventListener('pointermove',mv);tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up)},true);
