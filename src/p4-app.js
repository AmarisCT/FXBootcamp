/* ================= app: progress, views, router ================= */
let prog=store.get('prog',{l:{},c:{},x:{}});
const saveProg=()=>{store.set('prog',prog);if(typeof markActive==='function')markActive()};
const APP=()=>$('#app');
const LV={F:'Foundation',C:'Core',A:'Advanced',P:'Professional'};
const RANKS=[[0,'Recruit'],[8,'Cadet'],[25,'Operator'],[45,'Specialist'],[70,'Sergeant'],[90,'Desk Head'],[100,'Graduate']];
const courseById=id=>COURSES.find(c=>c.id===id);
const lkey=(c,l)=>c+'-'+l;
const examPassed=c=>{const r=prog.x[c];return !!r&&r.best/r.total>=.7};
function totals(){let tl=0,dl=0,te=COURSES.length,de=0;COURSES.forEach(c=>{tl+=c.lessons.length;c.lessons.forEach((_,i)=>{if(prog.l[lkey(c.id,i+1)])dl++});if(examPassed(c.id))de++});
  return {tl,dl,te,de,pct:Math.round(100*(dl+de)/Math.max(1,tl+te))}}
function rank(){const p=totals().pct;let r=RANKS[0][1];RANKS.forEach(x=>{if(p>=x[0])r=x[1]});return r}
function nextLesson(){for(const c of COURSES){for(let i=0;i<c.lessons.length;i++)if(!prog.l[lkey(c.id,i+1)])return {c:c.id,l:i+1}}return null}
function toolsIn(c){const s=new Set();c.lessons.forEach(l=>(l.body.match(/\{\{(?:tool|fig):(\w+)\}\}/g)||[]).forEach(m=>s.add(m.replace(/[{}]/g,'').split(':')[1])));return [...s].filter(x=>TOOLS[x])}

