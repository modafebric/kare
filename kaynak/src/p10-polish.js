/* ---------- v5 polish: haptics, emoji picker, story fonts, smooth navigation ---------- */
const haptic=(()=>{let lb=null;return()=>{try{const NH=window.Capacitor?.isNativePlatform?.()&&window.Capacitor.Plugins?.Haptics;if(NH)return NH.impact({style:'LIGHT'}).catch(()=>{});if(navigator.vibrate&&!/iP(hone|ad|od)/.test(navigator.userAgent))return navigator.vibrate(8);
 if(!lb){lb=document.createElement('label');lb.setAttribute('aria-hidden','true');lb.style.cssText='position:fixed;left:-200px;top:0;opacity:0;pointer-events:none';lb.innerHTML='<input type="checkbox" switch tabindex="-1">';lb.addEventListener('click',e=>e.stopPropagation());document.body.append(lb)}lb.click()}catch(e){}}})();

const EMOJI_CATS=[
 ['🕘','Son kullanılanlar',''],
 ['😀','Yüzler','😀 😃 😄 😁 😆 🥹 😅 😂 🤣 🥲 ☺️ 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😝 😜 🤪 🤨 🧐 🤓 😎 🥸 🤩 🥳 🙂‍↕️ 😏 😒 🙂‍↔️ 😞 😔 😟 😕 🙁 ☹️ 😣 😖 😫 😩 🥺 😢 😭 😮‍💨 😤 😠 😡 🤬 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🫣 🤗 🫡 🤔 🫢 🤭 🤫 🤥 😶 🫠 😐 😑 😬 🙄 😯 😦 😧 😮 😲 🥱 😴 🤤 😪 😵 😵‍💫 🫨 🤐 🥴 🤢 🤮 🤧 😷 🤒 🤕 🤑 🤠 😈 👿 👹 👺 🤡 💩 👻 💀 ☠️ 👽 👾 🤖 🎃 😺 😸 😹 😻 😼 😽 🙀 😿 😾'],
 ['👋','İnsanlar','👋 🤚 🖐️ ✋ 🖖 🫱 🫲 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 🫵 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🦵 🦶 👂 👃 🧠 🫀 👀 👁️ 👅 👄 🫦 👶 🧒 👦 👧 🧑 👱 👨 🧔 👩 🧓 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 🥷 👷 🤴 👸 👳 🧕 🤵 👰 🤰 🫄 🤱 👼 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 🧞 🧟 💆 💇 🚶 🧍 🧎 🏃 💃 🕺 👯 🧖 🧗 🏋️ 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧘 🏄 🏊 🤽 🚣 🚴 👫 👭 👬 💏 💑 👪'],
 ['❤️','Kalpler','❤️ 🧡 💛 💚 💙 🩵 💜 🤎 🖤 🩶 🤍 🩷 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 💌 💋 💯 💢 💥 💫 💦 💨 🕳️ 💬 👁️‍🗨️ 🗨️ 🗯️ 💭 💤 ✨ ⭐ 🌟 🔥 🌈'],
 ['🐶','Doğa','🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐒 🐔 🐧 🐦 🐤 🐣 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🐛 🦋 🐌 🐞 🐜 🪰 🐢 🐍 🦎 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🐘 🦛 🦏 🐪 🦒 🦘 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🐈 🐈‍⬛ 🪶 🐓 🦃 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦫 🦦 🦥 🐁 🐀 🐿️ 🦔 🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🍄 🐚 🪨 🌾 💐 🌷 🌹 🥀 🪷 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 🌍 🌏 🪐 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌪️ 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 💧 💦 🫧 ☔ ☂️ 🌊'],
 ['🍕','Yiyecek','🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🫒 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🫕 🥫 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🦪 🍤 🍙 🍚 🍘 🍥 🥠 🥮 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 🍼 ☕ 🫖 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾 🧊 🥄 🍴 🍽️'],
 ['⚽','Etkinlik','⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🩰 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🪘 🎷 🎺 🪗 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🎉 🎊 🎈 🎁 🎀 🪅 🪩 🎂 🕯️'],
 ['✈️','Seyahat','🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍️ 🛺 🚲 🛴 🚨 🚔 🚍 🚘 🚖 ✈️ 🛫 🛬 🛩️ 💺 🛰️ 🚀 🛸 🚁 🛶 ⛵ 🚤 🛥️ 🛳️ ⛴️ 🚢 ⚓ 🚧 ⛽ 🚏 🚦 🗺️ 🗿 🗽 🗼 🏰 🏯 🏟️ 🎡 🎢 🎠 ⛲ ⛱️ 🏖️ 🏝️ 🏜️ 🌋 ⛰️ 🏔️ 🗻 🏕️ ⛺ 🏠 🏡 🏘️ 🏢 🏬 🏣 🏥 🏦 🏨 🏪 🏫 🏩 💒 🏛️ ⛪ 🕌 🕍 🕋 ⛩️ 🌅 🌄 🌠 🎇 🎆 🌇 🌆 🏙️ 🌃 🌌 🌉 🌁 📍'],
 ['💡','Nesneler','⌚ 📱 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🕹️ 💽 💾 💿 📀 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📺 📻 🎙️ ⏱️ ⏰ ⌛ ⏳ 📡 🔋 🔌 💡 🔦 🕯️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🧰 🔧 🔨 🛠️ ⛏️ 🔩 ⚙️ 🧲 🔫 💣 🧨 🔪 🗡️ ⚔️ 🛡️ 🔮 📿 🧿 💈 🔭 🔬 💊 💉 🩸 🧬 🌡️ 🧹 🧺 🧻 🚽 🛁 🧼 🪥 🧽 🛎️ 🔑 🗝️ 🚪 🛋️ 🛏️ 🧸 🖼️ 🛍️ 🛒 🎁 🎈 🎀 🪄 ✉️ 📩 📦 📫 📝 📁 📅 📌 📍 📎 ✂️ 🖊️ ✏️ 🔍 🔒 🔓 👓 🕶️ 🥽 👔 👕 👖 🧣 🧤 🧥 🧦 👗 👘 👙 👚 👛 👜 👝 🎒 👞 👟 🥾 👠 👡 👢 👑 👒 🎩 🎓 🧢 💄 💍 💼'],
 ['🔣','Semboller','❤️ 💯 ✅ ☑️ ✔️ ❌ ❎ ➕ ➖ ➗ ✖️ ♾️ ‼️ ⁉️ ❓ ❔ ❕ ❗ 〰️ ⚠️ 🚸 🔱 ⚜️ 🔰 ♻️ 🆗 🆒 🆕 🆓 🆙 🆘 🔝 🔜 🔛 ✳️ ❇️ ✴️ 💠 🔴 🟠 🟡 🟢 🔵 🟣 🟤 ⚫ ⚪ 🟥 🟧 🟨 🟩 🟦 🟪 🟫 ⬛ ⬜ 🔶 🔷 🔸 🔹 🔺 🔻 ▶️ ⏸️ ⏯️ ⏹️ ⏺️ ⏭️ ⏮️ ⏩ ⏪ 🔀 🔁 🔂 ◀️ 🔼 🔽 ➡️ ⬅️ ⬆️ ⬇️ ↗️ ↘️ ↙️ ↖️ ↕️ ↔️ 🔄 🎵 🎶 💲 ©️ ®️ ™️ 🔔 🔕 📣 📢 ☮️ ✝️ ☪️ 🕉️ ☯️ ✡️ ☸️ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🏳️ 🏴 🏁 🚩 🏳️‍🌈 🇹🇷 🇦🇿 🇩🇪 🇬🇧 🇺🇸 🇫🇷 🇮🇹 🇪🇸 🇳🇱 🇯🇵 🇰🇷 🇧🇷 🇦🇷']];
