/* ================= PAPER TRADING + AUTOMATIC JOURNAL ================= */
const PT_SYMS={GBPUSD:{px:1.2700,vol:.00055,spr:.00008},EURUSD:{px:1.0850,vol:.00045,spr:.00006},AUDUSD:{px:0.6600,vol:.00040,spr:.00008}};
const PT_TAGS=['Trend pullback','Breakout','Range fade','Counter-trend','News / event','Instinct / no setup'];
const PT_EMO=['Calm','Confident','Bored','Fearful','Excited','Frustrated / revenge'];
const jusd=x=>(x<0?'−$':'+$')+fmt(Math.abs(x),0);
const PT={m:null,a:null,speed:1,sym:'GBPUSD',dirty:false,saved:0};

function ptNewReg(c,p){const t=['up','down','range','up','down'][Math.floor(Math.random()*5)];return {t,d:t==='up'?.32:t==='down'?-.32:0,vm:.7+Math.random()*.8,center:p,left:24+Math.floor(Math.random()*40)}}
function ptPx(st){return st.cur?st.cur.c:st.bars[st.bars.length-1].c}
function ptStep(st,s){const c=PT_SYMS[s];
  if(!st.cur){const p0=st.bars.length?st.bars[st.bars.length-1].c:c.px;st.cur={o:p0,h:p0,l:p0,c:p0};st.k=0}
  if(!st.reg)st.reg=ptNewReg(c,st.cur.c);
  const R=st.reg,dv=c.vol/Math.sqrt(8);let p=st.cur.c;
  p+=gauss(Math.random)*dv*R.vm+R.d*c.vol/8*R.vm-(R.t==='range'?(p-R.center)*.03:0);
  st.cur.c=p;st.cur.h=Math.max(st.cur.h,p);st.cur.l=Math.min(st.cur.l,p);st.k++;
  if(st.k>=8){st.bars.push(st.cur);if(st.bars.length>260)st.bars.shift();st.cur=null;R.left--;if(R.left<=0)st.reg=ptNewReg(c,p);return true}
  return false}
function ptSeed(s){const st={bars:[],cur:null,k:0,reg:null};for(let i=0;i<170*8;i++)ptStep(st,s);return st}
function ptInit(){if(PT.m)return;
  PT.a=store.get('ptacct',null)||{start:10000,bal:10000,open:[],closed:[],seq:0,gb:0};
  const m=store.get('ptmkt',null);PT.m={};Object.keys(PT_SYMS).forEach(s=>{PT.m[s]=(m&&m[s]&&m[s].bars&&m[s].bars.length>60)?m[s]:ptSeed(s)});
  window.addEventListener('pagehide',ptSave)}
function ptSave(){if(!PT.m)return;store.set('ptacct',PT.a);const o={};Object.keys(PT.m).forEach(s=>{const m=PT.m[s];o[s]={bars:m.bars.slice(-170),cur:m.cur,k:m.k,reg:m.reg}});store.set('ptmkt',o);PT.dirty=false;PT.saved=Date.now()}
const ptQuote=s=>{const m=ptPx(PT.m[s]),h=PT_SYMS[s].spr/2;return {mid:m,bid:m-h,ask:m+h}};
const ptFloat=p=>{const q=ptQuote(p.sym),px=p.dir>0?q.bid:q.ask;return (px-p.entry)*p.dir*p.lots*1e5};
function ptBars(s){const m=PT.m[s];return m.cur?m.bars.concat([m.cur]):m.bars.slice()}

/* context at the moment of entry (used by the journal) */
function ptCtx(s,dir,stopPips){const B=ptBars(s),cl=B.map(b=>b.c),e20=emaArr(cl,20),e50=emaArr(cl,50),i=B.length-1,a=atr(B,i)||1e-4,px=cl[i];
  const td=(e20[i]-e50[i])/a,trend=td>.5?'up':td<-.5?'down':'flat';
  const aligned=(dir>0&&trend==='up')||(dir<0&&trend==='down'),counter=(dir>0&&trend==='down')||(dir<0&&trend==='up');
  const dist=(px-e20[i])/a*dir;
  return {trend,aligned,counter,dist:+dist.toFixed(2),extended:dist>1.8,atEMA:Math.abs(px-e20[i])/a<=.8&&aligned,atrPips:+(a/1e-4).toFixed(1),stopAtr:+(stopPips*1e-4/a).toFixed(2)}}

