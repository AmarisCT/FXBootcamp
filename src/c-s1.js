/* ================= STRATEGIES: registry + TPC strategy page ================= */
const STRATEGIES=[{id:'tpc',name:'TPC: Trend, Pullback & Confirmation',tag:'Trend-following pullback scalping with price action confirmation',pair:'GBP/USD',tf:'1H bias · 15M setup · 5M confirmation',course:16,
  blurb:'Your natural strategy, written down as exact rules, with a chart trainer, risk calculator, setup grader and a full course. Starting hypotheses to test, not a proven edge.'}];

const TV={bg:'#131722',grid:'#1e222d',axis:'#2a2e39',txt:'#787b86',ink:'#d1d4dc',up:'#26a69a',dn:'#ef5350',e20:'#2962ff',e50:'#ff9800'};
function emaArr(a,n){const k=2/(n+1);let e=a[0];return a.map((x,i)=>{e=i?x*k+e*(1-k):x;return e})}

/* ---- TradingView-style renderer with long/short position tool ---- */
function drawTV(cv,st){
  const dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return null;
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  g.fillStyle=TV.bg;g.fillRect(0,0,w,h);
  let ni=st.n-1,maxOff=0,rv=st.reveal;
  if(st.win){const v0=st.reveal?st.bars.length:st.n,off=Math.max(0,Math.min(st.off||0,v0-st.win)),end=v0-off,start=Math.max(0,end-st.win);maxOff=Math.max(0,v0-st.win);rv=st.reveal;ni=st.n-1-start;
    st=Object.assign({},st,{bars:st.bars.slice(start,end),e20:st.e20.slice(start,end),e50:st.e50.slice(start,end),reveal:false,n:end-start,slots:st.win+(rv||off?5:22)})}
  const showPos=!!st.pos&&ni>=0&&ni<=st.bars.length-1;
  const vis=st.reveal?st.bars.length:st.n,B=st.bars.slice(0,vis),padR=62,padT=14,padB=22,slots=st.slots;
  let lo=Math.min(...B.map(b=>b.l)),hi=Math.max(...B.map(b=>b.h));
  if(!rv){const s=hi-lo;lo-=s*.28;hi+=s*.28}
  if(showPos){lo=Math.min(lo,st.pos.sl,st.pos.tp);hi=Math.max(hi,st.pos.sl,st.pos.tp)}
  const sp=hi-lo;lo-=sp*.05;hi+=sp*.05;
  const Y=p=>padT+(hi-p)/(hi-lo)*(h-padT-padB),cw=(w-padR-6)/slots,X=i=>6+(i+.5)*cw;
  g.font='11px IBM Plex Mono, monospace';
  for(let k=0;k<=5;k++){const p=lo+(hi-lo)*k/5,y=Y(p);g.strokeStyle=TV.grid;g.lineWidth=1;g.beginPath();g.moveTo(0,y);g.lineTo(w-padR,y);g.stroke();g.fillStyle=TV.txt;g.fillText(p.toFixed(5),w-padR+5,y+4)}
  for(let i=0;i<slots;i+=10){g.strokeStyle=TV.grid;g.beginPath();g.moveTo(X(i),0);g.lineTo(X(i),h-padB);g.stroke()}
  g.strokeStyle=TV.axis;g.beginPath();g.moveTo(w-padR,0);g.lineTo(w-padR,h);g.moveTo(0,h-padB);g.lineTo(w,h-padB);g.stroke();
  [[st.e20,TV.e20],[st.e50,TV.e50]].forEach(m=>{g.strokeStyle=m[1];g.lineWidth=1.5;g.beginPath();for(let i=0;i<vis;i++){const x=X(i),y=Y(m[0][i]);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()});
  g.lineWidth=1;
  B.forEach((b,i)=>{const x=X(i),col=b.c>=b.o?TV.up:TV.dn;g.strokeStyle=col;g.fillStyle=col;g.beginPath();g.moveTo(x,Y(b.h));g.lineTo(x,Y(b.l));g.stroke();const y1=Y(Math.max(b.o,b.c)),y2=Y(Math.min(b.o,b.c));g.fillRect(x-cw*.36,y1,cw*.72,Math.max(1,y2-y1))});
  if(rv&&ni>=0){g.strokeStyle='#5d606b';g.setLineDash([3,4]);const x=X(ni)+cw/2;g.beginPath();g.moveTo(x,0);g.lineTo(x,h-padB);g.stroke();g.setLineDash([]);g.fillStyle=TV.txt;g.fillText('decision point',x+4,padT+8)}
  const last=B[B.length-1],lc=last.c>=last.o?TV.up:TV.dn,ly=Y(last.c);
  g.setLineDash([2,3]);g.strokeStyle=lc;g.beginPath();g.moveTo(0,ly);g.lineTo(w-padR,ly);g.stroke();g.setLineDash([]);g.fillStyle=lc;g.fillRect(w-padR,ly-9,padR,18);g.fillStyle='#fff';g.fillText(last.c.toFixed(5),w-padR+4,ly+4);
  const geo={Y,X,lo,hi,cw,padR,w,h,padT,padB,maxOff};
  if(showPos){const P=st.pos,x0=X(ni),x1=Math.min(w-padR-4,x0+cw*16),yE=Y(P.entry),yS=Y(P.sl),yT=Y(P.tp);
    g.fillStyle='rgba(38,166,154,.22)';g.fillRect(x0,Math.min(yE,yT),x1-x0,Math.abs(yT-yE));g.fillStyle='rgba(239,83,80,.22)';g.fillRect(x0,Math.min(yE,yS),x1-x0,Math.abs(yS-yE));
    const line=(y,c,dash)=>{g.strokeStyle=c;g.lineWidth=1.5;g.setLineDash(dash?[4,3]:[]);g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();g.setLineDash([])};
    line(yT,TV.up);line(yS,TV.dn);line(yE,'#b2b5be',true);
    const pip=Math.abs(P.entry-P.tp)/1e-4,sp2=Math.abs(P.entry-P.sl)/1e-4;
    g.font='600 11px Inter, sans-serif';g.fillStyle=TV.ink;
    g.fillText('Target '+pip.toFixed(1)+' pips',x0+6,yT+(P.dir>0?13:-5));g.fillText('Stop '+sp2.toFixed(1)+' pips',x0+6,yS+(P.dir>0?-5:13));
    const rr=(Math.abs(P.entry-P.tp)-1e-4)/(Math.abs(P.entry-P.sl)+1e-4);g.fillStyle=rr>=1.5?TV.up:TV.dn;g.fillText('R:R '+rr.toFixed(2)+' after 1 pip cost',x0+6,yE-4);
    g.fillStyle=TV.up;g.fillRect(x1-8,yT-4,8,8);g.fillStyle=TV.dn;g.fillRect(x1-8,yS-4,8,8);
    g.fillStyle=TV.up;g.fillRect(w-padR,yT-9,padR,18);g.fillStyle='#fff';g.fillText(P.tp.toFixed(5),w-padR+4,yT+4);g.fillStyle=TV.dn;g.fillRect(w-padR,yS-9,padR,18);g.fillStyle='#fff';g.fillText(P.sl.toFixed(5),w-padR+4,yS+4);
    geo.yS=yS;geo.yT=yT;geo.x1=x1;geo.x0=x0}
  return geo}

/* ---- sideways panning, like TradingView: drag the chart, use the wheel with Shift, or the buttons ---- */
function tvPan(cv,o){let sx=null,so=0;
  cv.addEventListener('pointerdown',e=>{if(o.skip&&o.skip(e))return;sx=e.clientX;so=o.get();try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{if(sx===null)return;const g=o.geo();if(!g)return;o.set(Math.max(0,Math.min(g.maxOff,so+Math.round((e.clientX-sx)/g.cw))))});
  const end=()=>{sx=null;cv.style.cursor=''};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('wheel',e=>{const g=o.geo();if(!g||!g.maxOff)return;const dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(e.shiftKey?e.deltaY:0);if(!dx)return;e.preventDefault();o.set(Math.max(0,Math.min(g.maxOff,o.get()+Math.round(dx/20))))},{passive:false})}
const panBar=()=>`<div class="panbar"><button class="btn sm" data-pan="12" aria-label="Look back">◀ Earlier</button><button class="btn sm" data-pan="-12" aria-label="Look forward">Later ▶</button><button class="btn sm" data-pan="latest">Latest</button><span>Drag the chart sideways to look back</span></div>`;
function panWire(root,o){root.querySelectorAll('[data-pan]').forEach(b=>b.onclick=()=>{const g=o.geo(),mx=g?g.maxOff:0,v=b.dataset.pan==='latest'?0:o.get()+parseInt(b.dataset.pan);o.set(Math.max(0,Math.min(mx,v)))})}

/* ---- scenario generator ---- */
function tpcScenario(kind){
  const r=rng(Math.floor(Math.random()*1e9)),sig=.00048;let p=1.2700;const bars=[];
  const ph=(d,n,m=1)=>{for(let k=0;k<n;k++){const o=p,c=o+d+gauss(r)*sig*m;bars.push({o,c,h:Math.max(o,c)+Math.abs(gauss(r))*sig*.4,l:Math.min(o,c)-Math.abs(gauss(r))*sig*.4});p=c}};
  for(let k=0;k<3;k++)ph((r()<.5?1:-1)*.00012,26,1.2);
  const dirSign=kind==='sell'?-1:1;let info='';
  if(kind==='buy'||kind==='sell'){ph(dirSign*.00025,20);ph(dirSign*.00045,30);ph(-dirSign*.0004,9);ph(dirSign*.0006,3,.5);
    info=kind==='buy'?'Higher highs and higher lows on the 1H, a shallow pullback toward the 20/50 EMA zone that held, then two strong bullish candles back in the trend direction.':'Lower highs and lower lows, a rally into the 20/50 EMA zone that failed, then strong bearish candles back in the trend direction.'}
  else if(kind==='wait'){ph(.00025,15);
    if(r()<.5){ph(.0007,45);info='The trend is bullish but price is stretched far above the EMAs with no pullback. Chasing is the opposite of this strategy. Wait for a retracement and a confirmation.'}
    else{ph(.00045,33);ph(-.0004,7);bars[bars.length-1].c=bars[bars.length-1].o-Math.abs(bars[bars.length-1].c-bars[bars.length-1].o)-.0002;info='Bullish structure and a pullback into the EMAs, but no confirmation yet: the latest candle is still bearish. Entering now is a premature entry. Wait for confirmation.'}}
  else{let anchor=p;for(let k=0;k<62;k++){const o=p,c=o+(anchor-o)*.14+gauss(r)*sig*1.1;bars.push({o,c,h:Math.max(o,c)+Math.abs(gauss(r))*sig*.45,l:Math.min(o,c)-Math.abs(gauss(r))*sig*.45});p=c}info='Price oscillates around a flat average with no higher highs or lower lows and intertwined EMAs. There is no directional structure to join. Staying out is the correct trade.'}
  const n=bars.length,win=r()<.68;
  if(kind==='buy')ph(win?.0004:-.0006,16);else if(kind==='sell')ph(win?-.0004:.0006,16);else ph(0,16);
  const c=bars.map(b=>b.c);return {kind,bars,n,info,win,e20:emaArr(c,20),e50:emaArr(c,50)}}

TOOLS.tpcpractice=function(el){
  const NOTCH=[['buy','BUY'],['wait','WAIT'],['notrade','NO TRADE'],['sell','SELL']];
  let sc=store.get('tpcprac',{n:0,ok:0,r:[]}),S=null,sel=1,pos=null,locked=false,geo=null,drag=null,cv,seq=0,off=0;
  const kinds=['buy','sell','buy','sell','wait','notrade'];
  el.innerHTML=`<h4>Chart recognition trainer <span class="pill">tpc</span></h4>
  <p class="note" style="margin-top:0">Read the structure, then slide the scale on the right to <b>BUY</b>, <b>SELL</b>, <b>WAIT</b> or <b>NO TRADE</b>. For a buy or sell, drag the stop and target handles on the chart, then lock in. Future candles stay hidden until you commit. Synthetic data: not a market, not a signal.</p>
  <div class="tvwrap" style="background:${TV.bg};border:var(--bw) solid var(--edge);color:${TV.ink}">
   <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;border-bottom:1px solid ${TV.axis};font:600 12px 'IBM Plex Mono',monospace"><span>GBPUSD · 15 · SYNTHETIC</span><span><i style="color:${TV.e20}">━ EMA 20</i> &nbsp; <i style="color:${TV.e50}">━ EMA 50</i></span><span data-k="sc" style="color:${TV.txt}"></span></div>
   <div style="display:flex;align-items:stretch"><canvas data-k="cv" style="flex:1;min-width:0;height:340px;display:block;touch-action:none"></canvas>
   <div data-k="rail" style="width:74px;position:relative;border-left:1px solid ${TV.axis};user-select:none;touch-action:none;font:700 10px 'IBM Plex Mono',monospace">
     <div data-k="track" style="position:absolute;left:50%;top:22px;bottom:22px;width:6px;margin-left:-3px;background:linear-gradient(${TV.up},#3a3f4d 45%,#3a3f4d 55%,${TV.dn});border-radius:3px"></div>
     ${NOTCH.map((n,i)=>`<span style="position:absolute;left:0;right:0;text-align:center;top:calc(22px + (100% - 44px) * ${i/3} - 6px);color:${i===0?TV.up:i===3?TV.dn:TV.txt}">${n[1]}</span>`).join('')}
     <div data-k="thumb" role="slider" aria-label="Decision scale" tabindex="0" style="position:absolute;left:8px;right:8px;height:26px;border-radius:4px;background:#2a2e39;border:2px solid ${TV.ink};cursor:grab;display:flex;align-items:center;justify-content:center;font-size:9px;color:${TV.ink};z-index:2">≡</div>
   </div></div>
   <div style="padding:6px 12px;border-top:1px solid ${TV.axis}">${panBar()}</div>
   <div style="padding:10px 12px;border-top:1px solid ${TV.axis};display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn primary sm" data-k="lock">Lock in decision</button><button class="btn sm" data-k="next" hidden>Next scenario →</button><button class="btn ghost sm" data-k="reset" style="color:${TV.ink};border-color:${TV.txt}">Reset score</button><span data-k="hint" style="font-size:12px;color:${TV.txt}"></span></div></div>
  <div class="call" data-k="fb" hidden style="margin-top:12px"></div>`;
  const q=k=>el.querySelector(`[data-k="${k}"]`);cv=q('cv');
  const rail=q('rail'),thumb=q('thumb');
  const railPos=i=>{const h=rail.clientHeight-44;return 22+h*i/3-13};
  const place=(i)=>{thumb.style.top=railPos(i)+'px';thumb.style.transition='top .12s'};
  const selKind=()=>NOTCH[sel][0];
  const mkPos=()=>{if(!S)return;const k=selKind();if(k!=='buy'&&k!=='sell'){pos=null;return}const entry=S.bars[S.n-1].c,a=atr(S.bars,S.n-1),d=k==='buy'?1:-1;
    pos={dir:d,entry,sl:entry-d*1.6*a,tp:entry+d*3.4*a}}
  const paint=()=>{if(!S)return;geo=drawTV(cv,{bars:S.bars,n:S.n,win:80,off,e20:S.e20,e50:S.e50,pos,reveal:locked})};
  const hint=()=>{q('hint').textContent=locked?'':(pos?'Drag the green target and red stop handles on the chart.':'Slide the scale to choose. WAIT = structure is fine but no valid entry yet. NO TRADE = no directional structure.')};
  const stats=()=>{const R=sc.r,sum=R.reduce((a,b)=>a+b,0);q('sc').textContent=`${sc.ok}/${sc.n} correct decisions`+(R.length?` · practice trades ${sgn(sum,2)}R (${R.length})`:'')};
  const setSel=i=>{sel=i;place(i);mkPos();paint();hint()};
  const newS=()=>{off=0;S=tpcScenario(kinds[Math.floor(Math.random()*kinds.length)]);locked=false;pos=null;q('fb').hidden=true;q('next').hidden=true;q('lock').hidden=false;setSel(1);stats()};
  thumb.addEventListener('pointerdown',e=>{if(locked)return;thumb.setPointerCapture(e.pointerId);thumb.dataset.d=1;thumb.style.transition='none';thumb.style.cursor='grabbing'});
  thumb.addEventListener('pointermove',e=>{if(!thumb.dataset.d)return;const r=rail.getBoundingClientRect();const y=Math.max(22,Math.min(r.height-22,e.clientY-r.top));thumb.style.top=(y-13)+'px';const i=Math.round((y-22)/(r.height-44)*3);if(i!==sel){sel=i;mkPos();paint();hint()}});
  const up=()=>{if(!thumb.dataset.d)return;delete thumb.dataset.d;thumb.style.cursor='grab';place(sel)};
  thumb.addEventListener('pointerup',up);thumb.addEventListener('pointercancel',up);
  thumb.addEventListener('keydown',e=>{if(locked)return;if(e.key==='ArrowUp')setSel(Math.max(0,sel-1));if(e.key==='ArrowDown')setSel(Math.min(3,sel+1))});
  const near=(e)=>{if(!pos||!geo||locked)return null;const r=cv.getBoundingClientRect(),y=e.clientY-r.top;if(Math.abs(y-geo.yT)<10)return 'tp';if(Math.abs(y-geo.yS)<10)return 'sl';return null};
  cv.addEventListener('pointerdown',e=>{const t=near(e);if(t){drag=t;cv.setPointerCapture(e.pointerId)}});
  cv.addEventListener('pointermove',e=>{if(drag&&geo){const r=cv.getBoundingClientRect(),y=e.clientY-r.top,p=geo.hi-(y-geo.padT)/(geo.h-geo.padT-geo.padB)*(geo.hi-geo.lo),m=.00008;
      if(drag==='tp')pos.tp=pos.dir>0?Math.max(pos.entry+m,p):Math.min(pos.entry-m,p);else pos.sl=pos.dir>0?Math.min(pos.entry-m,p):Math.max(pos.entry+m,p);paint()}
    else cv.style.cursor=near(e)?'ns-resize':'default'});
  const end=()=>{drag=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  tvPan(cv,{get:()=>off,set:v=>{off=v;paint()},geo:()=>geo,skip:near});panWire(el,{get:()=>off,set:v=>{off=v;paint()},geo:()=>geo});
  q('lock').addEventListener('click',()=>{if(!S||locked)return;const k=selKind(),ok=k===S.kind;locked=true;let msg=`<b class="lab">${ok?'Correct decision':'Different decision'}</b>`;
    const names={buy:'BUY',sell:'SELL',wait:'WAIT',notrade:'NO TRADE'};msg+=`Your choice: <b>${names[k]}</b>. Rule-based answer: <b>${names[S.kind]}</b>. ${S.info}`;
    let rres=null,pl={choice:k,answer:S.kind,ok};
    if(pos){const P=pos,B=S.bars,risk=Math.abs(P.entry-P.sl);let out=null,exit=B[B.length-1].c;
      for(let i=S.n;i<B.length;i++){const b=B[i],hitS=P.dir>0?b.l<=P.sl:b.h>=P.sl,hitT=P.dir>0?b.h>=P.tp:b.l<=P.tp;if(hitS){out='stop';exit=P.sl;break}if(hitT){out='target';exit=P.tp;break}}
      rres=((exit-P.entry)*P.dir-1e-4)/risk;pl.r=rres;
      const recent=S.bars.slice(S.n-14,S.n),inv=P.dir>0?Math.min(...recent.map(b=>b.l)):Math.max(...recent.map(b=>b.h)),sOK=P.dir>0?P.sl<inv:P.sl>inv,rr=(Math.abs(P.entry-P.tp)-1e-4)/(Math.abs(P.entry-P.sl)+1e-4);pl.sOK=sOK;pl.rr=+rr.toFixed(2);
      msg+=`<br><br><b>Your trade:</b> ${out==='target'?'target hit':out==='stop'?'stopped out':'still open after 16 bars, closed at market'}, <b>${sgn(rres,2)}R</b> after a 1 pip cost. When stop and target are both inside one candle the stop is counted first (conservative rule).<br><b>Stop placement:</b> ${sOK?'beyond the recent swing, so the structure is what invalidates the trade.':'inside the recent swing: normal noise can stop you out while the structure is still intact.'}<br><b>Reward:</b> ${rr.toFixed(2)}R after costs ${rr>=1.5?'(adequate, 1.5R or better)':'(below 1.5R: poor reward for the risk)'}.`;
      if(S.kind===k)msg+=`<br><br>${rres>0?'This one worked.':'This one lost even though the decision was right. That is a valid losing trade, not a mistake. Over many trades only the expectancy matters.'}`}
    else if(S.kind==='buy'||S.kind==='sell'){const f=S.bars[S.bars.length-1].c-S.bars[S.n-1].c;msg+=`<br><br>Over the next 16 bars price moved ${f>0?'+':''}${(f/1e-4).toFixed(1)} pips. Skipping is never a loss, but a valid setup should be learned to be recognised.`}
    sc.n++;if(ok)sc.ok++;if(rres!=null)sc.r.push(rres);store.set('tpcprac',sc);ptLogPractice(pl);stats();
    const fb=q('fb');fb.hidden=false;fb.className='call '+(ok?'Rule':'Warning');fb.innerHTML=msg;q('lock').hidden=true;q('next').hidden=false;thumb.style.opacity=.5;paint()});
  q('next').addEventListener('click',()=>{thumb.style.opacity=1;newS()});
  q('reset').addEventListener('click',()=>{sc={n:0,ok:0,r:[]};store.set('tpcprac',sc);stats()});
  onRedraw(()=>{place(sel);paint()});newS();setTimeout(()=>{place(sel);paint()},60)};

/* ---- checklists ---- */
const TPC_LONG=['The 1H market structure is bullish.','Price has established higher highs and higher lows.','Price is retracing instead of already being extended.','The pullback is approaching a meaningful structural or EMA reference.','The original bullish structure remains valid.','A 15M or 5M bullish confirmation appears.','Price confirms continuation, such as breaking a minor swing high.','My stop loss is beyond the structural invalidation point.','The target offers adequate reward after trading costs.','Major news, spread and risk conditions are acceptable.'];
const TPC_SHORT=['The 1H market structure is bearish.','Price has established lower highs and lower lows.','Price is temporarily rallying against the trend.','The rally approaches resistance or an EMA reference.','The bearish structure remains valid.','A bearish rejection or confirmation candle appears.','Price confirms continuation, such as breaking a minor swing low.','My stop loss is above the structural invalidation point.','The target offers adequate reward after trading costs.','Major news, spread and risk conditions are acceptable.'];
function checklist(el,key,items,title){const st=store.get('tpcck',{});let a=st[key]||items.map(()=>0);
  el.innerHTML=`<h4>${title} <span class="pill">checklist</span></h4><div data-k="n" class="mono" style="font-size:1.6rem;font-weight:600"></div><div class="bar" style="margin:6px 0 12px"><i data-k="b" style="width:0"></i></div>${items.map((t,i)=>`<label style="display:flex;gap:10px;align-items:flex-start;margin:6px 0;cursor:pointer"><input type="checkbox" data-i="${i}" style="margin-top:4px"><span>${i+1}. ${esc(t)}</span></label>`).join('')}<p class="note" data-k="m"></p><button class="btn sm" data-k="rs">Reset checklist</button>`;
  const paint=()=>{const c=a.reduce((x,y)=>x+y,0);el.querySelector('[data-k="n"]').textContent=c+'/10';el.querySelector('[data-k="b"]').style.width=c*10+'%';
    el.querySelector('[data-k="m"]').textContent=c===10?'All conditions confirmed. This is a candidate trade, not a guarantee. If you cannot explain the setup in a sentence, it is a no-trade.':c===0?'':'Setup has unconfirmed conditions.';
    el.querySelectorAll('input').forEach((x,i)=>x.checked=!!a[i])};
  el.querySelectorAll('input').forEach(x=>x.addEventListener('change',()=>{a[+x.dataset.i]=x.checked?1:0;st[key]=a;store.set('tpcck',st);paint()}));
  el.querySelector('[data-k="rs"]').addEventListener('click',()=>{a=items.map(()=>0);st[key]=a;store.set('tpcck',st);paint()});paint()}
TOOLS.tpclong=el=>checklist(el,'long',TPC_LONG,'Long trade checklist');
TOOLS.tpcshort=el=>checklist(el,'short',TPC_SHORT,'Short trade checklist');

/* ---- GBP/USD position size calculator ---- */
TOOLS.tpcsize=function(el){const K=kit(el);
  el.innerHTML=`<h4>GBP/USD position size calculator <span class="pill">tpc</span></h4><p class="note" style="margin-top:0">USD-denominated account, illustrative position sizing.</p><div class="form">${K.F('acct','Account balance ($)',500)}${K.S('risk','Risk per trade %',['0.25','0.5','1'],'0.5')}${K.F('stop','Stop-loss distance (pips)',15)}${K.F('cost','Estimated total trading costs (pips)',1)}${K.S('rr','Target reward-to-risk, after costs',['1.5:1','2:1','3:1'],'2:1')}</div>
  <div class="out">${K.O('risk','Estimated risk')}${K.O('units','Calculated position')}${K.O('tgt','Target distance')}${K.O('prof','Potential net target profit')}${K.O('lot','Standard lot equivalent')}${K.O('pv','Pip value')}</div><p class="note">Educational estimate. Broker order increments, available margin, execution prices and unexpected slippage can change actual risk. A stop loss does not guarantee a maximum loss.</p>`;
  K.bind(()=>{const a=K.v('acct'),r=parseFloat(K.s('risk'))/100,s=K.v('stop'),c=K.v('cost'),rr=parseFloat(K.s('rr'));if(!(a>0&&s>0&&c>=0))return;
    const risk=a*r,u=Math.floor(risk/((s+c)*1e-4));K.set('risk','$'+fmt(risk));K.set('units',fmt(u,0)+' units');K.set('tgt',fmt(rr*(s+c)+c,1)+' pips');K.set('prof','$'+fmt(rr*risk));K.set('lot',fmt(u/100000,4));K.set('pv','$'+fmt(u*1e-4,4))})};

/* ---- expectancy lab ---- */
TOOLS.tpcexp=function(el){const K=kit(el);
  el.innerHTML=`<h4>Trading expectancy laboratory <span class="pill">tpc</span></h4><div class="form">${K.F('w','Win rate %',45)}${K.F('aw','Average winning trade (R)',2)}${K.F('c','Average cost per trade (R)',0.10)}</div><div class="out">${K.O('ev','Expected value per trade')}${K.O('be','Break-even win rate')}${K.O('n100','Over 100 trades')}</div><p class="note">Expected results under hypothetical assumptions, with average losses fixed at 1R. This does not forecast your actual returns.</p>`;
  K.bind(()=>{const w=K.v('w')/100,aw=K.v('aw'),c=K.v('c');if(!(w>=0&&w<=1&&aw>=0&&c>=0))return;const ev=w*aw-(1-w)-c;K.set('ev',sgn(ev,2)+'R',ev>0?'pos':'neg');K.set('be',fmt((1+c)/(1+aw)*100,1)+'%');K.set('n100',sgn(ev*100,0)+'R',ev>0?'pos':'neg')})};

/* ---- setup quality grader ---- */
TOOLS.tpcgrade=function(el){
  const F=[['Higher-timeframe directional alignment',14,1],['Quality of market structure',12,1],['Pullback validity',12,0],['Location of entry',10,0],['Quality of confirmation',12,0],['Structural invalidation (clear stop)',10,1],['Reward relative to risk',10,1],['Spread conditions',5,0],['News conditions',5,0],['Rule adherence',10,1]];
  el.innerHTML=`<h4>Setup-quality grader <span class="pill">tpc</span></h4><p class="note" style="margin-top:0">Grade each factor, adjust weights if you like, and tick <b>required</b> for rules whose failure disqualifies the trade whatever the score. The score is a checklist summary, not a probability of winning.</p>
  <div class="tblwrap"><table><thead><tr><th>Factor</th><th>Grade</th><th>Weight</th><th>Required</th><th>Points</th></tr></thead><tbody>${F.map((f,i)=>`<tr><td>${f[0]}</td><td><select data-g="${i}"><option value="0">Fail</option><option value=".5">Partial</option><option value="1">Pass</option></select></td><td><input data-w="${i}" value="${f[1]}" inputmode="numeric" style="width:60px"></td><td><input type="checkbox" data-r="${i}"${f[2]?' checked':''}></td><td class="mono" data-p="${i}"></td></tr>`).join('')}</tbody></table></div>
  <div class="out"><div><small>Setup score</small><b data-o="sc">—</b></div><div><small>Verdict</small><b data-o="vd">—</b></div></div><p class="note" data-o="ex"></p>`;
  const run=()=>{let tot=0,got=0,dq=[];F.forEach((f,i)=>{const g=parseFloat(el.querySelector(`[data-g="${i}"]`).value),w=Math.max(0,parseFloat(el.querySelector(`[data-w="${i}"]`).value)||0),rq=el.querySelector(`[data-r="${i}"]`).checked;tot+=w;got+=w*g;el.querySelector(`[data-p="${i}"]`).textContent=fmt(w*g,1)+' / '+w;if(rq&&g===0)dq.push(f[0])});
    const s=tot?got/tot*100:0;el.querySelector('[data-o="sc"]').textContent=fmt(s,0)+' / 100';const v=el.querySelector('[data-o="vd"]');
    v.textContent=dq.length?'DISQUALIFIED':s>=80?'A-grade candidate':s>=65?'Acceptable':'Skip';v.className=dq.length||s<65?'neg':'pos';
    el.querySelector('[data-o="ex"]').textContent=dq.length?'Required rule failed: '+dq.join('; ')+'. No score can rescue this trade.':'Every point above is traceable to a factor in the table. Review any factor graded Partial before entering.'};
  el.addEventListener('input',run);el.addEventListener('change',run);run()};

/* ---- session clock in Pacific Time ---- */
TOOLS.tpcsessions=function(el){
  const SES=[['Asian (Tokyo 9:00 to 18:00)','Asia/Tokyo',9,18],['London (8:00 to 17:00)','Europe/London',8,17],['New York (8:00 to 17:00)','America/New_York',8,17]];
  const mod=(t,tz)=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(t));return +p.find(x=>x.type==='hour').value*60+ +p.find(x=>x.type==='minute').value};
  const PT=t=>new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date(t));
  const wins=(tz,o,c,now)=>{const out=[];let prev=null,st=null;for(let t=now-30*36e5;t<=now+54*36e5;t+=9e5){const m=mod(t,tz);if(prev!==null){if(prev<o*60&&m>=o*60)st=t;if(prev<c*60&&m>=c*60&&st!=null){out.push([st,t]);st=null}}prev=m}return out};
  const draw=()=>{const now=Date.now(),W=SES.map(s=>({n:s[0],w:wins(s[1],s[2],s[3],now)}));
    const pick=w=>w.find(x=>x[0]<=now&&now<x[1])||w.find(x=>x[0]>now);
    const rows=W.map(s=>{const x=pick(s.w);if(!x)return '';const live=x[0]<=now&&now<x[1];return `<tr><td>${s.n}</td><td>${PT(x[0])}</td><td>${PT(x[1])}</td><td class="${live?'pos':''}">${live?'OPEN now':'next'}</td></tr>`}).join('');
    const L=pick(W[1].w),N=pick(W[2].w);let ov='';if(L&&N){const a=Math.max(L[0],N[0]),b=Math.min(L[1],N[1]);ov=a<b?`<tr><td><b>London to New York overlap</b></td><td>${PT(a)}</td><td>${PT(b)}</td><td class="${a<=now&&now<b?'pos':''}">${a<=now&&now<b?'OPEN now':'next'}</td></tr>`:''}
    const off=(mod(now,'Europe/London')-mod(now,'America/Los_Angeles')+1440)%1440/60;
    el.querySelector('[data-o="t"]').innerHTML=`<div class="tblwrap"><table><thead><tr><th>Session</th><th>Opens (Pacific)</th><th>Closes (Pacific)</th><th>Status</th></tr></thead><tbody>${rows}${ov}</tbody></table></div><p class="note">London is currently ${off} hours ahead of Pacific Time. The US and UK change clocks on different dates, so that gap moves between 7 and 8 hours for a few weeks each year. Times above are computed from your device clock using each region's own daylight saving rules. Session hours are conventional approximations, not official exchange hours. The market is closed on weekends.</p>`};
  el.innerHTML=`<h4>GBP/USD session clock, Pacific Time <span class="pill">tpc</span></h4><div data-o="t"></div>`;draw();timers.push(setInterval(draw,30000))};