const emoRecent=()=>ls.json('kare-emo',[]);
const pushRecent2=e=>{const r=[e,...emoRecent().filter(x=>x!==e)].slice(0,24);ls.set('kare-emo',JSON.stringify(r))};
function emojiGridHTML(){const rec=emoRecent();return `<div class="emotabs">${EMOJI_CATS.map(([ic,n],i)=>i===0&&!rec.length?'':`<button type="button" data-ecat="${i}" aria-label="${n}">${ic}</button>`).join('')}</div><div class="emoscroll">${EMOJI_CATS.map(([ic,n,l],i)=>{const list=i===0?rec:l.split(' ').filter(Boolean);return list.length?`<div class="emosec" data-esec="${i}"><h5>${n}</h5><div class="emogrid2">${list.map(e=>`<button type="button" data-emo="${e}">${e}</button>`).join('')}</div></div>`:''}).join('')}</div>`}
function bindEmojiGrid(root,pick){root.addEventListener('click',e=>{const t=e.target.closest('[data-ecat]');if(t){const sec=root.querySelector(`[data-esec="${t.dataset.ecat}"]`),sc=root.querySelector('.emoscroll');if(sec&&sc)sc.scrollTo({top:sec.offsetTop-sc.offsetTop,behavior:'smooth'});return}
 const b=e.target.closest('[data-emo]');if(!b)return;pushRecent2(b.dataset.emo);haptic();pick(b.dataset.emo)})}
