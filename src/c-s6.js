/* ---- Coins: earned by learning, redeemed for a discount on paid Advanced and Professional courses ----
   Coins are derived from progress (never double-counted). Spent coins are stored separately.
   NOTE: this is client-side only. A real checkout must verify codes on a server. */
const COIN={lesson:5,exam:50,perfect:25,rate:100,per:5,cap:40}; /* 100 coins = 5% off, up to 40% */
const PAID_LEVELS=['A','P'];
const coinsEarned=()=>{let n=0;COURSES.forEach(c=>{c.lessons.forEach((_,i)=>{if(prog.l[lkey(c.id,i+1)])n+=COIN.lesson});const x=prog.x[c.id];if(x&&x.best/x.total>=.7){n+=COIN.exam;if(x.best===x.total)n+=COIN.perfect}});return n};
const coinsSpent=()=>store.get('coinspent',0);
const coinBalance=()=>Math.max(0,coinsEarned()-coinsSpent());
const coinCodes=()=>store.get('coincodes',[]);
function coinChip(){const e=$('#coinchip');if(e)e.textContent='● '+coinBalance()}
let _coinPrev=null;
function coinToast(){const now=coinsEarned();if(_coinPrev===null){_coinPrev=now;coinChip();return}const d=now-_coinPrev;_coinPrev=now;coinChip();if(d<=0)return;
  const t=document.createElement('div');t.className='cointoast';t.textContent='+'+d+' coins';document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function coinSig(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(36).toUpperCase().padStart(6,'0')}
function viewRewards(){
  const bal=coinBalance(),pct=Math.min(COIN.cap,Math.floor(bal/COIN.rate)*COIN.per),next=COIN.rate-bal%COIN.rate,codes=coinCodes();
  const paid=COURSES.filter(c=>PAID_LEVELS.includes(c.level));
  APP().innerHTML=`<div class="crumbs">REWARDS</div><h1>Your coins</h1>
  <div class="card coinhero"><div class="coinbig">● ${bal}</div><div><b>${pct?`You can unlock ${pct}% off`:'Keep learning to unlock a discount'}</b><div class="muted">${pct>=COIN.cap?'You have reached the maximum discount.':`${next} more coins for the next ${COIN.per}%.`}</div></div>
  <button class="btn primary big" id="redeem" ${pct?'':'disabled'}>Get my ${pct}% code</button></div>
  <div class="grid g3" style="margin-top:14px"><div class="card"><div class="eyebrow">Finish a lesson</div><p style="margin:0"><b>+${COIN.lesson}</b> coins</p></div><div class="card"><div class="eyebrow">Pass a course exam</div><p style="margin:0"><b>+${COIN.exam}</b> coins</p></div><div class="card"><div class="eyebrow">Score 100% on an exam</div><p style="margin:0"><b>+${COIN.perfect}</b> bonus coins</p></div></div>
  <p class="muted small">${streakHTML()} </p><p class="muted small">${COIN.rate} coins = ${COIN.per}% off, up to ${COIN.cap}%. Free courses stay free. Coins are for the paid Advanced and Professional courses.</p>
  <div id="newcode"></div>
  ${codes.length?`<h2 style="margin-top:24px">Your codes</h2><div class="clist">${codes.map(c=>`<div class="crow"><b style="font-family:var(--f-mono)">${c.code}</b><span class="muted">${c.pct}% off · ${c.date}</span></div>`).join('')}</div>`:''}
  <h2 style="margin-top:24px">Where you can use them</h2>
  <p class="muted">Advanced and Professional courses are part of the paid plan. Membership is not open yet, so your codes will be kept for when it opens. <a href="#membership">See what membership includes</a>.</p>
  <div class="clist">${paid.map(c=>`<a class="crow" href="#course-${c.id}"><span>${esc(c.title)}</span><span class="muted">${c.level==='P'?'Professional':'Advanced'}</span></a>`).join('')||'<div class="muted">Paid courses will appear here.</div>'}</div>`;
  $('#redeem').onclick=()=>{const b=coinBalance(),p=Math.min(COIN.cap,Math.floor(b/COIN.rate)*COIN.per);if(!p)return;const spend=p/COIN.per*COIN.rate,date=new Date().toISOString().slice(0,10),code='FXBC-'+p+'-'+coinSig(p+date+coinsSpent()+Math.random());
    store.set('coinspent',coinsSpent()+spend);store.set('coincodes',codes.concat([{code,pct:p,date,spent:spend}]));coinChip();viewRewards();
    $('#newcode').innerHTML=`<div class="call Rule"><b class="lab">Your code</b><span style="font-family:var(--f-mono);font-size:1.2rem">${code}</span> · ${p}% off. It cost ${spend} coins and is saved below.</div>`}}