const TPC_RULES={market:'GBP/USD',tf:'1H directional bias, 15M setup, 5M confirmation (optional 4H context, optional 1M)',edge:'Intraday trends persist while flow continues; pullbacks to EMA or structure offer a better price and a defined invalidation point. Hypothesis only: must be proven net of costs.',setup:'Long: 1H higher highs and higher lows, price retracing (not extended) toward 20/50 EMA or structure with the structure intact. Short: the mirror image.',trigger:'15M or 5M bullish confirmation (rejection or strong close) and a break of the minor swing high (short: mirror).',stop:'Beyond the structural invalidation point (pullback swing), sized with ATR so normal noise does not hit it.',target:'Predetermined: next structural level or at least 2R after costs. Skip if reward after costs is below 1.5R.',risk:'0.5% per trade (0.25% to 1% range). 1 to 2 quality setups per day. Daily and weekly loss limits set in advance.',filters:'London and New York sessions only. Skip consolidation, conflicting timeframes, extended price, wide spreads, tier-1 news, and anything I cannot explain clearly.',review:'100+ backtested trades before demo. Compare 15M vs 5M execution, London vs New York, with and without RSI/MACD. Judge only on net-of-cost expectancy with confidence intervals.'};
/* ---- one-click workbench template ---- */
TOOLS.tpcmk=function(el){
  el.innerHTML=`<h4>Load TPC into the Workbench <span class="pill">workbench</span></h4><p class="note" style="margin-top:0">Creates a strategy called TPC with the rules written out, ready for the backtest, robustness, forward and live-pilot gates. Variants should be added as separate strategies so the original rules are never silently changed.</p><button class="btn primary" data-k="mk">Create TPC in the Workbench</button>`;
  el.querySelector('[data-k="mk"]').onclick=()=>{const B=store.get('bench',{strats:[],active:null});
    const rules=TPC_RULES;
    const s={id:'s'+Date.now(),name:'TPC: Trend, Pullback & Confirmation',rules,trades:[],log:[],checks:{}};B.strats.push(s);B.active=s.id;store.set('bench',B);store.set('benchtab','rules');location.hash='bench'}};

