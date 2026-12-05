/* ---------- polls in chats ---------- */
function pollSheet(){const cid=cur.a;let n=2;
 const opt=i=>`<input class="pin1 popt" maxlength="40" placeholder="Seçenek ${i+1}">`;
 const s=sheet('Anket',`<input class="pin1" id="pollq" maxlength="120" placeholder="Bir soru sor…"><div id="pops">${opt(0)}${opt(1)}</div><button class="btn w" data-padd>+ Seçenek ekle</button><button class="btn pri big w" data-pok style="margin-top:10px">Gönder</button>`);
 setTimeout(()=>s.querySelector('#pollq')?.focus(),300);
 s.addEventListener('click',e=>{if(e.target.closest('[data-padd]')){if(n>=4)return toast('En fazla 4 seçenek');s.querySelector('#pops').insertAdjacentHTML('beforeend',opt(n++));s.querySelector('.popt:last-child').focus();if(n>=4)e.target.closest('[data-padd]').remove();return}
  if(e.target.closest('[data-pok]')){const q=s.querySelector('#pollq').value.trim(),po=[...s.querySelectorAll('.popt')].map(i=>i.value.trim()).filter(Boolean);if(!q)return toast('Bir soru yaz');if(po.length<2)return toast('En az 2 seçenek gerekli');close(s);haptic();sendTo(cid,{k:'poll',x:q.slice(0,120),po:po.slice(0,4).map(x=>x.slice(0,40))})}})}
function pollBubble(m,me){const po=Array.isArray(m.po)?m.po.slice(0,4):[],pv=m.pv&&typeof m.pv==='object'?m.pv:{},votes=Object.entries(pv).filter(([,v])=>Number.isInteger(v)&&v>=0&&v<po.length),tot=votes.length,mine=pv[ME()];
 return `<div class="bub poll ${me?'me':''}" data-mid="${esc(m.id)}"><div class="pq">📊 ${esc(m.x||'')}</div>${po.map((o,i)=>{const vs=votes.filter(([,v])=>v===i).map(([u])=>u),pc=tot?Math.round(vs.length*100/tot):0;
  return `<button class="popt2 ${mine===i?'on':''}" data-pv="${esc(m.id)}" data-i="${i}"><i style="width:${mine!=null&&mine!==undefined||tot?pc:0}%"></i><span class="pt">${mine===i?'✓ ':''}${esc(o)}</span><span class="pavs">${vs.slice(0,3).map(u=>av(u,18,'no')).join('')}</span><b>${tot?pc+'%':''}</b></button>`}).join('')}<small class="pft">${tot?`${tot} oy`:'Henüz oy yok'} · Oy vermek için dokun</small></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pv]');if(!b||cur.v!=='chat')return;e.stopPropagation();const mid=b.dataset.pv,i=+b.dataset.i,m=chatMsgs.find(x=>x.id===mid);if(!m)return;const was=m.pv?.[ME()];haptic();
 m.pv={...(m.pv||{})};if(was===i)delete m.pv[ME()];else m.pv[ME()]=i;softChat();S.api.pollVote(cur.a,mid,was===i?null:i).catch(e=>{toast('Oy verilemedi');console.warn(e)})},true);
function softChat(){if(cur.v==='chat'&&typeof renderChat==='function')renderChat()}

/* ---------- swipe right on a message to reply ---------- */
(()=>{let st=null;
 document.addEventListener('touchstart',e=>{if(cur.v!=='chat'||e.touches.length!==1)return;const w=e.target.closest('#main .msgw');if(!w||e.target.closest('input,video,[data-pv]'))return;const t=e.touches[0];if(t.clientX<28)return;st={w,x:t.clientX,y:t.clientY,lock:0,dx:0,hit:false}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!st)return;const t=e.touches[0],dx=t.clientX-st.x,dy=t.clientY-st.y;
  if(!st.lock){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;st.lock=Math.abs(dx)>Math.abs(dy)*1.2&&dx>0?1:-1;if(st.lock===1){st.w.classList.add('swr');st.w.insertAdjacentHTML('afterbegin','<span class="swri">↩︎</span>')}}
  if(st.lock!==1)return;e.preventDefault();st.dx=Math.max(0,dx);const d=st.dx<70?st.dx:70+(st.dx-70)*.25;st.w.style.transform=`translateX(${d}px)`;const ic=st.w.querySelector('.swri');if(ic){ic.style.opacity=Math.min(1,st.dx/60);ic.style.transform=`translateX(${-30+Math.min(d,60)*.4}px) scale(${.6+Math.min(1,st.dx/60)*.4})`}
  if(st.dx>60&&!st.hit){st.hit=true;haptic()}else if(st.dx<55)st.hit=false},{passive:false});
 const end=()=>{if(!st)return;const s=st;st=null;if(s.lock!==1)return;const w=s.w;w.style.transition='transform .28s cubic-bezier(.32,.72,0,1)';w.style.transform='';setTimeout(()=>{w.style.transition='';w.classList.remove('swr');w.querySelector('.swri')?.remove()},300);
  if(s.dx>60){const [from,t]=(w.dataset.k||'').split(/_(?=\d+$)/),m=chatMsgs.find(x=>x.from===from&&String(x.t)===t);if(m&&m.k!=='sys'&&m.k!=='call')setReply(m)}};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true})})();
