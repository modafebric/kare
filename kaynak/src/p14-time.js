/* ---------- v6.4: time management, highlight editing ---------- */
/* local calendar day (toISOString is UTC: in Türkiye the 'day' would roll over at 03:00) */
const locDay=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const todayKey=()=>locDay(Date.now());
const usage=()=>ls.json('kare-use',{});
{let last=Date.now();setInterval(()=>{const now=Date.now();if(document.visibilityState==='visible'&&S.me){const u=usage(),k=todayKey();u[k]=(u[k]||0)+Math.min(60,(now-last)/1000);const keys=Object.keys(u).sort();while(keys.length>14)delete u[keys.shift()];ls.set('kare-use',JSON.stringify(u));checkLimit(u[k])}last=now},15000);
 document.addEventListener('visibilitychange',()=>{last=Date.now()})}
function checkLimit(sec){const lim=+(ls.get('kare-limit')||0),xk='kare-limit-x-'+todayKey(),ex=+(ls.get(xk)||0);if(!lim||sec<(lim+ex)*60)return;const k='kare-limit-shown-'+todayKey();if(ls.get(k))return;ls.set(k,'1');
 const s=sheet('',`<div class="limsheet"><div class="limic">⏰</div><b>Günlük sınırına ulaştın</b><p>Bugün Kare'de ${fmtMin(sec)} geçirdin. Belki biraz mola vermenin zamanı gelmiştir.</p><button class="btn pri big w" data-x>Tamam</button><button class="btn w" data-lim15>15 dakika daha</button></div>`);
 s.addEventListener('click',e=>{if(e.target.closest('[data-lim15]')){ls.set(xk,String(ex+15));ls.set(k,'');close(s);toast('Bugünlük 15 dakika eklendi')}})}
const fmtMin=sec=>{const m=Math.round(sec/60);return m<60?m+' dakika':Math.floor(m/60)+' sa '+(m%60)+' dk'};
function timeSheet(){const u=usage(),days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return{k:locDay(d),l:d.toLocaleDateString('tr-TR',{weekday:'short'}),v:u[locDay(d)]||0}}),mx=Math.max(60,...days.map(d=>d.v)),avg=days.reduce((a,d)=>a+d.v,0)/7,lim=+(ls.get('kare-limit')||0);
 const s=sheet('Zaman yönetimi',`<div class="tmhead"><small>Günlük ortalama</small><b>${fmtMin(avg)}</b><small>Bugün: ${fmtMin(days[6].v)}</small></div>
  <div class="tmbars">${days.map((d,i)=>`<div><i style="height:${Math.max(3,d.v/mx*100)}%" class="${i===6?'on':''}"></i><span>${d.l}</span></div>`).join('')}</div>
  <p class="sec" style="padding:14px 0 6px">Günlük sınır hatırlatıcısı</p><div class="chips" style="padding:0">${[0,15,30,45,60,90,120].map(m=>`<button class="chip ${m===lim?'on':''}" data-lim="${m}" style="padding:6px 12px">${m?m+' dk':'Kapalı'}</button>`).join('')}</div>
  <p class="hint">Belirlediğin süreye ulaştığında sana nazikçe hatırlatırız. Süre sadece bu cihazda ölçülür.</p>`);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-lim]');if(!b)return;ls.set('kare-limit',b.dataset.lim);ls.set('kare-limit-shown-'+todayKey(),'');s.querySelectorAll('[data-lim]').forEach(x=>x.classList.toggle('on',x===b));haptic();toast(+b.dataset.lim?'Günlük sınır: '+b.dataset.lim+' dakika':'Hatırlatıcı kapatıldı')})}

/* highlight editing: long-press a highlight (or use ⋯ in the viewer) */
function hlEdit(u,h){menuSheet([{t:'Öne çıkanı izle',ic:I.eye,f:()=>openStory(u,h)},{t:'Adını değiştir',ic:I.edit,f:async()=>{const n=(await promptSheet('Öne çıkan adı','Ad',16,h.title))?.trim();if(!n)return;try{await S.api.updateHighlight(h.id,{title:n});h.title=n;draw(true);toast('Ad değiştirildi')}catch(er){err(er)}}},
 {t:'Kapağı değiştir',ic:I.img,f:()=>hlPick(h,'Kapak seç',false,async sel=>{const it=h.items[sel[0]];if(!it)return;try{await S.api.updateHighlight(h.id,{cover:it});h.cover=it;draw(true);toast('Kapak değiştirildi')}catch(er){err(er)}})},
 h.items?.length>1?{t:'Hikâyeleri çıkar',ic:I.x,f:()=>hlPick(h,'Çıkarılacakları seç',true,async sel=>{if(!sel.length)return;const items=h.items.filter((_,i)=>!sel.includes(i));if(!items.length)return toast('En az bir hikâye kalmalı');try{const patch={items};if(h.cover&&!items.some(x=>x.url===h.cover.url))patch.cover=items[0];await S.api.updateHighlight(h.id,patch);Object.assign(h,patch);draw(true);toast(sel.length+' hikâye çıkarıldı')}catch(er){err(er)}})}:null,
 {t:'Öne çıkanı sil',ic:I.trash,cls:'red',f:()=>confirmSheet('Öne çıkan silinsin mi?','','Sil',()=>S.api.delHighlight(h.id).then(()=>{S.hl[u]=(S.hl[u]||[]).filter(x=>x.id!==h.id);draw(true);toast('Silindi')},err))}])}
function hlPick(h,title,multi,done){const sel=[];const s=sheet(title,`<div class="pick">${(h.items||[]).map((it,i)=>`<button data-hp="${i}">${thumb(it,240,'9:16')}<span class="pn"></span></button>`).join('')}</div><button class="btn pri big w" data-ok ${multi?'':'hidden'}>Tamam</button>`);
 s.addEventListener('click',e=>{const b=e.target.closest('[data-hp]');if(b){const i=+b.dataset.hp;if(!multi){close(s);return done([i])}const k=sel.indexOf(i);if(k<0)sel.push(i);else sel.splice(k,1);s.querySelectorAll('[data-hp]').forEach(x=>{const j=sel.indexOf(+x.dataset.hp);x.classList.toggle('on',j>=0);x.querySelector('.pn').textContent=j>=0?'✓':''})}if(e.target.closest('[data-ok]')){close(s);done(sel)}})}
{let lt=null,lfired=false;document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-hl]');if(!b||b.dataset.u!==ME())return;lfired=false;lt=setTimeout(()=>{lfired=true;haptic();const h=(S.hl[ME()]||[]).find(x=>x.id===b.dataset.hl);if(h)hlEdit(ME(),h)},450)});
 ['pointerup','pointercancel','pointermove'].forEach(t=>document.addEventListener(t,e=>{if(t==='pointermove'&&Math.abs(e.movementX||0)+Math.abs(e.movementY||0)<6)return;clearTimeout(lt)}));
 document.addEventListener('click',e=>{if(lfired&&e.target.closest('[data-hl]')){lfired=false;e.stopPropagation();e.preventDefault()}},true)}