/* ---- figures ---- */
const svgW=(inner,cap)=>`<svg viewBox="0 0 420 200" role="img" aria-label="${cap}" style="width:100%;max-width:460px;height:auto;background:${TV.bg};border:var(--bw) solid var(--edge)">${inner}</svg>`;
FIG.tpcbull=()=>`<h4>Bullish TPC setup <span class="pill">figure</span></h4><p class="note" style="margin-top:0">Buy the pullback after bullish confirmation.</p>`+svgW(`<polyline points="10,170 60,140 90,150 140,100 175,115 230,60 262,78 290,70 320,45" fill="none" stroke="#d1d4dc" stroke-width="2.5"/><polyline points="320,45 360,25 405,12" fill="none" stroke="#d1d4dc" stroke-width="2.5" stroke-dasharray="6 5"/><polyline points="10,165 100,140 200,95 300,62 410,35" fill="none" stroke="${TV.e20}" stroke-width="2"/><polyline points="10,172 120,150 230,118 330,88 410,64" fill="none" stroke="${TV.e50}" stroke-width="2"/><circle cx="262" cy="78" r="5" fill="${TV.up}"/><text x="196" y="100" fill="#d1d4dc" font-size="10">pullback</text><text x="276" y="96" fill="${TV.up}" font-size="10">confirmation</text>`,'Bullish setup diagram')+`<p class="note">━ Price action ━ 20 EMA ━ 50 EMA. Illustrative market structure diagram, not actual GBP/USD data. Dashed movement is hypothetical continuation.</p>`;
FIG.tpcbear=()=>`<h4>Bearish TPC setup <span class="pill">figure</span></h4><p class="note" style="margin-top:0">Sell the rally after bearish confirmation.</p>`+svgW(`<polyline points="10,30 60,60 90,50 140,100 175,85 230,140 262,122 290,130 320,155" fill="none" stroke="#d1d4dc" stroke-width="2.5"/><polyline points="320,155 360,175 405,188" fill="none" stroke="#d1d4dc" stroke-width="2.5" stroke-dasharray="6 5"/><polyline points="10,35 100,60 200,105 300,138 410,165" fill="none" stroke="${TV.e20}" stroke-width="2"/><polyline points="10,28 120,50 230,82 330,112 410,136" fill="none" stroke="${TV.e50}" stroke-width="2"/><circle cx="262" cy="122" r="5" fill="${TV.dn}"/><text x="196" y="100" fill="#d1d4dc" font-size="10">rally</text><text x="276" y="112" fill="${TV.dn}" font-size="10">confirmation</text>`,'Bearish setup diagram')+`<p class="note">Illustrative diagram, not actual GBP/USD data. Dashed movement is hypothetical continuation.</p>`;
FIG.tpcsweep=()=>`<h4>Example of a liquidity sweep <span class="pill">figure</span></h4>`+svgW(`<line x1="20" y1="60" x2="400" y2="60" stroke="#787b86" stroke-dasharray="4 4"/><text x="24" y="52" fill="#787b86" font-size="10">equal highs: resting buy-side liquidity</text><polyline points="20,130 70,90 110,100 160,62 200,80 250,60 290,40 320,75 360,120 400,150" fill="none" stroke="#d1d4dc" stroke-width="2.5"/><circle cx="290" cy="40" r="5" fill="${TV.dn}"/><text x="236" y="30" fill="${TV.dn}" font-size="10">sweep above the highs</text>`,'Liquidity sweep diagram')+`<p class="note">Illustrative example. A sweep does not guarantee reversal or continuation.</p>`;