/* ---- quiz question component ---- */
function qHTML(q,idx){return `<div class="q" data-qi="${idx}"><p class="qt">${inline(q.q)}</p>${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${inline(o)}</button>`).join('')}<div class="exp" hidden></div></div>`}
function wireCheck(box,q,key){
  const opts=$$('.opt',box),ex=$('.exp',box);
  const reveal=(pick)=>{opts.forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add('right');else if(i===pick)b.classList.add('wrong')});ex.hidden=false;ex.innerHTML=(pick===q.a?'<strong>Correct.</strong> ':'<strong>Not quite.</strong> ')+inline(q.e)};
  if(key in prog.c){reveal(prog.c[key]>=0?(prog.c[key]?q.a:-1):-1)}
  opts.forEach(b=>b.addEventListener('click',()=>{const pick=+b.dataset.i;prog.c[key]=pick===q.a?1:0;saveProg();reveal(pick)}));
}

/* ---- header / nav ---- */
const NAV=[['home','Home'],['courses','Courses'],['practice','Practice'],['journal','Journal'],['discover','My Strategy']];
function drawNav(active){const items=store.get('profile',null)?NAV.concat([['plan','My Plan']]):NAV;$('#nav').innerHTML=items.map(n=>`<a href="#${n[0]}"${n[0]===active?' aria-current="page"':''}>${n[1]}</a>`).join('');
  const t=totals();$('#rankchip').textContent=`${rank()} · ${t.pct}%`;if(typeof coinToast==='function')coinToast()}

/* ---- HOME ---- */
function courseCard(c){const done=c.lessons.filter((_,i)=>prog.l[lkey(c.id,i+1)]).length,p=Math.round(done/c.lessons.length*100);
  return `<a class="card course" href="#course-${c.id}" data-lv="${c.level}"><div class="row" style="justify-content:space-between"><span class="num">${String(c.id).padStart(2,'0')}</span><span class="pill lvl-${c.level}">${LV[c.level]}</span></div><h3>${esc(c.title)}</h3><p class="muted" style="margin:0">${esc(c.blurb)}</p><div class="bar" aria-label="${p}% complete"><i style="width:${p}%"></i></div><div class="meta"><span>${c.lessons.length} lessons</span><span>~${c.hours} h</span>${examPassed(c.id)?'<span class="pos">exam passed</span>':''}${c.flagship?'<span style="color:var(--accent)">flagship</span>':''}</div></a>`}
function viewHome(){
  const t=totals(),nx=nextLesson();
  APP().innerHTML=`<section class="simple-hero"><div class="eyebrow">Free forex education</div><h1>Learn forex trading, step by step.</h1>
  <p class="lede">Start from zero. Learn the basics, practise on simulated charts, and build a strategy you can test.</p>
  <div class="row"><a class="btn primary big" href="#${nx?`lesson-${nx.c}-${nx.l}`:'courses'}">${t.dl?'Continue learning':'Start learning'} →</a><a class="btn ghost big" href="#discover">Not sure? Find your strategy</a></div></section>
  <section class="grid g3 steps"><a class="card step" href="#courses"><span class="stepn">1</span><h3>Learn</h3><p>Short lessons with quick checks. New courses every week.</p><span class="go">Open courses →</span></a>
  <a class="card step" href="#practice"><span class="stepn">2</span><h3>Practise</h3><p>Trade on a simulated market with stops and targets. No real money.</p><span class="go">Start practising →</span></a>
  <a class="card step" href="#journal"><span class="stepn">3</span><h3>Review</h3><p>Your journal analyses every trade and shows what to fix next.</p><span class="go">Open journal →</span></a></section>
  ${t.dl?`<p class="muted" style="margin:22px 0 0">Your progress: ${rank()} · ${t.dl} of ${t.tl} lessons done</p><div class="bar" style="margin-top:8px;max-width:420px"><i style="width:${t.pct}%"></i></div>`:''}
  ${emailBlock()}
  <p class="muted small" style="margin-top:34px;max-width:62ch">Education only, not financial advice. Most retail traders lose money, so this site teaches risk control first.</p>`;
  emailWire();
}
function viewPractice(){
  const G=[['Trade on a simulated market',[['paper','Paper trading','Place trades with stops and targets. $10,000 of pretend money.','Open paper trading'],['lab','Chart Lab','Practise reading charts and making decisions.','Open Chart Lab'],['strategy-tpc','Chart trainer','Slide to buy, wait or sell on practice charts.','Open the trainer']]],
   ['Build your own strategy',[['bench','Workbench','Write your rules and test them with real statistics.','Open Workbench'],['strategies','Strategies','Ready-made strategy pages, starting with TPC.','See strategies']]],
   ['Reference',[['tools','Tools','Calculators for position size, pips and risk.','Open tools'],['glossary','Glossary','Plain-English definitions of trading terms.','Open glossary']]]];
  APP().innerHTML=`<div class="crumbs">PRACTICE</div><h1>Practice</h1><p class="lede muted" style="max-width:56ch">Pick one. Everything here uses simulated data, so you can make mistakes for free.</p>`+
  G.map(g=>`<h2 style="margin-top:30px">${g[0]}</h2><div class="grid g3">${g[1].map(x=>`<a class="card step" href="#${x[0]}"><h3>${x[1]}</h3><p>${x[2]}</p><span class="go">${x[3]} →</span></a>`).join('')}</div>`).join('');
}

/* ---- COURSES list ---- */
function courseRow(c){const done=c.lessons.filter((_,i)=>prog.l[lkey(c.id,i+1)]).length,p=Math.round(done/c.lessons.length*100);
  return `<a class="crow" href="#course-${c.id}"><span class="cn">${c.id}</span><span class="ct"><b>${esc(c.title)}${typeof PAID_LEVELS!=='undefined'&&PAID_LEVELS.includes(c.level)?' <span class="protag">PRO</span>':''}</b><small>${c.lessons.length} lessons · about ${c.hours} h</small></span><span class="cp">${p===100?'✓ Done':p?p+'%':'Not started'}</span></a>`}
function viewCourses(){
  const groups=[['F','1. Start here'],['C','2. Build your toolkit'],['A','3. Go deeper'],['P','4. Advanced']],nx=nextLesson();
  APP().innerHTML=`<div class="crumbs">COURSES</div><h1>Courses</h1><p class="lede muted" style="max-width:56ch">Go in order, top to bottom. Each lesson takes about 15 minutes and ends with a quick check.</p>
  <div class="row" style="gap:10px;align-items:center"><a class="btn sm" href="#search">Search lessons</a>${missedList().length?`<a class="btn sm" href="#review">Review missed questions (${missedList().length})</a>`:''}${streakHTML()}</div>
  ${nx?`<a class="card step" href="#lesson-${nx.c}-${nx.l}" style="border-left:6px solid var(--accent);margin:18px 0"><span class="stepn">NEXT UP</span><h3>${esc(courseById(nx.c).title)}</h3><p>Lesson ${nx.l}: ${esc(courseById(nx.c).lessons[nx.l-1].t)}</p><span class="go">${totals().dl?'Continue':'Start'} →</span></a>`:''}`+
  groups.map(g=>{const cs=COURSES.filter(c=>c.level===g[0]);return cs.length?`<h2 style="margin-top:26px;font-size:1.3rem">${g[1]}</h2><div class="clist">${cs.map(courseRow).join('')}</div>`:''}).join('');
}

/* ---- single COURSE ---- */
function viewCourse(id){
  const c=courseById(id);if(!c)return viewCourses();
  const nx=c.lessons.findIndex((_,i)=>!prog.l[lkey(c.id,i+1)]);
  APP().innerHTML=`<div class="crumbs"><a href="#courses">COURSES</a> / ${String(c.id).padStart(2,'0')}</div>
  <h1 style="margin-top:6px">${esc(c.title)}</h1><p class="lede muted" style="max-width:62ch">${esc(c.blurb)}</p>
  ${c.reviewed?`<p class="muted small" style="margin:-6px 0 14px">Last reviewed ${esc(c.reviewed)}.${c.volatile?' Rules, prices and terms in this course change often, so check official sources before acting.':''}</p>`:''}
  <div class="row" style="margin:6px 0 22px"><a class="btn primary big" href="#lesson-${c.id}-${nx<0?1:nx+1}">${nx<0?'Review course':nx===0?'Start course':'Continue'} →</a><span class="muted">${c.lessons.length} lessons · about ${c.hours} hours</span></div>
  <h2 style="font-size:1.3rem">Lessons</h2><div class="clist">${c.lessons.map((l,i)=>`<a class="crow" href="#lesson-${c.id}-${i+1}"><span class="cn">${prog.l[lkey(c.id,i+1)]?'✓':i+1}</span><span class="ct"><b>${esc(l.t)}</b><small>${l.m} min</small></span></a>`).join('')}</div>
  <div class="row" style="margin:16px 0 26px"><a class="btn" href="#exam-${c.id}">Course exam${examPassed(c.id)?' ✓':''}</a><small class="muted">Take it after the lessons. 70% to pass.</small></div>
  <details class="card flat"><summary style="cursor:pointer;font-weight:600">What you will be able to do</summary><ul style="padding-left:1.2em;margin:10px 0 0">${c.outcomes.map(o=>`<li>${inline(o)}</li>`).join('')}</ul></details>`;
}

/* ---- LESSON ---- */
function outline(b){const H=(b.match(/^## .+$/gm)||[]).map(x=>x.slice(3).trim());return H.length>1?`<div class="outline"><b>In this lesson</b><span>${H.map(esc).join(' · ')}</span></div>`:''}
function recap(b){const K=(b.match(/^> (?:Key idea|Rule):.+$/gm)||[]).map(x=>x.replace(/^> (?:Key idea|Rule):\s*/,''));return K.length?`<div class="card flat recap"><h3 style="margin-top:0">Remember</h3><ul style="margin:0;padding-left:1.2em">${K.map(k=>`<li>${inline(k)}</li>`).join('')}</ul></div>`:''}
function viewLesson(cid,li){
  const c=courseById(cid);if(!c||!c.lessons[li-1])return viewCourses();const L=c.lessons[li-1],key=lkey(cid,li),done=!!prog.l[key];
  APP().innerHTML=`<div class="crumbs"><a href="#courses">COURSES</a> / <a href="#course-${c.id}">${esc(c.title.toUpperCase())}</a> / LESSON ${li}</div>
  <div class="lesson"><aside class="side card flat"><div class="eyebrow">${esc(c.title)}</div><ol>${c.lessons.map((l,i)=>`<li><a href="#lesson-${c.id}-${i+1}"${i+1===li?' aria-current="page"':''}><span class="tick">${prog.l[lkey(c.id,i+1)]?'✓':''}</span><span>${i+1}. ${esc(l.t)}</span></a></li>`).join('')}</ol></aside>
  <article class="body"><div class="eyebrow">Lesson ${li} of ${c.lessons.length} · ${L.m} min</div><div class="bar" style="margin:6px 0 14px;height:6px"><i style="width:${Math.round(li/c.lessons.length*100)}%"></i></div><h2>${esc(L.t)}</h2>
  ${outline(L.body)}<div class="prose">${md(L.body)}</div>${recap(L.body)}
  ${L.qs&&L.qs.length?`<h3 style="margin-top:2em">Knowledge check</h3><div id="checks">${L.qs.map((q,i)=>qHTML(q,i)).join('')}</div>`:''}
  <div class="row" style="margin-top:26px;justify-content:space-between;border-top:var(--bw) solid var(--edge);padding-top:16px">
   ${li>1?`<a class="btn" href="#lesson-${c.id}-${li-1}">← Back</a>`:`<a class="btn" href="#course-${c.id}">← Course</a>`}
   <button class="btn primary big" id="mark">${li<c.lessons.length?(done?'Next lesson →':'Done, next lesson →'):(done?'Take the course exam →':'Done, take the exam →')}</button></div>
   ${done?'<p style="text-align:right;margin:8px 0 0"><button class="linkbtn" id="undo">Mark as not done</button></p>':''}</article></div>`;
  mountWidgets($('article.body'));
  $$('#checks .q').forEach((b,i)=>wireCheck(b,L.qs[i],key+'-'+i));
  $('#mark').addEventListener('click',()=>{prog.l[key]=true;saveProg();drawNav('courses');location.hash=li<c.lessons.length?'lesson-'+c.id+'-'+(li+1):'exam-'+c.id});
  const u=$('#undo');if(u)u.addEventListener('click',()=>{prog.l[key]=false;saveProg();viewLesson(cid,li)});
}

/* ---- EXAM ---- */
function viewExam(cid){
  const c=courseById(cid);if(!c)return viewCourses();
  const pool=[];c.lessons.forEach((l,i)=>(l.qs||[]).forEach((q,j)=>pool.push(q)));
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const Q=pool.slice(0,12),pick=Q.map(()=>-1),best=prog.x[cid];
  APP().innerHTML=`<div class="crumbs"><a href="#courses">COURSES</a> / <a href="#course-${c.id}">${esc(c.title.toUpperCase())}</a> / EXAM</div><h1>${esc(c.title)} exam</h1><p class="muted">${Q.length} questions drawn from the lesson checks. Score 70% or higher to pass. ${best?`Your best: ${best.best}/${best.total}.`:''}</p>
  <div id="exam">${Q.map((q,i)=>qHTML(q,i)).join('')}</div><div class="row"><button class="btn primary" id="sub">Submit exam</button><span id="res" role="status" aria-live="polite"></span></div>`;
  $$('#exam .q').forEach((b,i)=>$$('.opt',b).forEach(o=>o.addEventListener('click',()=>{if(b.dataset.done)return;pick[i]=+o.dataset.i;$$('.opt',b).forEach(x=>x.style.outline=x===o?'3px solid var(--accent)':'')})));
  $('#sub').addEventListener('click',()=>{let s=0;$$('#exam .q').forEach((b,i)=>{b.dataset.done=1;const q=Q[i];if(pick[i]===q.a)s++;$$('.opt',b).forEach((x,k)=>{x.disabled=true;x.style.outline='';if(k===q.a)x.classList.add('right');else if(k===pick[i])x.classList.add('wrong')});const ex=$('.exp',b);ex.hidden=false;ex.innerHTML=(pick[i]===q.a?'<strong>Correct.</strong> ':'<strong>'+(pick[i]<0?'Skipped.':'Not quite.')+'</strong> ')+inline(q.e)});
    const p=s/Q.length;const prev=prog.x[cid];if(!prev||s>prev.best)prog.x[cid]={best:s,total:Q.length};saveProg();drawNav('courses');$('#sub').disabled=true;
    $('#res').innerHTML=`<strong class="${p>=.7?'pos':'neg'}">${s}/${Q.length} (${Math.round(p*100)}%) ${p>=.7?'Passed.':'Not yet. Review the lessons and try again.'}</strong> <a class="btn sm" href="#exam-${cid}" onclick="setTimeout(route,0)">Retake</a> <a class="btn sm" href="#course-${cid}">Back to course</a>`;$('#res').scrollIntoView({block:'center'})});
}

/* ---- TOOLS ---- */
let toolSel='possize';
const TOOLLIST=[['possize','Position size'],['expect','Expectancy & Kelly'],['mc','Monte Carlo'],['portfolio','Correlated risk'],['gap','Gap risk'],['validator','Strategy validator'],['levels','Pivots & Fib'],['cross','Cross rates'],['strength','Currency strength'],['fwd','Forwards & carry'],['gk','FX options'],['expmove','Expected move'],['scenario','Event scenarios']];
function viewTools(){
  APP().innerHTML=`<div class="crumbs">TOOLS</div><h1>Trader's toolkit</h1><p class="muted" style="max-width:66ch">Every calculator the lessons use, in one place. All run in your browser.</p><div class="filters" id="tchips" role="group" aria-label="Choose a tool">${TOOLLIST.map(t=>`<button class="chip" data-t="${t[0]}" aria-pressed="${t[0]===toolSel}">${t[1]}</button>`).join('')}</div><div id="tool"><div class="widget" data-mount="${toolSel}"></div></div>`;
  const show=()=>{redraws=[];$('#tool').innerHTML=`<div class="widget" data-mount="${toolSel}"></div>`;mountWidgets($('#tool'))};
  $$('#tchips .chip').forEach(b=>b.addEventListener('click',()=>{toolSel=b.dataset.t;$$('#tchips .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));show()}));show();
}

/* ---- GLOSSARY ---- */
function viewGlossary(){
  APP().innerHTML=`<div class="crumbs">GLOSSARY</div><h1>Glossary</h1><label for="gs" style="max-width:420px">Search terms<input id="gs" type="search" placeholder="spread, carry, basis, delta…"></label><p class="note" id="gc"></p><div id="gl"></div>`;
  const list=[...GLOSSARY].sort((a,b)=>a[0].localeCompare(b[0]));
  const draw=()=>{const s=$('#gs').value.toLowerCase();const f=list.filter(x=>!s||x[0].toLowerCase().includes(s)||x[1].toLowerCase().includes(s));$('#gc').textContent=f.length+' terms';
    $('#gl').innerHTML=f.map(x=>`<div class="card flat" style="margin:8px 0"><strong class="mono">${esc(x[0])}</strong><div>${inline(x[1])}</div></div>`).join('')};
  $('#gs').addEventListener('input',draw);draw();
}

/* ---- CHART LAB ---- */
function viewLab(){
  const st=store.get('lab',{R:[]});let S={series:null,idx:0,f:0,phase:'ready',tr:null,seed:0,ma:true};
  APP().innerHTML=`<div class="crumbs">CHART LAB</div><h1>Chart Lab</h1><p class="muted" style="max-width:70ch">A bar-replay trainer on synthetic regime-switching data. Read the chart, choose a direction, set your stop in ATR multiples and a reward:risk target, then watch it play out. Every result is logged in R, with a 0.04R cost per trade for spread and slippage.</p>
  <div class="card"><canvas id="lab" style="width:100%;height:380px;display:block;border:1.5px solid var(--ink)" aria-label="Practice chart"></canvas><p class="mono" id="info" style="margin:8px 0">&nbsp;</p>
  <div class="row"><button class="btn up" id="buy">Buy</button><button class="btn down" id="sell">Sell</button><button class="btn" id="skip">Skip chart</button>
   <label style="flex-direction:row;align-items:center;gap:6px">Stop <select id="sm" style="width:auto"><option value="1">1 × ATR</option><option value="1.5" selected>1.5 × ATR</option><option value="2">2 × ATR</option><option value="3">3 × ATR</option></select></label>
   <label style="flex-direction:row;align-items:center;gap:6px">Target <select id="rrr" style="width:auto"><option value="1">1R</option><option value="1.5">1.5R</option><option value="2" selected>2R</option><option value="3">3R</option></select></label>
   <label style="flex-direction:row;align-items:center;gap:6px;text-transform:none"><input type="checkbox" id="mac" checked> 20 &amp; 50 SMA</label></div><p id="msg" role="status" aria-live="polite" style="margin:10px 0 0;font-weight:600"></p></div>
  <div class="grid g2" style="margin-top:16px"><div class="card"><h4>Session stats</h4><div id="lst"></div><button class="btn sm ghost" id="rst">Reset stats</button></div>
  <div class="card"><h4>What this teaches</h4><p>The data is a random walk with random regimes, so no pattern in it predicts the future. Over many trades your average R should drift toward <strong>−0.04R</strong>, the cost, whatever your skill. If you are ahead after 20 or 30 trades, that is variance, and the confidence interval on the left will show it straddling zero.</p><p style="margin-bottom:0">Use the lab to practise the mechanics (structure, ATR stops, target placement, discipline of taking every setup you defined) and to feel how long streaks of losses can run even with a decent win rate.</p></div></div>`;
  const cv=$('#lab'),SLOTS=122,HIST=70;
  const sma=(arr,i,n)=>i<n-1?null:arr.slice(i-n+1,i+1).reduce((a,b)=>a+b.c,0)/n;
  function newChart(){S.seed=Math.floor(Math.random()*1e9);S.series=genSeries(420,S.seed,1.1+Math.random()*.2);S.idx=100+Math.floor(Math.random()*260);S.f=0;S.phase='ready';S.tr=null;$('#msg').textContent='';paint();setBtns()}
  function visible(){const end=S.idx+S.f+1,st0=S.idx-HIST+1;return S.series.slice(st0,end)}
  function paint(){const bars=visible(),st0=S.idx-HIST+1;const mk=n=>S.ma?bars.map((_,i)=>sma(S.series,st0+i,n)):[];
    const lines=S.tr?[{p:S.tr.entry,color:cssv('--ink'),label:'entry',dash:true},{p:S.tr.stop,color:cssv('--down'),label:'stop'},{p:S.tr.target,color:cssv('--up'),label:'target'}]:[];
    drawCandles(cv,bars,{slots:SLOTS,dec:5,lines,vline:HIST-1,ma:S.ma?[{v:mk(20),color:cssv('--accent')},{v:mk(50),color:'#6f7bd9'}]:[]});
    const a=atr(S.series,S.idx);$('#info').textContent=`ATR(14) = ${(a/1e-4).toFixed(1)} pips   ·   last = ${S.series[S.idx].c.toFixed(5)}   ·   stop = ${(a/1e-4*(+$('#sm').value)).toFixed(1)} pips`}
  function setBtns(){const r=S.phase==='ready';['buy','sell'].forEach(i=>$('#'+i).disabled=!r);$('#skip').textContent=S.phase==='done'?'Next chart →':'Skip chart';$('#skip').disabled=S.phase==='running'}
  function enter(dir){const e=S.series[S.idx].c,a=atr(S.series,S.idx),risk=a*(+$('#sm').value),rr=+$('#rrr').value;S.tr={dir,entry:e,risk,rr,stop:e-dir*risk,target:e+dir*risk*rr};S.phase='running';setBtns();
    const tm=setInterval(()=>{S.f++;const b=S.series[S.idx+S.f],t=S.tr;let R=null;
      if(dir>0){if(b.l<=t.stop)R=-1;else if(b.h>=t.target)R=t.rr}else{if(b.h>=t.stop)R=-1;else if(b.l<=t.target)R=t.rr}
      if(R===null&&S.f>=SLOTS-HIST)R=(b.c-t.entry)*dir/t.risk;
      paint();if(R!==null){clearInterval(tm);timers=timers.filter(x=>x!==tm);R-=0.04;S.phase='done';st.R.push(+R.toFixed(3));store.set('lab',st);$('#msg').innerHTML=`<span class="${R>0?'pos':'neg'}">${dir>0?'Long':'Short'} closed at ${sgn(R,2)} R.</span>`;setBtns();stats()}},70);timers.push(tm)}
  function stats(){const r=st.R,el=$('#lst');if(!r.length){el.innerHTML='<p class="note">No trades yet.</p>';return}
    const a=analyzeR(r,100),w=r.filter(x=>x>0).length;el.innerHTML=`<div class="out"><div><small>Trades</small><b>${r.length}</b></div><div><small>Win rate</small><b>${fmt(w/r.length*100,0)}%</b></div><div><small>Total</small><b class="${a&&a.total>0?'pos':'neg'}">${sgn(r.reduce((x,y)=>x+y,0),1)} R</b></div><div><small>Avg R</small><b>${a?sgn(a.mean,2):sgn(r[0],2)}</b></div></div>${a?`<p class="note" style="margin-top:8px">95% CI for expectancy: ${sgn(a.lo,2)} to ${sgn(a.hi,2)} R (${a.n<30?'far too few trades to conclude anything':a.lo>0?'excludes zero':'includes zero'}).</p>`:''}`}
  $('#buy').onclick=()=>enter(1);$('#sell').onclick=()=>enter(-1);$('#skip').onclick=newChart;
  $('#sm').onchange=()=>{if(S.phase==='ready')paint()};$('#mac').onchange=e=>{S.ma=e.target.checked;paint()};
  $('#rst').onclick=()=>{st.R=[];store.set('lab',st);stats()};
  onRedraw(paint);newChart();stats();
}

/* ---- WORKBENCH ---- */
const RULEF=[['market','Market & pairs','EURUSD, GBPUSD, USDJPY','i'],['tf','Timeframes','Bias D1 · setup H4 · entry H1','i'],['edge','Edge thesis: why should this work, and who is on the other side?','e.g. Trends persist because slow-moving flows (central banks, hedgers) trade in size over days; pullbacks to the average let me join that flow at a lower-risk price.','t'],['setup','Setup conditions (all must be true)','1. D1 close above 50 EMA, 50 EMA rising…','t'],['trigger','Entry trigger','Buy stop 1 pip above the high of the first H4 bar that closes back above the 20 EMA.','t'],['stop','Stop placement','Below the pullback swing low, minimum 1.5 × ATR(14).','t'],['target','Targets & management','Take 50% at 1.5R, move stop to breakeven, trail the rest under H4 swing lows…','t'],['risk','Risk per trade, daily and weekly limits','0.5% per trade · stop trading for the day at −2R · for the week at −5R','t'],['filters','No-trade filters','No new entries 30 min before/after high-impact news; skip if spread > 1.5 pips…','t'],['review','Review schedule & kill criteria','Weekly review. Pause if live drawdown exceeds the 95th-percentile backtest drawdown…','t']];
const EXAMPLE_RULES={market:'EURUSD, GBPUSD, AUDUSD',tf:'Bias D1 · setup H4 · entry H4 close',edge:'Trends persist because large, slow flows (central banks, corporates, macro funds) build positions over days. Pullbacks to a rising average let me join that flow at a better price with a structural stop. I am paid for taking continuation risk that discretionary counter-trend traders avoid.',setup:'1. D1 close above a rising 50 EMA (long) or below a falling one (short).\n2. H4 price pulls back to between the 20 and 50 EMA.\n3. Pullback is corrective: no H4 close beyond the 50 EMA against the trend.',trigger:'Enter at the open of the bar after an H4 candle closes back in trend direction with a close in its top (long) or bottom (short) 40% and beyond the previous bar\'s high/low.',stop:'Beyond the pullback swing extreme, plus 0.25 × ATR(14). Reject trade if the stop is under 1 × ATR or over 3 × ATR.',target:'Take 50% at 1.5R. Move stop to breakeven. Trail remainder below the last H4 swing low (long) or above swing high (short). Exit all on D1 close against the 50 EMA.',risk:'0.5% of equity per trade. Max 3 open trades and 1.5% combined open risk, counting correlated USD pairs as one. Stop for the day at −2R, for the week at −5R.',filters:'No entries within 30 min of Tier-1 news for either currency. Skip Friday after 16:00 New York. Skip if spread > 15% of stop distance.',review:'Weekly: log every trade and screenshot. Monthly: compare expectancy and drawdown to backtest. Kill or rework if live drawdown exceeds the backtest 95th-percentile or if 40 consecutive live trades have expectancy below zero.'};
const CHECKS=[['costs','Costs (spread, slippage, swap) are included in every recorded R'],['nolook','No look-ahead: each decision used only information available at that time'],['oos','An out-of-sample segment, never used while designing rules, is also positive'],['param','Neighbouring parameter values still produce similar results'],['regime','The strategy works in at least two distinct regimes or calendar years'],['dd','I can tolerate the 95th-percentile bootstrap drawdown without breaking rules'],['smallrisk','Live pilot risk stayed at or below 0.5% per trade']];
const STAGES=['Hypothesis','Rules','Backtest','Robustness','Forward','Live pilot'];
function gatesFor(s){
  const t=ph=>s.trades.filter(x=>x.ph===ph),bt=t('backtest'),dm=t('demo'),lv=t('live'),ck=k=>!!s.checks[k];
  const miss=RULEF.filter(f=>!(s.rules[f[0]]||'').trim()).length;
  const A=bt.length>=2?analyzeR(bt.map(x=>x.r),100):null,D=dm.length>=2?analyzeR(dm.map(x=>x.r),100):null;
  const adh=a=>a.length?a.filter(x=>x.f).length/a.length:0;
  const S=[
   ['Hypothesis',[[(s.rules.edge||'').trim().length>=40,'Edge thesis written (at least 40 characters)']]],
   ['Rules',[[miss===0,`All ${RULEF.length} rule fields completed (${RULEF.length-miss}/${RULEF.length})`]]],
   ['Backtest',[[bt.length>=100,`At least 100 backtest trades logged (${bt.length})`],[!!A&&A.lo>0,A?`95% CI for expectancy above zero (low end ${sgn(A.lo,2)}R)`:'95% CI for expectancy above zero'],[!!A&&A.pf>=1.3,A?`Profit factor ≥ 1.3 (${fmt(A.pf,2)})`:'Profit factor ≥ 1.3'],[ck('costs'),CHECKS[0][1]],[ck('nolook'),CHECKS[1][1]]]],
   ['Robustness',[[!!A&&A.trim>0,'Positive after removing the best 5% of trades'],[!!A&&A.pBoot>=.95,'Bootstrap probability of positive expectancy ≥ 95%'],[ck('oos'),CHECKS[2][1]],[ck('param'),CHECKS[3][1]],[ck('regime'),CHECKS[4][1]],[ck('dd'),CHECKS[5][1]+(A?` (${fmt(A.dd95,1)}R)`:'')]]],
   ['Forward',[[dm.length>=50,`At least 50 demo or forward trades (${dm.length})`],[dm.length>0&&adh(dm)>=.9,`Plan adherence ≥ 90% (${fmt(adh(dm)*100,0)}%)`],[!!D&&!!A&&D.mean>=A.mean-2*D.se,'Forward expectancy within about 2 standard errors of the backtest, or better']]],
   ['Live pilot',[[lv.length>=30,`At least 30 live trades at reduced risk (${lv.length})`],[lv.length>0&&adh(lv)>=.9,`Plan adherence ≥ 90% (${fmt(adh(lv)*100,0)}%)`],[ck('smallrisk'),CHECKS[6][1]]]]
  ];
  let stage=0;for(const g of S){if(g[1].every(x=>x[0]))stage++;else break}
  return {S,stage};
}
function viewBench(){
  let B=store.get('bench',{strats:[],active:null}),tab=store.get('benchtab','rules');
  const save=()=>store.set('bench',B),cur=()=>B.strats.find(s=>s.id===B.active);
  const newStrat=(name,rules)=>{const s={id:'s'+Date.now(),name,rules:rules||{},trades:[],log:[],checks:{}};B.strats.push(s);B.active=s.id;save();draw()};
  function draw(){
    const s=cur(),el=APP();
    el.innerHTML=`<div class="crumbs">WORKBENCH</div><h1>Strategy Workbench</h1><p class="muted" style="max-width:72ch">Your private lab for building and proving a strategy. Write the rules, log every trade in R (backtest, demo or live), and let the statistics decide when it graduates to the next stage. Saved in this browser.</p>
    <div class="card"><div class="row"><label style="min-width:220px;flex:1">Strategy<select id="ssel">${B.strats.length?B.strats.map(x=>`<option value="${x.id}"${x.id===B.active?' selected':''}>${esc(x.name)}</option>`).join(''):'<option>None yet</option>'}</select></label>
    <label style="min-width:200px;flex:1">New strategy name<input id="nn" placeholder="e.g. H4 trend pullback"></label><button class="btn primary" id="add" style="align-self:end">Create</button><button class="btn" id="ex" style="align-self:end">Create from example</button>${s?'<button class="btn ghost" id="del" style="align-self:end">Delete</button>':''}</div></div>`+
    (s?body(s):`<div class="card flat" style="margin-top:16px"><h3 style="margin-top:0">How it works</h3><ol><li><strong>Rules</strong>: write the ten rule fields until someone else could trade your system identically.</li><li><strong>Trades</strong>: log backtest results (hand-tested on historical charts), then demo, then live, all in R.</li><li><strong>Verdict</strong>: confidence intervals, bootstrap and drawdown forecasts.</li><li><strong>Gates</strong>: six stages, each unlocked by evidence, not by feeling.</li><li><strong>Iteration log</strong>: record every variant you test so the multiple-testing penalty stays honest.</li></ol><p class="note">Take Course 11, <a href="#course-11">Strategy Lab</a>, alongside this tool.</p></div>`);
    $('#add').onclick=()=>{const n=$('#nn').value.trim();if(n)newStrat(n)};$('#ex').onclick=()=>newStrat('Example: H4 trend pullback',{...EXAMPLE_RULES});
    const ss=$('#ssel');ss.onchange=()=>{B.active=ss.value;save();draw()};
    if(s){$('#del').onclick=()=>{if(confirm_del===s.id){B.strats=B.strats.filter(x=>x.id!==s.id);B.active=B.strats[0]?.id||null;save();confirm_del=null;draw()}else{confirm_del=s.id;$('#del').textContent='Click again to delete';}};wireBody(s)}
  }
  let confirm_del=null;
  function body(s){
    const G=gatesFor(s);
    return `<div class="stagebar" aria-label="Stage">${STAGES.map((n,i)=>`<span class="${i<G.stage?'done':i===G.stage?'on':''}">${n}</span>`).join('')}</div>
    <p class="note">${G.stage>=STAGES.length?'All gates passed. Run the live pilot at small size and keep monitoring.':'Current stage: <strong>'+STAGES[G.stage]+'</strong>. Open the Gates tab to see what is blocking the next stage.'}</p>
    <div class="tabs" role="tablist">${[['rules','Rules'],['trades','Trades'],['verdict','Verdict'],['gates','Gates'],['log','Iteration log']].map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="${t[0]===tab}">${t[1]}</button>`).join('')}</div><div id="tabbody">${tabBody(s,G)}</div>`;
  }
  function tabBody(s,G){
    if(tab==='rules')return `<div class="grid g2">${RULEF.map(f=>`<label class="${f[3]==='t'?'':''}" for="r_${f[0]}">${f[1]}${f[3]==='t'?`<textarea id="r_${f[0]}" data-r="${f[0]}" rows="${f[0]==='edge'||f[0]==='setup'?5:3}" placeholder="${esc(f[2])}">${esc(s.rules[f[0]]||'')}</textarea>`:`<input id="r_${f[0]}" data-r="${f[0]}" value="${esc(s.rules[f[0]]||'')}" placeholder="${esc(f[2])}">`}</label>`).join('')}</div><p class="note">Test: could a stranger reproduce your trades from these words alone? If not, the rules are still discretion. Saved as you type.</p><div class="row"><button class="btn" id="cp">Copy trading plan as text</button><span class="note" id="cpm"></span></div>`;
    if(tab==='trades'){const rows=s.trades.map((x,i)=>({x,i})).reverse().slice(0,80);
      return `<div class="card flat"><div class="form"><label for="t_d">Date<input id="t_d" type="date" value="${new Date().toISOString().slice(0,10)}"></label><label for="t_ph">Phase<select id="t_ph"><option>backtest</option><option>demo</option><option>live</option></select></label><label for="t_p">Pair<input id="t_p" placeholder="EURUSD"></label><label for="t_dir">Direction<select id="t_dir"><option>Long</option><option>Short</option></select></label><label for="t_r">Result (R, after costs)<input id="t_r" inputmode="decimal" placeholder="-1 or 2.3"></label><label for="t_e">State<select id="t_e"><option>calm</option><option>FOMO</option><option>revenge</option><option>bored</option><option>anxious</option><option>overconfident</option></select></label><label for="t_n" style="grid-column:span 2">Note<input id="t_n" placeholder="what happened, what you'd do differently"></label><label style="flex-direction:row;align-items:center;gap:6px;text-transform:none"><input type="checkbox" id="t_f" checked> followed plan</label></div><div class="row" style="margin-top:10px"><button class="btn primary" id="tadd">Add trade</button><span class="note" id="tmsg"></span></div>
      <hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><label for="bulk">Bulk add results (R values) <textarea id="bulk" rows="2" placeholder="-1, 2, -1, -1, 3.1 …"></textarea></label><div class="row" style="margin-top:8px"><select id="bph" style="width:auto"><option>backtest</option><option>demo</option><option>live</option></select><button class="btn" id="badd">Add all</button></div></div>
      <div class="tblwrap" style="margin-top:14px"><table><thead><tr><th>Date</th><th>Phase</th><th>Pair</th><th>Dir</th><th class="n">R</th><th>Plan</th><th>State</th><th>Note</th><th></th></tr></thead><tbody>${rows.map(({x,i})=>`<tr><td>${esc(x.d||'')}</td><td>${x.ph}</td><td>${esc(x.pair||'')}</td><td>${x.dir||''}</td><td class="n ${x.r>0?'pos':'neg'}">${sgn(x.r,2)}</td><td>${x.f?'✓':'✗'}</td><td>${esc(x.e||'')}</td><td>${esc(x.n||'')}</td><td><button class="btn sm ghost" data-del="${i}" aria-label="Delete trade">✕</button></td></tr>`).join('')||'<tr><td colspan="9" class="note">No trades logged yet.</td></tr>'}</tbody></table></div><p class="note">Showing latest 80 of ${s.trades.length}.</p>`}
    if(tab==='verdict')return `<div class="form" style="max-width:520px"><label for="vph">Phase<select id="vph"><option>all</option><option>backtest</option><option>demo</option><option>live</option></select></label><label for="vtpy">Trades per year (for Sharpe)<input id="vtpy" value="100"></label></div><div id="vres" style="margin-top:12px"></div>
      <h3>By emotional state and plan adherence</h3><div id="vseg"></div>`;
    if(tab==='gates'){return G.S.map((g,gi)=>`<div class="card flat" style="margin:10px 0"><h4 style="margin-bottom:6px">${gi+1}. ${g[0]} ${gi<G.stage?'<span class="pos mono">✓ passed</span>':gi===G.stage?'<span class="mono" style="color:var(--accent)">← you are here</span>':''}</h4>${g[1].map(x=>`<div class="gate ${x[0]?'ok':'no'}"><i>${x[0]?'PASS':'OPEN'}</i><span>${esc(x[1])}</span></div>`).join('')}</div>`).join('')+
      `<div class="card flat"><h4>Self-certification</h4><p class="note">These cannot be calculated. Tick only what you have really done.</p>${CHECKS.map(c=>`<label style="flex-direction:row;align-items:center;gap:8px;text-transform:none;font-family:var(--f-body);font-size:.92rem;color:var(--ink);margin:6px 0"><input type="checkbox" data-ck="${c[0]}"${s.checks[c[0]]?' checked':''}>${esc(c[1])}</label>`).join('')}</div>`}
    if(tab==='log'){const k=s.log.length+1,z=invN(1-0.025/k);
      return `<div class="call Warning"><b class="lab">Multiple testing</b>You have tested ${s.log.length} variant${s.log.length===1?'':'s'}. When you try k variants and keep the best, its backtest is biased upward. Bonferroni-style, after ${k} variants a result needs |t| ≳ <strong>${fmt(z,2)}</strong> to carry the same weight that |t| ≈ 1.96 carries for a single test. Change one thing at a time, and write the hypothesis <em>before</em> you look at the result.</div>
      <div class="card flat"><div class="form"><label for="l_h" style="grid-column:span 2">Hypothesis<input id="l_h" placeholder="Filtering out entries before news will cut losing trades"></label><label for="l_c" style="grid-column:span 2">The single change<input id="l_c" placeholder="No entries within 30 min of Tier-1 news"></label><label for="l_b">Expectancy before (R)<input id="l_b" inputmode="decimal"></label><label for="l_a">Expectancy after (R)<input id="l_a" inputmode="decimal"></label><label for="l_dec">Decision<select id="l_dec"><option>keep</option><option>revert</option><option>kill</option></select></label></div><div class="row" style="margin-top:10px"><button class="btn primary" id="ladd">Log variant</button></div></div>
      <div class="tblwrap" style="margin-top:12px"><table><thead><tr><th>#</th><th>Hypothesis</th><th>Change</th><th class="n">Before</th><th class="n">After</th><th>Decision</th><th></th></tr></thead><tbody>${s.log.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.h)}</td><td>${esc(x.c)}</td><td class="n">${esc(x.b)}</td><td class="n">${esc(x.a)}</td><td>${x.d}</td><td><button class="btn sm ghost" data-ld="${i}" aria-label="Delete entry">✕</button></td></tr>`).join('')||'<tr><td colspan="7" class="note">Nothing logged yet.</td></tr>'}</tbody></table></div>`}
    return '';
  }
  function wireBody(s){
    $$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;store.set('benchtab',tab);draw()});
    $$('[data-r]').forEach(i=>i.addEventListener('input',()=>{s.rules[i.dataset.r]=i.value;save()}));
    const cp=$('#cp');if(cp)cp.onclick=()=>{const t=`TRADING PLAN: ${s.name}\n\n`+RULEF.map(f=>`${f[1].toUpperCase()}\n${s.rules[f[0]]||'(blank)'}`).join('\n\n');
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>$('#cpm').textContent='Copied.').catch(()=>{$('#cpm').textContent='Clipboard blocked: select the text below.';const ta=document.createElement('textarea');ta.value=t;ta.rows=10;cp.parentElement.after(ta);ta.select()})};
    const ta=$('#tadd');if(ta){ta.onclick=()=>{const r=parseFloat($('#t_r').value);if(!Number.isFinite(r)){$('#tmsg').textContent='Enter the result as a number of R, e.g. -1 or 2.3.';return}
      s.trades.push({d:$('#t_d').value,ph:$('#t_ph').value,pair:$('#t_p').value.toUpperCase(),dir:$('#t_dir').value,r,f:$('#t_f').checked,e:$('#t_e').value,n:$('#t_n').value});save();draw()};
      $('#badd').onclick=()=>{const rs=parseR($('#bulk').value);if(!rs.length)return;const ph=$('#bph').value,d=new Date().toISOString().slice(0,10);rs.forEach(r=>s.trades.push({d,ph,pair:'',dir:'',r,f:true,e:'calm',n:'bulk import'}));save();draw()};
      $$('[data-del]').forEach(b=>b.onclick=()=>{s.trades.splice(+b.dataset.del,1);save();draw()})}
    if($('#vres')){const upd=()=>{const ph=$('#vph').value,T=s.trades.filter(x=>ph==='all'||x.ph===ph),a=analyzeR(T.map(x=>x.r),parseFloat($('#vtpy').value)||100);renderStats($('#vres'),a);
      const grp=(f)=>{const m={};T.forEach(x=>{const k=f(x);(m[k]=m[k]||[]).push(x.r)});return Object.entries(m).map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${v.length}</td><td class="n ${v.reduce((a,b)=>a+b,0)>0?'pos':'neg'}">${sgn(v.reduce((a,b)=>a+b,0)/v.length,3)}</td></tr>`).join('')};
      $('#vseg').innerHTML=T.length?`<div class="grid g2"><div class="tblwrap"><table><thead><tr><th>State</th><th class="n">Trades</th><th class="n">Avg R</th></tr></thead><tbody>${grp(x=>x.e||'?')}</tbody></table></div><div class="tblwrap"><table><thead><tr><th>Plan</th><th class="n">Trades</th><th class="n">Avg R</th></tr></thead><tbody>${grp(x=>x.f?'followed':'broken')}</tbody></table></div></div><p class="note">If trades where you broke the plan or felt FOMO/revenge have a lower average R, your discipline is costing you more than your strategy is earning.</p>`:'<p class="note">Log trades to see this.</p>'};
      $('#vph').onchange=upd;$('#vtpy').oninput=upd;upd()}
    $$('[data-ck]').forEach(c=>c.onchange=()=>{s.checks[c.dataset.ck]=c.checked;save();draw()});
    const la=$('#ladd');if(la){la.onclick=()=>{if(!$('#l_h').value.trim()||!$('#l_c').value.trim())return;s.log.push({h:$('#l_h').value,c:$('#l_c').value,b:$('#l_b').value,a:$('#l_a').value,d:$('#l_dec').value});save();draw()};$$('[data-ld]').forEach(b=>b.onclick=()=>{s.log.splice(+b.dataset.ld,1);save();draw()})}
  }
  draw();
}

/* ---- ROUTER ---- */
function route(){
  if(!location.hash&&!store.get('profile',null)&&!store.get('skipdisc',false)){location.hash='discover';return}
  timers.forEach(clearInterval);timers=[];redraws=[];
  const h=(location.hash||'#home').slice(1),p=h.split('-'),name=p[0];
  const act={discover:'discover',plan:'plan',home:'home',courses:'courses',course:'courses',lesson:'courses',exam:'courses',journal:'journal',rewards:'rewards',membership:'rewards',review:'courses',search:'courses'}[name]||(['practice','strategies','strategy','lab','paper','tools','bench','glossary'].includes(name)?'practice':'home');
  drawNav(act);
  {const TT={home:'Home',courses:'Courses',course:'Course',lesson:'Lesson',exam:'Exam',practice:'Practice',paper:'Paper trading',journal:'Journal',discover:"What's your strategy?",plan:'My plan',rewards:'Coins',membership:'Membership',strategies:'Strategies',strategy:'Strategy',lab:'Lab',tools:'Tools',bench:'Workbench',glossary:'Glossary'};let t=TT[name]||'';if(name==='course'||name==='lesson'||name==='exam'){const c=courseById(+p[1]);if(c)t=c.title+(name==='lesson'?', lesson '+p[2]:name==='exam'?' exam':'')}document.title=(t&&name!=='home'?t+' | ':'')+'FX Boot Camp'}
  switch(name){
    case 'courses':viewCourses();break;
    case 'course':viewCourse(+p[1]);break;
    case 'lesson':viewLesson(+p[1],+p[2]);break;
    case 'exam':viewExam(+p[1]);break;
    case 'discover':viewDiscover(p[1]==='new');break;
    case 'plan':viewPlan();break;
    case 'strategies':viewStrategies();break;
    case 'strategy':viewStrategy(p[1]);break;
    case 'lab':viewLab();break;
    case 'practice':viewPractice();break;
    case 'paper':viewPaper();break;
    case 'journal':viewJournal();break;
    case 'rewards':viewRewards();break;
    case 'membership':viewMembership();break;
    case 'review':viewReview();break;
    case 'search':viewSearch();break;
    case 'tools':viewTools();break;
    case 'bench':viewBench();break;
    case 'glossary':viewGlossary();break;
    default:viewHome();
  }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
(function(){const sel=$('#themesel');if(!sel)return;sel.value=document.documentElement.getAttribute('data-theme')||'paper';
  sel.addEventListener('change',()=>{document.documentElement.setAttribute('data-theme',sel.value);store.set('theme',sel.value)})})();
