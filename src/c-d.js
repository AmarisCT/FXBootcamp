COURSES.push({id:11,level:'A',flagship:true,title:'Strategy Lab: Build, Test and Perfect Your Own Edge',hours:10,
blurb:'The capstone. A full research process, from hypothesis to live monitoring, with the statistics professionals use to separate edge from luck. Pair it with the Workbench to run your own strategy through six evidence gates.',
outcomes:['Turn an idea into a falsifiable hypothesis with a clear counterparty','Write rules that a stranger could execute identically','Backtest by hand without look-ahead bias and import results into the Workbench','Read confidence intervals, t-statistics, profit factor and bootstrap drawdowns','Stress-test with parameter sweeps, cost shocks, regime splits and Monte Carlo','Iterate without overfitting using a variant log and multiple-testing penalty','Forward-test, go live small, monitor decay and know when to retire a system'],
lessons:[
{t:'The research cycle and strategy lifecycle',m:16,body:`
## Trading is applied research
Professional systematic firms treat each strategy as a hypothesis tested against data. The cycle:
1. **Observe** something in price, flows or behaviour.
2. **Hypothesise**: why would this exist, and who is on the other side losing?
3. **Specify** exact rules.
4. **Test** on data you have not fitted.
5. **Stress** under changed conditions and costs.
6. **Deploy** small, **monitor**, and **retire** when evidence says the edge is gone.

Your [[Workbench|#bench]] mirrors this as six stages: Hypothesis → Rules → Backtest → Robustness → Forward → Live pilot.

## The edge thesis template
Write four sentences before touching a chart:
- **Counterparty**: who systematically loses to me, and why do they accept it? (hedgers needing a fixed rate, trend-chasing retail, forced sellers, slow-moving institutions)
- **Mechanism**: what causes the price pattern? (flows, risk premium, behavioural bias, information delay)
- **Persistence**: why hasn't it been arbitraged away? (capacity limits, risk, cost, complexity)
- **Failure mode**: under what conditions does it stop working?

If you cannot answer these, you are probably looking at a coincidence in a chart.

## Falsifiability
A hypothesis must be able to fail. "Price tends to bounce at support" cannot fail. "A close back above a prior day's low after a sweep of it produces more than +0.2R expected over the next 20 bars on EUR/USD, GBP/USD, USD/JPY after costs" can be tested and rejected.

## What counts as an edge?
Positive expectancy after realistic costs that is statistically distinguishable from zero in out-of-sample data. Everything else is a story.

> Key idea: Most ideas fail. That is the point of the process: killing bad ideas cheaply, on paper, rather than expensively, with money.
`,qs:[{q:'A good hypothesis must be:',o:['Complicated','Falsifiable and specific','Based on indicators','Popular'],a:1,e:'If it cannot fail a test, it cannot be validated either.'},{q:'The edge thesis question "who is on the other side?" tests for:',o:['Broker quality','A plausible reason the pattern persists','Spread size','Chart colour'],a:1,e:'A durable edge needs a counterparty with a reason to lose.'}]},

{t:'Where edges come from: a hypothesis bank',m:20,body:`
## Four sources
1. **Risk premia**: paid for bearing a risk others avoid (carry earns because it crashes; trend-following pays for enduring whipsaws).
2. **Behavioural**: biases like overreaction, anchoring, disposition effect create predictable patterns.
3. **Structural and flow**: forced or price-insensitive participants (hedgers, index rebalancers, central banks, options hedging, benchmark fixes).
4. **Informational/processing speed**: faster or better interpretation of macro data (hard for retail to win at the millisecond level; possible at the horizon of days via better framing).

## Hypothesis bank (testable starting points)
| # | Idea | Rule skeleton | Evidence level |
|---|---|---|---|
| 1 | Time-series momentum | Long if close > N-day average of closes, else short or flat; D1 | Academic support across currencies (e.g. Moskowitz, Ooi and Pedersen 2012; Menkhoff et al. 2012) |
| 2 | Carry | Long high-yield vs short low-yield; small size; vol filter | Strong evidence, crash risk |
| 3 | Trend pullback | In trend (50 EMA slope), buy pullback to 20/50 EMA with confirmation | Practitioner standard, depends on filters |
| 4 | Range breakout | Asian range break at London open with ATR filter | Mixed, costs matter |
| 5 | Failed-breakout fade | Price closes back inside after sweeping prior day high/low | Practitioner, needs testing |
| 6 | Range mean reversion | Fade Bollinger extremes when ADX < 20 | Regime-dependent |
| 7 | Post-event drift | Trade in the direction of a major data surprise after initial spike | Mixed |
| 8 | Volatility compression | Narrow-range day (NR7) followed by breakout | Mixed |
| 9 | Yield-spread divergence | Trade pair in direction implied by 2-year spread change | Good fundamental logic |
| 10 | Month-end rebalancing | Fade the month's equity-driven USD move into month-end | Weak/unstable evidence |
| 11 | Session seasonality | Directional drift at certain hours (e.g. London open) | Needs data and costs |
| 12 | Round-number reaction | Fade or break psychological levels | Weak alone |

Pick **one** from the first six and make it yours. Do not mix three ideas into a "system" to hedge your uncertainty: that multiplies parameters and obscures what works.

## Anti-edges (common traps)
- An indicator crossover with no thesis.
- Patterns found by scrolling charts until one looked profitable (data mining).
- A strategy that only works on the last six months.
- Strategies whose profits require tiny stops (costs eat them).
- "Holy grail" combos from social media.

> Rule: Your starting point is a simple idea with a clear rationale and few parameters. Complexity can be added only when data demands it, one change at a time.
`,qs:[{q:'Which statement about carry is most accurate?',o:['Risk-free','Earns a premium for bearing crash risk','Works only in ranges','Not documented in research'],a:1,e:'Carry has strong empirical support but suffers sharp crashes when volatility spikes.'},{q:'You combine five indicators to "diversify" your uncertainty. The main problem is:',o:['Platform limits','More parameters and ambiguity make evidence harder to interpret and overfitting likelier','Lower spreads','No downside'],a:1,e:'More degrees of freedom raise the chance of fitting noise and make it unclear what drives results.'}]},

{t:'Writing unambiguous rules',m:16,body:`
## The stranger test
Your rules are complete when a stranger could take your document and your chart and take **exactly the same trades** you do, without asking you anything.

## The ten fields (Workbench Rules tab)
1. Market and pairs
2. Timeframes
3. Edge thesis
4. Setup conditions
5. Entry trigger
6. Stop placement
7. Targets and management
8. Risk per trade and limits
9. No-trade filters
10. Review schedule and kill criteria

## Replace words with measurements
| Vague | Measurable |
|---|---|
| "Strong uptrend" | D1 close above a 50 EMA that rose over the last 10 bars |
| "Pullback to support" | H4 low within 0.25 ATR of the 50 EMA |
| "Bullish candle" | Close in top 40% of range, close above prior bar's high |
| "Near a level" | Within 0.3 ATR of the zone |
| "Enough room" | Next opposing level ≥ 2R away |
| "Quiet market" | ATR(14) below its 50-bar average |

## Worked example (pseudo-code)
> Example: IF D1.close > D1.EMA50 AND slope(D1.EMA50, 10) > 0 AND H4.low within 0.25×ATR(H4,14) of H4.EMA50 AND H4.close > H4.open AND H4.close in top 40% of range THEN place buy-stop at H4.high + 1 pip. Stop = H4.swingLow(10 bars) − 0.25×ATR. Reject if stop < 1×ATR or > 3×ATR. Cancel order if not triggered in 3 bars.

## Discretion budget
If you retain any discretion, write exactly where: e.g. "may skip if a tier-1 event is within 2 hours". Everything else is mechanical. Unlimited discretion makes testing impossible, because you cannot replay your own judgment.

## Parameter hygiene
Choose conventional values (14, 20, 50, 200) before testing. Every extra parameter you tune costs degrees of freedom. A rule of thumb: for each tuned parameter you want at least 50 to 100 trades of out-of-sample data.

Open the Workbench, click **Create from example**, and read the example to see a complete rule set. Replace it with yours.
`,qs:[{q:'Which rule is measurable?',o:['Buy near strong support','Buy when H4 close is within 0.25 ATR of the 50 EMA and above the previous bar high','Buy when the chart looks bullish','Buy on clear momentum'],a:1,e:'It specifies an exact calculation anyone can check.'},{q:'The "stranger test" for rules asks whether:',o:['A stranger would profit','A stranger could reproduce your trades exactly from the written rules','Anyone would read them','They are short'],a:1,e:'Reproducibility is the criterion for testability.'}]},

{t:'The manual backtesting protocol',m:20,body:`
## Why manual?
Automated testing is faster, but manual bar-by-bar replay forces you to confront the real feel of each setup and is possible without coding. The risk is bias: you already know what happened next. The protocol below limits that.

## Protocol
1. **Choose data windows**. Example: design period = 2015 to 2020; **hold-out** period = 2021 to present (do not look at it until the rules are frozen).
2. **Choose instruments**: 3 to 5 pairs for a fair sample, different volatility profiles.
3. **Use bar-replay** (TradingView Bar Replay; MT5 visual tester). Cover the future. Step one bar at a time.
4. **Record every setup** that meets your written rules, even ones you "wouldn't like". No cherry-picking.
5. **Execute mechanically**: entry at the specified trigger price including spread; stop and target exactly per rules; no hindsight changes.
6. **Record R after costs**: subtract spread and commission, and add 0.1 to 0.3 pip slippage on stops.
7. **Log** date, pair, direction, R, notes, and whether rules were followed.
8. **Minimum 100 trades**, preferably 200, spread across years and regimes.
9. **Freeze rules**, then run the hold-out period once. Record those separately.
10. Import to the [[Workbench|#bench]]: bulk add results as *backtest*.

## Time budget
Expect 6 to 10 hours per 100 trades by hand, including logging. This is cheap compared with one blown account.

## Bias checklist
| Bias | Prevention |
|---|---|
| Look-ahead | Cover the future; define trigger by closed bars only |
| Survivorship | Include pairs that had bad periods, not only the ones that worked |
| Selective setups | Count every signal automatically (checklist) |
| Time-of-day peeking | Define session in rules |
| Spread underestimated | Use realistic cost, bigger around news |
| Curve fit | Fixed parameters before testing, one hold-out run |

> Warning: If you look at the hold-out, change the rules, and look again, it is no longer a hold-out. Treat out-of-sample data as single-use.

## Sample selection
Sample **randomly** across the window (for example, test the weeks starting on random dates) rather than only sections that look clean. Include trending and ranging years and at least one major volatility event.

> Try it: Use [[Chart Lab|#lab]] to practise the discipline of taking every setup: define your rule, take 50 trades on synthetic data, and observe how a "good-looking" rule behaves on pure noise.
`,qs:[{q:'A hold-out sample is valuable only if you:',o:['Look at it often','Use it once after freezing the rules','Fit parameters to it','Ignore it'],a:1,e:'Repeated peeking turns hold-out data into in-sample data.'},{q:'Which is a look-ahead error?',o:['Using the close of a bar before it finished to decide an entry','Using spreads','Testing multiple pairs','Logging R'],a:0,e:'A decision made with information from the unfinished or future bar could not have been made live.'}]},

{t:'Reading the results: statistics that matter',m:22,body:`
## The numbers
| Statistic | Meaning | Target |
|---|---|---|
| Trades (n) | Sample size | ≥ 100 (200+ better) |
| Expectancy | Mean R per trade after costs | > 0 with confidence |
| Standard error | σ ÷ √n | Smaller is better |
| 95% CI | Mean ± t × SE | Lower bound > 0 |
| t-statistic | Mean ÷ SE | ≥ 2 (≥ 3 after many variants) |
| Profit factor | Gross profit ÷ gross loss | ≥ 1.3 |
| Max drawdown | Peak-to-trough in R | Within your tolerance |
| Longest loss streak | Worst run | Survivable psychologically |
| Win rate and payoff | Shape of distribution | Consistent with strategy type |

## Why sample size matters
> Formula: trades needed for the 95% CI half-width to equal the expectancy: n ≈ (1.96 × σ ÷ expectancy)²

| True expectancy | σ of R | Trades needed |
|---|---|---|
| 0.30R | 1.2 | 62 |
| 0.20R | 1.2 | 138 |
| 0.10R | 1.2 | 553 |
| 0.05R | 1.2 | 2,213 |

Small edges need enormous samples to confirm. With only 30 trades, nearly every system looks "promising" or "terrible" by luck alone. **A confidence interval that includes zero means you do not know yet.**

## Bootstrap
Resample your trades with replacement thousands of times. The fraction of resamples with positive mean estimates the probability your edge is real *given your data*. The distribution of resampled drawdowns shows how bad a typical run of bad luck could be; compare it with what you can tolerate.

## What to distrust
- Win rate over 80% with a profit factor under 1.3: a few big losers are hiding.
- Expectancy driven by two or three trades: delete the top 5% of trades and re-check.
- A smooth equity curve with 30 trades.
- A Sharpe ratio above about 2 in a discretionary retail backtest: investigate for errors.

## Run it on your numbers
Paste your R-multiples into the validator below (or use the Workbench Verdict tab to analyse your logged trades).

{{tool:validator}}

> Key idea: The question is never "did it make money?" It is "how sure am I that the true expectancy is above zero and above my costs, and how bad can the worst plausible run be?"
`,qs:[{q:'A 95% CI of expectancy is −0.05R to +0.45R. What can you conclude?',o:['It is profitable','You cannot rule out no edge: more trades are needed','It loses','It has a high win rate'],a:1,e:'Zero lies inside the interval, so the data are consistent with no edge.'},{q:'With a true expectancy of 0.1R and σ = 1.2R, roughly how many trades give a 95% CI half-width equal to 0.1R?',o:['30','100','550','5,000'],a:2,e:'n ≈ (1.96 × 1.2 / 0.1)² ≈ 553.'},{q:'Removing the top 5% of winners turns the average negative. This suggests:',o:['A robust edge','Dependence on a few outliers','Low spreads','Too many trades'],a:1,e:'If profits rely on a handful of trades, the edge is fragile.'}]},

{t:'Robustness testing',m:22,body:`
A backtest that survives these checks is far more trustworthy than one that merely looks good.

## 1. Parameter sensitivity (the plateau test)
Vary each parameter around your chosen value (EMA 40, 50, 60; ATR multiple 1.25, 1.5, 1.75). A robust edge shows a **plateau**: similar results nearby. A **sharp peak** at one setting means you fitted noise.

## 2. Cost shock
Re-run with spread and slippage 50% to 100% higher. If expectancy goes negative, the edge is too thin for real execution.

## 3. Regime splits
Split trades by calendar year, trend vs range (ADX), high vs low volatility. Every regime need not be profitable, but you need to know *where* it loses and whether you can survive it.

## 4. Remove the best trades
Recalculate without the top 5% of winners. The Verdict tab does this automatically.

## 5. Bootstrap and Monte Carlo
Resample or shuffle trades to see the spread of outcomes, including drawdown. Use the 95th percentile drawdown as your planning number.

{{tool:mc}}

## 6. Random-entry baseline ("monkey test")
Keep your **exits** (stop, target, management) but take entries at random. If random entries produce similar results, your entry has no edge: the profit came from the payoff structure or from the market's drift during the sample. Compare your expectancy with the distribution from 200 random-entry runs.

## 7. Different instruments and periods
An edge that works on EUR/USD should show some positive signal on GBP/USD, AUD/USD and USD/CAD if it is capturing a general behaviour. If it works on exactly one pair in one period, be suspicious.

## 8. Walk-forward analysis
Optimise on a rolling window, trade the next block untouched, then roll forward. The stitched out-of-sample results approximate what you would have lived through.

## Pass criteria (write them down before testing)
Example: positive expectancy in ≥ 70% of years, plateau around chosen parameters, cost shock leaves expectancy > 0.05R, 95% CI lower bound > 0, bootstrap 95th-percentile drawdown ≤ 15R.

> Rule: Define pass criteria before seeing results. Otherwise you will move them to fit what you saw.
`,qs:[{q:'A "plateau" in a parameter sweep indicates:',o:['Overfit','Robustness','Slow execution','Too many trades'],a:1,e:'Similar performance across neighbouring values suggests the edge is not tied to a lucky setting.'},{q:'In a random-entry baseline test, similar results to your strategy suggest:',o:['The entry has real edge','The edge may come from exits or market drift, not your entry','The test failed','Costs are low'],a:1,e:'If random entries do as well, your entry rule adds no information.'}]},

{t:'Iterating without overfitting',m:20,body:`
## The overfitting problem
Every time you tweak a rule after seeing results, you use up some of the data's evidential power. After enough tweaks, you have fitted noise. The cure is discipline about **how** you iterate.

## Rules of iteration
1. **Hypothesis first.** Write why the change should help before testing it.
2. **One change at a time.** Otherwise you cannot attribute results.
3. **Log every variant** (even failures) in the Workbench Iteration log.
4. **Keep out-of-sample data untouched** until the final check.
5. **Prefer simplification** over additions. Removing a rule that adds nothing improves robustness.
6. **Accept small improvements as noise.** A change that lifts expectancy from 0.22R to 0.25R on 150 trades is within a standard error.

## The multiple-testing penalty
If you test k variants and keep the best, its apparent performance is inflated. Harvey, Liu and Zhu (2016) argued that new factors in finance should clear t ≈ 3 rather than 2 for this reason. A simple Bonferroni-style adjustment: for k variants, require the significance level 0.05/k; the Workbench computes the corresponding t threshold.

| Variants tested | Approx. required t (two-sided, Bonferroni) |
|---|---|
| 1 | 1.96 |
| 5 | 2.58 |
| 10 | 2.81 |
| 20 | 3.02 |
| 50 | 3.29 |

## When to kill a strategy
Pre-commit to kill criteria:
- Out-of-sample expectancy CI lower bound clearly below zero after the minimum sample.
- Robustness checks fail (cost shock, random-entry baseline).
- You cannot articulate the mechanism after testing.
- Live drawdown beyond the bootstrap 95th percentile.
Killing a bad strategy early is a win: you saved capital.

## The iteration log in practice
For each change record: hypothesis, the single change, before/after expectancy, decision (keep, revert, kill). Review the log monthly. If you have 30 entries and 25 are "keep", you are fitting.

> Warning: "I'll optimise just a little" is how most retail backtests become fiction. Every free parameter is a degree of freedom you must pay for in sample size.
`,qs:[{q:'You test 20 variants and keep the best. Its t-statistic of 2.3 is:',o:['Strong evidence','Not strong evidence after correcting for multiple tests','Proof','Irrelevant'],a:1,e:'With 20 variants a Bonferroni-style threshold is about 3.0, so 2.3 is not convincing.'},{q:'The best way to iterate is:',o:['Change several parameters at once','One hypothesis-driven change at a time, logged','Optimise on all data','Copy forum settings'],a:1,e:'Single, logged, hypothesis-driven changes preserve interpretability and limit data snooping.'}]},

{t:'Forward testing, going live and monitoring',m:20,body:`
## Forward test (demo)
Trade the frozen rules in real time on a demo account for **at least 50 trades** (more is better), logging in the Workbench as *demo*. You are checking that:
- The strategy behaves like the backtest (expectancy within about 2 standard errors).
- You can execute it with the plan adherence you need (≥ 90%).
- Costs and fills match your assumptions.

## Live pilot
Go live with **0.25% to 0.5%** risk per trade for at least 30 trades. The aim is not profit but verifying you execute the same way under real money pressure. Log as *live*.

## Monitoring: is it still working?
Create control limits from your bootstrap:
- **Drawdown limit**: pause if live drawdown exceeds the 95th percentile of the bootstrap max drawdown.
- **Rolling expectancy**: compute average R over the last 30 to 40 trades; flag if it falls two standard errors below the backtest expectancy.
- **Adherence**: if below 90%, fix behaviour before judging the strategy.
- **Cost drift**: monitor spreads and slippage vs assumptions.

## Why edges decay
Competition (others find the same pattern), regime change (policy, volatility), structural change (market microstructure, rule changes), or simply the original result being luck. The lifespan of simple technical edges can be short; fundamental or structural ones tend to last longer.

## Versioning
When you change rules, create a **new strategy version** in the Workbench with its own trade log. Never mix trades across rule versions.

## Scaling up
Increase risk only in small steps after the live pilot passes: 100+ live trades, CI lower bound > 0, adherence ≥ 90%, new equity high. Reduce risk when drawdown ladders trigger.

## Quarterly review
Compare expectancy by regime, by pair, by session; check the strategy's thesis against what is happening in markets; decide: continue, adapt (new version), or retire.

> Rule: A strategy is a living hypothesis. Monitoring with pre-written limits protects you from both abandoning a good system during normal drawdowns and clinging to a dead one.
`,qs:[{q:'Live drawdown exceeds the 95th percentile of your bootstrap. You should:',o:['Increase size to recover','Pause and review: it may be outside normal variance','Ignore it','Switch pairs'],a:1,e:'A drawdown beyond the planned tail range is evidence that something may have changed.'},{q:'When you change a rule, you should:',o:['Continue the same trade log','Start a new strategy version with its own log','Delete history','Add leverage'],a:1,e:'Mixing results from different rule sets destroys the validity of statistics.'}]},

{t:'Portfolios of strategies and finishing the capstone',m:18,body:`
## Why combine strategies
Two uncorrelated edges produce a smoother combined equity curve than either alone. For N strategies with equal volatility σ and average pairwise correlation ρ:
> Formula: portfolio volatility = σ × √((1 + (N − 1) × ρ) ÷ N)

| N | ρ = 0 | ρ = 0.3 | ρ = 0.7 |
|---|---|---|---|
| 1 | 1.00 | 1.00 | 1.00 |
| 2 | 0.71 | 0.81 | 0.92 |
| 3 | 0.58 | 0.73 | 0.89 |
| 5 | 0.45 | 0.66 | 0.87 |

Diversification only works if strategies are genuinely different in **driver and timing**: a trend system and a range-reversal system, or one daily swing and one intraday session strategy on different pairs. Two EMA pullback variants on EUR/USD and GBP/USD are close to one strategy.

## Allocation
Start with **equal risk** allocation. Cap combined open risk (portfolio heat) at your plan limit and count correlated trades together. Avoid over-optimising weights: estimation error swamps the benefit.

## Retail capacity
Capacity is not a constraint at retail size; your constraint is attention and discipline. One or two strategies you can execute perfectly beat five you execute poorly.

## Capstone checklist
Complete in the Workbench:
1. ☐ Edge thesis (counterparty, mechanism, persistence, failure mode)
2. ☐ All ten rule fields written; stranger test passed
3. ☐ ≥ 100 backtest trades with costs; hold-out run once
4. ☐ Verdict: CI lower bound > 0, PF ≥ 1.3, t ≥ 2 (stricter after variants)
5. ☐ Robustness: plateau, cost shock, regimes, top-5% removal, random-entry baseline
6. ☐ Iteration log honestly recording every variant
7. ☐ ≥ 50 demo trades with ≥ 90% adherence
8. ☐ Live pilot at ≤ 0.5% risk, ≥ 30 trades
9. ☐ Written risk plan (Course 3) and review schedule (Course 4)
10. ☐ Kill criteria and monitoring limits written

When all gates are green, you have what most traders never obtain: **evidence**. Keep monitoring. Edges are rented, not owned.

> Try it: Open the [[Workbench|#bench]], click *Create from example*, and read through each tab. Then replace the example with your own idea. The example is a template for rigour, not a recommendation to trade it.
`,qs:[{q:'Five strategies with equal volatility and pairwise correlation 0.7 reduce volatility to about:',o:['45%','67%','87%','100%'],a:2,e:'√((1+4×0.7)/5) = √0.76 ≈ 0.87, so diversification benefit is modest when correlation is high.'},{q:'Which combination provides the best diversification?',o:['Two EMA pullbacks on EUR/USD and GBP/USD','A trend strategy and a range-reversal strategy on different timeframes and pairs','Same strategy on 10 pairs','Same strategy with 10 indicators'],a:1,e:'Different drivers and regimes reduce correlation between strategy returns.'}]}
]});