function ptOpen(o){const A=PT.a,q=ptQuote(o.sym),d=o.dir,entry=d>0?q.ask:q.bid,sd=o.stopPips*1e-4;
  const p={id:++A.seq,sym:o.sym,dir:d,lots:o.lots,entry,sl:entry-d*sd,tp:entry+d*o.tpPips*1e-4,stopPips:o.stopPips,tpPips:o.tpPips,sd,
    riskUsd:o.lots*1e5*sd,riskPct:o.lots*1e5*sd/A.bal*100,rrPlan:o.tpPips/o.stopPips,tag:o.tag,emo:o.emo,why:o.why,openGb:A.gb,openTs:Date.now(),
    ctx:ptCtx(o.sym,d,o.stopPips),mfeR:0,maeR:0,mods:{tight:0,wide:0}};
  p.sl0=p.sl;p.tp0=p.tp;A.open.push(p);ptSave();return p}
function ptClose(p,px,reason){const A=PT.a,pnl=(px-p.entry)*p.dir*p.lots*1e5,r=pnl/p.riskUsd;
  A.open=A.open.filter(x=>x!==p);A.bal+=pnl;
  const t=Object.assign({},p,{exit:px,exitGb:A.gb,closeTs:Date.now(),pnl,r,reason,held:A.gb-p.openGb});A.closed.push(t);ptSave();PT.lastClosed=t;return t}

/* one price step for every symbol, then check stops and targets */
function ptSub(){const A=PT.a;let bar=false;
  Object.keys(PT_SYMS).forEach(s=>{if(ptStep(PT.m[s],s))bar=true});
  if(bar){A.gb++;PT.dirty=true}
  A.open.slice().forEach(p=>{const q=ptQuote(p.sym),d=p.dir,cx=d>0?q.bid:q.ask,fav=(cx-p.entry)*d/p.sd;
    p.mfeR=Math.max(p.mfeR,fav);p.maeR=Math.min(p.maeR,fav);
    const hitS=d>0?q.bid<=p.sl:q.ask>=p.sl,hitT=d>0?q.bid>=p.tp:q.ask<=p.tp;
    if(hitS)ptClose(p,p.sl,'stop');else if(hitT)ptClose(p,p.tp,'target')});
  return bar}