/* ---- the strategy page text (sections 1-7, 9, 11, 12 of the original document) ---- */
const TPC_SECTIONS=[
['intro','Your natural strategy',`
Based on our previous forex trading discussions going back to 2025, including our analysis on November 12 and November 19, 2026, your natural instinctive trading strategy is:

> Strategy: **Trend-Following Pullback Scalping with Price Action Confirmation.**

More specifically, your strategy combines market structure, trend continuation, liquidity awareness, dynamic support and resistance, and precision entries across multiple timeframes.

Your instinct is not necessarily to predict where the market will go next. It is to identify where the market is already going, wait for a temporary movement in the opposite direction, and enter when the original direction begins to reestablish itself.

You naturally gravitate toward:

- Buying dips in bullish markets.
- Selling rallies in bearish markets.
- Entering before the next continuation move rather than chasing an existing move.
- Using candlestick behavior to confirm buying or selling pressure.
- Taking relatively small, controlled profits.
- Trading intraday rather than holding positions for several days.
- Using indicators to support your observations rather than relying entirely on indicator signals.

I would name your personalized strategy **TPC: Trend, Pullback & Confirmation**.
`],
['s1','1. Your personal trading profile',`
| Component | Your strategy |
| --- | --- |
| Primary trading style | Structured intraday scalping |
| Secondary style | Intraday trend continuation |
| Preferred currency pair | GBP/USD |
| Primary approach | Trend-following pullbacks |
| Directional analysis | 1-hour chart |
| Primary execution | 15-minute chart |
| Precision execution | 5-minute chart |
| Advanced scalping | 1-minute chart |
| Primary indicators | 20 EMA and 50 EMA |
| Secondary indicators | RSI and MACD |
| Main decision factor | Market structure and price action |
| Preferred sessions | London and New York |
| Risk per trade | Previously discussed 0.5 to 1% maximum |
| Trade frequency | 1 to 2 quality setups per day |
| Target | Predetermined profit or next structural level |
| Preferred risk-to-reward | Ideally 1:2 or better |
| Strategy philosophy | Confirmation over prediction |

Your earlier exploration of 1-minute scalping used the 20 EMA and MACD more heavily. However, your later trading framework was more focused on market structure, pullbacks and confirmation than indicator crossovers alone.

> Warning: This is the strategy we previously identified, not a verified statistical trading edge. The purpose of your mastery platform should be to determine whether your instincts actually produce consistent results after spreads, slippage and other trading costs.
`],
['s2','2. How your strategy works visually',`
{{fig:tpcbull}}

{{fig:tpcbear}}

The most important distinction is that you are not buying simply because the price is falling or selling simply because the price is rising. You are looking for a temporary retracement within an established directional movement.
`],
['s3','3. The technical anatomy of your strategy',`
Your strategy overlaps with several established technical trading concepts. Mastering these individually will help you understand why you instinctively recognize certain opportunities.

| Trading concept | Relevance to your strategy |
| --- | --- |
| Trend following | Trading in the established market direction |
| Pullback trading | Entering during temporary retracements |
| Momentum scalping | Capturing short directional movements |
| Price action trading | Reading price behavior without excessive indicators |
| Multi-timeframe analysis | Establishing direction before executing |
| Dynamic support and resistance | Using moving averages as reference zones |
| Break and retest | Confirming previously broken structural levels |
| Liquidity analysis | Understanding areas where orders may accumulate |
| Supply and demand | Identifying potential buying and selling zones |
| Candlestick confirmation | Recognizing potential continuation and rejection |
| Confluence trading | Combining multiple independent setup conditions |
| Risk-based execution | Determining position size through invalidation and risk |

Your strategy has some overlap with Smart Money Concepts (SMC) and ICT trading methodologies, particularly liquidity and market structure. However, you are not inherently an ICT trader. Your core approach is simpler and should remain that way unless testing proves additional concepts improve your results.
`],
['s4','4. Your multi-timeframe trading system',`
| Timeframe | Role | What you do there |
| --- | --- | --- |
| 4H | Macro environment | Optional context: major trends, key levels and broader market direction. |
| 1H | Directional bias | Determine whether to look for buys, sells or no trades. |
| 15M | Setup identification | Identify pullbacks, support, resistance and continuation structure. |
| 5M | Entry confirmation | Identify rejection, momentum and minor structure breaks. |
| 1M | Advanced precision | Optional execution refinement after higher-timeframe confirmation. More susceptible to noise and trading costs. |

The 1-hour and 15-minute charts form the foundation of your original strategy. The remaining timeframes are proposed refinements.
`],
['s5','5. Everything you need to learn and master',`
## Module 1: Market structure

| Structure | Meaning |
| --- | --- |
| Bullish structure | Higher highs and higher lows |
| Bearish structure | Lower highs and lower lows |
| Consolidation | No clear directional structure |
| Trend invalidation | Potential transition or reversal |

Your curriculum should include:

- Higher highs, higher lows, lower highs and lower lows.
- Swing highs and swing lows.
- Internal and external market structure.
- Break of Structure (BOS).
- Change of Character (CHoCH).
- Market Structure Shift (MSS).
- Impulsive versus corrective movements.
- Strong versus weak trends.
- Trend exhaustion.
- Consolidation and ranging markets.
- Identifying false breaks.
- Distinguishing retracements from reversals.

## Module 2: Candlestick psychology

Candlestick patterns must be interpreted in their surrounding market context.

Study candle bodies, wick rejection, closing strength, momentum candles, engulfing patterns, pin bars, inside bars, outside bars, morning stars, evening stars, indecision candles, failed rejection and continuation candles.

You should learn to interpret the buying and selling behavior behind the candles, rather than merely memorizing their names.

## Module 3: Pullback mechanics

| Pullback | Meaning |
| --- | --- |
| Shallow pullback | Limited retracement within a strong trend. |
| Deep pullback | A larger retracement that may remain structurally valid. |
| Failed pullback | Price violates the structure supporting the original trend. |

Other topics include Fibonacci retracements, moving average pullbacks, horizontal level pullbacks, breakout retests, corrective channels, time-based corrections, double pullbacks, continuation failures and structural invalidation.

## Module 4: Your indicators

| Indicator | What you should master | Priority |
| --- | --- | --- |
| 20 EMA | Short-term momentum and pullback reference | Primary |
| 50 EMA | Broader trend and dynamic support/resistance | Primary |
| RSI | Momentum strength, divergence and exhaustion | Secondary |
| MACD | Momentum changes and continuation | Secondary |
| ATR | Volatility and stop-loss suitability | Proposed addition |
| Fibonacci | Retracement depth and potential confluence | Optional |
| 200 EMA | Broader directional context | Optional |
| ADX | Measuring trend strength | Optional |

The platform should teach you each indicator independently and then in combination. It should also train you to recognize when indicators are misleading, redundant or lagging.

## Module 5: Liquidity and market behavior

{{fig:tpcsweep}}

Learn buy-side and sell-side liquidity, equal highs and lows, liquidity sweeps, previous daily highs and lows, session highs and lows, false breakouts, stop-order clustering, fair value gaps, imbalances, order blocks, supply and demand, premium and discount zones, and displacement.

These should be taught as supplementary concepts, not mandatory conditions for your original strategy.

## Module 6: GBP/USD specialization

Instead of constantly changing currency pairs, your platform should help you develop specialist knowledge of GBP/USD.

| Subject | What to understand |
| --- | --- |
| London session | Volatility, opening movements and retracements |
| New York session | U.S. news and directional changes |
| London to New York overlap | Higher trading activity and potential volatility |
| Asian session | Overnight ranges and context |
| Federal Reserve | U.S. monetary policy |
| Bank of England | British monetary policy |
| CPI | Inflation expectations |
| NFP | U.S. employment releases |
| GDP | Economic growth |
| Interest rates | Currency demand and expectations |
| DXY | Broader U.S. dollar behavior |
| Spread | Cost of entering and exiting |
| Slippage | Difference between intended and actual execution |

The platform should display session times in Pacific Time and automatically adjust for daylight saving differences between the United States and the United Kingdom.

{{tool:tpcsessions}}
`],
['s6','6. Your precise trading rules',`
## Bullish entry model

{{tool:tpclong}}

## Bearish entry model

{{tool:tpcshort}}

## When you should not trade

Your platform should reward you for recognizing situations where a trade should be avoided. These include consolidation, conflicting timeframe structures, extended price movements, insufficient reward, unusually wide spreads, major news releases, revenge trading, premature entries, invalidated market structure and situations where you cannot clearly explain the setup.

> Rule: Choosing **no trade** should be considered a successful decision when appropriate.
`],
['s7','7. Risk management and position sizing',`
Previously, we discussed trading with units such as 500 or 1,000. The objective should be to calculate your units based on your risk tolerance and stop-loss distance rather than choosing a fixed number of units for every trade.

Here is an example of a calculator your platform should include.

{{tool:tpcsize}}

Your risk-management curriculum should also include leverage, margin, margin calls, free margin, equity versus balance, drawdown, compounding, expected value, losing streaks, maximum daily loss, maximum weekly loss, trailing stops, partial profits, breakeven management, spread-adjusted returns and risk of ruin.
`],
['s8','8. Practice: the chart recognition lab',`
The original plan called for a personalized trading academy, simulator, analytical laboratory and performance coaching system rather than a reading course. This is the working version of the chart recognition exercise: real candlestick charts with EMAs, hidden future candles, randomized scenarios (including ambiguous ones and realistic losing trades), and an explanation after every decision.

{{tool:tpcpractice}}

Where the rest of the proposed platform lives on this site:

| Proposed module | Where it is here |
| --- | --- |
| Learning Academy | TPC Mastery course (course 16) |
| Chart Recognition Lab | The trainer above |
| Market Replay Simulator | Chart Lab (synthetic bar-by-bar replay) |
| Strategy Builder | Workbench, with the TPC template below |
| Risk Management Lab | The calculator above and the Tools page |
| Trading Journal | Workbench: log each trade with notes |
| Performance Analytics | Workbench: statistics, confidence intervals, gates |
| AI Trading Coach | Not available. There is no AI model connected to this page and it will not pretend otherwise. The setup grader and checklists give rule-based feedback instead. |
| Mastery Examinations | The TPC Mastery course exam |

Quick links: [[TPC Mastery course|#course-16]] · [[Course exam|#exam-16]] · [[Chart Lab|#lab]] · [[Workbench|#bench]] · [[Tools|#tools]]

{{tool:tpcgrade}}

{{tool:tpcmk}}
`],
['s9','9. Your mastery progression',`
| Level | Specialization | Mastery objective |
| --- | --- | --- |
| 1 | Forex fundamentals | Understand currency mechanics |
| 2 | Candlestick analyst | Interpret candle psychology |
| 3 | Market structure analyst | Identify directional structure |
| 4 | Trend specialist | Recognize valid and invalid trends |
| 5 | Pullback specialist | Distinguish retracements from reversals |
| 6 | Confirmation specialist | Recognize valid entry triggers |
| 7 | Liquidity analyst | Understand sweeps and false breaks |
| 8 | Multi-timeframe analyst | Align directional bias and execution |
| 9 | Risk manager | Size and manage trades objectively |
| 10 | GBP/USD specialist | Understand pair-specific behavior |
| 11 | Strategy analyst | Backtest and measure performance |
| 12 | Execution specialist | Follow rules consistently |
| 13 | Trading psychologist | Manage impulsive decisions |
| 14 | TPC mastery | Demonstrate evidence-based competence |

Progression should be determined by practical performance, not simply by completing reading assignments.
`],
['s11','11. How you should measure whether you have perfected your strategy',`
Your goal should not be to achieve a 100% win rate or correctly predict every movement. Your goal should be to make consistent decisions that can be evaluated objectively.

For example, consider the theoretical relationship between win rate and reward-to-risk:

{{tool:tpcexp}}

This is why your platform must focus heavily on backtesting, execution quality and risk management.
`],
['s12','12. What makes your strategy uniquely yours',`
The most interesting aspect of your previous trading discussions is that you repeatedly gravitated toward identifying buying and selling opportunities within an existing market movement rather than attempting to forecast entire market reversals.

Your potential strength is **directional pattern recognition combined with entry timing**.

The areas I would specifically have the platform investigate are whether you:

- Recognize market structure accurately before entering.
- Distinguish temporary pullbacks from genuine reversals.
- Enter prematurely before confirmation.
- Perform better using 15-minute or 5-minute execution.
- Benefit from your indicators or simply use them to confirm an existing opinion.
- Perform better during London or New York.
- Take profits too early.
- Maintain consistent risk regardless of confidence.
- Can repeat the same process across different market environments.

These are questions the platform should answer through your performance, rather than assume are established strengths or weaknesses.

I recovered our previously documented strategy and preferences, but not the full original collection of trading chart screenshots and individual trade results. Therefore, the additional modules, setup grading system, proposed 100-trade milestone and advanced technical concepts are my recommended extensions to your original strategy.

Ultimately, I would want this to function as your **personal trading research laboratory**, where every instinct you have is translated into a defined rule, every rule is tested, every mistake is documented, and every improvement is supported by evidence.
`]
];

