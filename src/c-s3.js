/* ================= WHAT'S YOUR STRATEGY: discovery + personalized plan ================= */
const ARCH={
 trend:{name:'Trend-pullback follower',short:'Trend + pullback',blurb:'You look for the direction the market is already moving and prefer to join it after a retracement rather than chase. This is the family TPC belongs to.',tpl:()=>({...EXAMPLE_RULES}),tplName:'My strategy: trend pullback',
   lessons:[[2,2,'Trend and market structure: the base of everything you do'],[7,4,'Trend legs, pullbacks and measured moves'],[14,3,'Playbook: H4 trend pullback, a ready rule set to test'],[2,6,'Multi-timeframe workflow: bias first, entry second'],[14,2,'Playbook: Donchian trend breakout, the slower cousin of your style']]},
 breakout:{name:'Breakout and momentum trader',short:'Breakout / momentum',blurb:'You are drawn to price leaving a range or running with force, and you act while the move is happening. Edge here depends on costs, fakeouts and being selective about which breakouts you take.',tpl:()=>({...TPL[2].rules}),tplName:'My strategy: session breakout',
   lessons:[[7,3,'Ranges, breakouts and failed breakouts'],[14,4,'Playbook: London breakout of the Asian range'],[7,1,'Auction theory: why breakouts succeed or fail'],[2,3,'Support, resistance and levels'],[14,2,'Playbook: Donchian trend breakout']]},
 meanrev:{name:'Range and mean-reversion trader',short:'Mean reversion',blurb:'You lean against stretched moves and trade back toward the middle. You collect frequent small wins, and the whole game is surviving the occasional breakout against you.',tpl:()=>({...TPL[3].rules}),tplName:'My strategy: range mean reversion',
   lessons:[[7,3,'Ranges, breakouts and failed breakouts'],[14,5,'Playbook: range mean reversion with hard stops'],[2,3,'Support, resistance and levels'],[3,4,'Drawdown, losing streaks and risk of ruin: the tail you carry'],[2,4,'Indicators and their honest limits']]},
 reversal:{name:'Reversal and sweep trader',short:'Reversal / sweep',blurb:'You look for the turn: exhaustion, rejection, the move that goes too far. When it works it pays well, but you are often early or against strong trends, so timing and confirmation are your edge or your leak.',tpl:()=>({...TPL[4].rules}),tplName:'My strategy: sweep reversal',
   lessons:[[7,2,'Structure, liquidity pools, sweeps and imbalances'],[14,6,'Playbook: failed breakout and sweep reversal'],[2,1,'Candlesticks and timeframes: reading rejection properly'],[2,5,'Patterns, price action and Fibonacci'],[7,5,'Order flow in FX: what you can and cannot see']]},
 sniper:{name:'Selective sniper',short:'Patient / selective',blurb:'You skip a lot of charts and act only when something lines up. Patience is a real asset: most retail losses come from overtrading. Your task is to define exactly what lines up, so it can be tested.',tpl:()=>({...EXAMPLE_RULES}),tplName:'My strategy: selective pullback',
   lessons:[[14,8,'How to pick one system and add more only when the first is proven'],[2,6,'Bias first, setup second, entry last: the order that keeps you selective'],[14,3,'A complete patient entry model to test as your first rule set'],[4,2,'Judge each skip and each trade by the process, not the result']]}
};
const LEAK_S={struct:'stops inside the swing',rr:'low reward-to-risk',tight:'stops too tight',wide:'stops too wide',default:'default stop and target placement',chase:'chasing extended moves',early:'entering before confirmation',range:'trading sideways markets',always:'taking every trade',fast:'deciding on reflex'};
const DISC_TAGS_TRADE=['Trend','Pullback','Support/Resistance','Candle pattern','Breakout','Reversal','Momentum','Gut feel'];
const DISC_TAGS_WAIT=['No clear trend','Too extended','Waiting for confirmation','Too risky','Gut feel'];
const DISC_KINDS=['buy','ext','range','sell','breakout','sweep','unconf','exhaust','buy','range'];
const KIND_LABEL={buy:'Trend pullback',sell:'Trend pullback',ext:'Extended trend',range:'Range',breakout:'Range breakout',sweep:'Sweep of a high or low',unconf:'Pullback, unconfirmed',exhaust:'Exhausted run'};

