/* ---------- v7.1: restrict, forward, audio pages ---------- */
const isRst=u=>arr(S.me,'rst').includes(u);
async function toggleRestrict(u){const on=!isRst(u),l=on?[...arr(S.me,'rst'),u]:arr(S.me,'rst').filter(x=>x!==u);try{await S.api.updateMe({rst:l.slice(0,500)});S.me.rst=l;draw(true);toast(on?`${handle(u)} kısıtlandı`:'Kısıtlama kaldırıldı')}catch(e){err(e)}}
function restrictSheet(u){if(isRst(u))return toggleRestrict(u);const s=sheet('',`<div class="rsheet"><div class="rsic">${I.lock}</div><b>${esc(handle(u))} kısıtlansın mı?</b>
 <div class="rrow">${I.cm}<span>Gönderilerine yaptığı yeni yorumları sadece o görür. Sen görüp onaylamadıkça kimse görmez.</span></div>
 <div class="rrow">${I.send}<span>Mesajları “İstekler”e düşer, okuduğunu bilmez.</span></div>
 <div class="rrow">${I.eye}<span>Ne zaman aktif olduğunu göremez.</span></div>
 <p class="hint">Kısıtladığını ona bildirmeyiz.</p><button class="btn pri big w" data-rok>Hesabı kısıtla</button></div>`);
 s.querySelector('[data-rok]').onclick=()=>{close(s);toggleRestrict(u)}}

/* forward a message */
function forwardMsg(m){const msg={k:m.k,x:m.x||''};if(m.url)msg.url=m.url;if(m.dur)msg.dur=m.dur;if(m.p)msg.p=m.p;if(m.k==='story')msg.k='img';
 pickUser('İlet',async u=>{if(u===ME())return;try{if(await sendDM(u,msg))toast(`${handle(u)} kişisine iletildi`)}catch(e){err(e)}},[ME()])}

/* audio page: everything that uses the same sound + "Use this sound" */
function audioPage(pid){const p=findP(pid);if(!p)return;const mu=p.mu,key=mu?.url||'orig:'+p.id;
 const uses=allKnownPosts().filter(x=>visiblePost(x)&&(mu?x.mu?.url===mu.url:x.id===p.id)).sort((a,b)=>b.t-a.t);
 const title=mu?mu.n:handle(p.u)+' · Orijinal ses',sub=mu?mu.ar||'':'';
 const s=sheet('',`<div class="aud"><div class="audhd"><div class="audcv">${mu?.cv?`<img src="${esc(mu.cv)}" alt="">`:thumb(p.media?.[0],200)}<button class="audpl" data-aplay aria-label="Dinle">${I.play}</button></div><div><b>${esc(title)}</b><small>${esc(sub)}</small><small>${uses.length} gönderi</small></div></div>
  <button class="btn pri big w" data-ause>${I.reel} Bu sesi kullan</button><div class="grid tall">${uses.map(x=>`<button data-go="post" data-a="${esc(x.id)}" data-aclose>${thumb(x.media?.[0],300,'3:4')}</button>`).join('')}</div></div>`);
 const a=new Audio();const src=mu?.url||(p.media||[]).find(m=>m.type==='video')?.url;s.onclose=()=>a.pause();
 s.addEventListener('click',e=>{if(e.target.closest('[data-aplay]')){if(!a.paused){a.pause();return}if(!src)return;a.src=src;try{a.currentTime=mu?.st||0}catch(_){}a.play().catch(()=>{});return}
  if(e.target.closest('[data-aclose]'))close(s);
  if(e.target.closest('[data-ause]')){if(!mu)return toast('Bu gönderide kullanılabilir bir şarkı yok');close(s);openCamera('reel',{mu:{remote:mu.url,n:mu.n,ar:mu.ar||'',cv:mu.cv||'',start:mu.st||0,len:mu.len||15}})}})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-audio]');if(!b)return;e.stopPropagation();e.preventDefault();audioPage(b.dataset.audio)},true);