GLOSSARY=[['Ask (offer)','The price at which you can buy. Always higher than the bid.'],['ATR','Average True Range. Wilder-smoothed average of the true range, a volatility measure used for stops and sizing.'],['Base currency','The first currency in a pair; the one being bought or sold.'],['Basis (cross-currency)','Deviation from covered interest parity, reflecting USD funding demand.'],['Bid','The price at which you can sell.'],['Breakeven win rate','Win rate at which expectancy is zero for a given reward:risk: 1/(1+RR).'],['Carry trade','Borrowing a low-yield currency to hold a high-yield one, earning the rate differential.'],['CIP','Covered interest parity. The forward rate offsets the interest differential, leaving no arbitrage.'],['CFD','Contract for difference. A broker contract that tracks price without owning the asset.'],['CLS','Continuous Linked Settlement bank that settles both legs of FX trades simultaneously.'],['COT','Commitments of Traders report from the CFTC showing futures positioning.'],['Correlation','Statistical co-movement from −1 to +1.'],['Cross','A currency pair that excludes the US dollar (e.g. EUR/GBP).'],['Delta','Option sensitivity to a change in spot; roughly the hedge ratio.'],['Drawdown','Decline from an equity peak to a subsequent trough.'],['EMA','Exponential moving average, weighting recent prices more.'],['Expectancy','Average result per trade in R after costs.'],['FIFO','First in, first out. A US retail forex rule closing the oldest position first.'],['Fix (WM/Refinitiv)','Benchmark rate set around 4 pm London, used for valuation and benchmarked orders.'],['Forward points','The difference between forward and spot rates, reflecting the interest differential.'],['Gamma','Rate of change of delta with respect to spot.'],['Hawkish / dovish','Leaning toward tighter (hawkish) or looser (dovish) monetary policy.'],['Implementation shortfall','Difference between decision price and realised execution price, including costs.'],['Initial margin','Collateral required to open a position.'],['Kelly criterion','Growth-optimal bet fraction f* = p − (1−p)/b.'],['Last look','A liquidity provider\'s brief option to reject an order after receiving it.'],['Leverage','Notional divided by margin. Effective leverage is notional divided by equity.'],['Liquidity','Ease of trading size without moving price.'],['Lot','Standardised trade size: 100,000 (standard), 10,000 (mini), 1,000 (micro) units of base.'],['MAE / MFE','Maximum adverse / favourable excursion during a trade.'],['Margin call','Warning that equity relative to used margin is low; positions may be closed.'],['Market maker','Firm quoting two-way prices and earning the spread.'],['Monte Carlo simulation','Repeated random simulation of outcomes to estimate a distribution.'],['NDF','Non-deliverable forward, cash-settled in a convertible currency.'],['Notional','Full face value of a position.'],['OCO','One-cancels-other order pair.'],['OIS','Overnight index swap, used to infer expected policy rates.'],['Pip','Smallest standard price increment: 0.0001 (0.01 for JPY pairs).'],['Pipette','One tenth of a pip.'],['PPP','Purchasing power parity. Exchange rates adjust so price levels equalise over the long run.'],['Profit factor','Gross profits divided by gross losses.'],['Quote currency','The second currency in a pair; prices are expressed in it.'],['R-multiple','Trade result divided by initial risk.'],['Real yield','Nominal yield minus expected inflation.'],['Requote','A broker\'s new price offered when the original is no longer available.'],['Risk reversal','Price difference between equally out-of-the-money call and put; a gauge of skew and sentiment.'],['Rollover / swap','Interest credit or debit for holding past the daily cut-off.'],['RSI','Relative Strength Index. Momentum oscillator from 0 to 100.'],['Sharpe ratio','Mean excess return divided by standard deviation of returns.'],['Slippage','Difference between expected and executed price.'],['Spot','Trade settled in two business days (T+1 for USD/CAD).'],['Spread','Ask minus bid.'],['Stop-out','Forced closing of positions when margin level hits the broker\'s threshold.'],['Swap (FX swap)','Simultaneous spot and forward transaction in opposite directions.'],['Taylor rule','Benchmark policy rate formula based on inflation and output gaps.'],['t-statistic','Mean divided by its standard error.'],['Tick volume','Count of price changes in a bar; a proxy for activity in spot FX.'],['UIP','Uncovered interest parity: the high-yield currency should depreciate by the rate differential. It fails empirically.'],['VIX','Index of implied volatility on S&P 500 options.'],['Walk-forward analysis','Repeatedly optimise on a window and test on the next unseen block.'],['Yield curve','Yields across maturities. Its shape signals growth and policy expectations.']];
