/* ---- strategy templates (used by Course 14 widgets) ---- */
const TPL=[
{name:'D1 Donchian breakout trend',rules:{market:'EURUSD, GBPUSD, USDJPY, AUDUSD, USDCAD, USDCHF (trade several for breadth)',tf:'D1 only',edge:'Currency trends persist because policy cycles, capital flows and hedging programmes unfold over weeks and months. Breakouts from long ranges capture the early part of such moves. Counterparties: mean-reverting traders and hedgers who sell strength too early.',setup:'Price closes at a new 55-day high (long) or 55-day low (short). Skip if the close is within 1.5 × ATR(20) of a major opposing weekly level.',trigger:'Enter at the next D1 open after the qualifying close.',stop:'Initial stop 2 × ATR(20) from entry. Trail to the highest close minus 3 × ATR(20) (long) or lowest close plus 3 × ATR (short). Never widen.',target:'No fixed target. Exit when price closes beyond the 20-day low (long) or 20-day high (short), or the trailing stop is hit.',risk:'0.5% per trade. Max 4 open trades. Correlated USD trades count together: combined open risk ≤ 2%.',filters:'Skip if spread > 5% of the stop distance. Optional: no new entries within 24 hours of the currency\'s central bank meeting.',review:'Expect win rate of 30 to 40% with long losing streaks. Judge only on 100+ trades. Kill or rework if live drawdown exceeds the backtest bootstrap 95th percentile.'}},
{name:'H4 trend pullback',rules:null},
{name:'London breakout of the Asian range',rules:{market:'EURUSD, GBPUSD, EURJPY',tf:'H1 context, M15 execution',edge:'The Asian session often compresses price. London adds large liquidity (European banks, corporate hedging, funds) and stops cluster beyond the Asian extremes, producing a directional initial move more often than a coin flip, in some regimes.',setup:'Asian range = high/low between 00:00 and 07:00 UTC. Valid only if the range is between 0.4 and 1.0 × the daily ATR(14).',trigger:'At 07:00 UTC place buy-stop 1 pip above the range high and sell-stop 1 pip below the low as an OCO pair. Cancel the unfilled order when one triggers. Cancel both at 11:00 UTC.',stop:'Opposite side of the range, capped at 1.5 × ATR(H1). If the range is larger than 1 ATR, use the range midpoint.',target:'1.5R, or exit at 16:00 UTC, whichever comes first.',risk:'0.5% per trade, maximum 1 trade per pair per day, maximum 2 pairs per day.',filters:'No trade on bank holidays. Skip when tier-1 data for either currency is due within the first 2 hours of London. Skip if spread > 1.5 pips.',review:'Record the session time zone offset used. Check results by day of week and range size. Kill if 100-trade expectancy is below zero after costs.'}},
{name:'Range mean reversion (low ADX)',rules:{market:'EURGBP, EURCHF-type quiet crosses, AUDNZD, USDCAD in ranges',tf:'H4 context, H1 entry',edge:'When no new information arrives, prices oscillate around fair value as liquidity providers and hedgers trade against short-term extremes. I earn the spread-like reversion premium, accepting occasional breakout losses.',setup:'ADX(14) on H4 below 20 and falling. Price touches or closes outside the Bollinger Band (20, 2) at a horizontal zone with at least 2 prior touches.',trigger:'RSI(14) < 30 (long) or > 70 (short) and the next H1 candle closes back inside the band.',stop:'1 × ATR(H1) beyond the signal extreme. Hard stop is mandatory. Never average down.',target:'Take 50% at the 20-period mean and the remainder at the opposite range edge, or exit after 24 bars.',risk:'0.25% to 0.5% per trade. Max 2 open positions. No more than 1 per currency.',filters:'Skip if ADX rises above 25 or in the 24 hours before the relevant central bank meeting. Skip after a daily range above 1.5 × ATR.',review:'High win rate with small winners: track the average loss in R and the worst loss. Kill if the average loss exceeds 1.5R or the strategy loses in two consecutive months of regime change.'}},
{name:'Failed breakout / sweep reversal',rules:{market:'EURUSD, GBPUSD, USDJPY, AUDUSD',tf:'D1 for levels, H1 for entries',edge:'Stops cluster just beyond obvious highs and lows. When price trades through those levels and cannot hold, trapped breakout traders must exit, adding fuel to the reversal. The counterparty is the late breakout trader.',setup:'Mark the prior day high and low. Price trades beyond one by at least 0.1 × ATR(H1) and then closes back inside within 3 H1 bars.',trigger:'Enter at the next H1 open after the closing bar back inside the level.',stop:'Beyond the sweep extreme plus 0.2 × ATR(H1).',target:'The opposite extreme of the prior day range or 2R, whichever is closer.',risk:'0.5% per trade, maximum 2 per day.',filters:'Skip if D1 ADX > 30 and the sweep is in the direction of the trend. Skip within 30 minutes of tier-1 news. Skip if spread > 1.5 pips.',review:'Log whether the sweep occurred in London or New York. Segment results by session and by trend regime. Kill if 100-trade expectancy lower bound is below zero.'}},
{name:'Weekly carry with trend filter',rules:{market:'AUDJPY, NZDJPY, GBPJPY, USDJPY (high-yield vs funding), check swap sign each week',tf:'D1 for trend and ATR, weekly review',edge:'High-yielding currencies earn a risk premium (carry) for bearing crash risk. A trend and volatility filter avoids the worst unwinds. The counterparty is the risk-averse hedger paying for insurance.',setup:'Swap on the long side is positive. Price above the 50-day average and 50-day slope positive. VIX below its 50-day average (or realised volatility below its 1-year median).',trigger:'Enter at Friday\'s close if conditions hold. Re-evaluate each Friday.',stop:'3 × ATR(D1) below entry. Exit immediately if D1 closes below the 50-day average or the VIX filter turns off two Fridays in a row.',target:'None. Hold while conditions remain true.',risk:'0.4% per trade. Treat all JPY crosses as one position: combined heat ≤ 1.2%. Reduce 50% after any 3% drawdown.',filters:'Skip entries ahead of Bank of Japan meetings. Do not hold through a central bank decision if the pair is within 2% of the highs of a crowded rally.',review:'Expect long periods of small gains and sudden losses. Judge by monthly returns, max drawdown, and whether stops and filters triggered before large unwinds.'}}
];
function makeTplWidget(i){return function(el){
  const t=TPL[i];el.innerHTML=`<h4>Template: ${esc(t.name)} <span class="pill">workbench</span></h4><p class="note" style="margin-top:0">Creates a new strategy in your [[Workbench|#bench]] with these rules filled in. It is a starting hypothesis to test and change, not a recommendation to trade it. The statistics you log decide whether it survives.</p><div class="row"><button class="btn primary" data-k="mk">Create in Workbench</button></div>`.replace('[[Workbench|#bench]]','<a href="#bench">Workbench</a>');
  el.querySelector('[data-k="mk"]').onclick=()=>{const B=store.get('bench',{strats:[],active:null});const s={id:'s'+Date.now(),name:t.name,rules:{...(t.rules||EXAMPLE_RULES)},trades:[],log:[],checks:{}};B.strats.push(s);B.active=s.id;store.set('bench',B);store.set('benchtab','rules');location.hash='bench'}}}
