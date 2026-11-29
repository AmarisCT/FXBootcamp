/* ================= AUTOMATIC TRADING JOURNAL ================= */
/* The analysis is rule-based and runs on your device. "Copy for AI review" lets you paste the data into Claude for a deeper read. */
function ptLogPractice(e){const L=store.get('praclog',[]);e.t=Date.now();L.push(e);store.set('praclog',L.slice(-300))}
function jnPrev(t){const C=(PT.a?PT.a.closed:[]),i=C.findIndex(x=>x.id===t.id);return i>0?C[i-1]:null}
const jnR=x=>sgn(x,2)+'R';
const jnWhen=ts=>new Date(ts).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});

/* ---- per-trade analysis: scores the PROCESS, not the result ---- */
function jnNote(t,prev){const F=[];let sc=70;const c=t.ctx||{},won=t.r>0;
  const add=(k,pts,txt)=>{sc+=pts;F.push({k,txt})};
  if(t.riskPct>2)add('bad',-20,`Risk was ${fmt(t.riskPct,1)}% of the account. Above 2% on one trade lets an ordinary losing streak do real damage.`);
  else if(t.riskPct<=1.5)add('good',8,`Risk of ${fmt(t.riskPct,1)}% sits inside a sensible range.`);
  else add('info',0,`Risk was ${fmt(t.riskPct,1)}%. Fine, but 1% is the usual ceiling while you are still proving an edge.`);
  if(t.rrPlan<1.5)add('bad',-10,`Planned reward:risk was only ${fmt(t.rrPlan,1)}:1, so you needed a high win rate just to break even.`);
  else if(t.rrPlan>=2)add('good',8,`Planned reward:risk of ${fmt(t.rrPlan,1)}:1 gives the trade room to be wrong often.`);
  if(c.stopAtr<.8)add('bad',-10,`A ${fmt(t.stopPips,0)} pip stop is only ${fmt(c.stopAtr,1)}× the average candle range (ATR). Normal noise can hit it.`);
  else if(c.stopAtr>3)add('info',-3,`A ${fmt(t.stopPips,0)} pip stop is ${fmt(c.stopAtr,1)}× ATR. That is wide, so position size had to be small.`);
  else add('good',4,`The stop was ${fmt(c.stopAtr,1)}× ATR, wide enough to survive normal noise.`);
  if(c.counter){if(t.tag==='Counter-trend')add('info',-6,`Counter-trend by design (EMAs pointed ${c.trend}). Expect a lower win rate and size down.`);else add('bad',-12,`This traded against the trend (EMA 20 vs 50 pointed ${c.trend}) without being tagged counter-trend.`)}
  else if(c.atEMA)add('good',12,`Entered near EMA 20 in the direction of the trend. That is a pullback entry, the core of the TPC approach.`);
  else if(c.aligned&&!c.extended)add('good',5,`Traded with the trend.`);
  else if(c.trend==='flat'&&t.tag==='Trend pullback')add('info',-4,`You tagged this a trend pullback but the EMAs were flat, so there was no clear trend to pull back in.`);
  if(c.extended)add('bad',-14,`Chasing: price was ${fmt(c.dist,1)} ATR away from EMA 20 in your direction. Late entries have poor reward:risk because the stop has to be far from structure.`);
  if(t.mods.wide>0)add('bad',-25,`You moved the stop further from entry ${t.mods.wide} time${t.mods.wide>1?'s':''}. Widening a stop turns a planned loss into an unplanned one.`);
  if(t.mods.tight>0)add('info',3,`You tightened the stop ${t.mods.tight} time${t.mods.tight>1?'s':''}. Protecting profit is fine when it follows a rule.`);
  if(t.reason==='target')add('good',4,`Target reached as planned.`);
  else if(t.reason==='stop')add('info',0,`Stopped out as planned. The loss was capped near −1R.`);
  else if(won&&t.mfeR>t.r+.6)add('info',-6,`Closed by hand at ${jnR(t.r)} after price had reached ${jnR(t.mfeR)}. Check whether an exit rule or fear made you cut it.`);
  else if(!won&&t.r>-.9)add('info',0,`Closed by hand at ${jnR(t.r)} before the stop. Reasonable if the setup was invalidated. Write down why.`);
  else if(t.reason==='manual')add('info',0,`Closed by hand at ${jnR(t.r)}.`);
  if(prev&&prev.r<0&&t.openGb-prev.exitGb<=6){add('bad',-12,`Opened ${Math.max(0,t.openGb-prev.exitGb)} candles after a losing trade. Fast re-entry after a loss is the classic sign of revenge trading.`);
    if(t.riskPct>prev.riskPct*1.25)add('bad',-10,`Risk rose from ${fmt(prev.riskPct,1)}% to ${fmt(t.riskPct,1)}% right after a loss.`)}
  if(t.emo==='Frustrated / revenge')add('bad',-15,`You marked yourself as frustrated. Trades taken in that state rarely follow the plan.`);
  else if(t.emo==='Bored')add('bad',-8,`You marked yourself as bored. Boredom trades are usually setups you invented.`);
  else if(t.emo==='Excited')add('info',-3,`You marked yourself as excited, which often means oversized expectations.`);
  else if(t.emo==='Fearful')add('info',0,`You marked yourself as fearful. Fear is a reason for smaller size, not for skipping a valid setup.`);
  else add('good',3,`You were ${t.emo.toLowerCase()} when you entered.`);
  if(!t.why&&t.tag==='Instinct / no setup')add('bad',-8,`No setup and no written reason. A trade you cannot explain cannot be reviewed or improved.`);
  else if((t.why||'').length>10)add('good',3,`You wrote a reason for the trade. Keep doing this.`);
  sc=Math.max(0,Math.min(100,Math.round(sc)));const grade=sc>=85?'A':sc>=70?'B':sc>=55?'C':'D';
  const verdict=won&&sc>=70?'Good process and a good result. Repeat exactly this.':!won&&sc>=70?'Good process that lost. This is a normal loss, so change nothing.':won?'It won, but the process was weak. Do not reinforce this. It is luck you cannot count on.':'Weak process and a loss. This is the most useful kind of trade to learn from.';
  return {score:sc,grade,flags:F,verdict}}
