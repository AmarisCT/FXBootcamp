COURSES.push({id:5,level:'A',title:'Macro and Fundamental Analysis',hours:7,
blurb:'How central banks, rates, inflation, growth, capital flows, positioning and cross-asset signals drive currencies, and how professionals turn that into a weekly, scenario-based view.',
outcomes:['Describe each major central bank\'s mandate, tools and reaction function','Link rate differentials, real yields and curves to currency direction','Trade around data surprises instead of data levels','Distinguish short-run flow drivers from long-run valuation','Read COT positioning and cross-asset signals with their caveats','Build a probability-weighted weekly macro view'],
lessons:[
{t:'Central banks and monetary policy transmission',m:20,body:`
## The most important price in FX
An exchange rate is the relative price of two monies, and the price of money is set largely by central banks through the **policy rate**. Moves in FX are driven less by the level of rates than by **changes in expected rates** relative to other countries.

## Mandates and target frameworks
| Bank | Core mandate (summary) | Notes |
|---|---|---|
| Federal Reserve | Maximum employment and stable prices (2% PCE inflation) | FOMC meets 8 times a year; quarterly projections incl. the "dot plot" |
| ECB | Price stability (2% symmetric target) | Governing Council sets rates |
| Bank of England | 2% CPI inflation | MPC meets 8 times a year |
| Bank of Japan | Price stability (2%) | Ended negative rates and yield curve control in 2024 after decades of ultra-loose policy |
| SNB | Price stability | Has intervened heavily in FX |
| RBA / RBNZ / Bank of Canada | Inflation targets (RBA 2 to 3%, RBNZ 1 to 3%, BoC 2% in a 1 to 3% range) | Commodity-linked economies |

## Tools
1. **Policy rate**: the overnight rate banks charge each other, anchoring the whole yield curve.
2. **Balance sheet**: quantitative easing (QE) buys bonds to lower long yields; quantitative tightening (QT) lets holdings run off.
3. **Forward guidance**: statements and projections that shape expectations about the future path.
4. **FX intervention**: direct buying or selling of currency. In Japan the Ministry of Finance decides and the BoJ executes.

## Reaction functions and the Taylor rule
A central bank's *reaction function* describes how it adjusts to data. The classic summary is the Taylor rule:
> Formula: i = r* + π + 0.5 × (π − π*) + 0.5 × (output gap), where r* is the neutral real rate, π is inflation and π* the target.

The rule is a benchmark, not a prediction. The useful question is: **given incoming data, does the market expect this bank to be more or less hawkish than it priced yesterday?** Hawkish surprises (faster tightening, slower cutting) typically strengthen a currency; dovish surprises weaken it.

## How markets price expectations
Overnight index swaps (OIS), fed funds futures and SOFR futures imply the expected path of policy rates. FX responds to **changes in these implied paths**, especially the front end (2-year yields). A central bank can hike and the currency can fall if the hike was less than priced.

> Key idea: "Buy the rumour, sell the news" exists because FX trades the **difference between actual and expected**. You need to know what is already in the price.

> Try it: Before each central bank meeting, write down (1) the market-implied probability of each outcome, (2) what the statement must say to be hawkish or dovish versus pricing, (3) your scenario and size. Compare afterwards.
`,qs:[{q:'A central bank hikes by 25bp, but markets expected 50bp. The currency most likely:',o:['Rises because rates rose','Falls because the move was dovish relative to expectations','Is unchanged','Rises because of inflation'],a:1,e:'FX reacts to the surprise versus pricing. A smaller-than-expected hike is dovish relative to expectations.'},{q:'The Taylor rule is best viewed as:',o:['A forecast of the exchange rate','A benchmark for where policy rates might be given inflation and output','A legal requirement','A measure of volatility'],a:1,e:'It is a rule-of-thumb benchmark, not a prediction or a law.'}]},

{t:'Interest rates, yields and carry',m:20,body:`
## Interest rate parity
**Covered interest parity (CIP)**: the forward exchange rate is set so that investing in either currency, hedged, earns the same return. It holds closely (apart from stress periods) because arbitrageurs enforce it.
> Formula: F = S × (1 + r_quote × d/360) ÷ (1 + r_base × d/360)

The currency with the higher interest rate trades at a forward **discount**. Forward points are therefore not a forecast; they are interest differentials.

**Uncovered interest parity (UIP)** claims the high-yield currency should depreciate by exactly the rate differential so that unhedged returns equal out. Empirically, this fails: high-yield currencies on average have *not* depreciated enough (Fama's 1984 "forward premium puzzle"). This failure is the foundation of the **carry trade**: borrow low-yield, invest high-yield, collect the differential, accept crash risk.

{{tool:fwd}}

## Carry mechanics and risk
Carry earns steadily but crashes sharply when volatility spikes and positions unwind (August 2024 saw a violent yen-funded carry unwind; 1998 and 2008 were earlier episodes). Carry returns resemble selling insurance: many small gains, rare large losses. Academic work (e.g., Lustig, Roussanov and Verdelhan 2011; Menkhoff et al. 2012) links carry returns to global volatility risk.

## Yield spreads and FX
The **2-year yield spread** between two countries is among the best short-horizon drivers of a pair. When the US 2-year rises relative to the German 2-year, EUR/USD tends to fall. Watch the *change* in spreads around data and central-bank events.

## Real yields
> Formula: real yield = nominal yield − expected inflation (e.g., 10-year TIPS yield or breakeven-adjusted).

Investors compare *real* returns. A currency with falling real yields tends to weaken even if nominal rates rise, if inflation expectations rise faster.

## The curve
An **inverted** curve (short rates above long rates) signals markets expect cuts or slowdown. Steepening and flattening matter: a bear-flattening US curve (short yields up faster) is usually dollar-positive; a bull-steepening (short yields falling faster) often signals dollar weakness.

## The dollar smile
Stephen Jen's "dollar smile": USD tends to strengthen in two regimes, a global risk-off panic (safe haven and funding demand) and strong US outperformance (capital inflows); it weakens in the middle, when global growth is healthy and US lags. This is a framework for deciding which regime you are in before using any other signal.
`,qs:[{q:'Under covered interest parity, a currency with a higher interest rate trades at a forward:',o:['Premium','Discount','Neither','Always par'],a:1,e:'The forward discount offsets the interest advantage, which is why holding spot (unhedged) earns the carry if spot does not fall that much.'},{q:'Why is carry described as selling insurance?',o:['It pays little','Steady small gains with rare large losses','It is illegal','Spreads are tight'],a:1,e:'Carry earns small, steady returns but suffers sharp crashes when volatility spikes.'},{q:'A rise in nominal yields with a larger rise in inflation expectations means real yields:',o:['Rise','Fall','Unchanged','Cannot tell'],a:1,e:'Real yield = nominal − expected inflation. If expected inflation rises faster, real yields fall.'}]},

{t:'Economic data and the surprise framework',m:18,body:`
## Level vs surprise
Markets price consensus forecasts before release. The **surprise** is actual minus consensus, often standardised by historical forecast error. FX moves on surprises, and on how those change expected policy.

## The core releases
| Release | Frequency | Why it matters |
|---|---|---|
| Non-farm payrolls (US) | Monthly, first Friday | Labour strength, wage growth, Fed path |
| CPI / core CPI, PCE | Monthly | Inflation vs target: the central driver of rate expectations |
| Central bank decisions | 6 to 12 per year | The direct policy signal |
| PMIs (manufacturing, services) | Monthly (flash mid-month) | Early read on growth |
| Retail sales | Monthly | Consumer demand |
| GDP | Quarterly | Broad growth, usually lagging |
| Trade balance, current account | Monthly/quarterly | External flows, terms of trade |
| Jobless claims | Weekly (US) | High-frequency labour |

## Which data matters now depends on the regime
When inflation is the central bank's focus, CPI and wage data dominate. When growth fears dominate, payrolls and PMIs matter more. One way to find out: after each release, see which asset (2-year yield, equities, USD) moved most. The market is telling you what it cares about.

## Trading data safely
- **Spreads and slippage** widen violently in the seconds around a release.
- **The first move often reverses.** Many professionals wait for the first 5 to 15 minutes before assessing.
- **Revisions**: headline numbers get revised; the headline reaction may be reversed on later revisions.
- **Components**: payrolls headline vs wages vs revisions vs participation can send mixed signals.
- Use the **2-year yield** as the arbiter: if FX and yields agree, the move has fundamental support.

> Warning: Do not hold a swing trade through a tier-1 release unless sized for it. A 100 to 200 pip spike is routine around NFP for USD pairs.

> Rule: Know the schedule every Sunday. Write each tier-1 event on your plan with your rule (flat, reduced, or specific scenario trade).
`,qs:[{q:'CPI comes out at exactly consensus. The most likely effect is:',o:['Big move','Small move, because it was priced in','Currency always falls','Central bank must act'],a:1,e:'Markets move on surprises. An in-line number carries little new information.'},{q:'A useful way to know which data matters this month is to:',o:['Ask a friend','Check which asset reacts most to each release','Pick the longest report','Read the headline'],a:1,e:'The reaction function of the market reveals what it cares about now.'}]},

{t:'External balances, flows and valuation',m:18,body:`
## Balance of payments
Every cross-border transaction is recorded. In simplified form: **current account** (trade in goods and services, income) + **capital and financial account** (investment flows) ≈ 0. A country with a current account deficit must attract net capital inflows. If investors stop funding it, the currency adjusts.

- **Terms of trade** (export prices ÷ import prices) matter for commodity exporters such as AUD, NZD, CAD, NOK.
- **Portfolio and FDI flows** can overwhelm trade flows in the short run. Equity inflows into the US, for example, often support USD.
- **Reserve status**: the USD makes up just under 60% of allocated global reserves (IMF COFER), EUR about 20%, with JPY, GBP and others the remainder. That demand for dollar assets lowers US funding cost and creates safe-haven behaviour.

## Valuation: slow, noisy and still useful
**Purchasing power parity (PPP)** says exchange rates should equalise price levels. It fails in the short run but works over long horizons: Rogoff (1996) estimated deviations from PPP have a half-life of **3 to 5 years**. *The Economist*'s Big Mac Index illustrates the idea with a single good. **Real effective exchange rates (REER)** compare a currency with a trade-weighted basket, adjusted for inflation.

Meese and Rogoff (1983) found that fundamentals-based models could not beat a random walk at 1-to-12-month horizons. Consequence: valuation tells you **where the pull is in years**, not what happens next month. Use it as a *bias* for position direction in swing and position trading, never as a timing tool.

## Short-run drivers dominate
In practice, over days and weeks, FX is driven by: shifts in policy expectations, risk sentiment, positioning and flows (month-end rebalancing, hedging, corporate M&A). Over quarters: growth and rate differentials. Over years: valuation and productivity.

## Intervention
Authorities sometimes act to slow moves: Japan's Ministry of Finance intervened to support the yen in September and October 2022 and again in 2024; the SNB used heavy intervention before 2015. Interventions often cause sharp, short-lived reversals and can mark turning points when they come with policy shifts.

> Key idea: Match the driver to your horizon. A day trader needs flow and event knowledge; a position trader needs rate paths and valuation.
`,qs:[{q:'Over which horizon is PPP most useful?',o:['Minutes','Days','Several years','Hours around news'],a:2,e:'PPP deviations correct slowly, with estimated half-lives of 3 to 5 years.'},{q:'Meese and Rogoff (1983) found that:',o:['Fundamentals perfectly predict FX','Fundamental models failed to beat a random walk at short horizons','Technical analysis always works','Interest rates never matter'],a:1,e:'Their result is that macro models did not forecast short-run exchange rates better than a random walk.'}]},

{t:'Sentiment, positioning and cross-asset signals',m:18,body:`
## Risk-on and risk-off
Currencies behave differently depending on global risk appetite.
| Regime | Typically stronger | Typically weaker |
|---|---|---|
| Risk-on (equities rising, volatility falling) | AUD, NZD, CAD, high-yielders, EM | JPY, CHF, sometimes USD |
| Risk-off (equities falling, VIX rising) | JPY, CHF, USD | AUD, NZD, EM, GBP often |

The **VIX** (US equity implied volatility) is a quick risk gauge. AUD/JPY is often used as a risk proxy.

## Cross-asset links
- **Equities → AUD/JPY, USD/JPY** (risk).
- **US yields → USD/JPY** (a strong relationship because Japanese yields are anchored).
- **Oil → CAD, NOK** (terms of trade); **copper/iron ore → AUD**; **dairy → NZD**.
- **Gold** often moves with real yields and USD inversely.
Relationships change over time. Always check recent rolling correlation instead of assuming.

## The COT report
The US CFTC publishes the **Commitments of Traders** every Friday (around 3:30 pm ET) with positions as of the previous Tuesday for futures on CME currencies. Key categories in the Traders in Financial Futures report: **dealers, asset managers, leveraged funds** (hedge funds) and **other reportables**.

How professionals use it:
1. Look at net positioning as a **percentile of its multi-year range**.
2. **Extreme** net long or short by leveraged funds signals crowded trades vulnerable to reversals if catalysts arrive (crowding is a risk, not a timing signal).
3. Compare with price trend for divergences.

Caveats: three-day lag, futures only (spot and forwards dominate FX), no information about hedges inside positions.

## Retail positioning
Some brokers publish the percentage of clients long vs short. Retail traders tend to be wrong-footed in trends (buying dips in downtrends), so extremes are often read **contrarian**. Evidence is weak and broker-specific, so use as a mild sentiment gauge only.

## Options-implied sentiment
**Risk reversals** (price of a call minus a put at the same delta) show which direction the market pays up to hedge. Strongly negative EUR/USD risk reversals mean demand for EUR puts: bearish skew. See the options course for the mechanics.

> Rule: Positioning and sentiment tell you about **vulnerability**, not direction. They matter most when combined with a catalyst and a price trigger.
`,qs:[{q:'In risk-off conditions, which currencies tend to strengthen?',o:['AUD and NZD','JPY, CHF and often USD','All emerging markets','CAD only'],a:1,e:'Safe-haven currencies (JPY, CHF) and the USD tend to benefit from risk aversion.'},{q:'COT data have which limitation?',o:['Real-time','Three-day lag and futures-only coverage','Daily','Include all spot trades'],a:1,e:'COT data reflect Tuesday positions released Friday and cover futures, not the entire FX market.'}]},

{t:'Building a macro view: scenarios and the weekly routine',m:18,body:`
## Top-down process
1. **Global regime**: risk-on/off? Dollar smile position? Volatility trend?
2. **Rate paths**: for each major bank, where are markets pricing the next 12 months, and what would change it?
3. **Data and event risk** this week: tier-1 events and consensus.
4. **Positioning**: crowded?
5. **Technical map**: key levels and trend on D1/W1.
6. **Select trades** where macro bias, technical location and risk/reward align.

## Scenario trees
Specify mutually exclusive scenarios with probabilities and expected market reactions, then estimate expected value.

| Scenario | Prob. | EUR/USD reaction | Trade P&L (R) |
|---|---|---|---|
| Hot CPI, hawkish repricing | 30% | −80 pips | +2.0 (short) |
| In line | 45% | ±20 pips chop | −0.3 (small loss from noise) |
| Soft CPI, dovish repricing | 25% | +70 pips | −1.0 (stopped) |

> Formula: Expected value = Σ probability × outcome = 0.30×2.0 + 0.45×(−0.3) + 0.25×(−1.0) = 0.6 − 0.135 − 0.25 = **+0.215R**

An honest tree shows when a trade has thin edge before you take it, and prevents you from taking a trade whose upside is already in the price.

## Combine macro and technical
Macro tells you *what* to expect and *which side* to prefer. Technicals tell you *where* to enter and *where* you are wrong. A macro view without a price-based stop is an opinion, not a trade. Equally, price must **confirm**: if a macro thesis is right but price refuses to move in your favour, respect the stop.

## Sunday preparation template
- Week's tier-1 events with times (convert to your timezone), consensus, my plan for each
- Each major bank: dovish/hawkish drift, next meeting, market-implied probabilities
- Yields: 2-year spreads for pairs I trade, direction over last 5 days
- Risk: VIX level, equities trend, any positioning extremes
- Levels: weekly and daily highs/lows for my pairs
- Written bias per pair: long / short / neutral, with invalidation

## Narrative discipline
Write your thesis and what would **disprove** it. Review it when price moves against you. Dropping a macro narrative that price has invalidated is a skill: price, not your story, pays you.

> Try it: Use the [[Workbench|#bench]] to log each macro-led trade with a note holding your thesis. After 30 trades, compare the average R of macro-aligned trades against those without a macro reason.
`,qs:[{q:'A scenario tree with a positive expected value means:',o:['The trade will win','On average over repeated similar trades the outcome is positive, if probabilities are sound','No risk','Higher leverage is fine'],a:1,e:'Expected value is an average across repeated bets. It also depends on the quality of your probability estimates.'},{q:'What is the role of technical analysis in a macro-led trade?',o:['None','Define entry location and invalidation','Replace the thesis','Forecast inflation'],a:1,e:'Price levels give a place to enter and a stop that says the thesis is wrong.'}]}
]});