TOOLS.tpl1=makeTplWidget(0);TOOLS.tpl2=makeTplWidget(1);TOOLS.tpl3=makeTplWidget(2);TOOLS.tpl4=makeTplWidget(3);TOOLS.tpl5=makeTplWidget(4);TOOLS.tpl6=makeTplWidget(5);

TOOLS.scenario=function(el){const K=kit(el);
  el.innerHTML=`<h4>Event scenario planner <span class="pill">tool</span></h4><p class="note" style="margin-top:0">Write mutually exclusive scenarios for a release, with your probability and the result of your planned trade in R (after slippage) in each. Probabilities should sum to 100%.</p>
  <div class="form">${[['Hawkish surprise',30,2],['In line',45,-0.3],['Dovish surprise',25,-1]].map((r,i)=>`<span style="grid-column:1/-1;display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px">${K.F('n'+i,'Scenario '+(i+1),r[0],'inputmode="text"')}${K.F('p'+i,'Probability %',r[1])}${K.F('r'+i,'Trade result (R)',r[2])}</span>`).join('')}${K.F('slip','Extra slippage cost (R)',0.15)}</div>
  <div class="out">${K.O('sum','Probabilities sum')}${K.O('ev','Expected value')}${K.O('evn','EV after slippage')}${K.O('pw','P(profit)')}${K.O('wc','Worst case')}</div><p class="note" data-o="msg"></p>`;
  K.bind(()=>{const p=[0,1,2].map(i=>K.v('p'+i)/100),r=[0,1,2].map(i=>K.v('r'+i));if(p.concat(r).some(x=>!Number.isFinite(x)))return;const s=p[0]+p[1]+p[2],ev=p.reduce((a,x,i)=>a+x*r[i],0),sl=K.v('slip')||0;
    K.set('sum',fmt(s*100,0)+'%',Math.abs(s-1)<.001?'':'neg');K.set('ev',sgn(ev,3)+' R',ev>0?'pos':'neg');K.set('evn',sgn(ev-sl,3)+' R',ev-sl>0?'pos':'neg');K.set('pw',fmt(p.reduce((a,x,i)=>a+(r[i]>0?x:0),0)*100,0)+'%');K.set('wc',sgn(Math.min(...r),2)+' R');
    el.querySelector('[data-o="msg"]').textContent=Math.abs(s-1)>.001?'Probabilities must sum to 100%.':(ev-sl>0.1?'Positive expected value after slippage, if your probabilities are honest. Check them against past events.':ev-sl>0?'Marginal. Thin edge can disappear with estimation error.':'No expected edge after slippage: staying flat is a valid trade.')})};