function discScenario(kind){
  const r=rng(Math.floor(Math.random()*1e9)),sig=.00048;let p=1.2700;const bars=[];
  const push=(o,c,wh,wl)=>{bars.push({o,c,h:Math.max(o,c)+wh,l:Math.min(o,c)-wl});p=c};
  const ph=(d,n,m=1)=>{for(let k=0;k<n;k++){const o=p;push(o,o+d+gauss(r)*sig*m,Math.abs(gauss(r))*sig*.4,Math.abs(gauss(r))*sig*.4)}};
  const rangeBars=(n,anchor)=>{for(let k=0;k<n;k++){const o=p;push(o,o+(anchor-o)*.14+gauss(r)*sig*1.1,Math.abs(gauss(r))*sig*.45,Math.abs(gauss(r))*sig*.45)}};
  for(let k=0;k<3;k++)ph((r()<.5?1:-1)*.00012,26,1.2);const pre=bars.length;
  const d=r()<.5?1:-1;let dir=0,pos=.5,cont=r()<.6;
  const hiLo=k=>{const s=bars.slice(-k);return [Math.max(...s.map(b=>b.h)),Math.min(...s.map(b=>b.l))]};
  if(kind==='buy'||kind==='sell'){dir=kind==='buy'?1:-1;ph(dir*.00025,20);ph(dir*.00045,30);ph(-dir*.0004,9);ph(dir*.0006,3,.5)}
  else if(kind==='unconf'){dir=d;ph(d*.00025,20);ph(d*.00045,30);ph(-d*.0004,6);const o=p;push(o,o-d*.0006,Math.abs(gauss(r))*sig*.3,Math.abs(gauss(r))*sig*.3)}
  else if(kind==='ext'){dir=d;ph(d*.00025,15);ph(d*.0007,45)}
  else if(kind==='range'){const a=p;let tries=0;do{bars.length=pre;p=a;rangeBars(62,a);const [h,l]=hiLo(40);pos=(p-l)/(h-l);tries++}while(tries<30&&!(pos>.78||pos<.22)&&r()<.7)}
  else if(kind==='breakout'){const a=p;rangeBars(45,a);const [h,l]=hiLo(40);dir=d;let k=0;do{ph(d*.0009,1,.3);k++}while(k<4&&(d>0?p<h+.00015:p>l-.00015))}
  else if(kind==='sweep'){const a=p;rangeBars(46,a);const [h,l]=hiLo(40),A=atr(bars,bars.length-1);dir=d;const edge=d>0?h:l;
    let o=p;push(o,edge+d*.1*A,Math.abs(gauss(r))*sig*.2,Math.abs(gauss(r))*sig*.2);o=p;const ext=edge+d*.7*A,cl=edge-d*.25*A;bars.push({o,c:cl,h:d>0?ext:Math.max(o,cl)+sig*.2,l:d>0?Math.min(o,cl)-sig*.2:ext});p=cl}
  else if(kind==='exhaust'){dir=d;ph(d*.0006,38);ph(d*.001,4,.4);const o=p,c=o-d*.0004;bars.push({o,c,h:d>0?o+.0009:Math.max(o,c)+.0001,l:d>0?Math.min(o,c)-.0001:o-.0009});p=c}
  const n=bars.length,fd=kind==='range'?0:(kind==='sweep'||kind==='exhaust')?(cont?-dir*.0005:dir*.0005):(kind==='breakout'||kind==='ext'||kind==='buy'||kind==='sell'||kind==='unconf')?(cont?dir*.0004:-dir*.0006):0;
  ph(fd,16);const c=bars.map(b=>b.c),[RH,RL]=(kind==='range'||kind==='breakout'||kind==='sweep')?hiLo2(bars.slice(0,n-(kind==='range'?0:kind==='sweep'?2:1)),40):[0,0];
  function hiLo2(a,k){const s=a.slice(-k);return [Math.max(...s.map(b=>b.h)),Math.min(...s.map(b=>b.l))]}
  return {kind,bars,n,dir,pos,RH,RL,e20:emaArr(c,20),e50:emaArr(c,50)}}

