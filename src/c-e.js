COURSES.push({id:7,level:'A',title:'Price Action, Auction Theory and Order Flow',hours:6,
blurb:'Read markets as an auction: balance and imbalance, value and acceptance, liquidity and sweeps, range and trend days, and what order-flow tools can and cannot show in spot FX.',
outcomes:['Describe price as an auction moving between balance and imbalance','Define swings, liquidity pools, sweeps and imbalances in testable terms','Separate real breakouts from failed breakouts using acceptance and retests','Classify trend days and range days and adapt tactics','Use futures volume and tick volume honestly as proxies for flow'],
lessons:[
{t:'Auction market theory for currency traders',m:18,body:`
## Price as an auction
Auction market theory (AMT), developed from Market Profile work at the Chicago Board of Trade, says that markets exist to facilitate trade. Price moves to find the level where buyers and sellers transact most readily: **fair value**. When it is accepted there, the market is in **balance** (a range). When one side overwhelms, price leaves balance in an **imbalance** (a trend) until it finds a new area of acceptance.

## Key terms
| Term | Meaning |
|---|---|
| Value area | The price range containing about 70% of the session's trading activity |
| Point of control (POC) | The single price with the most activity |
| Acceptance | Price trades inside a zone for an extended period and returns to it |
| Rejection | Price enters a zone and quickly leaves, with little trading there |
| Initial balance | The first hour (or so) of a session's range, a reference for the day type |
| Rotation | Price moving back and forth inside a range |

## The core questions
1. Is the market in **balance** or **imbalance** right now?
2. Where is **value** (prior session's value area, POC)?
3. Is price being **accepted** or **rejected** at this location?
4. What would show the balance has ended: a close and acceptance outside the range?

## FX caveat: no central volume
Market Profile uses volume at price. Spot FX has no consolidated volume. Practitioners approximate with (a) **FX futures volume** (CME 6E, 6B, 6J), (b) **tick volume** (price changes per bar), or (c) **time at price** (TPO profiles, which use time instead of volume). All are imperfect proxies. They are good for *relative* statements (heavy vs light trading at a level), poor for absolute claims.

## Heuristics (testable, not laws)
- A move out of a range that **fails to find acceptance** and returns inside often travels to the other side of the range.
- A move that **holds outside** value for a couple of periods and retests the edge as support/resistance often continues.
- Low-volume areas between two high-volume areas tend to be traversed quickly ("air pockets").

> Key idea: AMT supplies a vocabulary (balance, acceptance, rejection) that turns subjective chart reading into questions you can test with rules in the [[Workbench|#bench]].
`,qs:[{q:'In auction theory, "acceptance" outside a range most suggests:',o:['False breakout','A new value area forming: possible trend continuation','No trading','Wider spreads'],a:1,e:'If price trades and holds outside the old range, the market may be re-establishing value there.'},{q:'Why is volume at price hard to use in spot FX?',o:['Too many pairs','No consolidated volume across venues','FX is illiquid','Volume is illegal'],a:1,e:'OTC fragmentation means no single tape. Futures volume or tick volume are only proxies.'}]},

{t:'Structure, liquidity pools, sweeps and imbalances',m:18,body:`
## Popular terms, translated
Retail "smart money concept" material uses names like *break of structure*, *liquidity grab*, *fair value gap* and *order block*. The ideas are old (swing analysis, stop clusters, gaps) in new vocabulary. Treat them as hypotheses and define each precisely enough to test.

| Concept | Testable definition |
|---|---|
| Swing high/low | A bar with N lower highs (lows) on each side, N fixed (e.g. 3) |
| Break of structure (BOS) | A **close** beyond the last swing high (low) in the trend direction: continuation |
| Change of character (CHoCH) | A **close** beyond the last swing low (high) against the trend: first sign of reversal |
| Liquidity pool | Clustered stop orders beyond obvious highs/lows: equal highs, equal lows, prior day/week extremes, round numbers |
| Sweep (liquidity grab) | Price trades beyond the pool by up to x × ATR, then **closes back inside** within k bars |
| Imbalance / fair value gap | A three-bar pattern where bar 1's high is below bar 3's low (bullish) so bar 2 trades with no overlap |
| Order block | The last opposing candle before an impulsive move; supposed institutional order zone (weak evidence; define and test, do not assume) |

## Why sweeps can work
Stops cluster behind obvious levels. When price reaches the cluster, forced orders add liquidity for whoever wants to take the other side, producing a spike, then a reversal if no genuine imbalance follows. This is a plausible **mechanism**; whether it is profitable **after costs** is an empirical question.

## Testing a sweep idea (example specification)
> Example: On H1, mark the prior day's high. If price trades above it by ≥ 0.1 ATR and an H1 candle closes back below it within 3 bars, go short at next open. Stop = sweep high + 0.2 ATR. Target = prior day's low or 2R, whichever first. Skip if daily trend is strongly up (50 EMA slope) and ADX > 30.

Run it for 100+ trades with costs. If it passes the Course 11 gates, you have evidence. If not, drop it regardless of how convincing the story sounds.

## Imbalances as magnets
Gaps in price (fast, one-directional moves with few overlapping bars) are sometimes retraced because liquidity was thin there. Again: plausible, testable, not guaranteed.

> Warning: Terminology bundles are sold as secret institutional knowledge. Nothing in them replaces expectancy, sample size and risk control.
`,qs:[{q:'A "sweep" is best defined in a testable way as:',o:['Any big candle','Price trades beyond an obvious level then closes back inside within a few bars','A news spike','A gap on Sunday'],a:1,e:'A precise definition (beyond level, then close back inside within k bars) can be coded or logged consistently.'},{q:'Why are "order blocks" described cautiously here?',o:['They are illegal','The evidence that they mark institutional orders is weak: define and test them','They always work','They are too small'],a:1,e:'The narrative is plausible but unproven. Only your own tested statistics can validate it.'}]},

{t:'Ranges, breakouts and failed breakouts',m:18,body:`
## Anatomy of a range
A range has repeated tests of upper and lower boundaries, falling volatility toward the middle, and no sustained closes outside. Inside the range, **mean reversion** (fade the edges) works; at breakout, **momentum** works. The skill is knowing which regime you are in.

## Is the breakout real? A checklist
1. **Close** beyond the boundary, not only a wick.
2. **Expansion**: breakout bar range ≥ 1.2 × ATR.
3. **Acceptance**: next bars hold beyond the boundary; a retest holds the old edge as support/resistance.
4. **Context**: breakouts in the direction of the higher-timeframe trend succeed more often.
5. **Room**: no immediate opposing level within 1.5R.

## Failed breakouts (traps)
When price breaks a boundary, attracts breakout traders and stops, and then **closes back inside**, trapped traders become fuel: their exits push price back through the range. A failed breakout with a swift return is one of the highest-quality reversal setups discussed by practitioners, **when the range itself was well-defined**. Specify: re-entry within ≤ 3 bars, stop beyond the failed extreme, target the opposite side.

## Session-based structure
- **Asian range → London**: The Asian session often builds a range; London breaks one side, sometimes sweeps both. Define the range by clock (e.g. 00:00 to 07:00 UTC), filter small/large ranges by ATR.
- **Opening range breakout (ORB)**: the first 30 to 60 minutes of London or New York.
- **Day type** (from the initial balance): normal day (range stays within IB), trend day (IB broken early with follow-through), double-distribution day.

## Tactics by regime
| Regime | Tactic | Stops |
|---|---|---|
| Range | Fade edges, take profits at the middle/opposite edge | Beyond the range + buffer |
| Breakout | Enter on close/retest in direction | Back inside range |
| Trend | Pullback entries, trail | Below last swing |
| Transition | Reduce size or stand aside | n/a |

> Rule: Decide the regime **before** choosing the setup. Use ADX, range width vs ATR, and the last swings to label it, and write the label in your log.
`,qs:[{q:'A breakout bar is most convincing when it:',o:['Has only a wick beyond the level','Closes beyond the level with range expansion and later holds on a retest','Appears at rollover','Is small'],a:1,e:'Close, expansion and acceptance are the best signs of genuine follow-through.'},{q:'Which tactic fits a well-defined range?',o:['Buy every breakout','Fade the edges with stops beyond the range','Hold through news','Remove stops'],a:1,e:'Ranges favour mean reversion at the edges, with a stop where the range is invalidated.'}]},

{t:'Trend legs, pullbacks and measured moves',m:16,body:`
## Anatomy of a trend
Trends move in **legs** (impulses) separated by **corrections** (pullbacks). Impulses are fast, with few overlapping bars and strong closes; corrections are slower and overlapping. Entry quality depends on the pullback:
| Pullback type | Characteristics | Interpretation |
|---|---|---|
| Shallow (< 38% of prior leg) | Brief, shallow bars, closes near highs | Strong trend: continue |
| Normal (38 to 62%) | Orderly, overlaps | Standard entry zone |
| Deep (> 62%) | Slow, large counter-moves | Trend at risk |

## Common structures
- **Flag/pennant**: tight consolidation after an impulse; breakout continues, with a target near the length of the first leg.
- **ABC correction**: three-wave pullback; the C leg often equals the A leg.
- **Higher-low "stair" pattern**: successive pullbacks failing at higher levels.

## Measured moves
Targets can be projected: 1:1 leg equality; 127.2% and 161.8% extensions. Use them to check **reward:risk potential**, not as certainties. Many traders take partial profit at the first projected zone and trail the rest.

## Wyckoff cycle
Wyckoff described markets in four phases: accumulation (range, absorption), markup (trend up), distribution (range, supply), markdown (trend down). It organises context: buy pullbacks in markup, avoid longs in distribution. The detail-level labels (springs, upthrusts) are subjective; the broad cycle is a useful regime map.

## Trailing and scaling
- **Structure trail**: move the stop beyond the last swing low (long) on each new higher low.
- **ATR trail**: stop = highest high − k × ATR (e.g. k = 3), never moved against you.
- **Partial profits**: banking 50% at 1.5 to 2R reduces variance, but also reduces expectancy if the trend is strong. Test both in the Workbench.

> Key idea: Trends reward patience in trade management more than precision in entry. Many strategies live or die on how they handle winners.
`,qs:[{q:'A shallow pullback (under 38%) in a trend generally implies:',o:['Trend exhaustion','Strong trend momentum','Range','Reversal'],a:1,e:'Shallow pullbacks reflect strength: buyers (in an uptrend) step in quickly.'},{q:'Measured-move targets should be used primarily to:',o:['Guarantee exits','Evaluate whether reward:risk is adequate','Predict news','Set leverage'],a:1,e:'They give a rough sense of room, helping check R multiple potential before entry.'}]},

{t:'Order flow in FX: what you can and cannot see',m:16,body:`
## What order flow means
Order flow analysis studies the sequence of buy and sell **market orders** hitting resting **limit orders**. Aggressive buyers lift offers; aggressive sellers hit bids. Imbalance between them moves price.

## What retail can see
| Data | Where | Quality |
|---|---|---|
| Tick volume | Any FX platform | Measures number of price changes, correlated with true volume but not equal to it |
| Broker DOM | Some platforms | Reflects one broker's own book |
| FX futures (CME 6E etc.) | Futures brokers | True traded volume, bid/ask volume, DOM: the best public proxy |
| COT | CFTC weekly | Slow, positioning only |
| Broker sentiment | Some brokers | One broker's clients, contrarian use |

## Concepts, using futures data
- **Delta**: volume at the ask minus volume at the bid. Positive delta shows aggressive buying.
- **Absorption**: heavy aggressive selling that fails to push price lower shows passive buyers absorbing the flow: potential support.
- **Exhaustion**: a volume spike at a high without follow-through.
- **Stacked imbalances / initiative moves**: sequences of strongly one-sided prints: a sign of conviction.
- **Footprint charts** show bid/ask volume at each price in each bar.

## Cautions
1. Futures volume is a **sample** of the whole FX market, and its relationship with spot varies.
2. Order flow is **short-horizon** information: it helps timing within a setup, not choosing the idea.
3. Costs, latency and data fees can erase benefits at retail scale.
4. Many "absorption" calls are made in hindsight. Define them as rules and test.

## Using it without overreach
A reasonable retail use: at a pre-defined level (from your levels work), watch futures delta or tick volume for confirmation: *did aggressive selling fail at resistance?* Make that a **filter** in your plan and measure whether it improves expectancy over 100 trades.

> Warning: Do not buy data or tools promising to "see the banks' orders". Nobody outside the large dealers sees the whole flow. Your edge comes from tested rules and risk control.
`,qs:[{q:'Which public data best approximates true traded volume in FX?',o:['Tick volume','CME FX futures volume','Broker sentiment','Spreads'],a:1,e:'Futures are centrally traded and provide real volume, even though they represent only part of the market.'},{q:'Absorption describes:',o:['Heavy aggressive selling that fails to push price down, as passive buyers absorb it','A gap','Fast moves','Low spreads'],a:0,e:'When large selling cannot move price lower, passive buyers are taking the flow.'}]}
]});