COURSES.push({id:14,level:'C',title:'Strategy Playbooks: Six Systems to Test',hours:8,
blurb:'Six complete, testable strategy blueprints (trend breakout, trend pullback, London breakout, range reversion, sweep reversal, carry with filters) with rules, expected profile, failure modes and one-click Workbench templates.',
outcomes:['Understand the thesis, rules, payoff profile and failure mode of six common systems','Match a system to your schedule, temperament and capital','Load a template into the Workbench and run it through the evidence gates','Know what a realistic result looks like before you start','Combine two complementary systems sensibly'],
lessons:[
{t:'How to use playbooks (and what they are not)',m:12,body:`
## Playbooks are hypotheses
Each lesson in this course gives a complete rule set. **None is claimed to be profitable.** They are well-known families of ideas with plausible mechanisms. Your job is to test them with your own data and costs, in the Workbench, then keep, modify or discard them based on the evidence.

## What each playbook contains
1. **Thesis**: who loses to you, and why does the pattern exist?
2. **Rules**: ten fields, ready to load into the Workbench.
3. **Expected profile**: win rate and payoff shape, so you know what normal looks like before the first test.
4. **Regimes**: where it tends to work and where it bleeds.
5. **Failure modes**: what breaks it.
6. **Test plan**: the specific checks to run.

## Choose by fit, not by excitement
| Your situation | Likely fit |
|---|---|
| Full-time job, can check charts twice daily | D1 breakout, H4 pullback, weekly carry |
| Can watch London morning | London breakout, sweep reversal |
| Prefer higher win rate, tolerates occasional large loss | Range mean reversion (with hard stops) |
| Small account, low tolerance for drawdown | Lower risk per trade, fewer trades, D1 systems |

## A note on payoff shapes
| System | Win rate (typical) | Winner size | Streak experience |
|---|---|---|---|
| Trend breakout | 30 to 40% | Large (3R+) | Long loss streaks |
| Trend pullback | 40 to 50% | Medium (1.5 to 3R) | Moderate |
| Session breakout | 40 to 50% | ~1.5R | Moderate, cost sensitive |
| Mean reversion | 60 to 75% | Small (0.5 to 1R) | Smooth, then a big loser |
| Sweep reversal | 40 to 55% | 1.5 to 2R | Moderate |
| Carry + filters | Varies | Slow accrual | Calm, then a sharp drawdown |

These are tendencies reported by practitioners, not measured promises.

## Your first run
1. Pick **one** system. Resist testing all six at once.
2. Click **Create in Workbench** in its lesson.
3. Run the manual backtest protocol (Course 11, lesson 4) on 100+ trades.
4. Follow the gates. Many systems will fail. That is the system working.

{{tool:tpl2}}
`,qs:[{q:'The most appropriate way to treat a playbook is as:',o:['A proven system','A hypothesis to test with your own data and costs','A signal service','A guarantee'],a:1,e:'Any rule set must still pass your own evidence gates.'},{q:'Typical win rates for trend-breakout systems are:',o:['80 to 90%','30 to 40%','95%','100%'],a:1,e:'Breakout trend systems usually win less than half the time but win big when right.'}]},

{t:'Playbook 1: D1 Donchian breakout trend',m:18,body:`
## Thesis
Trends in currencies can last for months because of slow-moving policy and flow processes. A **Donchian channel breakout** (price exceeding the highest high of N days) enters trends early and rides them with a trailing exit. This is the idea behind the 1980s "Turtle" systems and many CTA trend-followers. The counterparties are mean-reversion traders and hedgers who sell into strength early.

## Rules at a glance
| Field | Rule |
|---|---|
| Instruments | 6 majors for breadth |
| Entry | Close at a new 55-day high/low; enter next D1 open |
| Stop | 2 × ATR(20), trailed 3 × ATR from the extreme close |
| Exit | Close beyond the 20-day opposite extreme, or trailing stop |
| Risk | 0.5% per trade; correlated trades share a 2% heat cap |

## Expected profile
- **Win rate**: about 30 to 40%.
- **Payoff**: a few large winners (3 to 8R) pay for many small losses.
- **Drawdowns**: long. Years like range-bound 2013 to 2014 or 2017 can be flat or negative.
- **Skew**: positive.

## Regimes
Works best in persistent policy-divergence trends (2008 to 2009, 2014 to 2015, 2022). Bleeds in choppy, range-bound markets with repeated false breakouts.

## Failure modes
1. **Whipsaws** in range years.
2. **Gap risk** around central bank surprises (stops do not fill at their level).
3. **Correlation**: six USD pairs may behave like one trade.
4. **Psychology**: abandoning the system after 10 losses in a row, just before the big winner.

## Test plan
- 100+ trades over 8+ years; check each year's contribution.
- Parameter plateau: breakout windows 40, 55, 70 and exits 10, 20, 30.
- Costs: use realistic spread (D1 systems have tiny cost per R).
- Remove the top 5% of winners; if expectancy goes negative, the edge depends on a few outliers (typical for trend systems: that is the nature of the style, so judge by whole-sample results and drawdown tolerance).

{{tool:tpl1}}
`,qs:[{q:'Which statement about trend breakout systems is true?',o:['High win rate','Few large winners pay for many small losses','No drawdowns','Work equally in ranges'],a:1,e:'Breakout trend systems rely on a minority of large winners.'},{q:'The 55-day Donchian breakout enters when:',o:['RSI is oversold','The close exceeds the highest high of the past 55 days','Price crosses a 20 EMA','News is released'],a:1,e:'The signal is a new 55-day closing high/low.'}]},

{t:'Playbook 2: H4 trend pullback',m:16,body:`
## Thesis
After a trend is established, pullbacks to a dynamic area (the 20 to 50 EMA zone) offer a better entry price with a structural stop. You are paid for joining existing flow at a lower-risk point. Counterparties are counter-trend traders and those who exited the trend early.

## Rules at a glance
| Field | Rule |
|---|---|
| Bias | D1 close above rising 50 EMA (long) / below falling (short) |
| Setup | H4 pullback into the 20–50 EMA zone, corrective, no close beyond the 50 EMA |
| Trigger | H4 close back in trend direction in the top/bottom 40% of its range, beyond the prior bar |
| Stop | Beyond pullback swing + 0.25 ATR (1 to 3 ATR range) |
| Exit | 50% at 1.5R, then trail below H4 swing lows; exit on D1 close through 50 EMA |
| Risk | 0.5%; max 3 open; 1.5% combined |

## Expected profile
Win rate 40 to 50%, average winner 1.5 to 3R, moderate streaks. Costs are small relative to stop (stops are 1.5 to 3 ATR on H4).

## Regimes
Best in clean trends with orderly pullbacks. Poor in ranges (EMAs flat, repeated whipsaws) and in violent news-driven reversals.

## Failure modes
- **Late trends**: pullbacks that become reversals.
- **Over-defined triggers** that skip all good trades or accept poor ones.
- **Partial profit** rules that cut the large winners.
- **Overlapping USD trades**.

## Test plan
1. Hard-code exact definitions of "pullback", "corrective", "range top 40%".
2. Test with and without the 50% partial.
3. Compare results by pair and year.
4. Run the random-entry baseline with the same stops and exits.

{{tool:tpl2}}
`,qs:[{q:'In this playbook, the D1 filter is used to:',o:['Time entries','Set the allowed direction','Place stops','Measure spread'],a:1,e:'The daily trend defines whether only longs or only shorts are allowed.'},{q:'Which regime is hardest for a pullback system?',o:['Clean trend','Flat range with false EMA touches','Strong breakouts','Slow trend'],a:1,e:'In ranges there is no persistent direction to join.'}]},

{t:'Playbook 3: London breakout of the Asian range',m:16,body:`
## Thesis
Asia often compresses price into a range. London brings the first major liquidity wave, and stop orders and breakout orders cluster beyond the Asian extremes. In some regimes, the first sustained move out of the range continues for several hours.

## Rules at a glance
| Field | Rule |
|---|---|
| Range | High/low 00:00 to 07:00 UTC, valid if 0.4 to 1.0 × daily ATR |
| Entry | OCO buy-stop/sell-stop 1 pip beyond range at 07:00 UTC; cancel at 11:00 UTC |
| Stop | Opposite side of the range (capped at 1.5 × ATR(H1)) |
| Target | 1.5R or 16:00 UTC |
| Risk | 0.5%; 1 trade/pair/day |

## Expected profile
Win rate 40 to 50% with 1.5R winners if there is an edge; many days see a false break in one direction followed by the true move the other way. Costs and slippage on breakout stops are meaningful: a 20-pip stop with 1.5 pips total cost is 0.075R per trade.

## Key tests
1. **Time-zone correctness**: use UTC and shift for daylight saving.
2. **Day-of-week effects**: Monday and Friday often differ.
3. **Range-size filter sensitivity**: avoid curve-fitting the exact thresholds.
4. **Stop-fill slippage**: add 0.5 to 1 pip to every stop and breakout entry.

## Failure modes
- **Whipsaw** on fakeouts (price breaks, reverses through the opposite side).
- **News** at the London open (UK data).
- **Costs** eating a thin edge.
- **Crowding**: widely known setup, so initial moves can be faded.

## Variation to test
Instead of the pending-order version, require a **close** outside the range on M15, and enter on the retest. Fewer fakeouts, later entry.

{{tool:tpl3}}
`,qs:[{q:'A London-breakout test must handle which technical detail carefully?',o:['Logos','UTC time zones and daylight saving','Candle colours','Platform skin'],a:1,e:'Range and entry times depend on exact session hours that shift with daylight saving.'},{q:'The main risk to this system\'s edge is:',o:['No volatility','Whipsaws plus entry/stop slippage costs','Excess liquidity','Wide stops'],a:1,e:'Fakeouts and execution costs can erase a small edge.'}]},

{t:'Playbook 4: range mean reversion',m:16,body:`
## Thesis
When no new information arrives, price oscillates around a fair value. Liquidity providers and hedgers trade against extremes, and prices revert. The strategy collects frequent small gains, accepting occasional breakout losses. This is the "selling insurance" profile.

## Rules at a glance
| Field | Rule |
|---|---|
| Regime | H4 ADX(14) < 20 and falling |
| Setup | Price at Bollinger(20,2) extreme and at a zone with ≥ 2 prior touches |
| Trigger | RSI(14) extreme + H1 close back inside the band |
| Stop | 1 ATR(H1) beyond the signal extreme (mandatory) |
| Exit | 50% at mean, remainder at opposite edge, or 24 bars |
| Risk | 0.25 to 0.5%; max 2 open |

## Expected profile
Win rate 60 to 75% with small winners (0.5 to 1R). The profile hides a **negative skew**: a few losses larger than average (gaps, breakouts). Expectancy depends critically on the loss tail.

## Regimes
Quiet markets; central bank holds; summer. Fails when a range breaks into a trend.

## Failure modes
1. **Breakout trending**: counter-trend positions accumulate losses.
2. **Averaging down** (never allowed in this playbook).
3. **Event risk**: data and central banks cause breaks.
4. **Cost sensitivity** with small targets.

## What to test hardest
- Distribution of losses: any loss over 1.5R?
- Maximum consecutive losses and the worst week.
- Performance in the 20 largest ADX-spike days.
- Stress costs by +50%.

> Warning: High-win-rate systems feel great until the first large loss. Evaluate on expectancy and worst-case, not on win rate.

{{tool:tpl4}}
`,qs:[{q:'The main hidden risk of mean-reversion systems is:',o:['Low win rate','Negative skew: occasional large losses','No signals','Wide spreads'],a:1,e:'Small frequent wins are offset by rare larger losses when ranges break.'},{q:'This playbook forbids:',o:['Stops','Averaging down','Limit orders','Trading EUR/GBP'],a:1,e:'Adding to losers turns a controlled loss into potential ruin.'}]},

{t:'Playbook 5: failed breakout and sweep reversal',m:16,body:`
## Thesis
Stops and breakout orders cluster beyond obvious highs and lows. A move through the level can run into resting liquidity, then fail if no genuine imbalance follows. Traders who bought the breakout are trapped and must sell, adding fuel to the reversal. The counterparty is the late breakout trader.

## Rules at a glance
| Field | Rule |
|---|---|
| Levels | Prior day high and low |
| Setup | Price trades ≥ 0.1 × ATR(H1) beyond the level, then closes back inside within 3 H1 bars |
| Entry | Next H1 open |
| Stop | Beyond sweep extreme + 0.2 ATR |
| Target | Opposite prior-day extreme or 2R |
| Filter | Skip if D1 ADX > 30 and the sweep is with the trend; skip around tier-1 news |
| Risk | 0.5%, max 2 per day |

## Expected profile
Win rate 40 to 55%, 1.5 to 2R winners. Stops are tight relative to the setup, so costs and slippage must be modelled carefully. Performance varies by session: London sweeps differ from New York sweeps.

## Key tests
1. **Session split**: London vs New York vs Asian sweeps.
2. **Trend filter**: with-trend sweeps against counter-trend sweeps.
3. **Definition robustness**: 0.05, 0.1, 0.2 ATR beyond; 2, 3, 5 bar return.
4. **Random-entry baseline** with identical stops/targets.

## Failure modes
- Genuine breakouts that never return.
- Whipsaw stops just beyond the sweep.
- Data differences: broker highs/lows differ, so your "prior day high" may not equal other traders' levels.

> Try it: Define your sweep rule exactly in the Workbench, then log 100 historical instances without cherry-picking. The "beautiful" examples from social media are survivors.

{{tool:tpl5}}
`,qs:[{q:'The main mechanism claimed for sweep reversals is:',o:['Central bank policy','Stop clusters being triggered and trapped breakout traders exiting','Spread changes','Interest rate changes'],a:1,e:'Stops provide liquidity at the extreme, and trapped traders add reversal pressure.'},{q:'The best way to validate this idea is to:',o:['Collect pretty examples','Log every instance by rule and compute expectancy with costs','Ask followers','Trade larger'],a:1,e:'Only all instances, counted mechanically, reveal expectancy.'}]},

{t:'Playbook 6: weekly carry with trend and volatility filters',m:18,body:`
## Thesis
High-yield currencies earn a premium for bearing risk. Holding them against low-yield funding currencies collects interest (swap) and, on average, has earned additional return because spot has not fallen enough to offset it. The cost is crash risk. Filters on **trend** and **volatility** try to avoid the worst unwinds.

## Rules at a glance
| Field | Rule |
|---|---|
| Pairs | AUD/JPY, NZD/JPY, GBP/JPY, USD/JPY (high-yield vs funding) |
| Carry | Swap on long side positive |
| Trend filter | Price above rising 50-day average |
| Vol filter | VIX below its 50-day average |
| Review | Weekly on Friday close |
| Stop | 3 × ATR(D1); exit on filter breach |
| Risk | 0.4% per trade; JPY crosses count as one position, heat ≤ 1.2% |

## Expected profile
Long stretches of small gains, then a sharp drawdown during a risk-off unwind. Annualised Sharpe in historical studies of diversified carry has been modest (roughly 0.3 to 0.8) with fat left tails.

{{tool:fwd}}

## Tests
1. Include swap in the R calculation (use actual broker swap history if possible).
2. Evaluate the 2008, 2015 to 2016 and 2024 episodes: did the filters exit early?
3. Compare filtered vs unfiltered results to decide whether the filter helps or only adds degrees of freedom.
4. Use bootstrap to examine the max drawdown relative to your tolerance.

## Failure modes
- Retail swaps cut the carry (markup) so the advantage can vanish.
- Filters give late exits; the crash is faster than weekly review.
- Crowding in carry pairs raises unwind risk.
- Correlation: 4 JPY pairs are essentially one position.

{{tool:tpl6}}
`,qs:[{q:'Carry returns are compared to selling insurance because:',o:['Small steady gains with rare large losses','Large steady gains','No risk','Insured by brokers'],a:0,e:'Carry collects small premia until a crash occurs.'},{q:'Four JPY-cross carry trades are best treated as:',o:['Four independent trades','One highly correlated position for risk purposes','Hedged','No risk'],a:1,e:'They share the JPY funding leg and typically move together in unwinds.'}]},

{t:'Choosing, combining and staging your systems',m:16,body:`
## Choose one first
The most common beginner mistake is running five half-tested systems. Your goal is **one validated system** passing the six gates. Only then add a second.

## What makes a good second system
| Property | Reason |
|---|---|
| Different driver | Trend vs reversion, macro vs session |
| Different timeframe | Reduces simultaneous trade clustering |
| Different instruments (partly) | Less correlated exposure |
| Opposite payoff shape | Positive-skew trend + modest-skew reversal can smooth equity |
| Simple to run | You must execute both flawlessly |

Combined volatility: with two equal-risk systems and correlation 0.3, portfolio vol is 0.81 of one alone; at 0.7 it is 0.92 (Course 11, lesson 9).

## Pairings that often work conceptually
- D1 Donchian trend + H1 range mean reversion in different pairs.
- H4 pullback + session-based breakout (different time windows).
- Weekly carry + sweep reversal (very different drivers).

## Combined risk rules
- Total open heat cap (e.g. 3%) across both systems.
- USD exposure counted jointly.
- Shared daily and weekly loss limits.
- Each system's trades logged under its own strategy name in the Workbench.

## Stage plan (example, 12 months)
| Months | Goal |
|---|---|
| 1 to 2 | Learn: Courses 1 to 4 |
| 3 to 4 | Pick a playbook, write rules, 100+ backtest trades |
| 5 | Robustness checks and hold-out run |
| 6 to 8 | Forward test on demo, 50+ trades |
| 9 to 10 | Live pilot at 0.25 to 0.5% risk |
| 11 to 12 | Quarterly review; decide on scale-up or second system |

Timeline varies. The gates matter more than the dates.

> Rule: Do not add complexity until the current system has live evidence and you execute it with 90%+ adherence.
`,qs:[{q:'When should you add a second system?',o:['Immediately','After the first passes the gates and you execute it well','When bored','After one winning week'],a:1,e:'A validated, well-executed first system provides a stable base.'},{q:'A good second system should differ in:',o:['Colour','Driver, timeframe or payoff shape','Broker','Platform'],a:1,e:'Different drivers and payoffs reduce correlation.'}]}
]});