/* ---- analysis ---- */
function discAnalyse(ans){
  const S={trend:0,breakout:0,meanrev:0,reversal:0,sniper:0},add=(k,v)=>S[k]+=v;
  let nT=0,waits=0,stops=[],rrs=[],structOK=0,structN=0,chase=0,early=0,counter=0,times=[],totR=0,fadeRange=0,rangeN=0,rangeWait=0,adj=0;const tags={};
  ans.forEach(a=>{const k=a.kind,w=a.dec==='wait'||a.dec==='notrade',t=a.dirTrade;times.push(a.ms/1000);tags[a.tag]=(tags[a.tag]||0)+1;
    if(w)waits++;else{nT++;stops.push(a.stopATR);rrs.push(a.rr);structN++;if(a.structStop)structOK++;totR+=a.R;if(a.adjusted)adj++}
    const withD=!w&&t===a.dir,against=!w&&t===-a.dir;
    if(k==='buy'||k==='sell'){if(withD)add('trend',2);else if(against){add('reversal',1.5);add('meanrev',.5);counter++}else add('sniper',1)}
    else if(k==='unconf'){if(withD){add('trend',1);early++}else if(w){add('trend',1.5);add('sniper',1)}else{add('reversal',1);counter++}}
    else if(k==='ext'){if(withD){add('breakout',2);chase++}else if(against){add('meanrev',1.5);add('reversal',1);counter++}else{add('trend',1.5);add('sniper',1)}}
    else if(k==='range'){rangeN++;if(w){add('sniper',1.5);add('trend',.5);rangeWait++}else{const fade=(a.pos>.7&&t<0)||(a.pos<.3&&t>0),edgeWith=(a.pos>.7&&t>0)||(a.pos<.3&&t<0);if(fade){add('meanrev',2);fadeRange++}else if(edgeWith)add('breakout',1.5);else add('meanrev',.5)}}
    else if(k==='breakout'){if(withD)add('breakout',2);else if(against){add('meanrev',1.5);add('reversal',1);counter++}else{add('sniper',1);add('trend',.5)}}
    else if(k==='sweep'){if(against){add('reversal',2.5);counter++}else if(withD){add('breakout',1.5);add('trend',.5)}else add('sniper',1)}
    else if(k==='exhaust'){if(against){add('reversal',2.5);counter++}else if(withD){add('breakout',1.5);add('trend',1)}else add('sniper',1)}
    const tg={'Trend':['trend',.5],'Pullback':['trend',.75],'Support/Resistance':['meanrev',.5],'Candle pattern':['reversal',.4],'Breakout':['breakout',.75],'Reversal':['reversal',.75],'Momentum':['breakout',.5],'Too extended':['trend',.5],'Waiting for confirmation':['trend',.5],'No clear trend':['sniper',.5]}[a.tag];if(tg)add(tg[0],tg[1])});
  const sum=Object.values(S).reduce((x,y)=>x+y,0)||1,mix=Object.entries(S).map(([k,v])=>[k,v/sum]).sort((a,b)=>b[1]-a[1]);
  const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN,m={nT,waits,n:ans.length,waitRate:waits/ans.length,stop:mean(stops),rr:mean(rrs),struct:structN?structOK/structN:NaN,time:mean(times),totR,chase,early,counter,fadeRange,rangeN,rangeWait,adj,tags};
  const strengths=[],leaks=[];
  if(m.nT){
    if(m.struct>=.6)strengths.push('You place stops beyond the recent swing in '+Math.round(m.struct*100)+'% of trades, so the structure, not noise, decides when you are wrong.');
    else leaks.push({k:'struct',t:'Only '+Math.round(m.struct*100)+'% of your stops sat beyond the recent swing. Stops inside normal noise get hit while the idea is still alive.',fix:[[3,2],[2,2]]});
    if(m.rr>=1.5)strengths.push('You aim for about '+m.rr.toFixed(1)+'R on average, so one winner can pay for more than one loser.');
    else if(m.rr<1.1)leaks.push({k:'rr',t:'Your average target was only '+m.rr.toFixed(1)+'R. With costs, that needs a win rate well above 50% to break even.',fix:[[3,3],[3,1]]});
    if(m.stop<.9)leaks.push({k:'tight',t:'Your stops averaged '+m.stop.toFixed(1)+' ATR, which is inside typical candle noise on this timeframe.',fix:[[3,2],[6,3]]});
    if(m.stop>3)leaks.push({k:'wide',t:'Your stops averaged '+m.stop.toFixed(1)+' ATR, wide enough that your position size or reward has to shrink or you risk too much.',fix:[[3,2],[3,1]]});
    if(m.adj<Math.ceil(m.nT/3))leaks.push({k:'default',t:'You rarely moved the stop or target from their starting positions. Placement should come from the chart, not the default.',fix:[[11,3],[3,1]]})}
  if(m.chase>=2)leaks.push({k:'chase',t:'You entered with the move after it had already run far from the average '+m.chase+' times. Late entries give a small reward for a large risk.',fix:[[14,3],[7,4]]});
  if(m.early>=1&&m.counter+m.early>=2||m.early>=2)leaks.push({k:'early',t:'You entered a pullback before it showed any sign of ending '+m.early+' time'+(m.early>1?'s':'')+'. Waiting for confirmation costs a little price and saves many losers.',fix:[[2,1],[4,1]]});
  if(m.rangeN>=2&&m.rangeWait===0)leaks.push({k:'range',t:'You traded every sideways chart. When there is no structure, staying out is a position too.',fix:[[7,3],[2,2]]});
  if(m.waitRate===0)leaks.push({k:'always',t:'You took a position on every single chart. Overtrading is the most common retail leak.',fix:[[4,3],[4,5]]});
  if(m.time<4)leaks.push({k:'fast',t:'You decided in about '+m.time.toFixed(0)+' seconds on average. Fast decisions are fine when they are rule-based, risky when they are reflexes.',fix:[[4,2],[4,4]]});
  if(m.waitRate>=.2&&m.waitRate<=.6)strengths.push('You skipped '+Math.round(m.waitRate*100)+'% of charts, a healthy level of selectivity.');
  if(m.rangeN&&m.rangeWait===m.rangeN)strengths.push('You stayed out of the sideways charts, which is where trend-style systems lose most.');
  if(!m.chase&&m.nT>2)strengths.push('You did not chase extended moves.');
  if(!strengths.length)strengths.push('Your decisions were consistent enough to read a pattern from, which is the starting point of a testable strategy.');
  return {S,mix,m,strengths,leaks,primary:mix[0][0],secondary:mix[1][0]}}

