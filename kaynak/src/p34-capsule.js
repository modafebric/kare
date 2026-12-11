/* ================= KARE KAPSÜL — Zaman Kapsülü (GPT UI) =================
   Veri erişimi p2-api.js içindeki capsule* sözleşmesine bağlıdır.
   Güvenlik: açılma zamanı ve üyelik kontrolü sunucuda/Firestore kurallarında
   zorunlu tutulmalıdır; istemci tarafındaki kilit yalnızca görsel durumdur. */
(()=>{
 if(document.getElementById('kare-capsule-style'))return;
 const st=document.createElement('style');st.id='kare-capsule-style';st.textContent=`
 .kc-wrap{padding:4px 16px 22px}.kc-hero{border-radius:22px;padding:20px;background:linear-gradient(135deg,#24113f,#6335a8 58%,#b04b9a);color:#fff;margin:4px 0 18px;position:relative;overflow:hidden}
 .kc-hero:after{content:'✦';position:absolute;right:18px;top:6px;font-size:74px;opacity:.15}.kc-hero h2{font-size:22px;margin:0 0 7px}.kc-hero p{font-size:13px;line-height:1.5;margin:0;opacity:.86;max-width:270px}
 .kc-actions{display:flex;gap:8px;margin:14px 0}.kc-actions .btn{flex:1}.kc-list{display:grid;gap:10px}.kc-card{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid var(--line);border-radius:17px;background:var(--soft);text-align:left;width:100%;color:var(--ink)}
 .kc-icon{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,#7c3aed,#c026d3);color:#fff;font-size:22px}.kc-card b{display:block;font-size:14px}.kc-card small{display:block;color:var(--mute);font-size:12px;margin-top:4px}.kc-empty{text-align:center;padding:25px 12px;color:var(--mute);font-size:13px}
 .kc-form{display:grid;gap:12px;padding:14px 16px 24px}.kc-form label{display:grid;gap:6px;font-size:13px;font-weight:650}.kc-form input,.kc-form textarea,.kc-form select{width:100%;border:1px solid var(--line);border-radius:12px;background:var(--soft);color:var(--ink);padding:12px;font:inherit;font-size:16px}.kc-note{font-size:12px;color:var(--mute);line-height:1.45}.kc-lock{padding:18px;text-align:center;border-radius:18px;background:var(--soft);margin:12px 16px}.kc-lock strong{display:block;font-size:18px;margin:8px 0}.kc-items{display:grid;gap:10px;padding:0 16px 20px}.kc-item{border:1px solid var(--line);border-radius:14px;padding:12px}.kc-item img,.kc-item video{width:100%;max-height:300px;object-fit:cover;border-radius:10px}.kc-item p{margin:8px 0 0;font-size:13px}.kc-top{display:flex;align-items:center;gap:10px;padding:14px 16px}.kc-top h3{margin:0;font-size:17px;flex:1}
 `;
 document.head.append(st);
})();
function kcApiReady(){return !!(S.api?.capsuleList&&S.api?.capsuleCreate&&S.api?.capsuleWatch&&S.api?.capsuleAddItem&&S.api?.capsuleJoin)}
function kcDate(t){return new Date(t).toLocaleString('tr-TR',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function kcEscDate(t){const d=new Date(t);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
async function capsuleHome(){
 const s=sheet('KARE KAPSÜL',`<div class="kc-wrap"><div class="kc-hero"><h2>Anılarınız zamanı beklesin.</h2><p>Arkadaşlarınla fotoğraf, video ve notlar biriktir. Seçtiğiniz gün geldiğinde kapsülü birlikte açın.</p></div><div class="kc-actions"><button class="btn pri" data-kc-new>＋ Kapsül oluştur</button><button class="btn" data-kc-join>Davete katıl</button></div><div class="kc-list" id="kc-list"><div class="kc-empty">Kapsüller yükleniyor…</div></div></div>`);
 const list=s.querySelector('#kc-list');
 if(!kcApiReady()){list.innerHTML='<div class="kc-empty">Kapsül servisi henüz bağlanmadı. Veri ve güvenlik katmanı tamamlandığında burada kapsüllerin görünecek.</div>';return}
 let dead=false;
 const load=async()=>{try{const items=await S.api.capsuleList();if(dead||!s.isConnected)return;list.innerHTML=items.length?items.map(x=>`<button class="kc-card" data-kc-open="${esc(x.id)}"><span class="kc-icon">⌛</span><span><b>${esc(x.title||'İsimsiz kapsül')}</b><small>${x.openAt>Date.now()?'🔒 '+kcDate(x.openAt)+' tarihinde açılacak':'🔓 Açılmaya hazır'} · ${Number(x.count)||0} anı</small></span></button>`).join(''):'<div class="kc-empty">Henüz kapsülün yok. İlk kapsülünü oluştur!</div>'}catch(e){if(!dead)list.innerHTML='<div class="kc-empty">Kapsüller yüklenemedi. Bağlantını kontrol edip tekrar dene.</div>'}};
 await load();
 s.addEventListener('click',e=>{
  if(e.target.closest('[data-kc-new]'))return kcCreateSheet(load);
  if(e.target.closest('[data-kc-join]'))return kcJoinSheet(load);
  const b=e.target.closest('[data-kc-open]');if(b)kcDetail(b.dataset.kcOpen,load)
 });
 const old=s.onclose;s.onclose=()=>{dead=true;old?.()};
}
async function kcCreateSheet(refresh){
 const now=new Date(Date.now()+7*864e5),s=sheet('Yeni zaman kapsülü',`<form class="kc-form" id="kc-create"><label>Kapsülün adı<input name="title" maxlength="60" required placeholder="Örn. Üniversite yılları"></label><label>Kısa açıklama<textarea name="description" maxlength="240" rows="3" placeholder="Bu kapsülde neler biriktireceksiniz?"></textarea></label><label>Açılacağı tarih<input name="openAt" type="datetime-local" min="${kcEscDate(Date.now()+864e5)}" value="${kcEscDate(now)}" required></label><p class="kc-note">Kapsül açılana kadar içerikler yalnızca kapsül üyelerine görünür. Açılma zamanı sunucu tarafından denetlenir.</p><button class="btn pri big" type="submit">Kapsülü oluştur</button></form>`);
 const f=s.querySelector('form');f.addEventListener('submit',async e=>{e.preventDefault();if(!kcApiReady())return toast('Kapsül servisi henüz hazır değil');const b=f.querySelector('button[type=submit]');b.disabled=true;
  try{const openAt=new Date(f.openAt.value).getTime();if(!Number.isFinite(openAt)||openAt<Date.now()+864e5)throw new Error('Açılma tarihi en az 24 saat sonrası olmalı.');await S.api.capsuleCreate({title:f.title.value.trim(),description:f.description.value.trim(),openAt});close(s);toast('Zaman kapsülün oluşturuldu');refresh()}catch(er){err(er);b.disabled=false}
 });
}
async function kcJoinSheet(refresh){
 const s=sheet('Davete katıl',`<form class="kc-form" id="kc-join"><label>Davet kodu<input name="code" maxlength="80" autocomplete="off" required placeholder="Arkadaşının gönderdiği kod"></label><p class="kc-note">Yalnızca güvendiğin kişilerden aldığın davet kodlarını kullan.</p><button class="btn pri big" type="submit">Kapsüle katıl</button></form>`);
 s.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,b=f.querySelector('button');if(!kcApiReady())return toast('Kapsül servisi henüz hazır değil');b.disabled=true;try{await S.api.capsuleJoin(f.code.value.trim());close(s);toast('Kapsüle katıldın');refresh()}catch(er){err(er);b.disabled=false}});
}
async function kcDetail(id,refresh){
 const s=sheet('Zaman kapsülü',`<div class="kc-top"><h3 id="kc-title">Yükleniyor…</h3><button class="btn" data-kc-add>＋ Anı ekle</button></div><div id="kc-lock" class="kc-lock">Kapsül bilgileri yükleniyor…</div><div class="kc-items" id="kc-items"></div>`);
 if(!S.api?.capsuleWatch||!S.api?.capsuleAddItem){s.querySelector('#kc-lock').textContent='Kapsül veri servisi henüz bağlanmadı.';return}
 let off=null,dead=false,openAt=0,tick=null,lastData=null;
 const render=x=>{if(dead||!x)return;s.querySelector('#kc-title').textContent=x.title||'Zaman kapsülü';openAt=Number(x.openAt)||0;const locked=openAt>Date.now();lastData=x;s.querySelector('#kc-lock').innerHTML=locked?`🔒<strong>Bu kapsül henüz kapalı</strong><span id="kc-countdown">${esc(kcDate(openAt))} tarihinde açılacak.</span><p class="kc-note">Kapsül açılana kadar anı içerikleri görüntülenmez.</p>`:'🔓<strong>Kapsül açıldı</strong><span>Anılarınız artık görüntülenebilir.</span>';
  const items=locked?[]:(x.items||[]);s.querySelector('#kc-items').innerHTML=items.map(it=>`<article class="kc-item">${it.type==='image'?'<img loading="lazy" src="'+esc(it.url)+'" alt="Kapsüle eklenen fotoğraf">':it.type==='video'?'<video controls playsinline preload="metadata" src="'+esc(it.url)+'"></video>':''}<p>${esc(it.caption||'')}</p><small class="mute">${esc(it.byName||'Bir üye')} · ${kcDate(it.createdAt||Date.now())}</small></article>`).join('')||'<div class="kc-empty">Henüz anı eklenmemiş.</div>';
  s.querySelector('[data-kc-add]').hidden=!!locked;
 };
 const updateCountdown=()=>{if(!lastData||!s.isConnected)return;if(openAt<=Date.now()){if(tick){clearInterval(tick);tick=null}render(lastData);return}const el=s.querySelector('#kc-countdown');if(el){const ms=openAt-Date.now(),days=Math.floor(ms/864e5),hours=Math.floor(ms%864e5/36e5),mins=Math.floor(ms%36e5/6e4),secs=Math.floor(ms%6e4/1e3);el.textContent=`${esc(kcDate(openAt))} tarihinde açılacak · ${days} gün ${hours} sa ${mins} dk ${secs} sn kaldı`}};\n try{off=S.api.capsuleWatch(id,render);tick=setInterval(updateCountdown,1000)}catch(e){s.querySelector('#kc-lock').textContent='Kapsül açılamadı.'}
 s.addEventListener('click',async e=>{if(!e.target.closest('[data-kc-add]'))return;if(openAt>Date.now())return toast('Kapsül açılmadan yeni anı eklenemez');const files=await pick(true,'image/*,video/*');if(!files?.length)return;for(const f of files.slice(0,5)){if(tooBig(f)){toast('95 MB üzerindeki dosya atlandı');continue}try{await S.api.capsuleAddItem(id,f,{type:f.type.startsWith('video/')?'video':'image',caption:''})}catch(er){err(er)}}});
 const old=s.onclose;s.onclose=()=>{dead=true;if(tick)clearInterval(tick);off?.();old?.()};
}