const jnFlagHtml=F=>`<ul style="margin:.4em 0 0;padding-left:1.1em">${F.map(f=>`<li style="margin:.25em 0"><span class="${f.k==='good'?'pos':f.k==='bad'?'neg':'muted'}">${f.k==='good'?'✓':f.k==='bad'?'✗':'•'}</span> ${esc(f.txt)}</li>`).join('')}</ul>`;

/* ---- statistics ---- */
function jnStats(T){const n=T.length;if(!n)return {n:0};const R=T.map(t=>t.r),w=R.filter(x=>x>0),l=R.filter(x=>x<=0),sum=R.reduce((a,b)=>a+b,0),gw=w.reduce((a,b)=>a+b,0),gl=-l.reduce((a,b)=>a+b,0);
  let eq=0,pk=0,dd=0,cl=0,mcl=0;R.forEach(x=>{eq+=x;pk=Math.max(pk,eq);dd=Math.max(dd,pk-eq);if(x<=0){cl++;mcl=Math.max(mcl,cl)}else cl=0});
  const sc=T.map((t,i)=>jnNote(t,i?T[i-1]:null).score);
  return {n,wr:w.length/n*100,exp:sum/n,tot:sum,avgW:w.length?gw/w.length:0,avgL:l.length?-gl/l.length:0,pf:gl?gw/gl:Infinity,dd,mcl,proc:sc.reduce((a,b)=>a+b,0)/n,sc}}
const jnSeg=(T,fn)=>{const g={};T.forEach(t=>{const k=fn(t);if(k==null)return;(g[k]=g[k]||[]).push(t)});return Object.keys(g).map(k=>({k,n:g[k].length,exp:g[k].reduce((a,t)=>a+t.r,0)/g[k].length,wr:g[k].filter(t=>t.r>0).length/g[k].length*100,tot:g[k].reduce((a,t)=>a+t.r,0)}))};

