/* ---------- İstatistikler (profesyonel panel) ----------
   Son 7 / 30 gündeki etkileşimler (bildirim kayıtlarından), önceki dönemle karşılaştırma, günlük grafik,
   takipçi sayısı, en iyi gönderiler ve aktif hikâyelerin görüntülenmesi. Hepsi senin cihazında hesaplanır. */
(()=>{const st=document.createElement('style');st.textContent=`
.ins{padding:2px 16px 24px}.ins .chips{display:flex;gap:8px;margin:2px 0 14px}.ins .chip{padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-weight:600;font-size:13px}.ins .chip.on{background:var(--ink);color:var(--bg,#fff)}
.insg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.insc{padding:13px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}.insc b{display:block;font-size:24px;font-variant-numeric:tabular-nums}.insc span{font-size:12px;color:var(--mute)}.insc i{font-style:normal;font-size:12px;font-weight:600;margin-left:4px}.insc i.up{color:#16a34a}.insc i.dn{color:#e11d48}
.insh{font-size:14px;font-weight:700;margin:18px 0 8px}.insbars{display:flex;align-items:flex-end;gap:3px;height:110px;padding:8px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}.insbars div{flex:1;min-width:2px;border-radius:4px 4px 2px 2px;background:linear-gradient(180deg,#7c3aed,#2563eb);position:relative}.insbars div.z{background:var(--line)}
.insax{display:flex;justify-content:space-between;font-size:11px;color:var(--mute);margin-top:4px}.instop{display:grid;gap:8px}.instop button{display:flex;align-items:center;gap:12px;padding:8px;border-radius:14px;background:var(--soft);border:1px solid var(--line);color:var(--ink);text-align:left;width:100%}
.instop img{width:52px;height:52px;border-radius:10px;object-fit:cover;background:var(--line);flex:none}.instop b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.instop span{font-size:12px;color:var(--mute)}.insnote{font-size:12px;color:var(--mute);line-height:1.45;margin-top:14px}`;document.head.append(st)})();

const INS_K={like:['like','slike','clike'],com:['comment','reply','ans'],fol:['follow','acc'],shr:['repost','remix','mention','smention','tag','collab']};
async function insightsSheet(){
 const s=sheet('İstatistikler',`<div class="ins"><div class="chips"><button class="chip on" data-ind="7">Son 7 gün</button><button class="chip" data-ind="30">Son 30 gün</button></div><div id="insb"><p class="insnote">Hesaplanıyor…</p></div></div>`);
 const box=s.querySelector('#insb');let days=7,cache=null;
 const pct=(a,b)=>b?Math.round((a-b)/b*100):0;
 const delta=(a,b)=>{const d=pct(a,b);return d===0?'':`<i class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} %${Math.abs(d)}</i>`};
 const card=(n,l,prev)=>`<div class="insc"><b>${n.toLocaleString('tr-TR')}${prev!=null?delta(n,prev):''}</b><span>${l}</span></div>`;
 const render=()=>{if(!s.isConnected||!cache)return;const{ns,posts}=cache,now=Date.now(),since=now-days*864e5,prev=since-days*864e5;
  const mine=ns.filter(n=>n.from!==ME()),cur=mine.filter(n=>n.t>=since),old=mine.filter(n=>n.t>=prev&&n.t<since);
  const c=(L,k)=>L.filter(n=>INS_K[k].includes(n.k)).length;
  const fol=followers(ME()).length,myPosts=posts.filter(p=>!p.arch);
  /* günlük grafik */
  const buckets=Array(days).fill(0);cur.forEach(n=>{const i=Math.floor((n.t-since)/864e5);if(i>=0&&i<days)buckets[i]++});const mx=Math.max(1,...buckets);
  const bars=buckets.map((v,i)=>`<div class="${v?'':'z'}" style="height:${v?Math.max(6,v/mx*100):4}%" title="${new Date(since+i*864e5).toLocaleDateString('tr-TR')}: ${v}"></div>`).join('');
  /* en iyi gönderiler: dönem içinde paylaşılanlar, yoksa tümü */
  const score=p=>arr(p,'likes').length+(p.cc||0)*2;let pool=myPosts.filter(p=>(p.t||0)>=since);if(!pool.length)pool=myPosts;
  const top=[...pool].sort((a,b)=>score(b)-score(a)).slice(0,5);
  box.innerHTML=`<div class="insg">${card(cur.length,'Toplam etkileşim',old.length)}${card(c(cur,'like'),'Beğeni',c(old,'like'))}${card(c(cur,'com'),'Yorum ve yanıt',c(old,'com'))}${card(c(cur,'fol'),'Yeni takipçi',c(old,'fol'))}${card(c(cur,'shr'),'Paylaşım, remix, etiket',c(old,'shr'))}${card(fol,'Toplam takipçi')}</div>
  <p class="insh">Günlük etkileşim</p><div class="insbars">${bars}</div><div class="insax"><span>${new Date(since).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</span><span>Bugün</span></div>
  <p class="insh">${pool===myPosts&&!myPosts.some(p=>(p.t||0)>=since)?'En iyi gönderilerin':'Bu dönemin en iyi gönderileri'}</p>
  <div class="instop">${top.length?top.map(p=>`<button data-go="post" data-a="${esc(p.id)}"><img src="${esc(thumbOf(p)||'')}" alt="" loading="lazy"><span style="min-width:0;flex:1"><b>${esc((p.cap||'').slice(0,60)||(p.kind==='reel'?'Klip':'Gönderi'))}</b><span>❤️ ${arr(p,'likes').length.toLocaleString('tr-TR')} · 💬 ${(p.cc||0).toLocaleString('tr-TR')} · ${new Date(p.t||0).toLocaleDateString('tr-TR')}</span></span></button>`).join(''):'<p class="insnote">Henüz gönderin yok.</p>'}</div>
  <p class="insh">Aktif hikâyeler</p><div id="inss" class="insg">${card(S.stories.filter(x=>x.u===ME()&&now-x.t<DAY).length,'Aktif hikâye')}<div class="insc"><b id="insv">…</b><span>Hikâye görüntülenmesi</span></div></div>
  <p class="insnote">Sayılar senin bildirimlerinden hesaplanır; kendi etkileşimlerin sayılmaz. Bir kişi gönderini beğenip vazgeçerse bildirim kaydı yine de sayılabilir.</p>`;
  const mineS=S.stories.filter(x=>x.u===ME()&&now-x.t<DAY);
  Promise.all(mineS.map(x=>S.api.views(x.id).then(v=>v.filter(y=>y.id!==ME()).length).catch(()=>0))).then(a=>{const e=s.querySelector('#insv');if(e)e.textContent=a.reduce((x,y)=>x+y,0).toLocaleString('tr-TR')});
 };
 try{const safe=(f,...x)=>{try{return typeof f==='function'?Promise.resolve(f(...x)).catch(()=>[]):Promise.resolve([])}catch(e){return Promise.resolve([])}};const[ns,posts]=await Promise.all([safe(S.api.notifsSince,Date.now()-60*864e5),safe(S.api.userPosts,ME())]);cache={ns,posts};render()}
 catch(e){console.warn('istatistik',e);box.innerHTML='<p class="insnote">İstatistikler yüklenemedi. Bağlantını kontrol et.</p>'}
 s.addEventListener('click',e=>{const b=e.target.closest('[data-ind]');if(!b)return;days=+b.dataset.ind;s.querySelectorAll('[data-ind]').forEach(x=>x.classList.toggle('on',x===b));render()});
}
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="insights"]'))return;e.preventDefault();e.stopPropagation();insightsSheet()},true);