COURSES.push({id:8,level:'P',title:'Systematic and Quantitative Trading',hours:8,
blurb:'The statistics and engineering behind systematic strategies: return distributions, Sharpe error bars, backtest design, multiple-testing corrections, factor strategies, volatility targeting and code.',
outcomes:['Decompose a strategy into signal, sizing, execution and risk','Compute and interpret mean, variance, skew, kurtosis and autocorrelation of returns','Quantify the uncertainty in a Sharpe ratio','Design a backtest that avoids look-ahead, survivorship and cost errors','Explain carry, momentum and value factors and volatility targeting','Write a minimal vectorised backtest in Python'],
lessons:[
{t:'Anatomy of a systematic strategy',m:16,body:`
## Four components
1. **Signal**: a function of data returning a forecast or a direction (e.g. +1 long, −1 short, 0 flat, or a continuous score).
2. **Portfolio construction / sizing**: how much to hold per signal and per instrument given risk and correlation.
3. **Execution**: how orders are placed and costs managed.
4. **Risk management**: limits that override signals (drawdown rules, exposure caps).

A common error is to fix the signal and ignore the others. Sizing and costs often decide whether a signal is tradable.

## Types of signal
| Type | Example | Horizon |
|---|---|---|
| Time-series (trend) | Long if price > 100-day average | Weeks to months |
| Cross-sectional | Long the top 3 currencies by carry, short the bottom 3 | Weeks to months |
| Mean reversion | Short when price > 2σ above 20-day mean | Hours to days |
| Event/seasonal | Positioning ahead of fixings or data | Minutes to days |
| Fundamental | Rate spread change, term-of-trade models | Days to months |

## Return decomposition
> Formula: Strategy return = forecast skill × leverage − costs.

Skill is tiny (information coefficient of 0.02 to 0.05 is considered good); you earn it only by **many independent bets** (breadth), which is why diversified systematic funds trade many instruments.

> Formula (Fundamental Law of Active Management): IR ≈ IC × √breadth

Doubling the number of independent bets raises the information ratio by √2, a gentler path to improvement than trying to double your skill.

## Discretion vs systematic
A *discretionary* trader is a system whose rules live in their head. If you cannot state them, you cannot test them. The **Workbench** forces you to write them. Many professionals blend: a systematic framework with a limited, rule-based discretion budget.

## Retail realities
Retail systematic traders face: higher costs, limited instruments, broker-specific data, and psychological execution. Advantages: no capacity limits, flexibility, no career risk. Design for them.
`,qs:[{q:'The Fundamental Law implies that doubling independent bets (same skill) raises information ratio by about:',o:['2×','1.41×','4×','No change'],a:1,e:'IR ≈ IC × √breadth, so doubling breadth multiplies IR by √2.'},{q:'Which component is often ignored but decisive?',o:['Colour theme','Sizing and costs','Chart type','Broker logo'],a:1,e:'Costs and sizing can turn a good signal into a loser or a modest signal into a viable strategy.'}]},

{t:'Statistics for traders',m:22,body:`
## Returns
- **Simple return**: (P₁ − P₀) / P₀.  **Log return**: ln(P₁ / P₀), additive across time.
- For R-multiples, treat each trade's R as an observation.

## Distribution moments
| Moment | Meaning | Trading consequence |
|---|---|---|
| Mean | Average return | The edge |
| Variance / σ | Dispersion | Risk, drawdown scale |
| Skewness | Asymmetry | Trend systems: positive skew. Carry/mean reversion: negative skew |
| Kurtosis | Tail weight | FX returns are fat-tailed: big moves are far more common than a normal curve says |

Under a normal distribution, a 5σ daily move should occur about once in 14,000 years; FX has had several in a few decades. Never size to a normal-distribution worst case.

## Standard error and confidence intervals
For n independent observations, the standard error of the mean is σ / √n. A 95% confidence interval is mean ± t × SE.

## The Sharpe ratio has big error bars
> Formula: SE(Sharpe, annual) ≈ √((1 + 0.5 × SR²) ÷ T), T in years.

A strategy with annualised Sharpe 1.0 after 5 years has SE ≈ √(1.5 / 5) = 0.55. The 95% interval is roughly 1.0 ± 1.07, i.e. about −0.07 to 2.07, so even a respectable Sharpe is statistically fragile over five years. To be 95% sure that SR > 0 you typically need SR × √T ≳ 2: for SR = 0.5, T ≈ 16 years.

## Autocorrelation
Serial correlation of returns (or trade outcomes) breaks the independence assumption behind standard errors and simple Monte Carlo. Trend systems have positively autocorrelated returns at some horizons; losses can **cluster**. Check by computing correlation between each trade and the next; use block bootstrap if significant.

## Regimes and non-stationarity
FX volatility and correlations change with policy and risk regimes. A statistical estimate is only valid insofar as the future resembles the sample. Stress-test across regimes.

{{tool:validator}}
`,qs:[{q:'Annual Sharpe 1.0 over 5 years. Approximate standard error of the Sharpe?',o:['0.1','0.3','0.55','1.5'],a:2,e:'√((1 + 0.5)/5) = √0.3 ≈ 0.55.'},{q:'Why can normal-distribution VaR mislead in FX?',o:['FX returns have fat tails','FX has no volatility','Returns are uniform','Prices are fixed'],a:0,e:'Extreme moves occur far more often than a normal distribution implies.'}]},

{t:'Backtesting design and pitfalls',m:22,body:`
## Engines
- **Vectorised**: operate on entire arrays (pandas). Fast, simple, good for daily rules; poor at path-dependent details (intrabar stop/target order, partial fills).
- **Event-driven**: step through bars or ticks, simulate orders. Slower, more realistic. Needed for intrabar management and execution modelling.

## Data issues
- **Broker-specific feeds**: prices differ across brokers (spreads, timestamps, server-time offsets).
- **Bid vs ask**: Most free data is bid. Longs fill at ask, so add the spread; stops on shorts trigger on ask.
- **Gaps and missing bars**, weekend candles from server time offsets.
- **Time zones and daylight saving**: a London-open rule drifts by an hour twice a year if you use fixed server time.
- **Resampling look-ahead**: building H4 bars from M1 and using the H4 close *before* the bar ends.

## Common failures
| Pitfall | Effect |
|---|---|
| Look-ahead bias | Inflated results from information not available then |
| Survivorship / selection bias | Testing only on assets chosen with hindsight |
| Overfitting / data snooping | Parameters tuned to noise |
| Ignoring costs | Spread, commission, slippage and swap understate costs |
| Unrealistic fills | Assuming limit orders fill whenever price touches |
| Small samples | Noise dominates |

## Overfitting corrections
Test many variants and the best will look good by chance. Corrections:
- **Hold-out / out-of-sample** (used once).
- **Walk-forward analysis**: optimise in a rolling window, test the next block.
- **Deflated Sharpe ratio** (Bailey and López de Prado, 2014): adjusts the Sharpe for the number of trials and non-normality.
- **White's Reality Check / Hansen's SPA**: test whether the best of many rules beats a benchmark after accounting for data snooping.
- **Purged cross-validation** for time-series.
- **Bonferroni-style thresholds** (see Course 11).

## Realistic cost model for FX
Cost per trade = half-spread on entry + half-spread on exit + commission + slippage allowance (larger for stops and news). Use **time-varying spreads** where available (wider at rollover and news).

## Documentation
Record dataset, date range, parameter values, number of variants tested, cost assumptions and random seed. A result you cannot reproduce is not a result.
`,qs:[{q:'Building an H4 bar from M1 data and using its close before the bar completes is:',o:['Valid','Look-ahead bias','Slippage','Survivorship'],a:1,e:'The H4 close was not known until the bar ended.'},{q:'Deflated Sharpe ratio addresses:',o:['Slippage','Multiple testing and non-normality','Margin','Commission'],a:1,e:'It adjusts the Sharpe for the number of strategies tried and distribution shape.'}]},

{t:'Performance metrics and what good looks like',m:18,body:`
## Formulas
| Metric | Formula | Notes |
|---|---|---|
| CAGR | (End / Start)^(1/years) − 1 | Compounded growth |
| Volatility | σ(returns) × √periods | Annualise: daily × √252 |
| Sharpe | (mean return − risk-free) ÷ σ, annualised | Penalises upside volatility too |
| Sortino | (mean − target) ÷ downside deviation | Penalises only downside |
| Max drawdown | max(peak − trough) ÷ peak | Worst peak-to-trough |
| Calmar | CAGR ÷ max drawdown | Return per unit of worst pain |
| Profit factor | Gross profit ÷ gross loss | Trade-based |
| Ulcer index | √mean(drawdown²) | Depth and duration of drawdown |
| Expectancy (R) | Mean of R | Per-trade edge |

## Benchmarks (honest ranges)
- Long-run FX trend-following and carry portfolios: gross Sharpe commonly in the 0.3 to 1.0 range, lower after costs and in recent decades.
- A live diversified systematic fund with Sharpe above ~1 is excellent; **above 2 is rare and should trigger audits for errors or hidden tail risk**.
- Discretionary retail backtests reporting Sharpe 3+ almost always contain look-ahead, no costs, or too few trades.

## Match metric to purpose
- Judging **edge**: expectancy and its confidence interval.
- Judging **ride quality**: max drawdown, Calmar, time under water.
- Judging **tail risk**: skew, worst day, expected shortfall.
- Comparing **different strategies**: volatility-scale them first, or compare Sharpe.

## Expected shortfall (CVaR)
VaR at 95% gives a threshold; **expected shortfall** averages the losses beyond it. It addresses what happens in the tail, which is what damages accounts.

## Return on margin vs return on equity
Report returns relative to **equity at risk**, not margin used. A "200% return" on margin from a small account sizing is meaningless without drawdown.

> Rule: Never judge a strategy by return alone. Always pair return with a risk measure and a statement of sample size.
`,qs:[{q:'A retail backtest shows Sharpe 3.5 across 60 trades. Most likely:',o:['Elite performance','Errors, no costs, small sample, or luck','Perfect system','Regulatory result'],a:1,e:'Such a figure on a tiny sample is overwhelmingly likely to reflect bias or luck.'},{q:'Calmar ratio is:',o:['Sharpe ÷ drawdown','CAGR ÷ max drawdown','Profit ÷ trades','Return × volatility'],a:1,e:'Calmar relates annual return to the worst peak-to-trough decline.'}]},

{t:'FX factor strategies and volatility targeting',m:22,body:`
## The classic FX factors
| Factor | Idea | Typical implementation |
|---|---|---|
| **Carry** | High-yield currencies earn more than they lose | Rank G10 by 3-month forward points or short-rate; long top, short bottom |
| **Momentum** | Recent winners keep winning | Long currencies with the best 1 to 12 month returns, short the worst |
| **Value** | Cheap currencies mean-revert over years | Rank by REER or PPP deviation |
| **Trend (time-series)** | Each currency's own past return predicts the future | Long if above N-day average, short if below |

Academic evidence: carry (e.g. Lustig, Roussanov and Verdelhan 2011), momentum (Menkhoff, Sarno, Schmeling and Schrimpf 2012), time-series momentum across assets (Moskowitz, Ooi and Pedersen 2012). Returns have been modest after costs, with long drawdowns, and have decayed in some periods.

{{tool:fwd}}

## Combining factors
Carry and momentum have different crash profiles: carry crashes in risk-off spikes; trend can profit by shorting the crashing high-yielders but loses at turning points. Their low correlation produces better combined risk-adjusted returns than either alone.

## Volatility targeting
Scale each position inversely to its realised volatility so every position contributes similar risk:
> Formula: position size = (target volatility × capital) ÷ (instrument volatility × price × contract size)

When vol rises, exposure shrinks; when vol falls, exposure grows. This stabilises risk and tends to improve Sharpe by reducing exposure before drawdown clusters. It is the quantitative version of "risk 1R per trade with an ATR stop".

## Currency strength as a factor lens
The strength meter ranks currencies by their performance against all others, a simple cross-sectional momentum proxy.

{{tool:strength}}

## Practical constraints for retail
- Rebalance weekly or monthly to minimise costs.
- Use swap-cost-aware carry (retail swaps include markup and often penalise carry).
- Limit leverage; carry portfolios can lose 10 to 20% in a few days of crisis.
- Always include a volatility or drawdown **filter**.
`,qs:[{q:'Volatility targeting reduces position size when:',o:['Volatility falls','Volatility rises','Spreads narrow','Trends form'],a:1,e:'Position size is inversely proportional to volatility, so exposure shrinks as vol rises.'},{q:'Which pair of factors are often combined because of different crash profiles?',o:['Carry and trend/momentum','Carry and carry','Spread and slippage','RSI and Stochastic'],a:0,e:'Carry crashes in risk-off; trend can adapt. Combining them diversifies.'}]},

{t:'From idea to code: a minimal Python backtest',m:24,body:`
## Why code
Code gives you thousands of tests, exact reproducibility and Monte Carlo at will. It also lets you test cost assumptions quickly. You do not need to be a software engineer: a few dozen lines of pandas cover many strategies.

## Data
Free and low-cost sources include broker exports (MetaTrader), Dukascopy historical downloads, and market data APIs. Always check what price (bid/mid/ask) and time zone you have.

## A vectorised trend backtest (illustrative)
<<<code
import pandas as pd, numpy as np

# df: DataFrame indexed by date with a 'close' column (daily EUR/USD)
df = pd.read_csv("eurusd_daily.csv", parse_dates=["date"], index_col="date")

fast, slow = 50, 200                   # fix before testing, do not optimise
df["ma_fast"] = df["close"].rolling(fast).mean()
df["ma_slow"] = df["close"].rolling(slow).mean()

# signal uses information up to yesterday's close, executed at today's close
df["signal"] = np.where(df["ma_fast"] > df["ma_slow"], 1, -1)
df["pos"] = df["signal"].shift(1)       # shift: avoids look-ahead

df["ret"] = df["close"].pct_change()
cost_per_trade = 0.00005                # 0.5 pip at ~1.00, per position change
df["turnover"] = df["pos"].diff().abs().fillna(0)
df["strat"] = df["pos"] * df["ret"] - df["turnover"] * cost_per_trade

ann = np.sqrt(252)
sharpe = df["strat"].mean() / df["strat"].std() * ann
equity = (1 + df["strat"].fillna(0)).cumprod()
max_dd = (equity / equity.cummax() - 1).min()
print(f"Sharpe {sharpe:.2f}  MaxDD {max_dd:.1%}")
>>>

## The key habit: shift
The single most common bug is using today's signal on today's return. **Always shift the position** so a signal computed at the close is applied to the *next* period's return.

## Bootstrapping trades (illustrative)
<<<code
rng = np.random.default_rng(42)
R = np.array([...])                    # your per-trade R-multiples
n, B = len(R), 5000
means = [rng.choice(R, n, replace=True).mean() for _ in range(B)]
print("P(mean>0):", np.mean(np.array(means) > 0))
print("95% CI:", np.percentile(means, [2.5, 97.5]))
>>>

## Extending the engine
1. Add **volatility targeting**: scale pos by target_vol / rolling_vol.
2. Add **stops** in an event-driven loop using high/low bars (assume the stop fills first if both are touched in the same bar).
3. Add **time-varying costs**.
4. Add **walk-forward**: loop over windows, fit, test, concatenate.
5. Log every parameter set tried for multiple-testing accounting.

## Safety rules
- Paper trade any automated system before risking money.
- Add kill switches (max daily loss, max position).
- Monitor connectivity and unexpected positions; automated systems fail in boring ways.
- Do not run code from untrusted sources against a live account.

> Key idea: The code is the easy part. Honest data handling, cost modelling and statistics are what determine whether the result means anything.
`,qs:[{q:'Why shift the position by one period in a vectorised backtest?',o:['Reduce spreads','Avoid look-ahead: today\'s signal cannot earn today\'s return','Speed','Convention only'],a:1,e:'A signal computed at the close can only be traded afterwards, so it earns the next period\'s return.'},{q:'Before trading an automated system live, you should:',o:['Go all-in','Paper trade, add kill switches and monitor','Disable stops','Use maximum leverage'],a:1,e:'Automation magnifies errors, so testing and safeguards are essential.'}]}
]});
