/* ---------- Salla ve bul ----------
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
 const box=SH.s?.querySelector('#shk');box&&box.classList.add('go');
 try{const g=geohash(SH.pos.lat,SH.pos.lon),me=S.me;await S.api.shakePut({g,t:Date.now(),h:String(me.h||'').slice(0,30),n:String(me.n||'').slice(0,40),a:okUrl(me.av)?String(me.av).slice(0,400):''});SH.mine=Date.now();
  shakeStatus('Yakınında sallayanlar aranıyor…');clearInterval(SH.poll);let n=0;const cells=ghCells(SH.pos.lat,SH.pos.lon);
  const tick=async()=>{n++;try{const list=await S.api.shakeFind(cells);const now=Date.now();list.forEach(x=>{if(x.id!==ME()&&Math.abs(now-(+x.t||0))<15000&&!blocked(x.id))SH.found.set(x.id,x)})}catch(e){}shakeRender();if(n>=8){clearInterval(SH.poll);SH.busy=false;box&&box.classList.remove('go');shakeStatus(SH.found.size?'Tekrar sallayarak yenileyebilirsin.':'Şu an yakınında sallayan yok. Arkadaşınla aynı anda salla!')}};
  tick();SH.poll=setInterval(tick,1500)}
 catch(e){SH.busy=false;box&&box.classList.remove('go');shakeStatus('Bağlantı sorunu, tekrar dene.')}
 setTimeout(()=>{if(SH.mine&&Date.now()-SH.mine>=19000)S.api.shakeDel().catch(()=>{})},20000)}
function shakeStatus(t){const el=SH.s?.querySelector('#shst');if(el)el.textContent=t}
function shakeRender(){const el=SH.s?.querySelector('#shl');if(!el)return;const xs=[...SH.found.values()];
 el.innerHTML=xs.length?xs.map(x=>`<div class="shr"><button class="shr-a" data-go="user" data-a="${esc(x.id)}">${x.a&&okUrl(x.a)?`<img src="${esc(tf(x.a,'c_fill,w_96,h_96,q_auto,f_auto'))}" alt="">`:`<span>${esc((x.n||x.h||'?')[0].toUpperCase())}</span>`}</button><button class="shr-t" data-go="user" data-a="${esc(x.id)}"><b>${esc(x.n||x.h)}</b><small>@${esc(x.h)}</small></button>${followBtn(x.id)}</div>`).join(''):''}
async function shakeOpen(){if(!ME())return;SH.found.clear();const motionP=shakeMotionPerm(); // iPhone: izin dokunma anında istenmeli
 SH.s=sheet('Salla ve bul',`<div class="shw"><div id="shk" class="shk"><svg viewBox="0 0 24 24" class="i"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2M3.5 8.5c-1 2-1 5 0 7M20.5 8.5c1 2 1 5 0 7"/></svg></div>
  <p class="shtitle">Telefonunu salla</p><p class="hint" id="shst">Aynı anda telefonunu sallayan yakındaki kişileri bul.</p>
  <button class="btn" id="shgo" style="margin:4px auto 0;display:block">Sallayamıyorum, dokunarak dene</button>
  <div id="shl" class="shl"></div>
  <p class="hint" style="font-size:11.5px;margin-top:14px">Yalnızca yaklaşık bölgen (~1 km) kullanılır; tam konumun ve mesafen kimseye gösterilmez, kaydın 20 saniye sonra silinir. Sadece o an sallayanlar birbirini görür.</p></div>`);
 SH.on=true;SH.s.onclose=()=>{SH.on=false;clearInterval(SH.poll);removeEventListener('devicemotion',shakeOnMotion);if(SH.mine)S.api.shakeDel().catch(()=>{});SH.mine=null;SH.busy=false};
 SH.s.querySelector('#shgo').onclick=()=>shakeFire();
 SH.s.querySelector('#shl').addEventListener('click',async e=>{const f=e.target.closest('[data-follow]');if(!f)return;e.preventDefault();e.stopPropagation();f.disabled=true;try{await toggleFollow(f.dataset.follow)}catch(_){}shakeRender()});
 shakeStatus('Konumun alınıyor…');
 try{SH.pos=await shakeGeo();shakeStatus('Hazır! Telefonunu salla.')}catch(e){shakeStatus('Konum izni gerekli. Ayarlardan Kare\'ye konum izni ver ve tekrar dene.');return}
 if(await motionP){addEventListener('devicemotion',shakeOnMotion)}else shakeStatus('Hareket sensörü kullanılamıyor; aşağıdaki düğmeye dokunarak deneyebilirsin.')}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="shake"]'))return;e.preventDefault();e.stopPropagation();shakeOpen()},true);