/* ---- discovery views ---- */
let DISC=null;
function viewDiscover(fresh){
  const prof=store.get('profile',null);
  if(prof&&!fresh&&!(DISC&&DISC.i<DISC.order.length)){return discResults(prof)}
  if(!DISC||fresh||DISC.i>=DISC.order.length){DISC={i:-1,order:[...DISC_KINDS].sort(()=>Math.random()-.5),ans:[]}}
  if(DISC.i<0)return discIntro();
  discScenarioView()}
function discIntro(){
  APP().innerHTML=`<div class="crumbs">WHAT'S YOUR STRATEGY</div><h1>What's your strategy?</h1>
  <p class="lede" style="max-width:56ch">Trade ten practice charts the way your gut says. We name your natural style and build a course around it. It takes about 8 minutes.</p>
  <div class="grid g3 steps"><div class="card"><span class="stepn">1</span><h3>Trade ten charts</h3><p class="muted" style="margin:0">Choose buy, sell, wait or no trade. There are no right answers.</p></div>
  <div class="card"><span class="stepn">2</span><h3>We read your style</h3><p class="muted" style="margin:0">What you chose, where you put stops, and what you skipped.</p></div>
  <div class="card"><span class="stepn">3</span><h3>Get your plan</h3><p class="muted" style="margin:0">A personal course to turn your style into a tested strategy.</p></div></div>
  <div class="row" style="margin-top:22px"><button class="btn primary big" id="go">Start the first chart →</button><button class="btn ghost" id="skip">Skip for now</button></div>
  <p class="muted small" style="margin-top:18px;max-width:60ch">The charts are made up and show tendencies, not a trading edge.</p>`;
  $('#go').onclick=()=>{DISC.i=0;route()};$('#skip').onclick=()=>{store.set('skipdisc',true);location.hash='home'}}