/* ---- views ---- */
function viewStrategies(){
  APP().innerHTML=`<div class="crumbs">STRATEGIES</div><h1>Strategies</h1><p class="lede muted" style="max-width:64ch">Each strategy gets its own page (rules, trainer, calculators) and its own course. They are your hypotheses to test, never promises of profit.</p>
  <div class="grid g2">${STRATEGIES.map(s=>`<a class="card course" href="#strategy-${s.id}" style="text-decoration:none;color:var(--ink)"><div class="row" style="justify-content:space-between"><span class="pill">Personal strategy</span><span class="pill">${s.pair}</span></div><h3>${esc(s.name)}</h3><p style="margin:0 0 6px"><b>${esc(s.tag)}</b></p><p class="muted" style="margin:0">${esc(s.blurb)}</p><div class="meta"><span>${esc(s.tf)}</span><span>Strategy page + course ${s.course}</span></div></a>`).join('')}
  <div class="card flat" style="border-style:dashed"><div class="eyebrow">Next</div><h3>More strategies go here</h3><p class="muted" style="margin:0">Every new strategy added to the site appears in this list with its own page and its own course, in the same format as TPC.</p></div></div>`}

function viewStrategy(id){
  const S=STRATEGIES.find(s=>s.id===id);if(!S)return viewStrategies();
  const c=courseById(S.course),nav=TPC_SECTIONS.map(s=>`<button class="chip" data-s="${s[0]}">${esc(s[1].replace(/^(\d+)\.\s*/,'$1 · '))}</button>`).join('');
  APP().innerHTML=`<div class="crumbs"><a href="#strategies">STRATEGIES</a> / TPC</div><div class="row"><span class="pill">Personal strategy</span><span class="pill">GBP/USD</span><span class="pill">Hypothesis, not a proven edge</span></div>
  <h1 style="margin-top:10px">Your natural forex trading strategy</h1><p class="lede" style="max-width:66ch"><b>TPC: Trend, Pullback &amp; Confirmation.</b> Trend. Pullback. Confirmation. Execution.</p>
  <div class="row" style="margin-bottom:10px"><a class="btn primary" href="#course-${S.course}">Take the TPC Mastery course →</a><a class="btn" href="#exam-${S.course}">Course exam</a><a class="btn ghost" href="#bench">Workbench</a></div>
  <div class="filters" id="stoc" role="group" aria-label="Jump to section">${nav}<button class="chip" data-s="prompt">10 · Master prompt</button></div>
  ${TPC_SECTIONS.map(s=>`<section id="tpcs-${s[0]}" class="card" style="margin:0 0 18px;scroll-margin-top:70px"><h2 style="margin-top:0">${esc(s[1])}</h2><div class="prose">${md(s[2]).replace(/\[\[([^|\]]+)\|(#[^\]]+)\]\]/g,'<a href="$2">$1</a>')}</div></section>`).join('')}
  <section id="tpcs-prompt" class="card" style="margin:0 0 18px;scroll-margin-top:70px"><h2 style="margin-top:0">10. Master prompt</h2><p class="muted" style="margin-top:0">The original build specification for the full TPC Trading Academy, kept here exactly as written so it can be reused.</p><div class="row"><button class="btn sm" id="cpp">Copy prompt</button></div><details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">Show the full prompt</summary><pre class="code" style="white-space:pre-wrap;max-height:520px;overflow:auto"><code>${esc(TPC_PROMPT)}</code></pre></details></section>
  <p class="note">Educational content only. Not financial advice, not a signal service. Trading leveraged products carries a high risk of loss. Everything on this page is a hypothesis to be tested with your own data and costs.</p>`;
  mountWidgets($('#app'));
  $$('#stoc .chip').forEach(b=>b.addEventListener('click',()=>{const t=document.getElementById('tpcs-'+b.dataset.s);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}));
  $('#cpp').addEventListener('click',e=>{try{navigator.clipboard.writeText(TPC_PROMPT);e.target.textContent='Copied'}catch(x){e.target.textContent='Select the text to copy'}});
}
