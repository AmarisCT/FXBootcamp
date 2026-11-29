/* ---- Study aids: streak, review of missed questions, lesson search, email sign-up (inactive until configured) ---- */
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function markActive(){const d=store.get('days',[]),t=todayStr();if(d[d.length-1]!==t){d.push(t);store.set('days',d.slice(-400))}}
function streak(){const d=store.get('days',[]);if(!d.length)return 0;const s=new Set(d);let n=0,dt=new Date();if(!s.has(todayStr()))dt.setDate(dt.getDate()-1);
  for(;;){const k=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');if(!s.has(k))break;n++;dt.setDate(dt.getDate()-1)}return n}
const streakHTML=()=>{const n=streak();return n?`<span class="streak">${n}-day streak</span>`:''};
function missedList(){const out=[];Object.keys(prog.c).forEach(k=>{if(prog.c[k]!==0)return;const m=k.split('-').map(Number),c=courseById(m[0]);if(!c)return;const L=c.lessons[m[1]-1],q=L&&L.qs&&L.qs[m[2]];if(q)out.push({k,c,q,l:m[1]})});return out}
function viewReview(){
  const M=missedList();
  if(!M.length){APP().innerHTML=`<div class="crumbs">REVIEW</div><h1>Review</h1><div class="card"><p style="margin:0">Nothing to review. Questions you miss in lesson checks will show up here so you can try them again.</p></div><div class="row"><a class="btn primary" href="#courses">Back to courses</a></div>`;return}
  APP().innerHTML=`<div class="crumbs">REVIEW</div><h1>Review missed questions</h1><p class="muted">Answer these again. Get one right and it leaves the list.</p>
  <div id="rv">${M.map((m,i)=>`<div class="card flat" style="margin-bottom:12px"><div class="muted small">${esc(m.c.title)}, lesson ${m.l}</div>${qHTML(m.q,i)}</div>`).join('')}</div>`;
  $$('#rv .q').forEach((b,i)=>{const m=M[i];$$('.opt',b).forEach(o=>o.addEventListener('click',()=>{if(b.dataset.done)return;b.dataset.done=1;const pick=+o.dataset.i;$$('.opt',b).forEach((x,k)=>{x.disabled=true;if(k===m.q.a)x.classList.add('right');else if(k===pick)x.classList.add('wrong')});
    const ex=$('.exp',b);ex.hidden=false;ex.innerHTML=(pick===m.q.a?'<strong>Correct. Removed from review.</strong> ':'<strong>Not quite.</strong> ')+inline(m.q.e);if(pick===m.q.a){prog.c[m.k]=1;saveProg()}}))})}
function viewSearch(){
  APP().innerHTML=`<div class="crumbs">SEARCH</div><h1>Search lessons</h1><input id="sq" type="search" placeholder="Try: stop loss, spread, pip" aria-label="Search lessons" style="width:100%;max-width:520px;padding:12px;font-size:1rem"><div id="sr" class="clist" style="margin-top:16px"></div>`;
  const run=()=>{const q=$('#sq').value.trim().toLowerCase();if(q.length<2){$('#sr').innerHTML='<div class="muted">Type at least two letters.</div>';return}
    const hits=[];COURSES.forEach(c=>c.lessons.forEach((L,i)=>{const t=(L.t||'').toLowerCase(),b=(L.body||'').toLowerCase(),ct=c.title.toLowerCase();let s=0;if(t.includes(q))s+=3;if(ct.includes(q))s+=1;if(b.includes(q))s+=1;if(s)hits.push({c,i,L,s,ix:b.indexOf(q)})}));
    hits.sort((a,b)=>b.s-a.s);
    $('#sr').innerHTML=hits.slice(0,30).map(h=>{const sn=h.ix>=0?'…'+esc(h.L.body.slice(Math.max(0,h.ix-50),h.ix+90).replace(/[>#*\[\]{}]/g,' '))+'…':'';return `<a class="crow" href="#lesson-${h.c.id}-${h.i+1}"><span class="ct"><b>${esc(h.L.t)}</b><small>${esc(h.c.title)}${sn?' · '+sn:''}</small></span></a>`}).join('')||'<div class="muted">No lessons match.</div>'};
  $('#sq').addEventListener('input',run);$('#sq').focus();run()}
/* Email sign-up: set EMAIL_ENDPOINT to a form-handling URL from an email service the owner has chosen. Until then nothing is shown. */
const EMAIL_ENDPOINT='';
function emailBlock(){if(!EMAIL_ENDPOINT)return '';return `<div class="card" style="margin-top:22px"><div class="eyebrow">New courses weekly</div><p style="margin:4px 0 10px">Get a short email when a new course is added. No spam, unsubscribe any time.</p><form id="emf" class="row"><input type="email" required placeholder="you@example.com" aria-label="Email" style="flex:1;min-width:200px;padding:10px"><button class="btn primary">Notify me</button></form><div id="emr" class="muted small" role="status"></div></div>`}
function emailWire(){const f=$('#emf');if(!f)return;f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value;fetch(EMAIL_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'email='+encodeURIComponent(v)}).then(()=>{$('#emr').textContent='Thanks. Check your inbox to confirm.';f.hidden=true}).catch(()=>{$('#emr').textContent='Could not sign you up right now. Try again later.'})}}