COURSES.push({id:15,level:'A',title:'Event Trading Playbook: Data and Central Banks',hours:5,
blurb:'How to prepare for, trade around or deliberately skip high-impact events: the anatomy of a release, scenario planning, central bank decision structure, data-reading rules and execution under stress.',
outcomes:['Describe the timeline of a high-impact release from positioning to drift','Build a scenario plan with probabilities and expected value','Decompose a central bank decision into statement, projections and press conference','Read payrolls and inflation reports beyond the headline','Choose among staying flat, fading, waiting and trading the reaction'],
lessons:[
{t:'Anatomy of a high-impact event',m:16,body:`
## The timeline
| Phase | What happens | Trading implications |
|---|---|---|
| **Pre-event** (hours to minutes before) | Liquidity thins, positioning adjusts, volatility compresses then rises | Spreads widen; avoid entering new swings |
| **Release (T+0 to T+seconds)** | Algorithms trade the headline versus consensus | Slippage, requotes, platform lag |
| **First reaction (T+seconds to minutes)** | Violent, often overshooting move | Stops can be hit and reversed |
| **Interpretation (T+minutes to hours)** | Components, revisions, commentary analysed; rates and equities confirm or contradict | Cleaner directional information |
| **Drift (hours to days)** | Positioning adjusts to new information | Trend continuation or reversal |

## What drives the size of the reaction
1. **Surprise** (actual minus consensus, standardised).
2. **Regime**: when a variable is the focus of the central bank, reactions are larger.
3. **Positioning**: crowded trades magnify the reversal.
4. **Liquidity**: lower in off-hours or holidays.
5. **Event type**: central bank decisions and US payrolls typically cause the largest moves.

## Measure it yourself
Build an **event study**: list the last 24 occurrences of an event, record the price 5 minutes before, the max/min within 15 minutes and 1 hour, and the close one hour later. Compute average absolute move and how often the first spike reversed. Your numbers for your pair beat any generic claim.

## Execution realities
- Pending orders near the release can be filled at gap prices far from their levels.
- Market makers often widen spreads to 5 to 20 pips for seconds; some brokers freeze execution.
- Many brokers' platform clocks differ; use an official time source.

## Four ways to treat an event
1. **Flat**: skip the event completely (always valid).
2. **Reduced**: hold or open a smaller position if the setup is exceptionally strong.
3. **Fade/react**: wait 5 to 15 minutes and trade the confirmed structure.
4. **Straddle**: bracket orders either side. Costly: slippage and whipsaw make this unprofitable for most retail traders.

> Key idea: Skipping events is a professional decision, not a missed opportunity. Your edge can be in the **afterwards**.
`,qs:[{q:'The first reaction to a data release is often:',o:['Reliable','Violent and prone to overshooting or reversal','Slow','Zero'],a:1,e:'Algorithmic headline trading produces spikes that frequently retrace.'},{q:'Which approach to an event is always valid?',o:['Bracket orders','Staying flat','Max leverage','Moving stops closer'],a:1,e:'Skipping an event is a legitimate risk decision.'}]},

{t:'Scenario planning for a release',m:16,body:`
## The scenario table
Before an event, write 3 to 4 scenarios:
| Scenario | Probability | Expected reaction | Planned action | Result (R) |
|---|---|---|---|---|
| Hot surprise | 25% | USD up 60 to 100 pips | Short EUR/USD after 15 min | +2.0 |
| In line | 50% | Chop, ±25 pips | Skip (no trade) | 0 |
| Soft surprise | 25% | USD down 50 to 90 pips | Long EUR/USD after confirmation | +1.5 or −1 |

> Formula: Expected value = Σ probability × result. If EV (after slippage) is not clearly positive, do nothing.

{{tool:scenario}}

## Estimating probabilities honestly
- Use **consensus distribution**: if forecasts range widely, surprise probability is high.
- Use **history**: how often has the release deviated by more than ±1σ?
- Note **whispers** and market-implied pricing (options-implied event move).
- Avoid anchoring to your preferred outcome.

## Position management rules
1. **No new trades** in the final 10 minutes pre-release (unless pre-planned).
2. If holding: **reduce size** or widen the stop to avoid noise, then recompute 1R.
3. After release: wait for the **first 5 to 15 minutes** to pass, then take only setups that meet your standard triggers.
4. If your scenario did not occur, **do nothing**. There is no obligation to trade.

## The after-event review
Record the actual outcome, price path, your actions and why. Update your probability estimates. Over 30 events you will see whether your scenario probabilities are calibrated.

> Rule: Never use a stop tighter than the expected noise of the event. If the event-implied move is 80 pips, a 20-pip stop is a donation.
`,qs:[{q:'If expected value after slippage is not clearly positive, you should:',o:['Take it anyway','Not trade','Double size','Use leverage'],a:1,e:'Without a positive expected value there is no reason to take the risk.'},{q:'After a release that does not match any of your scenarios, best action is:',o:['Force a trade','Do nothing and review','Add leverage','Remove stops'],a:1,e:'An unplanned outcome is a reason to wait, not to improvise.'}]},

{t:'Central bank decisions: statement, projections, press conference',m:18,body:`
## The structure of a decision day
Most central banks release in stages:
1. **Decision and statement** (rate change or hold; wording changes).
2. **Projections** (e.g. FOMC dot plot and economic projections, on quarterly meetings).
3. **Press conference** (tone, answers to questions), often 30 minutes later: it can reverse the first move.
4. **Minutes** weeks later: confirm or soften the earlier message.

## Hawkish or dovish relative to what?
The reaction depends on **what was priced**, not the headline. Check beforehand:
- Market-implied probability of each rate outcome (from OIS or futures).
- The **forward guidance** language the market expects.
- Key words: "patient", "data dependent", "further tightening", "some", "meaningful". Changes in these phrases are read as shifts.

## The matrix
| Outcome vs pricing | Typical currency reaction |
|---|---|
| Rate as expected, hawkish tone | Stronger |
| Rate as expected, dovish tone | Weaker |
| Surprise hike | Stronger (unless seen as a policy mistake) |
| Surprise cut | Weaker (unless it eases a crisis) |
| Hold, but projections shift hawkish | Stronger |

## Multi-stage behaviour
It is common for the first move on the statement to reverse during the press conference. Plan to **not trade the statement** and to wait for the conference unless you have a specific plan.

## Language-reading practice
Read the previous statement and the new one side by side. List additions, deletions and re-wordings. Rank each as hawkish, dovish or neutral and tally. Compare your reading with the market reaction after the event; this trains your sense of how professionals read it.

## Trading rules for decision days
1. Know the exact time in your timezone; mark the press conference too.
2. Spreads are wider; use limit orders and smaller sizes.
3. If you hold a swing position, assess the gap risk in R and reduce if needed.
4. Prefer to trade the **second move**, after the press conference, aligned with higher-timeframe structure.

> Key idea: Central bank days are about repricing the **path of rates**. Check the 2-year yield: if it moves the same way as the currency, the move has support.
`,qs:[{q:'The central bank press conference matters because:',o:['It is mandatory','It can confirm or reverse the first reaction','It sets spreads','It is irrelevant'],a:1,e:'Tone and answers often shift expectations, sometimes reversing the first move.'},{q:'A hawkish hold with hawkish projections is likely to:',o:['Weaken the currency','Strengthen the currency (relative to pricing)','Do nothing','Always fail'],a:1,e:'If the guidance is more hawkish than priced, the currency tends to strengthen.'}]},

{t:'Reading data beyond the headline',m:18,body:`
## US payrolls (NFP)
Headline job gains are only one input. Check:
1. **Revisions** to the prior two months (often larger than the headline surprise).
2. **Unemployment rate** and **participation**.
3. **Average hourly earnings**: wage inflation is critical for the Fed.
4. **Sector composition** (government vs private).
5. **Household vs establishment survey** divergence.

A weak headline with strong wages and upward revisions can be USD-positive.

## Inflation reports (CPI, PCE)
- **Core** vs headline: central banks focus on core and "supercore" (services ex-housing).
- **Month-on-month** change matters more for immediate reaction than the year-on-year figure.
- **Components**: shelter, services, goods; persistence matters.
- The market compares the **annualised** monthly pace to the central bank's target.

## PMIs and surveys
Above 50 suggests expansion. Sub-indices (new orders, prices paid, employment) give leading information. Flash estimates arrive earlier than finals and often move markets more.

## Retail sales, GDP, trade
Less market-moving on their own but contribute to the broader narrative. GDP is a slow, backward-looking data series: markets care about **revisions and details** (consumption vs inventories).

## Practical decision rules
1. Fix your **key variable** for each event (e.g. for CPI: core MoM).
2. Define beforehand what counts as a hawkish/dovish surprise (e.g. ±0.1 vs consensus).
3. Wait for rate markets to confirm, then take only your pre-defined setups.
4. Be aware of **conflicting signals**: when components disagree, expect two-way volatility.

## Revision risk
Initial releases are estimates. Large revisions can reverse a narrative a month later, which is why the market watches revisions and trends rather than single prints.

## Calendar habits
- Mark times in both local time and UTC.
- Note holiday schedules: US, UK and Japan holidays change liquidity.
- Subscribe to central bank calendars.
- Keep an **event log** in your journal: your plan, reaction, and what you learned.
`,qs:[{q:'Why check NFP revisions?',o:['They are tiny','They can exceed the headline surprise and change the picture','They are fixed','They set spreads'],a:1,e:'Revisions to prior months can be large and alter the read of the labour market.'},{q:'The 2-year yield is useful on release day because:',o:['It shows how rate expectations changed','It is the VIX','It sets spreads','It gives volume'],a:0,e:'Front-end yields reflect policy expectations that drive FX.'}]},

{t:'Execution under stress and post-event review',m:14,body:`
## Execution checklist
1. **Platform health**: check connection, time sync and server load before the event.
2. **Order type**: avoid market orders at the print; prefer limit orders after the first minute.
3. **Spread filter**: do not enter if the spread exceeds a set multiple of normal.
4. **Position size**: compute with a wider stop and a slippage allowance: 1R might lose 2R in a gap.
5. **Alternative exit**: know how to close positions if your platform fails (phone number, mobile app).
6. **Margin**: assume margin requirements may be raised ahead of events.

## Common mistakes
- Tightening stops before an event (they trigger on noise).
- Adding to a position after a spike (late entry, small room).
- Trading the first move without a trigger.
- Revenge trading after a whipsaw.
- Ignoring that the event happens at a different time of day than you assumed.

## The post-event review (10 minutes)
Record:
- The outcome versus consensus and your scenario probabilities.
- Price path in the first 5, 15, 60 minutes.
- What you did, whether it followed the plan, and results in R.
- What the 2-year yield did.
- One improvement.

After 20 events, compute: average absolute move, how often the first move reversed, and the expectancy of your event trades. If negative, skip events.

## Build an event log in the Workbench
Create a strategy named "Event trades" and log each trade there with the emotional state and notes. Use the Verdict tab to see the segment performance.

## Course summary
Event trading rewards **preparation, small size and patience**. The edge is rarely in being first; it is in knowing what is priced and acting only when the structure and your plan agree.

> Warning: If you cannot absorb a 3R to 5R gap loss, do not hold positions through events.
`,qs:[{q:'Before an event you should size the position assuming:',o:['No slippage','A wider effective stop and slippage allowance','More leverage','No stop'],a:1,e:'Gaps and slippage can multiply a planned 1R loss.'},{q:'The best use of a post-event review is to:',o:['Brag','Improve calibration of scenario probabilities and discover whether event trading has positive expectancy','Skip logging','Add leverage'],a:1,e:'Reviewing compares plans with outcomes and tests whether the activity has edge.'}]}
]});
