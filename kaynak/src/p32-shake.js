/* ---------- Çevremi getir (salla ve bul) ----------
   Telefonunu salla: aynı anda (±15 sn) yakınında (yaklaşık 1 km) telefonunu sallayan Kare kullanıcıları listelenir.
   Gizlilik: yalnızca kaba bölge kodu (geohash, ~1 km) ve kullanıcı adı yazılır; tam konum hiçbir yerde saklanmaz,
   mesafe gösterilmez, kayıt 20 sn sonra silinir. Yalnızca o an sallayanlar birbirini görür. */
const GH32='0123456789bcdefghjkmnpqrstuvwxyz';
function geohash(lat,lon,p=6){let mi=[-90,90],mo=[-180,180],h='',b=0,ch=0,ev=true;while(h.length<p){const r=ev?mo:mi,v=ev?lon:lat,m=(r[0]+r[1])/2;if(v>m){ch|=1<<(4-b);r[0]=m}else r[1]=m;ev=!ev;if(b<4)b++;else{h+=GH32[ch];b=0;ch=0}}return h}
function ghCells(lat,lon){const dLat=180/Math.pow(2,15),dLon=360/Math.pow(2,15);const s=new Set();for(const a of[-1,0,1])for(const o of[-1,0,1])s.add(geohash(lat+a*dLat*1.05,lon+o*dLon*1.05));return [...s].slice(0,10)}
const SH={on:false,s:null,pos:null,last:0,hits:0,mine:null,poll:null,found:new Map(),motionOk:false};
function shakeGeo(){return new Promise((res,rej)=>{if(!navigator.geolocation)return rej(new Error('yok'));navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lon:p.coords.longitude}),rej,{enableHighAccuracy:false,maximumAge:120000,timeout:12000})})}
async function shakeMotionPerm(){try{if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function')return (await DeviceMotionEvent.requestPermission())==='granted';return typeof DeviceMotionEvent!=='undefined'}catch(e){return false}}
function shakeOnMotion(e){const a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;const g=Math.hypot(a.x||0,a.y||0,a.z||0),now=Date.now();
 if(Math.abs(g-9.8)>11){if(now-SH.last<900)SH.hits++;else SH.hits=1;SH.last=now;if(SH.hits>=3){SH.hits=0;shakeFire()}}}
async function shakeFire(){if(!SH.on||!SH.pos||SH.busy)return;SH.busy=true;haptic();try{haptic()}catch(_){}
 const box=SH.s?.querySelector('#shk');box&&box.classList.add('go');shakeStatus('Çevren taranıyor…');
 try{const g=geohash(SH.pos.lat,SH.pos.lon),me=S.me;await S.api.shakePut({g,t:Date.now(),h:String(me.h||'').slice(0,30),n:String(me.n||'').slice(0,40),a:okUrl(me.av)?String(me.av).slice(0,400):''});SH.mine=Date.now();
  clearInterval(SH.poll);let n=0;const cells=ghCells(SH.pos.lat,SH.pos.lon);
  const tick=async()=>{n++;try{const list=await S.api.shakeFind(cells);const now=Date.now();list.forEach(x=>{if(x.id!==ME()&&Math.abs(now-(+x.t||0))<15000&&!blocked(x.id)){if(!SH.found.has(x.id))haptic();SH.found.set(x.id,x)}})}catch(e){}shakeRender();if(n>=10){clearInterval(SH.poll);SH.busy=false;box&&box.classList.remove('go');shakeStatus(SH.found.size?'Tekrar sallayarak yeni kişileri getirebilirsin.':'Şu an yakınında tarayan yok. Arkadaşınla aynı anda salla!')}};
  tick();SH.poll=setInterval(tick,1500)}
 catch(e){SH.busy=false;box&&box.classList.remove('go');shakeStatus('Bağlantı sorunu, tekrar dene.')}
 setTimeout(()=>{if(SH.mine&&Date.now()-SH.mine>=19000)S.api.shakeDel().catch(()=>{})},20000)}
function shakeStatus(t){const el=SH.s?.querySelector('#shst');if(el)el.textContent=t}
function shakeAv(x,cls){return x.a&&okUrl(x.a)?`<img class="${cls}" src="${esc(tf(x.a,'c_fill,w_120,h_120,q_auto,f_auto'))}" alt="">`:`<span class="${cls} shi">${esc((x.n||x.h||'?')[0].toUpperCase())}</span>`}
const SH_POS=[[0,-1],[.87,-.5],[.87,.5],[0,1],[-.87,.5],[-.87,-.5],[.5,-.87],[.5,.87],[-.5,.87],[-.5,-.87]];
function shakeRender(){if(!SH.s)return;const xs=[...SH.found.values()],el=SH.s.querySelector('#shl'),rad=SH.s.querySelector('#shdots'),cnt=SH.s.querySelector('#shcnt');
 if(rad)rad.innerHTML=xs.slice(0,10).map((x,i)=>{const [dx,dy]=SH_POS[i],r=i<6?36:44;return `<button class="shdot" data-go="user" data-a="${esc(x.id)}" style="left:calc(50% + ${dx*r}%);top:calc(50% + ${dy*r}%);animation-delay:${i*60}ms" aria-label="${esc(x.h)}">${shakeAv(x,'')}</button>`}).join('');
 if(cnt)cnt.textContent=xs.length?`${xs.length} kişi bulundu`:'';
 if(el)el.innerHTML=xs.map(x=>{const fm=arr(U(x.id),'fol').includes(ME()),waved=SH.waved.has(x.id);
  return `<div class="shr"><button class="shr-a" data-go="user" data-a="${esc(x.id)}">${shakeAv(x,'')}</button><button class="shr-t" data-go="user" data-a="${esc(x.id)}"><b>${esc(x.n||x.h)}</b><small>@${esc(x.h)}${fm?' · Seni takip ediyor':''}</small></button><button class="ib shwave${waved?' on':''}" data-wave="${esc(x.id)}" ${waved?'disabled':''} aria-label="El salla">👋</button>${followBtn(x.id)}</div>`}).join('')}
async function shakeOpen(){if(!ME())return;SH.found.clear();SH.waved=SH.waved||new Set();const motionP=shakeMotionPerm(); // iPhone: izin dokunma anında istenmeli
 SH.s=sheet('Çevremi getir',`<div class="shw">
  <div class="shrad" id="shk"><i></i><i></i><i></i><div class="shme">${shakeAv({a:S.me.av,n:S.me.n,h:S.me.h},'')}</div><div id="shdots"></div></div>
  <p class="shtitle" id="shcnt"></p><p class="hint" id="shst">Telefonunu salla, aynı anda sallayan yakınındakiler burada belirsin.</p>
  <button class="btn" id="shgo">📳 Sallamadan tara</button>
  <div id="shl" class="shl"></div>
  <p class="hint shpriv">Yalnızca yaklaşık bölgen (~1 km) kullanılır; tam konumun ve mesafen kimseye gösterilmez, kaydın 20 saniye sonra silinir. Sadece o an tarayanlar birbirini görür.</p></div>`);
 SH.s.classList.add('shsheet');SH.on=true;SH.s.onclose=()=>{SH.on=false;clearInterval(SH.poll);removeEventListener('devicemotion',shakeOnMotion);if(SH.mine)S.api.shakeDel().catch(()=>{});SH.mine=null;SH.busy=false};
 SH.s.querySelector('#shgo').onclick=()=>shakeFire();
 SH.s.querySelector('#shl').addEventListener('click',async e=>{const f=e.target.closest('[data-follow]');if(f){e.preventDefault();e.stopPropagation();f.disabled=true;try{await toggleFollow(f.dataset.follow)}catch(_){}shakeRender();return}
  const w=e.target.closest('[data-wave]');if(w){e.preventDefault();e.stopPropagation();const id=w.dataset.wave;if(SH.waved.has(id))return;SH.waved.add(id);haptic();S.api.notify(id,{k:'wave'}).then(()=>toast('El salladın 👋')).catch(()=>{SH.waved.delete(id);toast('Gönderilemedi')});shakeRender()}});
 shakeStatus('Konumun alınıyor…');
 try{SH.pos=await shakeGeo();shakeStatus('Hazır! Telefonunu salla.')}catch(e){shakeStatus('Konum izni gerekli. Ayarlardan Kare\'ye konum izni ver ve tekrar dene.');return}
 if(await motionP){addEventListener('devicemotion',shakeOnMotion)}else shakeStatus('Hareket sensörü kullanılamıyor; "Sallamadan tara"ya dokun.')}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="shake"]'))return;e.preventDefault();e.stopPropagation();shakeOpen()},true);