function emojiPicker(title,pick,keep){const s=sheet(title||'Emoji',emojiGridHTML());s.classList.add('emosheet');bindEmojiGrid(s,e=>{if(!keep)close(s);pick(e)});return s}
document.addEventListener('click',e=>{const b=e.target.closest('[data-emopick]');if(!b)return;e.preventDefault();const inp=document.querySelector(b.dataset.emopick);if(!inp)return;
 emojiPicker('Emoji ekle',em=>{const st=inp.selectionStart??inp.value.length;inp.value=inp.value.slice(0,st)+em+inp.value.slice(inp.selectionEnd??st);inp.dispatchEvent(new Event('input',{bubbles:true}))},true)});

/* story fonts are loaded only when a story is created or viewed */
let storyFontsLoaded=false;
function loadStoryFonts(){if(storyFontsLoaded)return;storyFontsLoaded=true;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Bungee&family=Caveat+Brush&family=Dancing+Script:wght@700&family=Pacifico&family=Playfair+Display:ital,wght@1,800&family=Righteous&family=Space+Mono:wght@700&family=Inter:wght@800&display=swap';document.head.append(l)}
async function fontsReady(ov){if(!document.fonts)return;try{await Promise.race([Promise.all((ov||[]).filter(o=>o.k==='t').map(o=>document.fonts.load(FONTS[num(o.f,0,FONTS.length-1,0)][1].replace('{s}','48'),String(o.v||'a')))),new Promise(r=>setTimeout(r,2500))])}catch(e){}}
{const st=document.createElement('style');st.textContent=FONTS.map(([,,fam,ex,up],j)=>`.ovt.f${j},.tmodal textarea.f${j},.tmfonts .f${j}{font-family:${fam};${ex||''}${up?'text-transform:uppercase;':''}}`).join('')+'.ovt.f3,.tmodal textarea.f3{text-shadow:0 0 .3em currentColor,0 0 .7em currentColor}';document.head.append(st)}

/* smooth, iOS-like page transitions (View Transitions where supported) */
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function nav(change,dir,y){S.dir='';S.navT=Date.now();document.body.classList.remove('tabhide');const main=$('#main'),busy=document.querySelector('.sheet:not(.out),.story,.camwrap,.callw');
 if(reduceMotion()||busy||!main.animate||!main.firstElementChild){change();draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(y||0));return}
 S.navAnim?.();const r=main.getBoundingClientRect(),hd=$('#hdr'),hr=hd.getBoundingClientRect();
 const ghost=document.createElement('div');ghost.className='navghost';ghost.style.cssText=`position:fixed;left:${r.left}px;width:${r.width}px;top:0;bottom:0;overflow:hidden;pointer-events:none;background:var(--bg);z-index:${dir==='back'?9:4}`;
 const inner=main.cloneNode(true);inner.removeAttribute('id');inner.style.cssText=`position:absolute;left:0;right:0;top:${r.top}px;margin:0`;inner.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));inner.querySelectorAll('video,audio').forEach(v=>{v.removeAttribute('autoplay');v.muted=true;try{v.pause()}catch(e){}});
 const hclone=hd.style.display==='none'?null:hd.cloneNode(true);if(hclone){hclone.removeAttribute('id');hclone.style.cssText=`position:absolute;left:0;right:0;top:0;margin:0;height:${hr.height}px;z-index:2`;ghost.appendChild(hclone)}
 ghost.appendChild(inner);document.body.appendChild(ghost);
 change();draw();scrollTo(0,cur.v==='chat'?document.body.scrollHeight:(y||0));
 const E='cubic-bezier(.32,.72,0,1)',anims=[];const A=(el,k,o)=>{const a=el.animate(k,o);anims.push(a);return a};
 main.style.position='relative';main.style.zIndex=dir==='fwd'?'5':'1';main.style.background='var(--bg)';
 if(dir==='fwd'){A(main,[{transform:'translateX(100%)',boxShadow:'-14px 0 30px rgba(0,0,0,.14)'},{transform:'none',boxShadow:'-14px 0 30px rgba(0,0,0,0)'}],{duration:440,easing:E});A(ghost,[{transform:'none'},{transform:'translateX(-30%)',filter:'brightness(.92)'}],{duration:440,easing:E,fill:'forwards'});A(hd,[{opacity:0},{opacity:1}],{duration:280,easing:'ease'})}
 else if(dir==='back'){A(ghost,[{transform:'none',boxShadow:'-14px 0 30px rgba(0,0,0,.14)'},{transform:'translateX(100%)',boxShadow:'-14px 0 30px rgba(0,0,0,0)'}],{duration:400,easing:E,fill:'forwards'});A(main,[{transform:'translateX(-30%)',filter:'brightness(.92)'},{transform:'none',filter:'none'}],{duration:400,easing:E})}
 else{ghost.style.zIndex=9;A(ghost,[{opacity:1},{opacity:0}],{duration:170,easing:'ease-out',fill:'forwards'});A(main,[{opacity:.4,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,easing:E})}
 const end=()=>{if(!ghost.isConnected)return;ghost.remove();anims.forEach(a=>{try{a.cancel()}catch(e){}});main.style.position=main.style.zIndex=main.style.background='';S.navAnim=null};
 S.navAnim=end;Promise.all(anims.map(a=>a.finished)).then(end,end);setTimeout(end,700)}

