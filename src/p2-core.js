'use strict';
const COURSES=[];
let GLOSSARY=[];
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const mem={};
const store={
  get(k,d){try{const v=localStorage.getItem('fxbc:'+k);if(v!=null)return JSON.parse(v)}catch(e){}return (k in mem)?mem[k]:d},
  set(k,v){mem[k]=v;try{localStorage.setItem('fxbc:'+k,JSON.stringify(v))}catch(e){}}
};
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const fmt=(x,d=2)=>Number.isFinite(x)?x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'—';
const sgn=(x,d=2)=>Number.isFinite(x)?(x>0?'+':'')+fmt(x,d):'—';
let redraws=[],timers=[];
const onRedraw=f=>redraws.push(f);
const runRedraws=()=>redraws.forEach(f=>{try{f()}catch(e){}});
window.addEventListener('resize',()=>{clearTimeout(window.__rz);window.__rz=setTimeout(runRedraws,120)});
try{new MutationObserver(runRedraws).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',runRedraws)}catch(e){}

/* ---------- markup parser for lesson bodies ---------- */
function inline(s){
  return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,'$1<em>$2</em>').replace(/\^\^(.+?)\^\^/g,'<span class="mono">$1</span>')
    .replace(/\[\[(.+?)\|(#[\w-]+)\]\]/g,'<a href="$2">$1</a>');
}
function md(src){
  const L=src.trim().split('\n');const out=[];let i=0;
  while(i<L.length){
    const l=L[i].trim();let m;
    if(!l){i++;continue}
    if(m=l.match(/^\{\{(fig|tool):(\w+)\}\}$/)){out.push(`<div class="widget" data-mount="${m[2]}"></div>`);i++;continue}
    if(l==='<<<code'){const code=[];i++;while(i<L.length&&L[i].trim()!=='>>>'){code.push(L[i]);i++}i++;out.push('<pre class="code"><code>'+esc(code.join('\n'))+'</code></pre>');continue}
    if(l.startsWith('## ')){out.push(`<h3>${inline(l.slice(3))}</h3>`);i++;continue}
    if(l.startsWith('- ')){const it=[];while(i<L.length&&L[i].trim().startsWith('- ')){it.push(L[i].trim().slice(2));i++}out.push('<ul>'+it.map(x=>`<li>${inline(x)}</li>`).join('')+'</ul>');continue}
    if(/^\d+\.\s/.test(l)){const it=[];while(i<L.length&&/^\d+\.\s/.test(L[i].trim())){it.push(L[i].trim().replace(/^\d+\.\s/,''));i++}out.push('<ol>'+it.map(x=>`<li>${inline(x)}</li>`).join('')+'</ol>');continue}
    if(l.startsWith('> ')){const t=l.slice(2);const mm=t.match(/^(Rule|Warning|Example|Key idea|Try it|Formula|Case):\s*(.*)$/);
      out.push(mm?`<div class="call ${mm[1].split(' ')[0]}"><b class="lab">${mm[1]}</b>${inline(mm[2])}</div>`:`<div class="call">${inline(t)}</div>`);i++;continue}
    if(l.startsWith('|')){const rows=[];while(i<L.length&&L[i].trim().startsWith('|')){rows.push(L[i].trim());i++}
      const cells=r=>r.replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
      const body=rows.filter(r=>!/^\|[\s:\-|]+\|?$/.test(r)).map(cells);
      const h=body.shift();
      out.push('<div class="tblwrap"><table><thead><tr>'+h.map(c=>`<th>${inline(c)}</th>`).join('')+'</tr></thead><tbody>'+body.map(r=>'<tr>'+r.map(c=>`<td>${inline(c)}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>');continue}
    const p=[l];i++;while(i<L.length&&L[i].trim()&&!/^(##\s|- |\d+\.\s|> |\||\{\{|<<<code)/.test(L[i].trim())){p.push(L[i].trim());i++}
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('\n');
}

/* ---------- math helpers ---------- */
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){let u=0;while(!u)u=r();const v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y}
const Ncdf=x=>0.5*(1+erf(x/Math.SQRT2));
const Npdf=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
function invN(p){// upper-tail helper: returns z with N(z)=p, p in (0,1)
  const q=p<0.5?p:1-p;const t=Math.sqrt(-2*Math.log(q));
  const x=t-(2.515517+0.802853*t+0.010328*t*t)/(1+1.432788*t+0.189269*t*t+0.001308*t*t*t);
  return p<0.5?-x:x;
}
const TC=[[1,12.71],[2,4.30],[3,3.18],[4,2.78],[5,2.57],[6,2.45],[7,2.36],[8,2.31],[9,2.26],[10,2.23],[15,2.13],[20,2.09],[25,2.06],[30,2.04],[40,2.02],[60,2.00],[120,1.98]];
function tcrit(df){let v=1.96;if(df<1)return NaN;for(const [d,t] of TC){if(df>=d)v=t;else break}if(df>=120)v=1.96;return v}
const pct=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.max(0,Math.floor(p*(s.length-1))))]};

function analyzeR(r,tpy){
  const n=r.length;if(n<2)return null;
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const mean=sum(r)/n;const sd=Math.sqrt(sum(r.map(x=>(x-mean)**2))/(n-1));const se=sd/Math.sqrt(n);const t=se>0?mean/se:0;const tc=tcrit(n-1);
  const wins=r.filter(x=>x>0),los=r.filter(x=>x<0);const gp=sum(wins),gl=-sum(los);
  let cum=0,peak=0,mdd=0,streak=0,ms=0;const curve=[0];
  for(const x of r){cum+=x;curve.push(cum);peak=Math.max(peak,cum);mdd=Math.max(mdd,peak-cum);if(x<0){streak++;ms=Math.max(ms,streak)}else streak=0}
  const B=1500;let pos=0;const dds=[];const rr=rng(12345);
  for(let b=0;b<B;b++){let m=0,c=0,pk=0,dd=0;for(let i=0;i<n;i++){const x=r[Math.floor(rr()*n)];m+=x;c+=x;pk=Math.max(pk,c);dd=Math.max(dd,pk-c)}if(m/n>0)pos++;dds.push(dd)}
  const sorted=[...r].sort((a,b)=>b-a);const k=Math.max(1,Math.ceil(n*0.05));const trimmed=sum(sorted.slice(k))/(n-k);
  return {n,mean,sd,se,t,tc,lo:mean-tc*se,hi:mean+tc*se,win:wins.length/n,avgW:wins.length?gp/wins.length:0,avgL:los.length?gl/los.length:0,
    pf:gl>0?gp/gl:Infinity,total:sum(r),mdd,ms,pBoot:pos/B,ddMed:pct(dds,.5),dd95:pct(dds,.95),trim:trimmed,curve,
    sharpe:sd>0?mean/sd*Math.sqrt(tpy||100):NaN};
}
function parseR(txt){return txt.split(/[\s,;]+/).map(x=>parseFloat(x)).filter(x=>Number.isFinite(x))}

/* ---------- candle generator & drawing ---------- */
function genSeries(n,seed,start=1.1,sig=0.0007){
  const r=rng(seed);let price=start,reg=0,anchor=start;const c=[];
  for(let i=0;i<n;i++){
    if(r()<0.04){reg=[-1,0,1][Math.floor(r()*3)];anchor=price}
    const vol=sig*(0.7+0.6*r());
    const ret=reg*sig*0.16+(reg===0?(anchor-price)*0.07:0)+gauss(r)*vol;
    const o=price,cl=o+ret;
    c.push({o,c:cl,h:Math.max(o,cl)+Math.abs(gauss(r))*vol*0.45,l:Math.min(o,cl)-Math.abs(gauss(r))*vol*0.45});price=cl;
  }
  return c;
}
function atr(c,i,n=14){let s=0,k=0;for(let j=Math.max(1,i-n+1);j<=i;j++){s+=Math.max(c[j].h-c[j].l,Math.abs(c[j].h-c[j-1].c),Math.abs(c[j].l-c[j-1].c));k++}return s/Math.max(1,k)}
function drawCandles(cv,bars,opt={}){
  const dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  const up=cssv('--up'),dn=cssv('--down'),grid=cssv('--grid'),mut=cssv('--muted'),ink=cssv('--ink');
  const padR=opt.axis===false?8:60,padT=12,padB=12,slots=opt.slots||bars.length;
  let lo=Math.min(...bars.map(b=>b.l)),hi=Math.max(...bars.map(b=>b.h));
  (opt.lines||[]).forEach(L=>{lo=Math.min(lo,L.p);hi=Math.max(hi,L.p)});
  const MAS=opt.ma||[];
  const sp=(hi-lo)||1e-4;lo-=sp*.06;hi+=sp*.06;
  const Y=p=>padT+(hi-p)/(hi-lo)*(h-padT-padB),cw=(w-padR-8)/slots,X=i=>8+(i+.5)*cw;
  g.lineWidth=1;g.font='11px IBM Plex Mono, monospace';g.fillStyle=mut;g.strokeStyle=cssv('--line');
  if(opt.axis!==false){for(let k=0;k<=4;k++){const p=lo+(hi-lo)*k/4,y=Y(p);g.globalAlpha=.5;g.beginPath();g.moveTo(0,y);g.lineTo(w-padR,y);g.stroke();g.globalAlpha=1;g.fillText(p.toFixed(opt.dec||4),w-padR+4,y+4)}}
  MAS.forEach(m=>{g.strokeStyle=m.color;g.lineWidth=1.6;g.beginPath();let st=false;m.v.forEach((v,i)=>{if(v==null)return;if(st)g.lineTo(X(i),Y(v));else g.moveTo(X(i),Y(v));st=true});g.stroke();g.lineWidth=1});
  bars.forEach((b,i)=>{const x=X(i),col=b.c>=b.o?up:dn;g.strokeStyle=col;g.fillStyle=col;g.beginPath();g.moveTo(x,Y(b.h));g.lineTo(x,Y(b.l));g.stroke();
    const y1=Y(Math.max(b.o,b.c)),y2=Y(Math.min(b.o,b.c));g.fillRect(x-cw*.34,y1,cw*.68,Math.max(1,y2-y1))});
  (opt.lines||[]).forEach(L=>{g.strokeStyle=L.color;g.setLineDash(L.dash?[5,4]:[]);g.lineWidth=1.5;g.beginPath();g.moveTo(0,Y(L.p));g.lineTo(w-padR,Y(L.p));g.stroke();g.setLineDash([]);
    g.fillStyle=L.color;g.fillText(L.label,6,Y(L.p)-4)});
  if(opt.vline!=null){g.strokeStyle=ink;g.globalAlpha=.4;g.setLineDash([2,3]);const x=X(opt.vline)+cw/2;g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();g.setLineDash([]);g.globalAlpha=1}
}

/* ---------- figures (SVG) ---------- */
const FIG={
candle(){return `<h4>Anatomy of a candle <span class="pill">figure</span></h4><svg class="fig" viewBox="0 0 520 230" role="img" aria-label="Bullish and bearish candlestick anatomy">
<rect x="116" y="76" width="36" height="86" fill="var(--up)"/><rect x="133" y="30" width="2" height="46" fill="var(--up)"/><rect x="133" y="162" width="2" height="38" fill="var(--up)"/>
<text x="60" y="34">High</text><text x="150" y="82" dx="8">Close</text><text x="150" y="168" dx="8">Open</text><text x="76" y="210">Low</text><text x="62" y="124">Body</text><text x="60" y="224" style="font-weight:600">Bullish: close &gt; open</text>
<rect x="336" y="76" width="36" height="86" fill="var(--down)"/><rect x="353" y="30" width="2" height="46" fill="var(--down)"/><rect x="353" y="162" width="2" height="38" fill="var(--down)"/>
<text x="380" y="82">Open</text><text x="380" y="168">Close</text><text x="380" y="46">Upper wick</text><text x="380" y="196">Lower wick</text><text x="300" y="224" style="font-weight:600">Bearish: close &lt; open</text></svg>`},
trend(){return `<h4>Market structure <span class="pill">figure</span></h4><svg class="fig" viewBox="0 0 560 220" role="img" aria-label="Uptrend with higher highs and higher lows">
<polyline fill="none" stroke="var(--ink)" stroke-width="2" points="20,190 80,130 120,155 190,85 230,112 320,45 360,78 450,20"/>
<g fill="var(--up)"><circle cx="80" cy="130" r="4"/><circle cx="190" cy="85" r="4"/><circle cx="320" cy="45" r="4"/><circle cx="450" cy="20" r="4"/></g>
<g fill="var(--down)"><circle cx="120" cy="155" r="4"/><circle cx="230" cy="112" r="4"/><circle cx="360" cy="78" r="4"/></g>
<text x="64" y="120">H</text><text x="174" y="75">HH</text><text x="304" y="35">HH</text><text x="436" y="14">HH</text><text x="108" y="176">L</text><text x="214" y="132">HL</text><text x="344" y="98">HL</text>
<text x="20" y="212">Uptrend = sequence of higher highs (HH) and higher lows (HL). A close below the last HL is the first structural warning.</text></svg>`},
sr(){return `<h4>Support and resistance zones <span class="pill">figure</span></h4><svg class="fig" viewBox="0 0 560 230" role="img" aria-label="Price oscillating between a support zone and a resistance zone">
<rect x="0" y="40" width="560" height="26" fill="var(--down)" opacity=".16"/><rect x="0" y="160" width="560" height="26" fill="var(--up)" opacity=".16"/>
<polyline fill="none" stroke="var(--ink)" stroke-width="2" points="10,120 50,178 95,96 135,52 175,118 215,176 258,88 298,50 340,110 380,172 420,92 460,56 520,150"/>
<text x="10" y="34">Resistance zone (sellers defend, multiple rejections)</text><text x="10" y="204">Support zone (buyers defend, multiple bounces)</text><text x="10" y="224">Zones have thickness: treat them as areas, not single prices.</text></svg>`},
sessions(){
  const now=new Date(),u=now.getUTCHours()+now.getUTCMinutes()/60,W=640,x=h=>40+h/24*(W-60);
  const S=[['Sydney',[[21,24],[0,6]],'var(--muted)'],['Tokyo',[[0,9]],'var(--warn)'],['London',[[7,16]],'var(--up)'],['New York',[[12,21]],'var(--down)']];
  let s=`<h4>Trading sessions, UTC <span class="pill">live marker</span></h4><svg class="fig" style="max-width:720px" viewBox="0 0 ${W} 190" role="img" aria-label="Forex sessions on a 24 hour UTC axis">`;
  S.forEach((r,i)=>{const y=14+i*34;s+=`<text x="0" y="${y+16}" style="font-size:10px">${r[0].slice(0,3).toUpperCase()}</text>`;r[1].forEach(a=>{s+=`<rect x="${x(a[0])}" y="${y}" width="${x(a[1])-x(a[0])}" height="24" fill="${r[2]}" opacity=".75"/>`})});
  s+=`<rect x="${x(12)}" y="8" width="${x(16)-x(12)}" height="140" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>`;
  for(let h=0;h<=24;h+=3)s+=`<text x="${x(h)-6}" y="166" style="font-size:10px">${String(h%24).padStart(2,'0')}</text>`;
  s+=`<line x1="${x(u)}" x2="${x(u)}" y1="4" y2="150" stroke="var(--ink)" stroke-width="2"/><text x="${Math.min(x(u)+4,W-80)}" y="182">now ${String(now.getUTCHours()).padStart(2,'0')}:${String(now.getUTCMinutes()).padStart(2,'0')} UTC</text></svg><p class="note">Approximate winter hours. Shift London and New York by an hour around daylight-saving changes (they change on different dates). The dashed box is the London/New York overlap, usually the deepest liquidity and tightest spreads.</p>`;
  return s;},
drawdown(){let s=`<h4>The recovery curve <span class="pill">figure</span></h4><p class="note">Gain required to get back to breakeven after a loss: <span class="mono">loss / (1 − loss)</span></p>`;
  [10,20,30,40,50,60,70,80,90].forEach(d=>{const g=d/(100-d)*100;s+=`<div style="display:grid;grid-template-columns:70px 1fr 90px;gap:8px;align-items:center;margin:3px 0;font-family:var(--f-mono);font-size:.82rem"><span>−${d}%</span><div class="hbar"><i style="width:${Math.min(100,g/10)}%"></i></div><span class="n">+${fmt(g,1)}%</span></div>`});
  return s+`<p class="note">Bars are capped at +1,000%. At −90% you need +900%.</p>`}
};

/* ---------- tool widgets ---------- */
let uidc=0;
function kit(el){const p='w'+(++uidc)+'_';
  const q=k=>el.querySelector(`[data-k="${k}"]`);
  return {q,v:k=>parseFloat(q(k).value),s:k=>q(k).value,
    F:(k,l,v,x='')=>`<label for="${p+k}">${l}<input id="${p+k}" data-k="${k}" value="${v}" ${x.includes('inputmode')?'':'inputmode="decimal"'} ${x}></label>`,
    S:(k,l,o,v)=>`<label for="${p+k}">${l}<select id="${p+k}" data-k="${k}">${o.map(x=>`<option${x==v?' selected':''}>${x}</option>`).join('')}</select></label>`,
    O:(k,l)=>`<div><small>${l}</small><b data-o="${k}">—</b></div>`,
    set:(k,t,cls)=>{const e=el.querySelector(`[data-o="${k}"]`);if(e){e.textContent=t;e.className=cls||''}},
    bind:f=>{el.addEventListener('input',f);el.addEventListener('change',f);f()}};}

const PAIRS={EURUSD:{pip:1e-4,px:1.0850,t:'q'},GBPUSD:{pip:1e-4,px:1.2700,t:'q'},AUDUSD:{pip:1e-4,px:0.6600,t:'q'},NZDUSD:{pip:1e-4,px:0.6000,t:'q'},
USDJPY:{pip:.01,px:150,t:'b'},USDCHF:{pip:1e-4,px:0.8800,t:'b'},USDCAD:{pip:1e-4,px:1.4000,t:'b'},
EURJPY:{pip:.01,px:162,t:'x',h:{l:'USDJPY rate',d:150,m:'d'}},GBPJPY:{pip:.01,px:190,t:'x',h:{l:'USDJPY rate',d:150,m:'d'}},EURGBP:{pip:1e-4,px:0.8550,t:'x',h:{l:'GBPUSD rate',d:1.27,m:'m'}}};
const decOf=p=>p<.001?5:3;
function pipValue(P,entry,helper){return P.t==='q'?100000*P.pip:P.t==='b'?100000*P.pip/entry:(P.h.m==='m'?100000*P.pip*helper:100000*P.pip/helper)}

const TOOLS={
possize(el){const K=kit(el);
  el.innerHTML=`<h4>Position size calculator <span class="pill">tool</span></h4><div class="form">${K.F('acct','Account (USD)',10000)}${K.F('risk','Risk per trade %',1)}${K.S('pair','Pair',Object.keys(PAIRS),'EURUSD')}${K.F('entry','Entry price','1.08500')}${K.F('stop','Stop price','1.08250')}<span data-k="hw">${K.F('help','Helper rate',1)}</span>${K.F('spread','Spread (pips)',1.0)}${K.F('lev','Leverage (x)',30)}</div>
  <div class="out">${K.O('sp','Stop distance')}${K.O('rk','Risk (USD)')}${K.O('pv','Pip value / std lot')}${K.O('lots','Position (std lots)')}${K.O('units','Units')}${K.O('sc','Spread cost')}${K.O('mg','Margin needed')}${K.O('chk','Actual risk after rounding')}</div><p class="note">Account currency is USD. Prices are illustrative defaults: enter live prices from your platform. Lots round down to 0.01.</p>`;
  const reset=()=>{const P=PAIRS[K.s('pair')],d=decOf(P.pip);K.q('entry').value=P.px.toFixed(d);K.q('stop').value=(P.px-25*P.pip).toFixed(d);
    el.querySelector('[data-k="hw"]').style.display=P.h?'':'none';if(P.h){K.q('help').value=P.h.d;K.q('help').parentElement.firstChild.nodeValue=P.h.l}calc()};
  function calc(){const P=PAIRS[K.s('pair')],acct=K.v('acct'),rk=K.v('risk'),en=K.v('entry'),st=K.v('stop'),hp=P.h?K.v('help'):1,sp=K.v('spread'),lev=K.v('lev');
    if(![acct,rk,en,st,sp].every(x=>x>=0)||!(en>0)||!(st>0)||en===st){['sp','rk','pv','lots','units','sc','mg','chk'].forEach(k=>K.set(k,'—'));return}
    const pips=Math.abs(en-st)/P.pip,risk=acct*rk/100,pv=pipValue(P,en,hp),lots=Math.floor(risk/(pips*pv)*100)/100,units=lots*100000;
    K.set('sp',fmt(pips,1)+' pips');K.set('rk','$'+fmt(risk));K.set('pv','$'+fmt(pv));K.set('lots',fmt(lots,2));K.set('units',fmt(units,0));
    K.set('sc','$'+fmt(lots*pv*sp)+' ('+fmt(sp/pips*100,1)+'% of risk)');
    const mg=P.t==='q'?units*en/lev:P.t==='b'?units/lev:NaN;K.set('mg',Number.isFinite(mg)?'$'+fmt(mg):'n/a for crosses');
    const ar=lots*pips*pv;K.set('chk','$'+fmt(ar)+' ('+fmt(ar/acct*100,2)+'%)')}
  el.querySelector('[data-k="pair"]').addEventListener('change',reset);reset();K.bind(calc)},

expect(el){const K=kit(el);
  el.innerHTML=`<h4>Expectancy, breakeven and Kelly <span class="pill">tool</span></h4><div class="form">${K.F('p','Win rate %',40)}${K.F('w','Average win (R)',2.5)}${K.F('l','Average loss (R)',1)}${K.F('c','Cost per trade (R)',0.05)}</div>
  <div class="out">${K.O('ex','Expectancy / trade')}${K.O('be','Breakeven win rate')}${K.O('pay','Payoff ratio')}${K.O('k','Full Kelly (risk fraction)')}${K.O('hk','Half Kelly')}${K.O('h100','Expected R per 100 trades')}</div><p class="note" data-o="msg"></p>`;
  K.bind(()=>{const p=K.v('p')/100,w=K.v('w'),l=K.v('l'),c=K.v('c')||0;if(!(p>=0&&p<=1&&w>0&&l>0)){return}
    const ex=p*w-(1-p)*l-c,be=(l+c)/(w+l),b=w/l,k=Math.max(0,p-(1-p)/b);
    K.set('ex',sgn(ex,3)+' R',ex>0?'pos':'neg');K.set('be',fmt(be*100,1)+'%');K.set('pay',fmt(b,2)+' : 1');K.set('k',fmt(k*100,1)+'% of equity');K.set('hk',fmt(k*50,1)+'%');K.set('h100',sgn(ex*100,1)+' R',ex>0?'pos':'neg');
    el.querySelector('[data-o="msg"]').textContent=ex>0?`Positive expectancy of ${fmt(ex,3)}R per trade, assuming these inputs are true out of sample. Kelly assumes you know them exactly; real estimates carry error, so use a fraction of it or less.`:'Negative expectancy: this system loses money on average after costs. Sizing cannot fix that.'})},

mc(el){const K=kit(el);
  el.innerHTML=`<h4>Monte Carlo equity simulator <span class="pill">tool</span></h4><div class="form">${K.F('p','Win rate %',45)}${K.F('rr','Reward : risk',2)}${K.F('r','Risk per trade %',1)}${K.F('n','Trades',200)}</div><div class="row" style="margin:10px 0"><button class="btn sm primary" data-k="go">Run 1,000 simulations</button><span class="note">Start equity = 100. Risk is a fixed % of current equity. Costs not included: lower the win rate to model them.</span></div><canvas class="plot" data-k="cv" aria-label="Equity curves"></canvas>
  <div class="out">${K.O('med','Median final')}${K.O('rng','5th to 95th pct')}${K.O('loss','Finish below start')}${K.O('dd','Median max drawdown')}${K.O('dd95','95th pct max drawdown')}${K.O('d30','P(drawdown ≥ 30%)')}${K.O('ls','Median longest loss streak')}</div>`;
  let last=null;
  function run(){const p=K.v('p')/100,rr=K.v('rr'),r=K.v('r')/100,n=Math.min(1000,Math.max(10,Math.round(K.v('n'))));if(!(p>=0&&p<=1&&rr>0&&r>0&&r<1))return;
    const runs=1000,fin=[],dds=[],ls=[],curves=[];
    for(let k=0;k<runs;k++){let e=100,pk=100,dd=0,st=0,ms=0;const c=k<40?[100]:null;
      for(let i=0;i<n;i++){if(Math.random()<p){e*=1+r*rr;st=0}else{e*=1-r;st++;ms=Math.max(ms,st)}pk=Math.max(pk,e);dd=Math.max(dd,1-e/pk);if(c)c.push(e)}
      fin.push(e);dds.push(dd);ls.push(ms);if(c)curves.push(c)}
    last={curves,fin,n};
    K.set('med',fmt(pct(fin,.5),1));K.set('rng',fmt(pct(fin,.05),1)+' to '+fmt(pct(fin,.95),1));K.set('loss',fmt(fin.filter(x=>x<100).length/runs*100,1)+'%');
    K.set('dd',fmt(pct(dds,.5)*100,1)+'%');K.set('dd95',fmt(pct(dds,.95)*100,1)+'%');K.set('d30',fmt(dds.filter(x=>x>=.3).length/runs*100,1)+'%');K.set('ls',fmt(pct(ls,.5),0));draw()}
  function draw(){if(!last)return;const cv=K.q('cv'),dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    const all=last.curves.flat(),lo=Math.log(Math.max(5,Math.min(...all))),hi=Math.log(Math.max(...all)*1.05),X=i=>40+i/last.n*(w-50),Y=v=>10+(hi-Math.log(Math.max(5,v)))/(hi-lo)*(h-24);
    g.font='10px IBM Plex Mono, monospace';g.fillStyle=cssv('--muted');g.strokeStyle=cssv('--line');
    [10,25,50,100,200,400,800,1600,3200].forEach(t=>{if(Math.log(t)>lo&&Math.log(t)<hi){g.beginPath();g.moveTo(40,Y(t));g.lineTo(w-8,Y(t));g.stroke();g.fillText(t,4,Y(t)+3)}});
    g.strokeStyle=cssv('--ink');g.lineWidth=1.5;g.beginPath();g.moveTo(40,Y(100));g.lineTo(w-8,Y(100));g.setLineDash([4,3]);g.stroke();g.setLineDash([]);
    last.curves.forEach(c=>{g.strokeStyle=c[c.length-1]>=100?cssv('--up'):cssv('--down');g.globalAlpha=.35;g.lineWidth=1;g.beginPath();c.forEach((v,i)=>i?g.lineTo(X(i),Y(v)):g.moveTo(X(i),Y(v)));g.stroke()});g.globalAlpha=1}
  K.q('go').addEventListener('click',run);onRedraw(draw);run()},

portfolio(el){const K=kit(el);
  el.innerHTML=`<h4>Correlated risk calculator <span class="pill">tool</span></h4><div class="form">${K.F('r1','Position 1 risk %',1)}${K.F('r2','Position 2 risk %',1)}${K.F('r3','Position 3 risk %',1)}${K.F('c12','Correlation 1-2',0.85)}${K.F('c13','Correlation 1-3',0.6)}${K.F('c23','Correlation 2-3',0.5)}</div>
  <div class="out">${K.O('sum','Sum of risks (all stopped)')}${K.O('vol','Correlation-adjusted risk')}${K.O('neff','Effective independent bets')}</div><p class="note">Correlation here means the correlation of the <em>trade outcomes</em> (sign matters: long EURUSD and short USDCHF are positively correlated trades). Adjusted risk is the standard deviation of combined P&amp;L in risk units. Three “different” trades with ρ≈0.8 are close to one big trade.</p>`;
  K.bind(()=>{const r=[K.v('r1'),K.v('r2'),K.v('r3')],c=[[1,K.v('c12'),K.v('c13')],[K.v('c12'),1,K.v('c23')],[K.v('c13'),K.v('c23'),1]];if(r.some(x=>!(x>=0))||c.flat().some(x=>!(x>=-1&&x<=1)))return;
    let v=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)v+=r[i]*r[j]*c[i][j];const s=r[0]+r[1]+r[2],sd=Math.sqrt(Math.max(v,0));
    K.set('sum',fmt(s)+'%');K.set('vol',fmt(sd)+'%');K.set('neff',v>0?fmt(s*s/v,2):'—')})},

fwd(el){const K=kit(el);
  el.innerHTML=`<h4>Forward points and carry (covered interest parity) <span class="pill">tool</span></h4><div class="form">${K.F('s','Spot',1.0850)}${K.F('rb','Base ccy rate % (e.g. EUR)',2.0)}${K.F('rq','Quote ccy rate % (e.g. USD)',4.5)}${K.F('d','Days to value',90)}${K.S('pip','Pip size',['0.0001','0.01'],'0.0001')}</div>
  <div class="out">${K.O('f','Forward outright')}${K.O('pts','Forward points (pips)')}${K.O('carry','Annual carry, long base')}${K.O('day','Daily swap, pips (approx.)')}</div><p class="note">F = S × (1 + r<sub>quote</sub>·d/360) / (1 + r<sub>base</sub>·d/360). Money-market day count is 360 for most currencies (365 for GBP and a few others). When the quote currency has the higher rate, the base trades at a forward <em>premium</em>. A long position in the high-yielding currency earns carry; the forward is the market's price for that carry, so holding spot only wins if spot moves less than the forward implies. Retail swaps add broker markup.</p>`;
  K.bind(()=>{const s=K.v('s'),rb=K.v('rb')/100,rq=K.v('rq')/100,d=K.v('d'),pip=parseFloat(K.s('pip'));if(!(s>0&&d>0))return;
    const f=s*(1+rq*d/360)/(1+rb*d/360),pts=(f-s)/pip;K.set('f',f.toFixed(pip<.001?5:3));K.set('pts',sgn(pts,1));K.set('carry',sgn((rb-rq)*100,2)+'%/yr',rb>rq?'pos':'neg');K.set('day',sgn(pts/d,2))})},

gk(el){const K=kit(el);
  el.innerHTML=`<h4>FX option pricer, Garman-Kohlhagen <span class="pill">tool</span></h4><div class="form">${K.F('S','Spot',1.0850)}${K.F('K','Strike',1.0850)}${K.F('T','Days to expiry',30)}${K.F('vol','Implied vol %',8)}${K.F('rd','Quote ccy rate % (rd)',4.5)}${K.F('rf','Base ccy rate % (rf)',2.0)}${K.S('type','Option on base currency',['Call','Put'],'Call')}</div>
  <div class="out">${K.O('px','Premium (quote ccy per 1 base)')}${K.O('pips','Premium, pips')}${K.O('pctS','Premium, % of spot')}${K.O('delta','Delta')}${K.O('gamma','Gamma (per 1.00 spot)')}${K.O('vega','Vega (per 1 vol pt)')}${K.O('theta','Theta (per day)')}</div><canvas class="plot" data-k="cv" aria-label="Option value versus spot"></canvas><p class="note">A EUR/USD call is simultaneously a EUR call and a USD put. Curves: today's value (solid) and expiry payoff (dashed) as spot moves ±4%. Notice how value lies above intrinsic value everywhere: that gap is time value, and it decays fastest near the money.</p>`;
  function price(S,Kk,T,sg,rd,rf,call){const s=sg*Math.sqrt(T),d1=(Math.log(S/Kk)+(rd-rf+sg*sg/2)*T)/s,d2=d1-s;
    const px=call?S*Math.exp(-rf*T)*Ncdf(d1)-Kk*Math.exp(-rd*T)*Ncdf(d2):Kk*Math.exp(-rd*T)*Ncdf(-d2)-S*Math.exp(-rf*T)*Ncdf(-d1);return {px,d1,d2,s}}
  let cur=null;
  function calc(){const S=K.v('S'),Kk=K.v('K'),Td=K.v('T'),sg=K.v('vol')/100,rd=K.v('rd')/100,rf=K.v('rf')/100,call=K.s('type')==='Call';if(!(S>0&&Kk>0&&Td>0&&sg>0))return;
    const T=Td/365,o=price(S,Kk,T,sg,rd,rf,call),{d1,d2}=o,ef=Math.exp(-rf*T),ed=Math.exp(-rd*T);
    const delta=call?ef*Ncdf(d1):-ef*Ncdf(-d1),gamma=ef*Npdf(d1)/(S*sg*Math.sqrt(T)),vega=S*ef*Npdf(d1)*Math.sqrt(T)/100;
    const th=(-S*ef*Npdf(d1)*sg/(2*Math.sqrt(T))+(call?(-rd*Kk*ed*Ncdf(d2)+rf*S*ef*Ncdf(d1)):(rd*Kk*ed*Ncdf(-d2)-rf*S*ef*Ncdf(-d1))))/365;
    K.set('px',o.px.toFixed(5));K.set('pips',fmt(o.px/1e-4,1));K.set('pctS',fmt(o.px/S*100,2)+'%');K.set('delta',fmt(delta,3));K.set('gamma',fmt(gamma,2));K.set('vega',(vega).toFixed(5));K.set('theta',th.toFixed(5));
    cur={S,Kk,T,sg,rd,rf,call};draw()}
  function draw(){if(!cur)return;const cv=K.q('cv'),dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    const {S,Kk,T,sg,rd,rf,call}=cur,xs=[],lo=S*.96,hi=S*1.04,N=80;let mx=0;const A=[],B=[];
    for(let i=0;i<=N;i++){const x=lo+(hi-lo)*i/N;xs.push(x);const a=price(x,Kk,T,sg,rd,rf,call).px,b=Math.max(0,call?x-Kk:Kk-x);A.push(a);B.push(b);mx=Math.max(mx,a,b)}
    const X=i=>10+i/N*(w-20),Y=v=>h-14-v/mx*(h-30);g.strokeStyle=cssv('--muted');g.setLineDash([5,4]);g.beginPath();B.forEach((v,i)=>i?g.lineTo(X(i),Y(v)):g.moveTo(X(i),Y(v)));g.stroke();g.setLineDash([]);
    g.strokeStyle=cssv('--accent');g.lineWidth=2.5;g.beginPath();A.forEach((v,i)=>i?g.lineTo(X(i),Y(v)):g.moveTo(X(i),Y(v)));g.stroke();
    g.strokeStyle=cssv('--ink');g.lineWidth=1;g.beginPath();const sx=X((S-lo)/(hi-lo)*N);g.moveTo(sx,4);g.lineTo(sx,h-10);g.stroke();g.fillStyle=cssv('--muted');g.font='10px IBM Plex Mono';g.fillText('spot',sx+4,14)}
  onRedraw(draw);K.bind(calc)},

expmove(el){const K=kit(el);
  el.innerHTML=`<h4>Implied volatility to expected move <span class="pill">tool</span></h4><div class="form">${K.F('S','Spot',1.0850)}${K.F('vol','Implied vol % (annual)',8)}${K.F('d','Horizon (calendar days)',7)}${K.F('lvl','Level distance (pips)',100)}${K.S('pip','Pip size',['0.0001','0.01'],'0.0001')}</div>
  <div class="out">${K.O('d1','1-day 1σ move (252d)')}${K.O('h1','Horizon 1σ move')}${K.O('pf','P(finish beyond level)')}${K.O('pt','P(touch level), approx.')}</div><p class="note">Daily σ = σ<sub>annual</sub>/√252. Horizon σ = S·σ·√(days/365). For a driftless price the chance of touching a level is about twice the chance of finishing beyond it (reflection principle). About 68% of outcomes fall inside ±1σ. Real FX has fat tails, so treat these as a baseline, not a guarantee.</p>`;
  K.bind(()=>{const S=K.v('S'),sg=K.v('vol')/100,d=K.v('d'),L=K.v('lvl'),pip=parseFloat(K.s('pip'));if(!(S>0&&sg>0&&d>0))return;
    const m1=S*sg/Math.sqrt(252),mh=S*sg*Math.sqrt(d/365),z=L*pip/mh;K.set('d1',fmt(m1/pip,0)+' pips');K.set('h1',fmt(mh/pip,0)+' pips');K.set('pf',fmt(Ncdf(-z)*100,1)+'%');K.set('pt',fmt(Math.min(1,2*Ncdf(-z))*100,1)+'%')})},

validator(el,opt={}){const K=kit(el);
  el.innerHTML=`<h4>Strategy validator <span class="pill">tool</span></h4><label for="${'v'+uidc}">Paste results in R-multiples (separated by commas, spaces or new lines)<textarea id="v${uidc}" data-k="txt" rows="3" placeholder="e.g. -1, 2.1, -1, -1, 3.2, 0.4, -1 ..."></textarea></label>
  <div class="form" style="margin-top:8px">${K.F('tpy','Trades per year (for Sharpe)',100)}</div><div class="row" style="margin:8px 0"><button class="btn sm" data-k="smp">Load synthetic sample (45% win, 2R)</button><button class="btn sm ghost" data-k="clr">Clear</button></div><div data-k="res"></div>`;
  const go=()=>{const r=parseR(K.s('txt'));const a=analyzeR(r,K.v('tpy'));renderStats(K.q('res'),a)};
  K.q('smp').addEventListener('click',()=>{const a=[];for(let i=0;i<120;i++)a.push(Math.random()<.45?2:-1);K.q('txt').value=a.join(', ');go()});
  K.q('clr').addEventListener('click',()=>{K.q('txt').value='';go()});
  el.addEventListener('input',go);go()},

gap(el){const K=kit(el);
  el.innerHTML=`<h4>Gap and slippage risk <span class="pill">tool</span></h4><div class="form">${K.F('r','Planned risk %',1)}${K.F('s','Stop distance (pips)',30)}${K.F('g','Price gaps beyond stop by (pips)',60)}${K.F('acct','Account (USD)',10000)}</div>
  <div class="out">${K.O('R','Realised loss in R')}${K.O('loss','Realised loss, % equity')}${K.O('usd','Realised loss, USD')}</div><p class="note">A stop-loss is a request, not a guarantee. Over weekends, central-bank surprises or thin liquidity, fills can land far past your level. The 2015 SNB shock is the textbook case: stops were filled many hundreds of pips away, and some retail accounts went negative. Size so that a 3R to 5R gap is survivable.</p>`;
  K.bind(()=>{const r=K.v('r'),s=K.v('s'),g=K.v('g'),a=K.v('acct');if(!(r>0&&s>0&&g>=0))return;const R=(s+g)/s;K.set('R','−'+fmt(R,2)+' R','neg');K.set('loss','−'+fmt(r*R,2)+'%','neg');K.set('usd','−$'+fmt(a*r*R/100),'neg')})},

levels(el){const K=kit(el);
  el.innerHTML=`<h4>Pivot points and Fibonacci levels <span class="pill">tool</span></h4><div class="form">${K.F('H','Prior high',1.0920)}${K.F('L','Prior low',1.0800)}${K.F('C','Prior close',1.0870)}</div><div class="tblwrap"><table><thead><tr><th>Level</th><th class="n">Classic pivot</th><th>Fib level</th><th class="n">Retracement of low→high</th></tr></thead><tbody data-k="tb"></tbody></table></div><p class="note">Pivots come from the prior session's high, low and close. Fibonacci levels here measure a pullback within the move from the prior low to the prior high (for an up-move). Both are crowd-watched reference points, not forecasts.</p>`;
  K.bind(()=>{const H=K.v('H'),L=K.v('L'),C=K.v('C');if(!(H>L&&C>0))return;const P=(H+L+C)/3,rows=[['R3',H+2*(P-L)],['R2',P+(H-L)],['R1',2*P-L],['Pivot',P],['S1',2*P-H],['S2',P-(H-L)],['S3',L-2*(H-P)]],fib=[['0% (high)',0],['23.6%',.236],['38.2%',.382],['50%',.5],['61.8%',.618],['78.6%',.786],['100% (low)',1]];
    K.q('tb').innerHTML=rows.map((r,i)=>`<tr><td>${r[0]}</td><td class="n">${r[1].toFixed(5)}</td><td>${fib[i][0]}</td><td class="n">${(H-(H-L)*fib[i][1]).toFixed(5)}</td></tr>`).join('')})},

strength(el){const K=kit(el);
  const prs=[['EURUSD',1],['GBPUSD',1],['AUDUSD',1],['NZDUSD',1],['USDJPY',-1],['USDCHF',-1],['USDCAD',-1]];
  el.innerHTML=`<h4>Currency strength meter <span class="pill">tool</span></h4><p class="note" style="margin-top:0">Enter each pair's % change over your chosen period (a week works well). Each currency's strength is its average move against the other seven, so you can pair the strongest against the weakest.</p><div class="form">${prs.map((x,i)=>K.F('p'+i,x[0]+' %change',[0.8,0.5,-0.3,-0.6,-1.1,0.4,-0.2][i])).join('')}</div><div data-k="bars" style="margin-top:12px"></div><p class="note">Method: convert every pair to a return of the base currency vs USD, build all 28 crosses by difference, and average. Example inputs are made up. Strong versus weak pairings are candidates, not signals; they still need structure and a stop.</p>`;
  K.bind(()=>{const v=prs.map((x,i)=>K.v('p'+i)*x[1]);if(v.some(x=>!Number.isFinite(x)))return;
    // v[i] = return of non-USD currency vs USD
    const names=['EUR','GBP','AUD','NZD','JPY','CHF','CAD','USD'],r=[v[0],v[1],v[2],v[3],v[4],v[5],v[6],0];
    const s=r.map((a,i)=>r.reduce((t,b,j)=>j===i?t:t+(a-b),0)/7),o=names.map((n,i)=>[n,s[i]]).sort((a,b)=>b[1]-a[1]),mx=Math.max(...o.map(x=>Math.abs(x[1])),.01);
    K.q('bars').innerHTML=o.map(x=>`<div style="display:grid;grid-template-columns:44px 1fr 70px;gap:8px;align-items:center;margin:3px 0;font-family:var(--f-mono);font-size:.85rem"><span>${x[0]}</span><div class="hbar"><i style="width:${Math.abs(x[1])/mx*50}%;${x[1]>=0?'left:50%;background:var(--up)':'right:50%;left:auto;background:var(--down)'}"></i></div><span class="n ${x[1]>=0?'pos':'neg'}">${sgn(x[1],2)}%</span></div>`).join('')+`<p class="note">Strongest: <strong>${o[0][0]}</strong>. Weakest: <strong>${o[7][0]}</strong>. Candidate pair: ${o[0][0]}/${o[7][0]} long.</p>`})},

cross(el){const K=kit(el);
  el.innerHTML=`<h4>Cross rates and triangular check <span class="pill">tool</span></h4><div class="form">${K.F('eu','EURUSD',1.0850)}${K.F('gu','GBPUSD',1.2700)}${K.F('uj','USDJPY',150.00)}${K.F('mkt','Market EURGBP quote',0.8545)}</div>
  <div class="out">${K.O('eg','EURGBP implied')}${K.O('ej','EURJPY implied')}${K.O('gj','GBPJPY implied')}${K.O('dev','Market vs implied (pips)')}</div><p class="note">EURGBP = EURUSD ÷ GBPUSD. EURJPY = EURUSD × USDJPY. If the market cross differs from the synthetic one by more than the combined spreads, a triangular arbitrage exists. In practice, bank algorithms close any gap within milliseconds, which is why you will never see one on a retail screen.</p>`;
  K.bind(()=>{const e=K.v('eu'),g=K.v('gu'),j=K.v('uj'),m=K.v('mkt');if(!(e>0&&g>0&&j>0))return;const eg=e/g;K.set('eg',eg.toFixed(5));K.set('ej',(e*j).toFixed(3));K.set('gj',(g*j).toFixed(3));K.set('dev',m>0?sgn((m-eg)/1e-4,1):'—')})}
};

function renderStats(el,a){
  if(!a){el.innerHTML='<p class="note">Enter at least 2 results to see statistics.</p>';return}
  const o=(l,v,c)=>`<div><small>${l}</small><b class="${c||''}">${v}</b></div>`;
  const G=(ok,t)=>`<div class="gate ${ok?'ok':'no'}"><i>${ok?'PASS':'FAIL'}</i><span>${t}</span></div>`;
  el.innerHTML=`<div class="out">${o('Trades',a.n)}${o('Expectancy',sgn(a.mean,3)+' R',a.mean>0?'pos':'neg')}${o('95% CI',sgn(a.lo,2)+' to '+sgn(a.hi,2))}${o('t-statistic',fmt(a.t,2))}${o('Win rate',fmt(a.win*100,1)+'%')}${o('Avg win / loss',fmt(a.avgW,2)+' / '+fmt(a.avgL,2))}${o('Profit factor',Number.isFinite(a.pf)?fmt(a.pf,2):'∞')}${o('Total',sgn(a.total,1)+' R',a.total>0?'pos':'neg')}${o('Max drawdown',fmt(a.mdd,1)+' R')}${o('Longest loss streak',a.ms)}${o('Bootstrap P(mean>0)',fmt(a.pBoot*100,1)+'%')}${o('Bootstrap DD median / 95th',fmt(a.ddMed,1)+' / '+fmt(a.dd95,1)+' R')}${o('Excl. top 5% of trades',sgn(a.trim,3)+' R',a.trim>0?'pos':'neg')}${o('Sharpe (annualised)',fmt(a.sharpe,2))}</div>
  <canvas class="plot" style="height:200px" aria-label="Cumulative R curve"></canvas>
  ${G(a.n>=100,`Sample size ${a.n} (want ≥ 100, ideally 200+)`)}${G(a.lo>0,`95% confidence interval for expectancy excludes zero (low end ${sgn(a.lo,2)}R)`)}${G(a.t>=2,`t-statistic ≥ 2 (${fmt(a.t,2)}); stricter after many variants tested`)}${G(a.pf>=1.3,`Profit factor ≥ 1.3 (${Number.isFinite(a.pf)?fmt(a.pf,2):'∞'})`)}${G(a.trim>0,'Still profitable after removing the best 5% of trades (not reliant on a few outliers)')}${G(a.pBoot>=.95,`Bootstrap probability of positive expectancy ≥ 95% (${fmt(a.pBoot*100,1)}%)`)}
  <p class="note">The confidence interval uses the t-distribution. Standard error = σ/√n: expectancy estimates are noisy, and 30 trades tell you almost nothing. Bootstrap resamples your own trades 1,500 times to estimate how lucky or unlucky the sequence could have been, including drawdown.</p>`;
  const draw=()=>{const cv=el.querySelector('canvas');if(!cv)return;const dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    const c=a.curve,lo=Math.min(0,...c),hi=Math.max(0.1,...c),X=i=>36+i/(c.length-1)*(w-46),Y=v=>8+(hi-v)/(hi-lo||1)*(h-20);g.strokeStyle=cssv('--line');g.fillStyle=cssv('--muted');g.font='10px IBM Plex Mono';
    g.beginPath();g.moveTo(36,Y(0));g.lineTo(w-8,Y(0));g.stroke();g.fillText('0R',6,Y(0)+3);g.fillText(fmt(hi,0)+'R',4,14);g.strokeStyle=cssv('--accent');g.lineWidth=2;g.beginPath();c.forEach((v,i)=>i?g.lineTo(X(i),Y(v)):g.moveTo(X(i),Y(v)));g.stroke()};
  draw();onRedraw(draw);
}

function mountWidgets(root){
  $$('[data-mount]',root).forEach(el=>{const n=el.dataset.mount;if(el.dataset.done)return;el.dataset.done=1;
    if(FIG[n])el.innerHTML=FIG[n]();else if(TOOLS[n])TOOLS[n](el)})
}