/* ---- coach insights ---- */
function jnInsights(T){const I=[],S=jnStats(T),add=(k,title,body,link)=>I.push({k,title,body,link});
  if(!T.length)return I;
  if(T.length<20)add('info','Small sample',`You have ${T.length} closed trade${T.length>1?'s':''}. Anything below about 30 to 50 trades is mostly noise, so treat the patterns below as hints to test, not conclusions.`);
  const aligned=T.filter(t=>t.ctx&&t.ctx.aligned),counter=T.filter(t=>t.ctx&&t.ctx.counter);
  if(aligned.length>=3&&counter.length>=3){const a=aligned.reduce((s,t)=>s+t.r,0)/aligned.length,c=counter.reduce((s,t)=>s+t.r,0)/counter.length;
    add(c<a?'bad':'good','Trend alignment',`With-trend trades average ${jnR(a)} (${aligned.length} trades). Counter-trend trades average ${jnR(c)} (${counter.length}). ${c<a-.3?'Fighting the trend is costing you. Skip trades where EMA 20 and 50 point the other way.':'No clear penalty for counter-trend trades so far.'}`,'#strategy-tpc')}
  const ext=T.filter(t=>t.ctx&&t.ctx.extended);
  if(ext.length>=3){const e=ext.reduce((s,t)=>s+t.r,0)/ext.length;add(e<0?'bad':'info','Chasing extended price',`${ext.length} entries were more than 1.8 ATR away from EMA 20 and averaged ${jnR(e)}. Wait for price to come back to value instead of entering after the move.`)}
  const big=T.filter(t=>t.riskPct>2);if(big.length)add('bad','Risk discipline',`${big.length} of ${T.length} trades risked more than 2% of the account. Hold risk at 1% until you have a proven edge.`,'#course-3');
  const wide=T.filter(t=>t.mods.wide>0);if(wide.length)add('bad','Moving stops away',`You widened the stop on ${wide.length} trade${wide.length>1?'s':''}, which averaged ${jnR(wide.reduce((s,t)=>s+t.r,0)/wide.length)}. A stop is a decision made before emotion arrives. Do not renegotiate it.`,'#course-4');
  const early=T.filter(t=>t.reason==='manual'&&t.r>0&&t.mfeR>t.r+.6);if(early.length>=2){const left=early.reduce((s,t)=>s+(t.mfeR-t.r),0);add('info','Exiting winners early',`On ${early.length} trades you closed by hand while price went on to give more. About ${fmt(left,1)}R was left on the table. If it is fear, use a fixed target or a trailing rule.`)}
  const rv=T.filter((t,i)=>i&&T[i-1].r<0&&t.openGb-T[i-1].exitGb<=6);
  if(rv.length>=2){const e=rv.reduce((s,t)=>s+t.r,0)/rv.length;add(e<0?'bad':'info','Trading straight after a loss',`${rv.length} trades were opened within 6 candles of a loss and averaged ${jnR(e)}. Add a rule: after a loss, wait for the next valid setup instead of the next candle.`,'#course-4')}
  const tg=jnSeg(T,t=>t.tag).filter(g=>g.n>=3).sort((a,b)=>b.exp-a.exp);
  if(tg.length>=2)add('info','Setups',`Best: <b>${esc(tg[0].k)}</b> (${jnR(tg[0].exp)} per trade over ${tg[0].n}). Weakest: <b>${esc(tg[tg.length-1].k)}</b> (${jnR(tg[tg.length-1].exp)} over ${tg[tg.length-1].n}).`);
  const em=jnSeg(T,t=>t.emo).filter(g=>g.n>=3).sort((a,b)=>b.exp-a.exp);
  if(em.length>=2)add(em[em.length-1].exp<0?'bad':'info','Mood and results',`You do best when <b>${esc(em[0].k.toLowerCase())}</b> (${jnR(em[0].exp)} over ${em[0].n}) and worst when <b>${esc(em[em.length-1].k.toLowerCase())}</b> (${jnR(em[em.length-1].exp)} over ${em[em.length-1].n}).`);
  const sy=jnSeg(T,t=>t.sym).filter(g=>g.n>=4).sort((a,b)=>b.exp-a.exp);if(sy.length>=2)add('info','Pairs',`Best pair so far: ${sy[0].k} (${jnR(sy[0].exp)} over ${sy[0].n}). Weakest: ${sy[sy.length-1].k} (${jnR(sy[sy.length-1].exp)} over ${sy[sy.length-1].n}).`);
  if(S.n>=5&&S.proc<70)add('bad','Process score',`Your average process score is ${fmt(S.proc,0)}/100. Results are noisy but process is fully in your control, so raise the score first and the results follow.`);
  else if(S.n>=5)add('good','Process score',`Your average process score is ${fmt(S.proc,0)}/100. That is solid. Keep the same checklist.`);
  const P=store.get('praclog',[]);
  if(P.length>=5){const forced=P.filter(p=>(p.choice==='buy'||p.choice==='sell')&&(p.answer==='wait'||p.answer==='notrade')).length,missed=P.filter(p=>(p.choice==='wait'||p.choice==='notrade')&&(p.answer==='buy'||p.answer==='sell')).length,ac=P.filter(p=>p.ok).length/P.length*100;
    add(forced>missed&&forced>=2?'bad':'info','Chart trainer',`Accuracy ${fmt(ac,0)}% over ${P.length} charts. You forced ${forced} trade${forced===1?'':'s'} where the rules said wait or skip, and passed on ${missed} valid setup${missed===1?'':'s'}. ${forced>missed?'Patience is your gap: practise saying WAIT.':missed>forced?'Hesitation is your gap: take the setups that meet every rule.':''}`,'#strategy-tpc')}
  return I}