COURSES.push({id:6,level:'A',title:'Market Microstructure and Execution',hours:5,
blurb:'How prices are formed and delivered: liquidity tiers, order types, spreads and depth, fixing flows, broker models, transaction cost analysis, and instruments from spot to options.',
outcomes:['Describe the FX liquidity chain from interbank to retail screen','Choose the right order type and anticipate slippage','Schedule trades around liquidity and benchmark windows','Measure broker execution quality objectively','Understand spot, forwards, swaps, NDFs, futures and settlement risk'],
lessons:[
{t:'The anatomy of liquidity',m:16,body:`
## The chain
1. **Interdealer platforms** (EBS, LSEG Matching) where large dealers trade among themselves.
2. **Dealers and non-bank market makers** quote clients two-way prices streaming electronically. Non-banks such as XTX Markets and Citadel Securities are among the largest providers.
3. **Prime brokers** extend credit so smaller institutions can trade with many dealers.
4. **Aggregators and retail brokers** combine prices from several providers, add a markup or commission, and show you a single quote.

## How a dealer prices
A market maker earns the spread by buying at the bid and selling at the offer, and manages **inventory risk** by skewing quotes: if it is long too much EUR, it lowers its bid and offer to attract buyers and deter sellers. Prices therefore reflect order flow information, not only fundamentals.

## Last look
Some liquidity providers retain a short window (milliseconds) after receiving your order to accept or reject at the quoted price. Last look protects them from latency arbitrage but can reject orders on adverse moves. The **FX Global Code** (2017) sets standards for transparency of last look, but practices vary by venue.

## Depth
Spot FX has no consolidated order book. Retail platforms may show a "depth of market" from a single broker, which says little about the true market. Liquidity is greatest at the top of book for majors and thins very quickly in exotics.

## Why retail spreads are wider
Interbank EUR/USD may quote at 0.1 to 0.3 pips for size. Retail spreads of 0.6 to 1.5 pips reflect markup, smaller clip size, credit and operational costs. On raw accounts you pay a commission instead.

> Key idea: Execution is part of your strategy. The best idea with poor execution can be a loser; a modest idea with excellent execution may not be.
`,qs:[{q:'Why do market makers skew their quotes?',o:['To confuse clients','To manage inventory risk','Regulation','Clock speed'],a:1,e:'Skewing quotes attracts offsetting flow and keeps inventory within limits.'},{q:'Spot FX lacks a consolidated order book because:',o:['It is regulated','It is OTC and decentralised','It trades only at night','Brokers hide it'],a:1,e:'OTC trading means liquidity is fragmented across venues and counterparties.'}]},

{t:'Order types and execution mechanics',m:16,body:`
## The toolkit
| Order | Executes | Risk |
|---|---|---|
| Market | Immediately at best available price | Slippage in fast markets |
| Limit | Only at your price or better | May not fill, even if price touches |
| Stop (stop-market) | Becomes a market order when price reaches trigger | Slippage and gaps |
| Stop-limit | Becomes a limit order at trigger | May not fill: no protection |
| Trailing stop | Stop follows price by fixed distance | Gets hit by noise if too tight |
| OCO (one cancels other) | Pair, e.g. stop and target | Platform-dependent |
| Entry stop vs entry limit | Breakout entries use stops; pullback entries use limits | |

## Stops are market orders in disguise
A stop-loss is triggered by the bid (for longs) or ask (for shorts) on most platforms, then sent to the market. In fast moves the fill can be several pips beyond. Over a gap, the fill is the first available price. This is why "guaranteed stops" (offered by some brokers for a premium) exist.

## Slippage can be positive
On limit orders you may get price improvement; on market orders slippage can be either direction, but is on average negative because of the spread and liquidity cost.

## Round numbers and stop clustering
Because many traders place stops just beyond obvious levels (round numbers, prior highs), those prices attract resting orders. When price reaches them, the burst of stop orders can **accelerate** the move through the level and then fade once the orders are exhausted, which looks like a "stop hunt". You rarely need a conspiracy to explain it: the order book was thin beyond that level.

Practical responses:
- Place stops **beyond structure plus an ATR buffer**, not at the obvious level.
- Avoid entering with a stop at a round number.
- Use limit entries into levels when possible rather than chasing stops.

## Fill discipline
- Know whether your platform fills **at market** or **requotes**.
- Trade liquid hours. Avoid market orders during the rollover or immediately after news.
- Keep a log of intended vs actual fill price for each trade (slippage in pips). The [[Workbench|#bench]] R-values should reflect the real fill.
`,qs:[{q:'A stop-loss order, once triggered, is typically:',o:['A guaranteed price','A market order','A limit order','Cancelled'],a:1,e:'Standard stop orders convert to market orders, so fills can slip, especially during gaps.'},{q:'Which order would you use to buy a pullback to support?',o:['Buy stop above price','Buy limit at support','Market order now','Trailing stop'],a:1,e:'A buy limit at your price rests below the market and fills if price reaches support.'}]},

{t:'Spreads, depth, timing and benchmark flows',m:16,body:`
## What drives the spread
Spreads widen with **volatility**, **uncertainty** (news), and **thin liquidity** (rollover, holidays, the weekly open). They narrow in deep, calm markets (London/New York overlap).

## Intraday calendar of liquidity events (New York time)
| Time | Event | Effect |
|---|---|---|
| 5:00 pm | Daily rollover / day-count boundary | Spreads spike, thin books |
| 8:30 am | US data | Violent short-term moves |
| 10:00 am | NY option cut (large expiries) | Pin/pull to big strikes, volatility |
| 11:00 am (4:00 pm London) | **WM/Refinitiv benchmark fix** (window around 3:59:30 to 4:00:30 London) | Large client orders concentrate; month-end rebalancing can move prices |
| Month-end | Portfolio rebalancing | Directional flows against recent equity moves |
| 9:15 am Beijing time | PBoC daily fixing | Sets CNH/CNY reference |

## Option expiries
Large vanilla and barrier options with strikes near spot can attract hedging that pins price toward the strike near expiry and releases volatility afterwards. Sell-side desks publish "expiry" lists. Use them as a *context* for ranging days, not a signal.

## Measuring cost
Cost per trade in pips ÷ stop in pips = cost in R. Compare:
- Spread in London overlap: 0.8 pip; at rollover: 5 to 20 pips
- A scalper with a 6-pip stop pays 0.13R in normal conditions and over 1R at rollover.

## Timing rules of thumb
1. Prefer entries during the deepest liquidity for your pair.
2. Avoid the first minutes after major releases unless that is your strategy.
3. Be flat or reduced before weekend closes if holding is not part of your edge.
4. For JPY pairs, note Tokyo hours and Japanese data; for AUD/NZD, Sydney.

> Warning: Backtests using mid prices overstate performance. Use bid/ask or add a realistic cost, and widen it for news and rollover times.
`,qs:[{q:'Which period usually has the widest spreads?',o:['London/NY overlap','5 pm New York rollover','Mid London session','New York morning'],a:1,e:'Rollover is a famously thin period when spreads can balloon.'},{q:'A scalper with a 6-pip stop and 0.8-pip spread pays about what cost in R?',o:['0.01R','0.13R','0.8R','1.3R'],a:1,e:'0.8 / 6 ≈ 0.13R before commission.'}]},

{t:'Execution quality and broker models',m:16,body:`
## Business models and conflicts
- **Dealing desk (B-book)**: the broker takes the other side of client trades. Profits when clients lose; this is a conflict of interest, partially managed by regulation and by hedging net exposure.
- **A-book/STP**: the broker passes orders to liquidity providers and earns markup or commission.
- **Hybrid**: broker routes some flow (often profitable traders) to A-book and keeps others. Many brokers operate this way.

None is inherently dishonest. What matters is regulation, disclosure and measurable execution.

## Test your broker (a 100-trade experiment)
1. Run a **second price feed** (a different broker or data provider) on another screen or log.
2. For each trade record: intended entry price, fill price, timestamp, slippage in pips, any requote or rejection.
3. Compare the distribution of slippage for market orders and for stops, split by liquid hours vs news.
4. Check **symmetry**: is positive slippage as common and as large as negative?
5. Check the **swap rates** against interbank interest differentials.
6. Check **stop-outs** versus your independent feed: did your stop trigger at a price the wider market never traded?

## Transaction cost analysis (TCA)
Institutions compute **implementation shortfall**: the gap between the price when the decision was made and the final average fill, including fees and market impact. For retail the practical version is: decision price vs fill price, in pips and in R.

## Safeguards
- **Segregated client funds** and regulatory protections.
- **Negative balance protection** (EU, UK, and other regimes).
- Never deposit more than you can lose; keep only trading capital at the broker.
- Read the client agreement for **last look, requote and abnormal market** clauses.

> Rule: What you measure about execution, you can fix: change broker, change order type or change when you trade.
`,qs:[{q:'A dealing-desk broker\'s potential conflict is that:',o:['Spreads are always tight','It can profit when clients lose','It cannot hedge','It offers no leverage'],a:1,e:'When the broker is the counterparty, client losses are its gains unless it hedges.'},{q:'The best way to check a broker\'s stop fills is to:',o:['Trust the platform','Compare against an independent price feed over many trades','Ask support','Use more leverage'],a:1,e:'An independent feed lets you measure slippage and abnormal triggers objectively.'}]},

{t:'Instruments, settlement and plumbing',m:16,body:`
## Product map
| Product | What it is | Typical user |
|---|---|---|
| **Spot** | Exchange of currencies, value date T+2 (T+1 for USD/CAD) | Everyone |
| **Outright forward** | Exchange at a fixed rate on a future date | Corporates, funds hedging |
| **FX swap** | Spot (or near) leg plus an opposite forward leg | Banks rolling positions, funding |
| **NDF** (non-deliverable forward) | Cash-settled forward on a restricted currency (e.g. INR, KRW, BRL) | Offshore investors |
| **FX futures** (CME 6E, 6J, 6B...) | Exchange-traded standardised contracts with central clearing and published volume | Funds, retail futures traders |
| **Options** | Right but not obligation to exchange at strike | Hedgers, volatility traders |
| **CFDs / spread bets** | Broker contracts that track price | Retail (CFDs restricted in the US) |

## Settlement risk
Settling a trade means paying one currency while receiving another, in different time zones. In 1974 German bank Herstatt was closed after receiving DM payments but before delivering USD: counterparties lost. This **Herstatt risk** led to **CLS Bank**, which settles both legs simultaneously (payment versus payment) for the major currencies and removes most such risk.

## Rolling positions
At 5 pm New York, your open spot position's value date is rolled forward via a **tom-next swap** (tomorrow to next day). The swap points are determined by interest differentials (see forwards in Course 5) with a broker markup. Holding a position for weeks costs or earns this carry daily.

{{tool:fwd}}

## Futures vs spot
FX futures give **centralised volume and open interest** data, standard contract sizes and clearing-house protection, but have expiry dates and margin rules. Many technical traders use futures volume as a guide to spot activity, which is why you see tools plotting 6E volume.

## US retail forex
In the US, retail off-exchange forex is regulated by the CFTC and the NFA (with maximum leverage and FIFO/no-hedging rules at many brokers). Check which products your account allows.

## Regulation in plain terms
Regulation covers broker conduct, leverage limits, capital requirements and client-fund handling. It does not protect you from trading losses. Choosing a regulated venue in your jurisdiction reduces the risk of **counterparty failure and fraud**, which is distinct from market risk.
`,qs:[{q:'What problem did CLS Bank address?',o:['Interest rates','Settlement (Herstatt) risk','Spreads','Slippage'],a:1,e:'CLS settles both currency legs simultaneously, removing the risk of paying without receiving.'},{q:'An NDF is used for:',o:['Highly liquid majors only','Restricted currencies where physical delivery is difficult','Futures only','Equities'],a:1,e:'NDFs are cash-settled forwards on currencies with capital controls or limited convertibility.'}]}
]});