function viewPaper(){ptInit();const A=PT.a;let confirmReset=false,drag=null,geo=null,posKey='',poff=0;
  const sizeNow=()=>{const sym=$('#pt-sym').value,rp=parseFloat($('#pt-risk').value),sp=parseFloat($('#pt-stop').value),tp=parseFloat($('#pt-tp').value);
    const lots=Math.floor(A.bal*rp/100/(sp*10)*100)/100;return {sym,rp,sp,tp,lots}};
  APP().innerHTML=`<div class="crumbs">PAPER TRADING</div><h1>Paper trading</h1>
  <p class="muted" style="max-width:60ch">Trade $10,000 of pretend money. Every closed trade is analysed and saved in your <a href="#journal">journal</a>.</p>
  <p class="note">Simulated prices, not real. The market only moves while this page is open, and real trading has costs this does not.</p>
  <div class="ptstats"><div class="card"><div class="stat"><b id="pt-bal">—</b><span>Balance</span></div></div><div class="card"><div class="stat"><b id="pt-eq">—</b><span>Equity</span></div></div><div class="card"><div class="stat"><b id="pt-fl">—</b><span>Open P&amp;L</span></div></div><div class="card"><div class="stat"><b id="pt-n">—</b><span>Closed trades</span></div></div></div>
  <div class="row" style="margin:14px 0"><label>Pair<select id="pt-sym">${Object.keys(PT_SYMS).map(s=>`<option${s===PT.sym?' selected':''}>${s}</option>`).join('')}</select></label>
   <div class="row" id="pt-speed" role="group" aria-label="Speed">${[[0,'Pause'],[1,'1×'],[4,'4×'],[16,'16×']].map(x=>`<button class="btn sm" data-s="${x[0]}" aria-pressed="${PT.speed===x[0]}">${x[1]}</button>`).join('')}</div>
   <button class="btn sm ghost" id="pt-reset" style="margin-left:auto">Reset account</button></div>
  <div class="tvwrap" style="background:${TV.bg};border:var(--bw) solid var(--edge);color:${TV.ink}">
   <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;border-bottom:1px solid ${TV.axis};font:600 12px 'IBM Plex Mono',monospace"><span id="pt-title">SIMULATED</span><span id="pt-q"></span><span><i style="color:${TV.e20}">━</i> EMA 20 &nbsp;<i style="color:${TV.e50}">━</i> EMA 50</span></div>
   <canvas id="pt-cv" style="width:100%;height:380px;display:block;touch-action:none"></canvas><div style="padding:6px 12px;border-top:1px solid ${TV.axis}">${panBar()}</div></div>
  <p class="note">Tip: drag the red stop or green target line to move it, and drag the chart sideways to look back.</p>
  <div class="card" style="margin-top:14px"><h3 style="margin-top:0">Order ticket</h3>
   <div class="form"><label>Risk % of balance<input id="pt-risk" value="1" inputmode="decimal"></label><label>Stop (pips)<input id="pt-stop" value="15" inputmode="decimal"></label><label>Target (pips)<input id="pt-tp" value="30" inputmode="decimal"></label>
    </div>
   <details style="margin-top:12px"><summary style="cursor:pointer">Add notes for your journal (optional)</summary><div class="form" style="margin-top:10px"><label>Setup<select id="pt-tag">${PT_TAGS.map(x=>`<option>${x}</option>`).join('')}</select></label><label>How do you feel?<select id="pt-emo">${PT_EMO.map(x=>`<option>${x}</option>`).join('')}</select></label></div>
   <label style="display:block;margin-top:10px">Why this trade?<input id="pt-why" placeholder="e.g. pulled back to EMA 20 in an uptrend"></label></details>
   <p class="note" id="pt-calc" style="margin:10px 0"></p><div class="row"><button class="btn" id="pt-sell" style="background:var(--down);border-color:var(--down);color:#fff">SELL</button><button class="btn" id="pt-buy" style="background:var(--up);border-color:var(--up);color:#fff">BUY</button><span id="pt-msg" class="note" role="status"></span></div></div>
  <h3>Open positions</h3><div id="pt-pos"></div>
  <div id="pt-note"></div>
  <h3>Recent closed trades</h3><div id="pt-hist"></div>`;
  const cv=$('#pt-cv');
  const fixDefaults=()=>{const s=$('#pt-sym').value,B=ptBars(s),a=atr(B,B.length-1)/1e-4,st=Math.max(5,Math.round(a*1.5));$('#pt-stop').value=st;$('#pt-tp').value=st*2;calc()};
  const calc=()=>{const z=sizeNow(),ok=z.lots>=.01&&z.sp>=3&&z.tp>=3&&z.rp>0;
    $('#pt-calc').innerHTML=ok?`Size <b>${z.lots.toFixed(2)} lots</b> · risk about <b>$${fmt(z.lots*z.sp*10,0)}</b> (${fmt(z.lots*z.sp*10/A.bal*100,2)}%) · planned reward:risk <b>${fmt(z.tp/z.sp,1)} : 1</b> · pip value $10 per lot · ATR ${fmt(atr(ptBars(z.sym),ptBars(z.sym).length-1)/1e-4,1)} pips`:'Enter a risk %, and a stop and target of at least 3 pips. A stop is required.'};
  const histRows=()=>{const L=A.closed.slice(-5).reverse();$('#pt-hist').innerHTML=L.length?`<div class="tblwrap"><table><thead><tr><th>Pair</th><th>Side</th><th class="n">Result</th><th>Exit</th><th>Process</th></tr></thead><tbody>${L.map(t=>{const n=jnNote(t,jnPrev(t));return `<tr><td>${t.sym}</td><td>${t.dir>0?'Buy':'Sell'}</td><td class="n ${t.r>=0?'pos':'neg'}">${sgn(t.r,2)}R · ${jusd(t.pnl)}</td><td>${t.reason}</td><td>${n.grade} (${n.score})</td></tr>`}).join('')}</tbody></table></div>`:'<p class="note">No closed trades yet. Place a trade above.</p>'};
  const showNote=t=>{if(!t){$('#pt-note').innerHTML='';return}const n=jnNote(t,jnPrev(t));
    $('#pt-note').innerHTML=`<div class="card" style="border-left:5px solid ${t.r>=0?'var(--up)':'var(--down)'}"><div class="eyebrow">Auto journal note · ${t.sym} ${t.dir>0?'buy':'sell'} · ${sgn(t.r,2)}R</div><p style="margin:.2em 0"><b>Process grade ${n.grade}</b> (${n.score}/100). ${esc(n.verdict)}</p>${jnFlagHtml(n.flags.slice(0,4))}<p style="margin:.6em 0 0"><a href="#journal">Open the full journal →</a></p></div>`};
  const posTable=()=>{const key=A.open.map(p=>p.id).join(',');if(key===posKey)return;posKey=key;
    $('#pt-pos').innerHTML=A.open.length?`<div class="tblwrap"><table><thead><tr><th>Pair</th><th>Side</th><th class="n">Lots</th><th class="n">Entry</th><th class="n">Stop</th><th class="n">Target</th><th class="n">P&amp;L</th><th></th></tr></thead><tbody>${A.open.map(p=>`<tr><td>${p.sym}</td><td>${p.dir>0?'Buy':'Sell'}</td><td class="n">${p.lots.toFixed(2)}</td><td class="n mono">${p.entry.toFixed(5)}</td><td class="n mono" data-sl="${p.id}"></td><td class="n mono" data-tp="${p.id}"></td><td class="n" data-pl="${p.id}"></td><td><button class="btn sm" data-be="${p.id}">Stop to entry</button> <button class="btn sm" data-cl="${p.id}">Close</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="note">No open positions.</p>'};
  const paint=()=>{const s=$('#pt-sym').value;PT.sym=s;const B=ptBars(s),cl=B.map(b=>b.c),e20=emaArr(cl,20),e50=emaArr(cl,50);
    geo=drawTV(cv,{bars:B,n:B.length,win:100,off:poff,e20,e50});if(geo){const g=cv.getContext('2d');
      A.open.filter(p=>p.sym===s).forEach(p=>{[['entry',p.entry,'#b2b5be',1],['sl',p.sl,TV.dn,0],['tp',p.tp,TV.up,0]].forEach(l=>{const y=Math.max(geo.padT+8,Math.min(geo.h-geo.padB-8,geo.Y(l[1])));
        g.setLineDash(l[3]?[4,3]:[]);g.strokeStyle=l[2];g.lineWidth=1.5;g.beginPath();g.moveTo(0,y);g.lineTo(geo.w-geo.padR,y);g.stroke();g.setLineDash([]);
        g.fillStyle=l[2];g.fillRect(geo.w-geo.padR,y-9,geo.padR,18);g.fillStyle='#fff';g.font='11px IBM Plex Mono, monospace';g.fillText(l[1].toFixed(5),geo.w-geo.padR+4,y+4);
        g.font='600 11px Inter, sans-serif';g.fillStyle=l[2];g.fillText((l[0]==='entry'?(p.dir>0?'BUY ':'SELL ')+p.lots.toFixed(2):l[0]==='sl'?'STOP':'TARGET'),8,y-4)})})}
    const q=ptQuote(s);$('#pt-title').textContent=s+' · SIMULATED · 1 CANDLE = 8 TICKS';$('#pt-q').innerHTML=`BID <b>${q.bid.toFixed(5)}</b> &nbsp; ASK <b>${q.ask.toFixed(5)}</b> &nbsp; SPREAD ${(PT_SYMS[s].spr/1e-4).toFixed(1)}p`;
    let fl=0;A.open.forEach(p=>{const v=ptFloat(p);fl+=v;const e=$(`[data-pl="${p.id}"]`);if(e){e.textContent=`${jusd(v)} · ${sgn(v/p.riskUsd,2)}R`;e.className='n '+(v>=0?'pos':'neg')}
      const a=$(`[data-sl="${p.id}"]`);if(a)a.textContent=p.sl.toFixed(5);const b=$(`[data-tp="${p.id}"]`);if(b)b.textContent=p.tp.toFixed(5)});
    $('#pt-bal').textContent='$'+fmt(A.bal,0);$('#pt-eq').textContent='$'+fmt(A.bal+fl,0);const f=$('#pt-fl');f.textContent=jusd(fl);f.className=fl>=0?'pos':'neg';$('#pt-n').textContent=A.closed.length;
    const cp=A.open.length+':'+A.closed.length;if(paint.cp!==cp){paint.cp=cp;posTable();histRows();if(PT.lastClosed&&A.closed.length&&PT.lastClosed===A.closed[A.closed.length-1])showNote(PT.lastClosed)}};
  const tick=()=>{if(PT.speed){for(let i=0;i<PT.speed;i++){if(ptSub()&&poff>0)poff++}if(PT.dirty&&Date.now()-PT.saved>4000)ptSave()}paint()};
  /* events */
  $('#pt-sym').onchange=()=>{fixDefaults();paint()};
  $('#pt-speed').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;PT.speed=+b.dataset.s;$$('#pt-speed button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('#pt-reset').onclick=()=>{if(!confirmReset){confirmReset=true;$('#pt-reset').textContent='Click again to erase all paper trades';return}
    Object.assign(A,{start:10000,bal:10000,open:[],closed:[],seq:0,gb:0});PT.lastClosed=null;ptSave();viewPaper()};
  ['pt-risk','pt-stop','pt-tp','pt-sym'].forEach(i=>$('#'+i).addEventListener('input',calc));
  const place=d=>{const z=sizeNow(),msg=$('#pt-msg');msg.className='note';
    const bad=!(z.lots>=.01)?'Size rounds to zero. Lower the stop or raise the risk %.':z.rp>3?'Risk is capped at 3% per trade in this simulator. Real risk plans rarely go above 1 to 2%.':!(z.sp>=3&&z.tp>=3)?'Stop and target must each be at least 3 pips.':A.open.length>=5?'Close a position first. The limit is 5 open trades.':z.lots*1e5*ptQuote(z.sym).mid>(A.bal)*30?'That position is more than 30× your balance.':'';
    if(bad){msg.textContent=bad;msg.className='note neg';return}
    ptOpen({sym:z.sym,dir:d,lots:z.lots,stopPips:z.sp,tpPips:z.tp,tag:$('#pt-tag').value,emo:$('#pt-emo').value,why:$('#pt-why').value.trim()});$('#pt-why').value='';
    msg.textContent=(d>0?'Bought ':'Sold ')+z.lots.toFixed(2)+' '+z.sym+' with a stop and target set.';paint.cp=null;paint()};
  $('#pt-buy').onclick=()=>place(1);$('#pt-sell').onclick=()=>place(-1);
  $('#pt-pos').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.cl){const p=A.open.find(x=>x.id==b.dataset.cl);if(p){const q=ptQuote(p.sym);ptClose(p,p.dir>0?q.bid:q.ask,'manual');paint.cp=null;posKey='';paint()}}
    if(b.dataset.be){const p=A.open.find(x=>x.id==b.dataset.be);if(p){const q=ptQuote(p.sym),cx=p.dir>0?q.bid:q.ask;if((cx-p.entry)*p.dir>2e-4){p.sl=p.entry;p.mods.tight++;ptSave();paint()}else{$('#pt-msg').textContent='Price must be at least 2 pips in profit before the stop can move to entry.';$('#pt-msg').className='note neg'}}}});
  const hit=e=>{if(!geo)return null;const r=cv.getBoundingClientRect(),y=e.clientY-r.top;let best=null;A.open.filter(p=>p.sym===$('#pt-sym').value).forEach(p=>{[['sl',p.sl],['tp',p.tp]].forEach(l=>{const dy=Math.abs(y-geo.Y(l[1]));if(dy<9&&(!best||dy<best.dy))best={p,k:l[0],dy}})});return best};
  cv.addEventListener('pointerdown',e=>{const h=hit(e);if(h){drag={p:h.p,k:h.k,old:h.p[h.k]};cv.setPointerCapture(e.pointerId)}});
  cv.addEventListener('pointermove',e=>{if(drag&&geo){const r=cv.getBoundingClientRect(),y=e.clientY-r.top,px=geo.hi-(y-geo.padT)/(geo.h-geo.padT-geo.padB)*(geo.hi-geo.lo),p=drag.p,q=ptQuote(p.sym),cx=p.dir>0?q.bid:q.ask,m=2e-4;
      if(drag.k==='sl')p.sl=p.dir>0?Math.min(px,cx-m):Math.max(px,cx+m);else p.tp=p.dir>0?Math.max(px,cx+m):Math.min(px,cx-m);paint()}else cv.style.cursor=hit(e)?'ns-resize':'default'});
  const end=()=>{if(drag){const p=drag.p;if(drag.k==='sl'){const ne=Math.abs(p.entry-p.sl),oe=Math.abs(p.entry-drag.old);if(ne>oe+1e-5)p.mods.wide++;else if(ne<oe-1e-5)p.mods.tight++}ptSave()}drag=null};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  tvPan(cv,{get:()=>poff,set:v=>{poff=v;paint()},geo:()=>geo,skip:hit});panWire($('#app'),{get:()=>poff,set:v=>{poff=v;paint()},geo:()=>geo});
  onRedraw(paint);fixDefaults();posKey='x';paint.cp=null;paint();showNote(null);timers.push(setInterval(tick,250))}