function jnFocus(T){const I=jnInsights(T).filter(x=>x.k==='bad').slice(0,2);if(!I.length)return T.length?['Keep the same checklist and keep logging. Consistency is the edge you are building.']:['Place a few paper trades and the coach will start finding patterns.'];
  return I.map(x=>x.title+': '+x.body.replace(/<[^>]+>/g,'').split('. ').slice(-1)[0].replace(/\.$/,'')+'.')}

function jnCurve(T){if(T.length<2)return '';let e=0;const pts=[0].concat(T.map(t=>e+=t.r)),mx=Math.max(...pts,.5),mn=Math.min(...pts,-.5),W=600,H=130,X=i=>10+i/(pts.length-1)*(W-20),Y=v=>8+(mx-v)/(mx-mn)*(H-16);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Cumulative R"><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)" stroke-dasharray="4 4"/><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="${pts.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/></svg>`}

function jnPrompt(T,S){const L=T.slice(-60).map((t,i)=>{const n=jnNote(t,jnPrev(t));return `${t.id}. ${jnWhen(t.closeTs)} ${t.sym} ${t.dir>0?'BUY':'SELL'} risk ${fmt(t.riskPct,1)}% stop ${t.stopPips}p target ${t.tpPips}p plan ${fmt(t.rrPlan,1)}:1 | trend ${t.ctx.trend}${t.ctx.counter?' (counter)':''} dist ${t.ctx.dist}ATR | setup "${t.tag}" mood "${t.emo}" | exit ${t.reason} ${jnR(t.r)} held ${t.held} candles | process ${n.score}${t.mods.wide?' | WIDENED STOP':''}${t.why?' | reason: '+t.why:''}`}).join('\n');
  return `You are a trading coach reviewing my PAPER trading journal from FX Boot Camp. All prices are simulated, so do not give investment advice.\n\nSummary: ${S.n} trades, win rate ${fmt(S.wr,0)}%, expectancy ${jnR(S.exp)}, total ${jnR(S.tot)}, profit factor ${Number.isFinite(S.pf)?fmt(S.pf,2):'n/a'}, max drawdown ${fmt(S.dd,1)}R, longest losing streak ${S.mcl}, average process score ${fmt(S.proc,0)}/100.\n\nTrades:\n${L}\n\nPlease: 1) name my three most costly habits with evidence from the data, 2) separate bad luck from bad process, 3) give me three specific experiments for my next 20 trades, and 4) tell me what sample size I need before trusting any conclusion.`}

function viewJournal(){ptInit();let tab=store.get('jntab','report');const T=PT.a.closed,S=jnStats(T),notes=store.get('jnotes',{});
  const empty=`<div class="card flat"><h3 style="margin-top:0">Nothing to analyse yet</h3><p>Close a trade in <a href="#paper">Paper trading</a> or finish a chart in the <a href="#strategy-tpc">TPC trainer</a> and this page fills in on its own: a note for every trade, a process grade, the patterns behind your results and what to work on next.</p></div>`;
  const tile=(b,s,cls)=>`<div class="card"><div class="stat"><b class="${cls||''}">${b}</b><span>${s}</span></div></div>`;
  const reportTab=()=>{if(!T.length)return empty;const day=T.filter(t=>Date.now()-t.closeTs<864e5),dS=jnStats(day),F=jnFocus(T),I=jnInsights(T);
    return `<div class="ptstats">${tile(S.n,'Trades')}${tile(fmt(S.wr,0)+'%','Win rate')}${tile(jnR(S.exp),'Expectancy / trade',S.exp>=0?'pos':'neg')}${tile(jnR(S.tot),'Total',S.tot>=0?'pos':'neg')}${tile(fmt(S.proc,0),'Avg process score')}${tile(fmt(S.dd,1)+'R','Max drawdown')}</div>
    <div class="card" style="margin-top:14px"><div class="eyebrow">Equity curve in R</div>${jnCurve(T)||'<p class="note">The curve appears after two trades.</p>'}</div>
    ${day.length?`<div class="call Key"><b class="lab">Last 24 hours</b>${dS.n} trade${dS.n>1?'s':''}, ${jnR(dS.tot)} net, ${dS.wr>=50?'more winners than losers':'more losers than winners'}, average process ${fmt(dS.proc,0)}/100.</div>`:''}
    <div class="call Rule"><b class="lab">Focus for your next session</b>${F.map(x=>esc(x)).join('<br>')}</div>
    <h3>What the coach noticed</h3>${I.map(x=>`<div class="call ${x.k==='bad'?'Warning':x.k==='good'?'Rule':''}"><b class="lab">${esc(x.title)}</b>${x.body}${x.link?` <a href="${x.link}">Study this →</a>`:''}</div>`).join('')||'<p class="note">Not enough trades for patterns yet.</p>'}`};
  const logTab=()=>{if(!T.length)return empty;return T.slice().reverse().slice(0,60).map(t=>{const n=jnNote(t,jnPrev(t));return `<div class="card" style="margin:12px 0;border-left:5px solid ${t.r>=0?'var(--up)':'var(--down)'}">
    <div class="row" style="justify-content:space-between"><b>${t.sym} ${t.dir>0?'Buy':'Sell'} · ${t.lots.toFixed(2)} lots</b><span class="mono ${t.r>=0?'pos':'neg'}">${jnR(t.r)} · ${jusd(t.pnl)}</span></div>
    <div class="note" style="margin:.2em 0 .5em">${jnWhen(t.closeTs)} · ${t.reason} · held ${t.held} candles · ${esc(t.tag)} · ${esc(t.emo)} · risk ${fmt(t.riskPct,1)}% · best ${jnR(t.mfeR)}, worst ${jnR(t.maeR)}</div>
    <p style="margin:.2em 0"><b>Process ${n.grade} (${n.score}/100).</b> ${esc(n.verdict)}</p>${jnFlagHtml(n.flags)}
    ${t.why?`<p class="note" style="margin:.6em 0 0">Your reason: ${esc(t.why)}</p>`:''}
    <label style="display:block;margin-top:8px">Your reflection<textarea data-n="${t.id}" rows="2" placeholder="What would you do differently?">${esc(notes[t.id]||'')}</textarea></label></div>`}).join('')};
  const pracTab=()=>{const P=store.get('praclog',[]);if(!P.length)return `<div class="card flat"><h3 style="margin-top:0">No practice logged yet</h3><p>Every chart you answer in the <a href="#strategy-tpc">TPC chart trainer</a> is recorded here and analysed.</p></div>`;
    const ok=P.filter(p=>p.ok).length,R=P.filter(p=>p.r!=null).map(p=>p.r),by=jnSeg(P,p=>p.answer),stopOK=P.filter(p=>p.sOK!=null);
    const name={buy:'Buy setups',sell:'Sell setups',wait:'Wait cases',notrade:'No-trade cases'};
    return `<div class="ptstats">${tile(P.length,'Charts practised')}${tile(fmt(ok/P.length*100,0)+'%','Correct decisions')}${tile(R.length?jnR(R.reduce((a,b)=>a+b,0)/R.length):'—','Avg R per practice trade')}${tile(stopOK.length?fmt(stopOK.filter(p=>p.sOK).length/stopOK.length*100,0)+'%':'—','Stops beyond structure')}</div>
    <h3>Accuracy by situation</h3><div class="tblwrap"><table><thead><tr><th>Situation</th><th class="n">Charts</th><th class="n">Correct</th></tr></thead><tbody>${by.map(g=>`<tr><td>${name[g.k]||g.k}</td><td class="n">${g.n}</td><td class="n">${fmt(P.filter(p=>p.answer===g.k&&p.ok).length/g.n*100,0)}%</td></tr>`).join('')}</tbody></table></div>
    <h3>Recent charts</h3><div class="tblwrap"><table><thead><tr><th>When</th><th>Your call</th><th>Rules said</th><th class="n">Result</th><th>Note</th></tr></thead><tbody>${P.slice(-15).reverse().map(p=>`<tr><td>${jnWhen(p.t)}</td><td>${p.choice}</td><td>${p.answer}</td><td class="n ${p.r==null?'':p.r>=0?'pos':'neg'}">${p.r==null?'—':jnR(p.r)}</td><td>${p.ok?(p.r!=null&&p.r<0?'Right call, losing trade':'Correct'):((p.choice==='buy'||p.choice==='sell')&&(p.answer==='wait'||p.answer==='notrade')?'Forced a trade':(p.choice==='wait'||p.choice==='notrade')&&(p.answer==='buy'||p.answer==='sell')?'Missed a setup':'Wrong direction')}${p.sOK===false?' · stop inside structure':''}</td></tr>`).join('')}</tbody></table></div>`};
  const exportTab=()=>{if(!T.length)return empty;const pr=jnPrompt(T,S);return `<div class="card"><h3 style="margin-top:0">Get a deeper review from Claude</h3><p>The journal above is analysed on your device with fixed rules. For a more flexible read, copy this prompt, paste it into <a href="https://claude.ai" target="_blank" rel="noopener">Claude</a>, and ask follow-up questions about your habits.</p>
    <textarea id="jn-pr" rows="9" readonly style="font-family:var(--f-mono);font-size:.78rem">${esc(pr)}</textarea><div class="row" style="margin-top:8px"><button class="btn primary" id="jn-copy">Copy prompt</button><button class="btn" id="jn-csv">Download trades as CSV</button><span id="jn-msg" class="note" role="status"></span></div></div>`};
  const body=()=>tab==='log'?logTab():tab==='prac'?pracTab():tab==='export'?exportTab():reportTab();
  const draw=()=>{APP().innerHTML=`<div class="crumbs">JOURNAL</div><h1>Trading journal</h1><p class="muted" style="max-width:72ch">Written for you automatically. Each paper trade gets a note and a process grade, and your practice charts are tracked too. Process is graded separately from profit, because a good trade can lose and a bad one can win.</p>
    <div class="tabs" role="tablist">${[['report','Coach report'],['log','Trade log'],['prac','Practice'],['export','Export and AI review']].map(x=>`<button role="tab" data-t="${x[0]}" aria-selected="${x[0]===tab}">${x[1]}</button>`).join('')}</div><div id="jn-body">${body()}</div>`;
    $$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;store.set('jntab',tab);draw()});
    $$('[data-n]').forEach(a=>a.addEventListener('input',()=>{notes[a.dataset.n]=a.value;store.set('jnotes',notes)}));
    const cp=$('#jn-copy');if(cp){cp.onclick=()=>{const ta=$('#jn-pr');ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}if(navigator.clipboard)navigator.clipboard.writeText(ta.value).then(()=>{$('#jn-msg').textContent='Copied.'}).catch(()=>{});$('#jn-msg').textContent=ok?'Copied.':'Press Ctrl+C to copy the selected text.'};
      $('#jn-csv').onclick=()=>{const rows=[['id','closed','pair','side','lots','risk_pct','stop_pips','target_pips','plan_rr','exit','R','pnl_usd','held_candles','setup','mood','trend','with_trend','extended','process','reason']].concat(T.map(t=>{const n=jnNote(t,jnPrev(t));return [t.id,new Date(t.closeTs).toISOString(),t.sym,t.dir>0?'buy':'sell',t.lots,t.riskPct.toFixed(2),t.stopPips,t.tpPips,t.rrPlan.toFixed(2),t.reason,t.r.toFixed(3),t.pnl.toFixed(2),t.held,t.tag,t.emo,t.ctx.trend,t.ctx.aligned,t.ctx.extended,n.score,(t.why||'').replace(/"/g,"'")]}));
        const csv=rows.map(r=>r.map(v=>`"${v}"`).join(',')).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='fx-boot-camp-journal.csv';a.click()}}};
  draw()}

function ptCard(){const n=(PT.a?PT.a.closed.length:store.get('ptacct',{closed:[]}).closed.length);
  return `<div class="grid g2" style="margin:0 0 24px"><a class="card" href="#paper" style="text-decoration:none;color:inherit"><div class="eyebrow">New</div><h3 style="margin:.1em 0">Paper trading</h3><p style="margin:0">Practise execution on a simulated market with a TradingView-style chart, real stops and targets, and $10,000 of pretend money.</p></a>
  <a class="card" href="#journal" style="text-decoration:none;color:inherit"><div class="eyebrow">Automatic</div><h3 style="margin:.1em 0">Trading journal</h3><p style="margin:0">Every trade and practice chart is analysed for you: process grades, habits, and what to fix next.${n?` You have ${n} trade${n>1?'s':''} logged.`:''}</p></a></div>`}