function discScenarioView(){
  const kind=DISC.order[DISC.i],S=discScenario(kind),t0=Date.now();
  let sel=1,pos=null,geo=null,drag=null,tag=null,adjusted=false,done=false,off=0;
  const NOTCH=[['buy','BUY'],['wait','WAIT'],['notrade','NO TRADE'],['sell','SELL']];
  APP().innerHTML=`<div class="crumbs">WHAT'S YOUR STRATEGY · CHART ${DISC.i+1} OF ${DISC.order.length}</div><div class="bar" style="margin:6px 0 14px"><i style="width:${DISC.i/DISC.order.length*100}%"></i></div>
  <div class="steps3"><span><b>1</b> Look at the chart. Drag it sideways to see earlier candles.</span><span><b>2</b> Choose Buy, Sell, Wait or No trade.</span><span><b>3</b> Pick your reason and lock in.</span></div>
  <div style="background:${TV.bg};border:var(--bw) solid var(--edge);color:${TV.ink}"><div style="display:flex;justify-content:space-between;padding:8px 12px;border-bottom:1px solid ${TV.axis};font:600 12px 'IBM Plex Mono',monospace"><span>GBPUSD · 15 · SYNTHETIC</span><span><i style="color:${TV.e20}">━ EMA 20</i> &nbsp; <i style="color:${TV.e50}">━ EMA 50</i></span></div>
  <div style="display:flex"><canvas id="dc" style="flex:1;min-width:0;height:360px;display:block;touch-action:none"></canvas>
  <div id="rail" style="width:74px;position:relative;border-left:1px solid ${TV.axis};user-select:none;touch-action:none;font:700 10px 'IBM Plex Mono',monospace"><div style="position:absolute;left:50%;top:22px;bottom:22px;width:6px;margin-left:-3px;background:linear-gradient(${TV.up},#3a3f4d 45%,#3a3f4d 55%,${TV.dn});border-radius:3px"></div>${NOTCH.map((n,i)=>`<span style="position:absolute;left:0;right:0;text-align:center;top:calc(22px + (100% - 44px) * ${i/3} - 6px);color:${i===0?TV.up:i===3?TV.dn:TV.txt}">${n[1]}</span>`).join('')}<div id="thumb" role="slider" aria-label="Decision scale" tabindex="0" style="position:absolute;left:8px;right:8px;height:26px;border-radius:4px;background:#2a2e39;border:2px solid ${TV.ink};cursor:grab;display:flex;align-items:center;justify-content:center;font-size:9px;z-index:2">≡</div></div></div><div style="padding:6px 12px;border-top:1px solid ${TV.axis}">${panBar()}</div></div>
  <div class="seg" id="seg" role="group" aria-label="Your decision">${NOTCH.map((n,i)=>`<button class="${n[0]==='buy'?'b':n[0]==='sell'?'s':''}" data-i="${i}" aria-pressed="false">${n[1]}</button>`).join('')}</div>
  <div class="card flat" style="margin-top:12px"><div class="eyebrow" id="whyl">Why? Pick the main reason</div><div class="filters" id="tags" style="margin:8px 0"></div><div class="row"><button class="btn primary" id="lock" disabled>Lock in</button><span class="muted" id="hint" style="font-size:.88rem"></span></div></div><div id="after"></div>`;
  const cv=$('#dc'),rail=$('#rail'),thumb=$('#thumb');
  const place=i=>{thumb.style.top=(22+(rail.clientHeight-44)*i/3-13)+'px'};
  const kind2=()=>NOTCH[sel][0];
  const mkPos=()=>{const k=kind2();if(k!=='buy'&&k!=='sell'){pos=null;return}const e=S.bars[S.n-1].c,a=atr(S.bars,S.n-1),d=k==='buy'?1:-1;pos={dir:d,entry:e,sl:e-d*1.2*a,tp:e+d*1.2*a,a0:[e-d*1.2*a,e+d*1.2*a]}};
  const paint=()=>{geo=drawTV(cv,{bars:S.bars,n:S.n,win:80,off,e20:S.e20,e50:S.e50,pos,reveal:done})};
  const syncSeg=()=>$$('#seg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===sel));
  const drawTags=()=>{syncSeg();const w=kind2()==='wait'||kind2()==='notrade',L=w?DISC_TAGS_WAIT:DISC_TAGS_TRADE;if(tag&&!L.includes(tag))tag=null;$('#whyl').textContent=w?'Why are you staying out?':'Why this trade? Pick the main reason';
    $('#tags').innerHTML=L.map(x=>`<button class="chip" data-t="${esc(x)}" aria-pressed="${x===tag}">${x}</button>`).join('');$$('#tags .chip').forEach(b=>b.onclick=()=>{tag=b.dataset.t;drawTags()});$('#lock').disabled=!tag;
    $('#hint').textContent=!tag?'Pick a reason to continue.':pos?'Optional: drag the green target and red stop to adjust them.':''};
  const setSel=i=>{sel=i;place(i);mkPos();paint();drawTags()};
  thumb.onpointerdown=e=>{if(done)return;thumb.setPointerCapture(e.pointerId);thumb.dataset.d=1;thumb.style.cursor='grabbing'};
  thumb.onpointermove=e=>{if(!thumb.dataset.d)return;const r=rail.getBoundingClientRect(),y=Math.max(22,Math.min(r.height-22,e.clientY-r.top));thumb.style.top=(y-13)+'px';const i=Math.round((y-22)/(r.height-44)*3);if(i!==sel){sel=i;mkPos();paint();drawTags()}};
  const up=()=>{if(!thumb.dataset.d)return;delete thumb.dataset.d;thumb.style.cursor='grab';place(sel)};thumb.onpointerup=up;thumb.onpointercancel=up;
  thumb.onkeydown=e=>{if(done)return;if(e.key==='ArrowUp')setSel(Math.max(0,sel-1));if(e.key==='ArrowDown')setSel(Math.min(3,sel+1))};
  const near=e=>{if(!pos||!geo||done)return null;const y=e.clientY-cv.getBoundingClientRect().top;if(Math.abs(y-geo.yT)<10)return 'tp';if(Math.abs(y-geo.yS)<10)return 'sl';return null};
  cv.onpointerdown=e=>{const t=near(e);if(t){drag=t;cv.setPointerCapture(e.pointerId)}};
  cv.onpointermove=e=>{if(drag&&geo){const y=e.clientY-cv.getBoundingClientRect().top,p=geo.hi-(y-geo.padT)/(geo.h-geo.padT-geo.padB)*(geo.hi-geo.lo),m=.00008;if(drag==='tp')pos.tp=pos.dir>0?Math.max(pos.entry+m,p):Math.min(pos.entry-m,p);else pos.sl=pos.dir>0?Math.min(pos.entry-m,p):Math.max(pos.entry+m,p);adjusted=true;paint()}else cv.style.cursor=near(e)?'ns-resize':'default'};
  cv.onpointerup=cv.onpointercancel=()=>{drag=null};
  tvPan(cv,{get:()=>off,set:v=>{off=v;paint()},geo:()=>geo,skip:near});panWire($('#app'),{get:()=>off,set:v=>{off=v;paint()},geo:()=>geo});
  $$('#seg button').forEach(b=>b.onclick=()=>{if(!done)setSel(+b.dataset.i)});
  $('#lock').onclick=()=>{if(!tag||done)return;done=true;const k=kind2(),w=k==='wait'||k==='notrade',B=S.bars,a=atr(B,S.n-1);
    const a1={kind,dir:S.dir,pos:S.pos,dec:k,tag,ms:Date.now()-t0,dirTrade:w?0:pos.dir,R:0,adjusted:false};
    let msg='';
    if(!w){const P=pos,risk=Math.abs(P.entry-P.sl);let exit=B[B.length-1].c,out='open';
      for(let i=S.n;i<B.length;i++){const b=B[i],hS=P.dir>0?b.l<=P.sl:b.h>=P.sl,hT=P.dir>0?b.h>=P.tp:b.l<=P.tp;if(hS){exit=P.sl;out='stopped out';break}if(hT){exit=P.tp;out='target hit';break}}
      const R=((exit-P.entry)*P.dir-1e-4)/risk,rec=B.slice(S.n-14,S.n),inv=P.dir>0?Math.min(...rec.map(b=>b.l)):Math.max(...rec.map(b=>b.h));
      Object.assign(a1,{R,stopATR:risk/a,rr:(Math.abs(P.entry-P.tp)-1e-4)/(risk+1e-4),structStop:P.dir>0?P.sl<inv:P.sl>inv,entryDist:Math.abs(P.entry-S.e20[S.n-1])/a,adjusted});
      msg=`Outcome: <b>${out}</b>, <b>${sgn(R,2)}R</b> after a 1 pip cost.`}
    else msg=`You stayed out. Over the next 16 bars price moved ${(((B[B.length-1].c-B[S.n-1].c)/1e-4)>=0?'+':'')}${((B[B.length-1].c-B[S.n-1].c)/1e-4).toFixed(1)} pips.`;
    DISC.ans.push(a1);thumb.style.opacity=.5;$('#lock').hidden=true;$$('#tags .chip').forEach(c=>c.disabled=true);paint();
    const last=DISC.i===DISC.order.length-1;$('#after').innerHTML=`<div class="call" style="margin-top:12px">${msg} <span class="muted">No right answer here, we are reading your style.</span></div><div class="row"><button class="btn primary" id="nx">${last?'See my strategy →':'Next chart →'}</button></div>`;
    $('#nx').onclick=()=>{if(last){const res=discAnalyse(DISC.ans);store.set('profile',{date:new Date().toISOString().slice(0,10),res:{mix:res.mix,m:res.m,strengths:res.strengths,leaks:res.leaks,primary:res.primary,secondary:res.secondary},ans:DISC.ans.map(x=>({kind:x.kind,dec:x.dec,tag:x.tag,R:x.R,stopATR:x.stopATR,rr:x.rr,ms:x.ms,adjusted:x.adjusted}))});store.set('plan',{});DISC.i=DISC.order.length;location.hash='discover'}else{DISC.i++;route()}}};
  onRedraw(()=>{place(sel);paint()});setSel(1);setTimeout(()=>{place(sel);paint()},60)}

function discResults(P){
  const R=P.res,A=ARCH[R.primary],B=ARCH[R.secondary],m=R.m;
  const rows=P.ans.map((a,i)=>`<tr><td>${i+1}</td><td>${KIND_LABEL[a.kind]}</td><td>${{buy:'BUY',sell:'SELL',wait:'WAIT',notrade:'NO TRADE'}[a.dec]}</td><td>${esc(a.tag)}</td><td>${a.stopATR!=null?a.stopATR.toFixed(1)+' ATR':'·'}</td><td>${a.rr!=null?a.rr.toFixed(1)+'R':'·'}</td><td>${a.dec==='buy'||a.dec==='sell'?sgn(a.R,2)+'R':'·'}</td><td>${(a.ms/1000).toFixed(0)}s</td></tr>`).join('');
  APP().innerHTML=`<div class="crumbs">WHAT'S YOUR STRATEGY · YOUR RESULT</div><div class="eyebrow">Your natural strategy</div><h1 style="margin-top:4px">${esc(A.name)}</h1>
  <p class="lede" style="max-width:68ch">${esc(A.blurb)}</p>
  <div class="row" style="margin-bottom:18px"><a class="btn primary" href="#plan">Build my course →</a><button class="btn" id="mk">Create this strategy in the Workbench</button><button class="btn ghost" id="again">Retake the ten charts</button></div>
  <div class="grid g2"><div class="card"><h4>Your style mix</h4>${R.mix.map(x=>`<div style="display:grid;grid-template-columns:150px 1fr 48px;gap:8px;align-items:center;margin:5px 0;font-family:var(--f-mono);font-size:.82rem"><span>${ARCH[x[0]].short}</span><div class="hbar"><i style="width:${Math.round(x[1]*100)}%"></i></div><span class="n">${Math.round(x[1]*100)}%</span></div>`).join('')}<p class="note">Second strongest: <b>${esc(B.name)}</b>. Many traders blend two. A mix is normal.</p></div>
  <div class="card"><h4>What you did</h4><ul style="padding-left:1.2em;margin:0"><li>Traded ${m.nT} of ${m.n} charts, stayed out of ${m.waits}.</li><li>Average stop ${isFinite(m.stop)?m.stop.toFixed(1)+' ATR':'n/a'}, average target ${isFinite(m.rr)?m.rr.toFixed(1)+'R':'n/a'}.</li><li>Stops beyond the recent swing: ${isFinite(m.struct)?Math.round(m.struct*100)+'%':'n/a'}.</li><li>Entered with an extended move: ${m.chase}. Entered an unconfirmed pullback: ${m.early}. Traded against the trend: ${m.counter}.</li><li>Average decision time ${m.time.toFixed(0)} seconds.</li><li>Result on the ten charts: ${sgn(m.totR,2)}R. Ten trades are noise, not evidence.</li></ul></div></div>
  <div class="grid g2" style="margin-top:16px"><div class="card"><h4 style="color:var(--up)">Strengths we saw</h4><ul style="padding-left:1.2em;margin:0">${R.strengths.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div><div class="card"><h4 style="color:var(--down)">Leaks to fix</h4>${R.leaks.length?`<ul style="padding-left:1.2em;margin:0">${R.leaks.map(s=>`<li>${esc(s.t)}</li>`).join('')}</ul>`:'<p style="margin:0">No major leaks stood out in ten charts. The plan will focus on turning your style into testable rules.</p>'}</div></div>
  <h3 style="margin-top:24px">Chart by chart</h3><div class="tblwrap"><table><thead><tr><th>#</th><th>Chart type</th><th>Decision</th><th>Reason</th><th>Stop</th><th>Target</th><th>Result</th><th>Time</th></tr></thead><tbody>${rows}</tbody></table></div>
  <div class="call Warning"><b class="lab">Read this honestly</b>Ten charts show what you tend to do, not whether it makes money. Your style might be a real edge, a coin flip, or a leak with a nice story. The plan is built to find out which, with your own recorded trades and costs. Taken ${P.date}.</div>`;
  $('#again').onclick=()=>{DISC=null;location.hash='discover-new';if(location.hash==='#discover-new')route()};
  $('#mk').onclick=()=>{const Bn=store.get('bench',{strats:[],active:null}),s={id:'s'+Date.now(),name:A.tplName,rules:A.tpl(),trades:[],log:[],checks:{}};Bn.strats.push(s);Bn.active=s.id;store.set('bench',Bn);store.set('benchtab','rules');location.hash='bench'}}

/* ---- personalized plan ---- */
function buildPlan(P){
  const R=P.res,A=ARCH[R.primary],B=ARCH[R.secondary],seen=new Set(),stages=[];
  const mk=(c,l,why)=>{const k=c+'-'+l;if(seen.has(k))return null;const C=courseById(c);if(!C||!C.lessons[l-1])return null;seen.add(k);return {c,l,t:C.lessons[l-1].t,m:C.lessons[l-1].m,why}};
  const take=(arr)=>arr.map(x=>mk(x[0],x[1],x[2])).filter(Boolean);
  stages.push({n:1,t:'Understand your style: '+A.short,why:'Lessons built around how you naturally trade.',items:take(A.lessons)});
  const lk=[];R.leaks.forEach(l=>l.fix.forEach(f=>{const it=mk(f[0],f[1],'Addresses your leak: '+LEAK_S[l.k]+'.');if(it)lk.push(it)}));
  if(lk.length)stages.push({n:2,t:'Fix your leaks',why:'Targeted at what the ten charts showed.',items:lk.slice(0,6)});
  stages.push({n:stages.length+1,t:'Risk first',why:'Whatever your style, these decide whether you survive long enough to find an edge.',items:take([[3,1,'Measure every trade in R, not in pips or dollars'],[3,2,'Size every trade from the stop so risk is constant'],[3,6,'Write the daily and weekly loss limits before the first trade']])});
  if(R.secondary!==R.primary&&R.mix[1][1]>.2)stages.push({n:stages.length+1,t:'Your second tendency: '+B.short,why:'You show a real pull toward this style too.',items:take(B.lessons.slice(0,3))});
  stages.push({n:stages.length+1,t:'Turn your style into rules, then test them',why:'This is the step that separates a feeling from a strategy.',items:take([[11,3,'Turn what you do by feel into rules a stranger could follow'],[11,4,'Log 100+ trades chronologically without hindsight'],[11,5,'Judge the result with confidence intervals, not vibes'],[11,6,'Check it survives small changes and higher costs'],[11,7,'Improve it without fitting noise'],[11,8,'Forward test on demo, then a small live pilot']])});
  stages.push({n:stages.length+1,t:'Mindset and routine',why:'Rules fail when the person breaks them.',items:take([[4,1,'The biases that break rules mid-trade'],[4,4,'A journal that shows your real patterns'],[4,5,'A routine that makes following rules the default']])});
  return stages}
function viewPlan(){
  const P=store.get('profile',null);
  if(!P){APP().innerHTML=`<div class="crumbs">MY PLAN</div><h1>My plan</h1><p class="lede muted">Your personalized course is built from the ten-chart exercise. Take it first.</p><a class="btn primary" href="#discover">Find my strategy →</a>`;return}
  const A=ARCH[P.res.primary],st=buildPlan(P);let tot=0,dn=0,mins=0;st.forEach(s=>s.items.forEach(i=>{tot++;mins+=i.m;if(prog.l[lkey(i.c,i.l)])dn++}));const pct=tot?Math.round(dn/tot*100):0;
  APP().innerHTML=`<div class="crumbs"><a href="#discover">MY STRATEGY</a> / MY PLAN</div><div class="row"><span class="pill">Personalized course</span><span class="pill">${esc(A.short)}</span><span class="pill">~${(mins/60).toFixed(1)} hours</span></div>
  <h1 style="margin-top:10px">Your path to master: ${esc(A.name)}</h1><p class="lede" style="max-width:66ch">Built from how you traded the ten charts. Work through the stages in order. The goal is not to finish lessons but to end with a written, tested strategy and evidence that it survives costs.</p>
  <div class="card" style="margin-bottom:18px"><div class="row" style="justify-content:space-between"><b>${dn} of ${tot} lessons done</b><span class="mono">${pct}%</span></div><div class="bar" style="margin-top:8px"><i style="width:${pct}%"></i></div></div>
  ${st.map(s=>`<section class="card" style="margin-bottom:16px"><div class="eyebrow">Stage ${s.n}</div><h3 style="margin:2px 0">${esc(s.t)}</h3><p class="muted" style="margin:0 0 8px">${esc(s.why)}</p><ol style="list-style:none;margin:0;padding:0">${s.items.map(i=>`<li><a href="#lesson-${i.c}-${i.l}" style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--line);text-decoration:none;color:var(--ink)"><span class="mono pos" style="min-width:1.2em">${prog.l[lkey(i.c,i.l)]?'✓':''}</span><span style="flex:1"><b>${esc(i.t)}</b><br><span class="muted" style="font-size:.88rem">${esc(i.why)}</span></span><span class="mono muted">${i.m} min</span></a></li>`).join('')}</ol></section>`).join('')}
  <section class="card" style="margin-bottom:16px"><div class="eyebrow">Stage ${st.length+1}</div><h3 style="margin:2px 0">Your strategy in the Workbench</h3><p class="muted">Load a starting rule set for your style and run it through the evidence gates: 100+ backtested trades, robustness checks, a forward test and a small live pilot.</p><div class="row"><button class="btn primary" id="mk">Create my strategy in the Workbench</button><a class="btn" href="#bench">Open the Workbench</a><a class="btn" href="#lab">Practice in Chart Lab</a></div></section>
  <div class="row"><a class="btn ghost" href="#discover">See my result</a><a class="btn ghost" href="#discover-new">Retake the ten charts</a></div>
  <p class="note">Educational only. A plan can teach you the process; it cannot promise a profitable result.</p>`;
  $('#mk').onclick=()=>{const Bn=store.get('bench',{strats:[],active:null}),s={id:'s'+Date.now(),name:A.tplName,rules:A.tpl(),trades:[],log:[],checks:{}};Bn.strats.push(s);Bn.active=s.id;store.set('bench',Bn);store.set('benchtab','rules');location.hash='bench'}}

function discCard(){const P=store.get('profile',null);
  return P?`<section class="card" style="margin-bottom:28px;border-left:8px solid var(--accent)"><div class="eyebrow">Your natural strategy</div><h2 style="margin:2px 0 6px">${esc(ARCH[P.res.primary].name)}</h2><p style="margin:0 0 10px;max-width:68ch" class="muted">${esc(ARCH[P.res.primary].blurb)}</p><div class="row"><a class="btn primary" href="#plan">Continue my plan →</a><a class="btn" href="#discover">See my result</a></div></section>`
  :`<section class="card" style="margin-bottom:28px;border-left:8px solid var(--accent)"><div class="eyebrow">Start here</div><h2 style="margin:2px 0 6px">What's your strategy?</h2><p style="margin:0 0 10px;max-width:68ch" class="muted">Trade ten charts on instinct. We read what you did, name your natural style, and build a course around it.</p><a class="btn primary" href="#discover">Find my strategy →</a></section>`}