/* ===== iPhone düzeltmeleri: klavye / görünür alan (visualViewport) =====
   iOS'ta klavye açılınca düzen alanı küçülmez; sabit (fixed) alt çubuklar klavyenin altında kalır ve sayfa zıplar.
   Klavyenin kapattığı yüksekliği CSS değişkenlerine yazıyoruz: --kb, --vvh, --vvt  (kare-ui.css "iPhone düzeltmeleri") */
(()=>{const vv=window.visualViewport,R=document.documentElement;if(!vv)return;let raf=0,was=false;
 const typing=()=>{const a=document.activeElement;if(!a)return false;if(a.isContentEditable||a.tagName==='TEXTAREA'||a.tagName==='SELECT')return true;return a.tagName==='INPUT'&&!/^(range|checkbox|radio|button|submit|reset|file|color|image)$/i.test(a.type)};
 const upd=()=>{raf=0;const lh=R.clientHeight||innerHeight,top=Math.max(0,Math.round(vv.offsetTop)),hid=lh-vv.height;
  const open=hid>100&&typing()&&vv.scale<1.05;
  const kb=open?Math.max(0,Math.round(lh-vv.height-top)):0;
  R.style.setProperty('--kb',kb+'px');R.style.setProperty('--vvt',(open?top:0)+'px');R.style.setProperty('--vvh',Math.round(open?vv.height:lh)+'px');
  if(open!==was){document.body.classList.toggle('kb',open);
   if(open&&document.getElementById('chat')&&innerHeight+scrollY>=document.body.scrollHeight-kb-260)requestAnimationFrame(()=>scrollTo(scrollX,document.body.scrollHeight))}
  was=open};
 const q=()=>{if(!raf)raf=requestAnimationFrame(upd)};
 vv.addEventListener('resize',q);vv.addEventListener('scroll',q);
 addEventListener('focusin',()=>{q();setTimeout(q,320)});
 addEventListener('focusout',()=>setTimeout(()=>{q();/* iOS bazen klavye kapanınca sayfayı kaymış bırakır */if(!typing()&&vv.offsetTop>0)scrollTo(scrollX,scrollY)},150));
 addEventListener('orientationchange',()=>setTimeout(q,350));addEventListener('resize',q);q()})();
