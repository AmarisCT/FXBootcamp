COURSES.push({id:16,level:'C',title:'TPC Mastery: Trend, Pullback & Confirmation (GBP/USD)',hours:9,
blurb:'The course for your personal strategy: market structure, candle psychology, pullback mechanics, EMA/RSI/MACD/ATR, liquidity, GBP/USD sessions, exact entry rules, risk and the evidence needed to call it an edge.',
outcomes:['Classify 1H structure as bullish, bearish or consolidating, and name the invalidation point','Tell a pullback from a reversal using structure, depth and momentum','Apply the 10-point long and short checklists and the no-trade list','Size every trade from stop distance and risk, after costs','Run the 100-trade evidence process and judge TPC on net expectancy'],
lessons:[
{t:'Strategy overview and the multi-timeframe stack',m:14,body:`
## What TPC is
**Trend, Pullback and Confirmation.** You identify the direction the market is already going, wait for a temporary move against it, and enter when the original direction reasserts. You are not forecasting reversals. You are joining continuation at a better price with a defined invalidation point.

## The timeframe roles
| Timeframe | Job |
| --- | --- |
| 4H | Optional context: major levels and trend |
| 1H | Directional bias: buys only, sells only, or no trade |
| 15M | Setup: pullback into structure or EMA zone |
| 5M | Confirmation: rejection, momentum, minor structure break |
| 1M | Optional refinement, noisier and more cost sensitive |

## Top-down order
1. Decide the 1H bias first. If it is unclear, stop.
2. Find the pullback on 15M only in the bias direction.
3. Wait for 5M confirmation. No confirmation, no trade.
4. Size from the stop, check reward after costs, then enter.

> Rule: Never look for an entry before you have written the 1H bias in one word: buy, sell or none.

> Warning: TPC is a hypothesis from your earlier discussions. It has no verified statistical edge. The last lesson shows how to test it.

{{tool:tpcsessions}}
`,qs:[{q:'In TPC, which timeframe sets the directional bias?',o:['1M','5M','1H','Tick data'],a:2,e:'The 1H chart decides whether to look for buys, sells or no trade.'},{q:'If the 1H bias is unclear, you should:',o:['Trade the 5M anyway','Reduce size and enter','Not trade','Switch to 1M'],a:2,e:'No clear bias means no trade.'}]},

{t:'Market structure: reading trend, range and invalidation',m:18,body:`
## Swing points
A **swing high** is a high with lower highs on both sides; a **swing low** the reverse. Structure is the sequence of these points.

| Structure | Pattern | Action |
| --- | --- | --- |
| Bullish | Higher highs and higher lows | Look for buys |
| Bearish | Lower highs and lower lows | Look for sells |
| Consolidation | Overlapping, no sequence | No trade |

## Impulse versus correction
Impulsive moves are directional, with large bodies and little overlap. Corrective moves overlap, slow, and retrace part of the impulse. TPC trades the correction ending, not the impulse beginning.

## Break of structure and change of character
- **Break of structure (BOS)**: price takes out the prior swing in the trend direction, confirming continuation.
- **Change of character (CHoCH)** or **market structure shift (MSS)**: price takes out the last swing against the trend, a first warning of transition.

## Invalidation
In an uptrend the structural invalidation is the most recent higher low. If it breaks, the bullish premise is gone, and the pullback has become a possible reversal. This price is where your stop belongs.

## Strong and weak trends
Strong: shallow pullbacks, quick resumptions, price riding the 20 EMA. Weak: deep pullbacks, overlapping candles, slowing momentum, equal highs.

> Key idea: You do not need to know why price will go up. You need to know the exact price at which your reason is wrong.

{{tool:tpcpractice}}
`,qs:[{q:'In an uptrend, the usual structural invalidation point is:',o:['The prior high','The most recent higher low','The 200 EMA only','Round numbers'],a:1,e:'Breaking the last higher low breaks the sequence of higher lows.'},{q:'A change of character means:',o:['A break of the last swing against the trend, an early warning','Spreads widening','A new trading session','A guaranteed reversal'],a:0,e:'It is a warning of possible transition, not a guarantee.'}]},

{t:'Candlestick psychology in context',m:16,body:`
## A candle is a summary of a fight
Open, high, low, close. The **body** shows who won the period; **wicks** show rejected prices; the **close location** shows who held control at the end.

| Candle | What it suggests | Needs context |
| --- | --- | --- |
| Long body, small wicks | Strong one-sided pressure | Momentum, continuation |
| Pin bar or hammer | Price rejected an area | Only at a meaningful level |
| Engulfing | Sudden control change | After a pullback, at support |
| Inside bar | Compression, indecision | Breakout direction matters |
| Doji | Balance | Weak alone |
| Morning or evening star | Three-candle turn | Rare and context dependent |

## Confirmation in TPC
A bullish confirmation is a candle (15M or 5M) that closes strongly in the trend direction **after** the pullback reached support or the EMA zone, ideally breaking a minor swing high. A hammer in the middle of nowhere is not confirmation.

## Failed rejection
A rejection wick followed by price closing back through it means the rejection failed. Treat this as information: the level may not hold.

## Learn the behaviour, not the name
For every candle ask: who was in control at the close, where did sellers or buyers give up, and does this change the structure?

> Rule: A pattern without a location and a structure is decoration.
`,qs:[{q:'A bullish pin bar is most meaningful when it appears:',o:['Anywhere','At support or the EMA zone after a pullback in an uptrend','At a random price','During low liquidity only'],a:1,e:'Context and location give the pattern meaning.'},{q:'A rejection wick that is followed by a close back through the wick is:',o:['A stronger signal','A failed rejection','A doji','Irrelevant'],a:1,e:'The rejection did not hold.'}]},

{t:'Pullback mechanics: shallow, deep and failed',m:18,body:`
## Three kinds of pullback
| Type | Description | Action |
| --- | --- | --- |
| Shallow | Small retracement, often to the 20 EMA | Strong trend: good entries, but easy to chase |
| Deep | Larger, toward 50 EMA or 50 to 61.8% retracement | Still valid if structure intact |
| Failed | Breaks the last swing low (uptrend) | Not a pullback: a possible reversal |

## Reference areas
- **20 and 50 EMA zone**: dynamic support in an uptrend.
- **Horizontal levels**: prior swing highs now acting as support (break and retest).
- **Fibonacci retracement**: 38.2, 50, 61.8 percent of the impulse; useful as confluence, not as a rule.
- **Corrective channel**: a sloping counter-trend channel whose break signals resumption.

## Confluence
Two or three independent reasons at one location (EMA zone, prior level, 50 percent retracement) are stronger than one. But confluence you hunt for after the fact is hindsight. Define it before the test.

## Depth versus momentum
A pullback that arrives with large bodies against the trend and breaks the EMA zone is a warning. A pullback of small overlapping candles with falling momentum is typical of a healthy correction.

## Double pullbacks
Sometimes price pulls back, bounces weakly, then retests the zone. The second test can be a better entry or the start of failure: wait for confirmation each time.

> Key idea: The question is never "is it cheap?" but "is the structure still intact and has demand shown up?"

{{tool:tpcpractice}}
`,qs:[{q:'A pullback that breaks the last higher low in an uptrend is:',o:['A shallow pullback','A deep pullback','A failed pullback and possible reversal','A confirmation'],a:2,e:'The structure supporting the trend has been violated.'},{q:'Confluence should be:',o:['Searched for after seeing the outcome','Defined before testing','Ignored','Always five factors'],a:1,e:'Post-hoc confluence is hindsight bias.'}]},

{t:'Your indicators: EMA, RSI, MACD and ATR',m:20,body:`
## Role of indicators in TPC
They **support** structure. They never override it.

## 20 and 50 EMA
EMA weights recent prices more. The 20 EMA is a short-term pace line; the 50 EMA is the broader trend line. In an uptrend, price above both with the 20 above the 50 supports a buy bias. Both flat and tangled means consolidation.

<<<code
EMA_t = alpha * price_t + (1 - alpha) * EMA_(t-1),   alpha = 2 / (N + 1)
>>>

## RSI
Measures momentum from 0 to 100. In uptrends RSI often oscillates between 40 and 80, so a reading near 40 can mark a pullback low. Overbought does not mean reverse. Divergence (price makes a new high, RSI does not) is a warning of exhaustion.

## MACD
The difference of two EMAs (usually 12 and 26) with a signal line. A histogram turning up while above zero in an uptrend can mark momentum resuming after a pullback. It lags, which is why it is secondary.

## ATR
Average true range measures typical movement. It sets stop distance and tells you when a stop is inside the noise. A 10 pip stop with a 15 pip 15M ATR is a donation.

## Redundancy
EMA, RSI and MACD are all derived from price and are correlated. Three agreeing indicators are usually one piece of information said three ways. This is why the Workbench compares variants with and without RSI and MACD.

> Warning: Indicator crossover signals alone are weaker than structure. Your later framework deliberately put structure first.
`,qs:[{q:'Why do many indicators agreeing give less confirmation than it seems?',o:['They are all derived from the same price data and highly correlated','They are random','They are lagging only','They cost spread'],a:0,e:'Redundant inputs add little independent information.'},{q:'The ATR is most useful in TPC for:',o:['Predicting direction','Judging whether a stop is outside normal noise','Finding session times','Counting pips'],a:1,e:'ATR gauges volatility and sensible stop distance.'}]},

{t:'Liquidity, sweeps and false breaks (supplementary)',m:16,body:`
## The idea
Stop orders and breakout orders cluster beyond obvious highs and lows. Price can trade through them to reach that liquidity and then reverse. Observable behaviour, not proof of anyone's intent.

{{fig:tpcsweep}}

## Vocabulary
| Term | Meaning |
| --- | --- |
| Buy-side liquidity | Resting buy orders above highs (including stops of shorts) |
| Sell-side liquidity | Resting sell orders below lows |
| Equal highs or lows | Clear clusters others also see |
| Liquidity sweep | A quick push through a level that closes back inside |
| Displacement | A strong impulsive move leaving imbalance |
| Fair value gap | A gap between candle wicks showing one-sided trade |
| Order block | The last opposing candle before an impulsive move |
| Premium and discount | Upper and lower half of a range |

## How it fits TPC
- A pullback that **sweeps** a minor low and closes back above it, inside an intact uptrend, is a stronger confirmation than a gentle drift into the EMA.
- A sweep **against** the trend is not an entry on its own.
- Previous day and session highs and lows are the common levels.

> Rule: These are supplementary. TPC works or fails without them. Add them only if testing shows they improve net expectancy.

> Warning: Many "smart money" explanations are stories fitted to past charts. Stick to what price actually did.
`,qs:[{q:'A liquidity sweep is best described as:',o:['A guaranteed reversal','A push through a level that cannot hold and closes back inside','A news event','A moving average cross'],a:1,e:'A sweep is observable behaviour and guarantees nothing.'},{q:'In TPC, liquidity concepts are:',o:['Mandatory conditions','Supplementary, added only if testing shows improvement','Replacement for structure','Forbidden'],a:1,e:'The core strategy stays simple unless evidence supports additions.'}]},

{t:'GBP/USD: sessions, news and costs',m:18,body:`
## Why one pair
Specialising removes noise. You learn how GBP/USD usually behaves at the London open, around US data, and at the overlap.

## Sessions
| Session | Typical behaviour |
| --- | --- |
| Asian | Quieter range, sets overnight highs and lows |
| London | Volatility rises, first directional move, retracements |
| London to New York overlap | Highest activity, US data and reversals |
| New York | US-driven moves, fade into the close |

Times shift with daylight saving. The clock below computes them in Pacific Time from your device.

{{tool:tpcsessions}}

## Drivers
Bank of England and Federal Reserve policy, UK and US inflation (CPI), employment (UK labour data, US NFP), GDP, rate expectations and the broader dollar (DXY). Rate differentials between the two economies are the persistent driver.

## Costs
Spread widens at rollover, around news and in thin hours. **Slippage** is the difference between intended and actual fill, worst on fast moves. Your target must offer adequate reward **after** both.

> Rule: Skip trades in the minutes around tier-1 releases unless you have a specific plan. Choosing no trade is a valid decision.
`,qs:[{q:'The highest-activity window for GBP/USD is typically:',o:['Asian session','London to New York overlap','Weekend','Rollover'],a:1,e:'Both major financial centres are open.'},{q:'Spread and slippage should be:',o:['Ignored on scalps','Subtracted when judging whether reward is adequate','Only relevant in backtests','Added to profit'],a:1,e:'Costs are certain and reduce reward, especially on small targets.'}]},

{t:'Exact entry rules, no-trade list and the setup grade',m:20,body:`
## Long checklist
{{tool:tpclong}}

## Short checklist
{{tool:tpcshort}}

## When you should not trade
Consolidation, conflicting timeframe structures, extended price, insufficient reward, unusually wide spreads, major news, revenge trading, premature entries, invalidated structure, and any setup you cannot clearly explain.

> Rule: A no-trade decision is a successful decision when appropriate.

## Entry, stop, target
| Item | Rule |
| --- | --- |
| Entry | After confirmation, ideally a break of the minor swing high or low |
| Stop | Beyond the structural invalidation point, checked against ATR |
| Target | Next structural level, minimum about 1.5R to 2R after costs |
| Management | Decide in advance: fixed target, partial, breakeven or trail. Do not improvise |

## Grading a setup
The grader turns the ten conditions into a 0 to 100 score with an explanation for each point, and treats failed required rules as disqualifying.

{{tool:tpcgrade}}

> Warning: The score is a summary of your checklist, not a probability of winning. A calibrated probability needs hundreds of recorded trades.
`,qs:[{q:'A setup scores 92 but the stop is inside the pullback swing and that rule is required. Result?',o:['Take it','Disqualified','Take half size','Move the stop later'],a:1,e:'Required rule violations disqualify regardless of the numeric score.'},{q:'Where should the stop go?',o:['A fixed 10 pips','Beyond the structural invalidation point','At the EMA exactly','Anywhere that gives 2R'],a:1,e:'The stop should sit where the trade idea is wrong.'}]},

{t:'Risk, position size and expectancy',m:20,body:`
## Size from the stop
Units = risk in dollars divided by (stop distance plus costs) in price terms. Never pick units first.

{{tool:tpcsize}}

## Fixed fractional risk
0.5 percent per trade (range 0.25 to 1) means a 10-loss streak costs about 5 percent, not ruin. Add daily and weekly loss limits in advance, for example stop trading after a 2 percent day or 4 percent week.

## Expectancy
Expected value per trade = win rate x average win (R) minus loss rate x 1R minus cost (R).

{{tool:tpcexp}}

Break-even win rate = (1 + cost) / (1 + average win in R). With 2R winners and 0.1R costs it is 36.7 percent.

## Why costs dominate scalps
A 15 pip stop with 1 pip cost loses 0.07R before the market does anything. On a 5 pip stop, the same cost is 0.2R.

## Streaks and drawdown
Even a real edge produces losing streaks. With a 45 percent win rate, 6 losses in a row happens regularly. A 50 percent loss requires a 100 percent gain to recover, so keep risk small.

> Rule: Never move the stop to avoid the loss, never add to a loser, never raise size after losses.
`,qs:[{q:'With 2R average wins, 45% win rate, 1R losses and 0.1R costs, expectancy per trade is:',o:['+0.25R','+0.90R','-0.10R','0R'],a:0,e:'0.45x2 - 0.55x1 - 0.10 = +0.25R.'},{q:'Position size should be calculated from:',o:['A favourite lot size','Risk amount and stop distance including costs','Confidence','Account size alone'],a:1,e:'Fixed-fraction sizing ties risk to the stop.'}]},

{t:'Proving it: the 100-trade evidence process',m:22,body:`
## Why you must test
TPC is a hypothesis. The only way it becomes an edge is evidence, net of costs.

## Steps
1. **Freeze the rules.** Create TPC in the Workbench. The original rules stay unchanged. Variants are new strategies.
2. **Backtest at least 100 trades**, chronologically, using only information visible at the time. No hindsight labels.
3. **Split the data**: build on an early period, validate on a later one, keep a final out-of-sample period untouched.
4. **Record costs** on every trade (spread and slippage).
5. **Check the statistics**: expectancy with a confidence interval, profit factor, drawdown, longest losing streak.
6. **Forward test on demo** 50+ trades, then a small live pilot.

{{tool:tpcmk}}

## Questions to answer from your own data
- Do I identify structure correctly before entering?
- 15M or 5M execution: which has better net expectancy?
- London or New York?
- Do RSI and MACD filters help, or do I use them to justify an opinion?
- Do I take profits too early?
- Is my risk consistent regardless of confidence?

## Variants to test (one change at a time)
EMA pullback vs horizontal level pullback; rejection candle vs structure break confirmation; shallow vs deep pullbacks; different reward targets; different stop placement; with and without RSI or MACD.

## Reading the result
Every variant you try raises the chance that the best one is luck. The Workbench logs your variants and raises the bar accordingly.

> Rule: Passing an exam, a high win rate, or a fixed trade count does not make you ready for live trading. Net-of-cost evidence, held out of sample, does.
`,qs:[{q:'Why keep original TPC rules frozen and test variants separately?',o:['To save space','So changes do not silently alter what is being tested','Brokers require it','It increases win rate'],a:1,e:'Silent changes make results unattributable and encourage overfitting.'},{q:'What makes a backtest more trustworthy?',o:['More indicators','Out-of-sample data, realistic costs, no look-ahead','A high win rate','Beautiful charts'],a:1,e:'Held-out data and realistic costs guard against overfitting.'}]}
]});
