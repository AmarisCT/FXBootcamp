COURSES.push({id:1,level:'F',title:'Forex Foundations',hours:4,reviewed:'2026-12-04',volatile:true,
blurb:'How the currency market is actually built: participants, pairs, pips, lots, costs, leverage, margin, sessions and brokers. Everything else rests on this.',
outcomes:['Explain who trades FX, why, and where retail traders sit in the structure','Quote any pair, compute pip values, cross rates and trade costs','Calculate margin, effective leverage and the point where a margin call arrives','Time your trading around sessions, rollover and liquidity','Vet a broker before depositing a cent'],
lessons:[
{t:'How the FX market is built',m:12,body:`
## A market with no address
Foreign exchange is an over-the-counter (OTC) market. There is no single exchange and no single price. Trades are agreed bilaterally between counterparties, mostly electronically, through a network of banks, non-bank market makers and matching platforms. It trades continuously from Monday morning in Asia-Pacific to Friday afternoon in New York.

The Bank for International Settlements (BIS) runs the Triennial Survey, the standard source for turnover. As of December 2026 the latest survey covers April 2025: about **$9.6 trillion** a day, up from $7.5 trillion in 2022, with the US dollar on one side of close to nine in ten trades. The currency shares (out of 200%, because every trade has two sides) were roughly USD 89%, EUR 29%, JPY 17% and GBP 10%.

## What actually trades
| Instrument | Share of turnover (approx.) | Who uses it |
|---|---|---|
| FX swaps | about 42% | Banks funding in other currencies, hedgers rolling positions |
| Spot | about 31% | Corporates, asset managers, speculators, retail |
| Outright forwards | about 19% | Hedgers, importers/exporters |
| Options and others | the rest | Corporates, hedge funds, banks |

Most volume is **not** directional speculation. It is funding and hedging. That matters because the largest flows are price-insensitive: a pension fund hedging its foreign bonds does not care about your support level.

## The tiers
1. **Central banks** set policy rates, hold reserves and occasionally intervene.
2. **Dealing banks** (the large global dealers) quote prices to everyone else and trade among themselves on interdealer platforms such as EBS and LSEG Matching.
3. **Non-bank liquidity providers** (electronic market makers and principal trading firms) now supply a large share of liquidity.
4. **Asset managers and pension funds** trade size, mostly to hedge or rebalance.
5. **Hedge funds and CTAs** trade directionally and systematically.
6. **Corporates** convert revenues and pay for imports.
7. **Retail**, a small share of volume, trading through brokers who aggregate prices from liquidity providers.

> Key idea: You are a price-taker. You do not move the market, so your edge cannot come from size. It has to come from selectivity, patience and risk control.

> Warning: Because there is no central tape, volume data for spot FX is incomplete. Broker "tick volume" counts price changes, not traded size. Treat it as a rough activity gauge only.
`,qs:[{q:'Which statement best describes where most FX turnover comes from?',o:['Retail speculators trading spot','Funding and hedging activity, with FX swaps the largest share of turnover','Central bank intervention','Exchange-traded futures'],a:1,e:'The April 2025 BIS survey shows FX swaps as the largest instrument, about 42% of turnover, reflecting funding and hedging needs rather than directional bets.'},{q:'Why can a retail trader not rely on position size for an edge?',o:['Brokers forbid large positions','Retail is a price-taker in a market of trillions per day','Spot FX has no leverage','Only banks can trade majors'],a:1,e:'Retail flow is a small fraction of turnover. Edge must come from selection, timing and risk management.'}]},

{t:'Pairs, quotes, pips and lots',m:15,body:`
## Reading a quote
A pair quotes one unit of the **base** currency in terms of the **quote** currency. In ^^EUR/USD = 1.0850^^, one euro costs 1.0850 US dollars.
- **Buy** EUR/USD: you buy euros and sell dollars. You profit if EUR strengthens against USD.
- **Sell** EUR/USD: the reverse.

Classification: **majors** pair the dollar with EUR, JPY, GBP, CHF, AUD, CAD and NZD. **Minors/crosses** exclude the dollar (EUR/GBP, EUR/JPY, GBP/JPY). **Exotics** pair a major with an emerging currency (USD/TRY, USD/ZAR, USD/MXN) and carry wider spreads and gap risk.

## Pips, pipettes and lots
A **pip** is the standard price increment: 0.0001 for most pairs and 0.01 for pairs quoted with JPY. A **pipette** is a tenth of a pip (the fifth decimal, or third for JPY).

| Lot | Units of base | Pip value on EUR/USD |
|---|---|---|
| Standard | 100,000 | $10 |
| Mini | 10,000 | $1 |
| Micro | 1,000 | $0.10 |

Pip value is always in the **quote** currency, then converted to your account currency.
> Formula: pip value (quote ccy) = units × pip size.  USD/JPY: 100,000 × 0.01 = ¥1,000 per pip, which at 150.00 is 1,000 / 150 = $6.67.

## Cross rates
Dealers price most crosses synthetically through the dollar.
> Formula: EUR/GBP = EUR/USD ÷ GBP/USD.   EUR/JPY = EUR/USD × USD/JPY.

> Example: EUR/USD 1.0850 and GBP/USD 1.2700 give EUR/GBP = 1.0850 / 1.2700 = 0.8543.

{{tool:cross}}

## Why this matters for risk
Every pair has a different pip value and volatility. A 20-pip stop on EUR/USD and a 20-pip stop on GBP/JPY are completely different risks: GBP/JPY routinely moves two to three times as many pips. Course 3 shows how to normalize this with ATR and R-multiples.
`,qs:[{q:'EUR/USD is 1.0850. You buy one standard lot. What are you doing?',o:['Buying 100,000 USD and selling EUR','Buying 100,000 EUR and selling USD','Buying 1,000 EUR','Selling both currencies'],a:1,e:'The first currency is the base. Buying the pair buys 100,000 of the base (EUR) and sells the quote (USD).'},{q:'EUR/USD = 1.0850 and GBP/USD = 1.2700. What is EUR/GBP?',o:['1.1705','0.8543','1.3779','0.9216'],a:1,e:'EUR/GBP = EUR/USD ÷ GBP/USD = 1.0850 / 1.2700 ≈ 0.8543.'},{q:'Approximate pip value of one standard lot of USD/JPY at 150.00, in USD?',o:['$10','$6.67','$0.67','$15'],a:1,e:'100,000 × 0.01 = ¥1,000 per pip; ¥1,000 / 150 ≈ $6.67.'}]},

{t:'The real costs of trading',m:14,body:`
## Four layers of cost
1. **Spread**: the gap between bid (where you can sell) and ask (where you can buy). You always buy at the ask and sell at the bid, so entering and exiting costs you one full spread.
2. **Commission**: on raw-spread accounts the broker charges a fee per lot (a typical figure is a few dollars per side per lot).
3. **Slippage**: the difference between the price you expected and the price you got. Common in fast markets and with stop orders.
4. **Swap / rollover**: interest paid or earned for holding a position past the daily cut-off (5 pm New York). It reflects the interest-rate gap between the two currencies, plus broker markup.

## Costs in R
Cost matters relative to your risk. Suppose all-in cost (spread + commission) is 1.5 pips.

| Stop distance | Cost as fraction of risk (R) | Meaning |
|---|---|---|
| 10 pips | 0.15R | Every trade starts 15% underwater: you need a big edge |
| 25 pips | 0.06R | Acceptable |
| 50 pips | 0.03R | Negligible |
| 100 pips | 0.015R | Negligible |

> Key idea: Tight stops on low timeframes make costs dominate. This is the main reason most scalpers lose and why this academy steers beginners to H4 and daily charts.

## Rollover and the weekend
Spot trades settle two business days later (T+2; USD/CAD settles T+1). A position open at 5 pm New York is rolled to the next value date by an FX swap, which is where the swap charge comes from. Wednesday's roll covers the weekend, so brokers apply a **triple swap** that day.

> Warning: Spreads widen sharply around the 5 pm rollover and at the weekly open. Entering or having stops near that window can produce unexpectedly bad fills.

{{tool:fwd}}
`,qs:[{q:'A strategy risks 10 pips per trade and total costs are 1.5 pips. What is the cost per trade in R?',o:['0.015R','0.10R','0.15R','1.5R'],a:2,e:'1.5 / 10 = 0.15R. Costs are subtracted from every trade, so a thin edge disappears.'},{q:'Why does the broker apply a triple swap on Wednesday?',o:['Higher liquidity','Spot value dates skip the weekend, so Wednesday positions roll over three calendar days','A regulatory fee','News events'],a:1,e:'Wednesday spot rolls to Monday value date, which charges or credits three days of interest.'}]},

{t:'Leverage, margin and margin calls',m:16,body:`
## Definitions
- **Notional (position size)**: the full value of what you control. One standard lot of EUR/USD at 1.0850 is $108,500 of notional.
- **Leverage**: notional ÷ margin. A broker offering 30:1 requires margin of 1/30 of notional.
- **Margin**: the collateral held while the position is open. It is **not a fee**; it is returned when the trade closes.
- **Effective leverage**: notional ÷ your equity. This is the number that governs your risk.

> Formula: required margin = notional ÷ leverage.  Margin level = equity ÷ used margin × 100%.

## Worked example
Equity $5,000. You buy 1 standard lot EUR/USD at 1.0850.
| Item | Value |
|---|---|
| Notional | $108,500 |
| Margin at 30:1 | $3,617 |
| Margin at 50:1 | $2,170 |
| Effective leverage | 108,500 / 5,000 = 21.7:1 |
| Loss if price moves 30 pips against you | $300 = 6% of equity |

A broker's maximum leverage is irrelevant to your risk. Your **position size and stop distance** are what matter. A trader with 500:1 available who risks 1% per trade is safer than one with 30:1 who risks 20%.

## Margin call and stop-out
When floating losses shrink equity, your margin level falls. Brokers typically issue a **margin call** warning at around 100% margin level and **force-close** positions at a stop-out level that varies by broker (commonly 20 to 50%). Forced closes occur at whatever the market offers.

## Regulation caps leverage
*As of December 2026. Confirm current limits on the regulator's own site.*

| Region | Typical retail cap on majors |
|---|---|
| United States (CFTC/NFA) | 50:1 majors, 20:1 others |
| EU, UK (ESMA/FCA) | 30:1 majors, plus negative balance protection |
| Australia (ASIC) | 30:1 majors |
| Offshore brokers | Often 200:1 to 1000:1 with weak protection |

> Rule: Decide your risk in dollars first (1R). Then let stop distance determine position size. Leverage is a by-product, never an input.

{{tool:possize}}
`,qs:[{q:'Equity $10,000. You hold 1 standard lot EUR/USD at 1.0850 ($108,500 notional). Effective leverage?',o:['1:1','10.85:1','30:1','108.5:1'],a:1,e:'108,500 / 10,000 = 10.85:1. That is what drives your sensitivity to price moves.'},{q:'What is margin?',o:['A fee paid to the broker','Collateral held while a trade is open','Your guaranteed profit','The spread'],a:1,e:'Margin is collateral set aside against the position and released when it closes. It is not a cost.'},{q:'What best controls a trader\'s risk?',o:['Maximum leverage offered by broker','Position size and stop distance','Number of indicators','Trading time of day'],a:1,e:'Risk per trade = position size × stop distance. Offered leverage only sets the ceiling.'}]},

{t:'Sessions, liquidity and the weekly rhythm',m:12,body:`
{{fig:sessions}}
## Where the volume is
Activity follows the sun: Sydney, Tokyo, London, New York. Liquidity peaks when London and New York overlap (roughly 8:00 to 12:00 New York time). Spreads are tightest and moves are most reliable in that window. Asia is typically quieter for EUR and GBP pairs, but JPY, AUD and NZD pairs are most active there.

## Predictable intraday structure
- **Asian session range**: often a compression that London breaks out of (or fails to).
- **London open (about 3:00 am New York)**: the first big liquidity wave in European pairs.
- **US data at 8:30 am New York**: non-farm payrolls (first Friday of the month), CPI, retail sales.
- **WMR fix, 4:00 pm London**: a five-minute benchmark window (3:57:30 to 4:02:30) around which large month-end and rebalancing orders concentrate.
- **5:00 pm New York**: daily roll and day-count boundary. Thin liquidity, wide spreads.
- **Sunday open and Friday close**: gap risk and thin books.

## Seasonality of volatility
Volatility is not constant. A GBP/USD trader sees most of the day's range in a few hours around London and New York. This is why one fixed pip stop is a different ATR multiple at different times.

> Rule: Pick the session your strategy is built for and trade only in it. Log the time of every entry. Your Workbench review will show which hours cost you money.
`,qs:[{q:'When are spreads and liquidity usually best for EUR/USD?',o:['Sunday open','London/New York overlap','5 pm New York rollover','Asian lunchtime'],a:1,e:'The London/New York overlap has the deepest liquidity and the tightest spreads.'},{q:'Which window should a beginner usually avoid entering?',o:['Mid-London session','Around the 5 pm New York rollover','The London open','Mid-morning New York'],a:1,e:'Liquidity thins and spreads widen around the daily roll, so fills can be poor.'}]},

{t:'Brokers, platforms and your training ground',m:14,body:`
## Broker models
| Model | How it works | Watch for |
|---|---|---|
| Dealing desk / market maker | Broker takes the other side of your trades | Conflict of interest, requotes, wide spreads on news |
| STP | Orders routed to liquidity providers, broker adds markup | Markup in spread, execution speed |
| ECN / DMA-style | Orders interact with a pool of providers, commission charged | Commission cost, minimum deposits |

Neither model is automatically honest or dishonest. Check regulation, track record and your own measured execution.

## Due diligence checklist
1. **Regulated** by a major authority (in the US, registered with the CFTC and a member of the NFA; the NFA's BASIC database shows status and disciplinary history). Elsewhere: FCA (UK), ASIC (Australia), CySEC (EU), etc.
2. **Segregated client funds** and, where applicable, negative balance protection.
3. **Transparent costs**: published spreads, commission, swap rates.
4. **Withdrawal test**: deposit a small amount and withdraw it before scaling.
5. **No guarantees**: avoid anyone promising returns, signals or "managed" accounts.
6. **Platform fit**: MetaTrader 4/5, cTrader or the broker's own, plus charting on TradingView or similar.

## Demo, then live
A demo account is the right place for your first 100+ trades, but it flatters you: fills are cleaner, nothing is at stake. Use it to learn mechanics, then run a **forward test** (Course 11) to compare results against your backtest, and finally a small live pilot.

## Your training ground checklist
- Demo account with realistic balance (what you would actually fund)
- Charting with bar replay (TradingView) or a strategy tester with visual mode (MT5)
- Economic calendar
- A journal: use the [[Workbench|#bench]] so every trade is logged in R
- The [[Chart Lab|#lab]] for mechanics practice

> Warning: Brokers in many regions must publish the percentage of retail accounts that lose money, often 65 to 80%. Read your broker's disclosure. It is the base rate you are fighting.
`,qs:[{q:'What is the most important practical test before funding a broker account heavily?',o:['Their marketing','A small deposit and withdrawal test plus regulatory check','Highest advertised leverage','Free bonus offers'],a:1,e:'Verify regulation and prove you can withdraw before scaling deposits.'},{q:'Why does demo trading flatter results?',o:['Demo has no spreads','Fills are cleaner and emotions are absent','Demo prices are random','Demo has higher leverage'],a:1,e:'Demo fills tend to be idealized and there is no emotional pressure, so live results are usually worse.'}]}
]});

COURSES.push({id:2,level:'C',title:'Reading Price: Technical Analysis',hours:6,
blurb:'Candles, market structure, support and resistance, indicators, patterns and a multi-timeframe workflow, taught with their formulas and their honest limitations.',
outcomes:['Read candles and classify trend, range and transition','Draw support and resistance as zones and score their quality','Compute and interpret MAs, RSI, MACD, ATR and Bollinger Bands','Use patterns and Fibonacci only with location and confluence','Run a top-down three-timeframe analysis and write a trade plan'],
lessons:[
{t:'Candlesticks and timeframes',m:14,body:`
{{fig:candle}}
## Four numbers per bar
Each candle summarizes a period with its open, high, low and close (OHLC). The **close** is the most informative price because it is where the period's battle ended and where most traders compute signals.

## Reading shape
- **Long body, small wicks** (marubozu): one side dominated.
- **Long wick with small body** (pin bar, hammer, shooting star): price went somewhere and was rejected. The longer the wick relative to the body, the stronger the rejection.
- **Small body, wicks both sides** (doji, spinning top): indecision.
- **Close location**: a bar closing in the top 20% of its range is bullish pressure even if it is a small bar.

## Timeframes
| Timeframe | Typical use | Noise | Trades |
|---|---|---|---|
| M1 to M15 | Scalping | Very high | Many |
| H1 to H4 | Intraday and swing entries | Moderate | Moderate |
| D1 | Swing and bias | Low | Few |
| W1/MN | Long-term context | Lowest | Very few |

> Key idea: Higher timeframes carry more information per candle because more transactions are aggregated. A daily close below a major level means more than a one-minute close doing the same.

## Daily close convention
Most platforms define a day as ending at 5 pm New York. Some brokers use server time (often GMT+2/+3), which creates a Sunday candle. Know your platform's convention before testing anything that uses daily bars.

> Try it: Open the [[Chart Lab|#lab]]. For ten charts, before pressing Buy or Sell, write down in one sentence what the last three candles say about who is in control.
`,qs:[{q:'A candle has a long lower wick, small body near the high. What does it suggest?',o:['Sellers dominated','Lower prices were rejected by buyers','No information','A guaranteed reversal'],a:1,e:'A long lower wick shows price traded lower but was pushed back up. It indicates rejection, not a guarantee.'},{q:'Why is a daily close generally more meaningful than an M5 close?',o:['It is always right','It aggregates far more trading and has less noise','It uses different data','It has no spread'],a:1,e:'Longer periods aggregate more transactions, which filters noise.'}]},

{t:'Trend and market structure',m:14,body:`
{{fig:trend}}
## Swings
A **swing high** is a bar with lower highs on both sides; a **swing low** has higher lows on both sides. Choose a consistent definition, such as 2 or 3 bars each side, so your reading of structure is repeatable.

## Defining trend objectively
- **Uptrend**: successive higher highs and higher lows.
- **Downtrend**: successive lower highs and lower lows.
- **Range**: highs and lows contained within horizontal boundaries.
- **Transition**: the first lower low in an uptrend (or higher high in a downtrend) is a *break of structure*. It does not make a trend, but it ends the unconditional assumption of continuation.

> Rule: A trend remains intact until the last significant swing low (uptrend) or high (downtrend) is broken on a closing basis.

## Trend strength tools
- **Slope and position of a 50-period moving average** relative to price.
- **ADX** (Average Directional Index): above about 25 often signals trend, below 20 tends to be range-bound. It lags and does not give direction.
- **Retracement depth**: shallow pullbacks (under 38%) signal strength; deep ones (over 61.8%) signal fading momentum.

## Phases
Markets cycle through accumulation (range), markup (trend), distribution (range), markdown (trend). Trends and ranges demand different tactics: trend-following strategies earn in trends and bleed in ranges, mean-reversion strategies do the reverse. Knowing which regime you are in is the first decision in any trade.

> Warning: Beginners impose trends on random noise. On Chart Lab data, regimes are random: practice labeling the current regime and check how often the label is stable.
`,qs:[{q:'In an uptrend, what is the first structural warning sign?',o:['Price touches a moving average','A close below the most recent higher low','A doji candle','Rising ADX'],a:1,e:'Breaking the last higher low on a closing basis violates the pattern of higher lows.'},{q:'Which strategy type typically suffers in range-bound markets?',o:['Mean reversion','Trend following','Both equally','Neither'],a:1,e:'Trend-following gets whipsawed by false breakouts and reversals in ranges.'}]},

{t:'Support, resistance and levels',m:16,body:`
{{fig:sr}}
## Why levels work
Levels work because many participants act at the same prices: resting limit orders, stop orders clustered behind previous swings, option strikes and barriers, and traders remembering where price turned. They are zones of concentrated orders, not magic lines.

## Drawing them properly
1. Work from the higher timeframe down.
2. Mark **zones**: from the wick extreme to the body edge of the turning candles.
3. Prefer levels with multiple, well-spaced touches and sharp reactions (a large move away).
4. Prioritize **recent** levels. Old levels can still matter if they were major turning points.
5. **Role reversal**: broken resistance often becomes support on a retest, and vice versa.

## Reference levels traders watch
- Prior day, week and month **high, low and close**
- **Round numbers** (1.1000, 1.0850, 150.00): clustered orders and option strikes
- Session highs and lows, especially the Asian range
- Classic **pivot points**:
> Formula: P = (H + L + C) / 3.  R1 = 2P − L.  S1 = 2P − H.  R2 = P + (H − L).  S2 = P − (H − L).

{{tool:levels}}

## Level quality score
Give each level a point for each: (1) three or more touches, (2) strong reaction, (3) higher-timeframe origin, (4) round number or prior-day extreme, (5) confluence with trend line or MA. Trade only levels with 3+.

> Warning: Every level eventually fails. Never place a stop exactly at a level; place it beyond the invalidation point, with an ATR buffer. Many "stop hunts" are simply price trading through where stops cluster.
`,qs:[{q:'How should support and resistance best be drawn?',o:['Exact single-price lines','Zones with thickness','Only on M1','Only round numbers'],a:1,e:'Orders cluster across a range of prices, so zones represent them better than thin lines.'},{q:'Classic pivot P from H=1.0920, L=1.0800, C=1.0870 is closest to:',o:['1.0850','1.0863','1.0870','1.0900'],a:1,e:'(1.0920 + 1.0800 + 1.0870) / 3 = 1.0863.'}]},

{t:'Indicators, formulas and honest limits',m:20,body:`
## What indicators are
Every indicator is a function of past price (and sometimes volume). None contains information that price did not already contain. Their value is summarizing: smoothing trend, normalizing momentum or measuring volatility. Because they are computed from the past, they **lag**.

## The core five
| Indicator | Class | Calculation | Typical use | Fails when |
|---|---|---|---|---|
| Moving average (SMA/EMA) | Trend | SMA = mean of last n closes; EMA weights recent more, α = 2/(n+1) | Direction, dynamic support | Range markets (whipsaws) |
| RSI(14) | Momentum | 100 − 100/(1+RS), RS = avg gain ÷ avg loss (Wilder smoothing) | Overbought/oversold, divergence | Strong trends (stays extreme) |
| MACD | Trend/momentum | EMA12 − EMA26; signal = EMA9 of that | Momentum shifts, crossovers | Ranges, late entries |
| ATR(14) | Volatility | Wilder average of true range = max(H−L, abs(H−prev close), abs(L−prev close)) | Stop distance, position sizing | Not directional |
| Bollinger Bands | Volatility | SMA20 ± 2 standard deviations | Squeeze/expansion, extremes | Walking the band in trends |

## Practical interpretations
- **Moving averages**: price above a rising 50 EMA is an uptrend filter. Pullbacks to the 20 or 50 are classic entry zones. Crossovers (such as 50/200) are slow and best used as regime labels, not triggers.
- **RSI**: in uptrends RSI typically oscillates 40 to 80 and in downtrends 20 to 60. So RSI above 70 in an uptrend is strength, not a sell signal. **Divergence** (price makes a new high but RSI does not) warns of fading momentum and needs structure confirmation.
- **ATR**: a 1.5 to 2.5 × ATR stop adapts to current volatility. Position size should shrink as ATR grows so risk stays one R.
- **Bollinger**: bands narrow before expansion. A squeeze says nothing about direction.

## Rules for using indicators
1. Use **two or three at most**, from different classes (trend, momentum, volatility). RSI, stochastic and CCI all measure the same thing.
2. Know why each is on the chart and which decision it informs.
3. An indicator signal should be a **filter or confirmation**, not a trade on its own.
4. Never optimize parameters until the equity curve looks perfect. That is overfitting, covered in Course 11.

> Key idea: Indicators answer "what has price been doing?" Structure and levels answer "where might price react?" Risk management answers "what if I'm wrong?" You need all three.
`,qs:[{q:'RSI is 78 in a strong uptrend. The best reading is:',o:['Sell immediately','Momentum is strong; it can remain overbought, so look for structure before any reversal view','Ignore RSI forever','Price must fall within a day'],a:1,e:'RSI can stay in the upper range for long periods of an uptrend. Overbought alone is not a reversal signal.'},{q:'Which combination gives three different information types?',o:['RSI, Stochastic, CCI','EMA 50, RSI, ATR','MACD, RSI, Stochastic','EMA 20, EMA 50, EMA 200'],a:1,e:'EMA (trend), RSI (momentum) and ATR (volatility) are different classes. The other sets are redundant.'},{q:'What is ATR primarily used for?',o:['Predicting direction','Measuring volatility for stops and sizing','Counting volume','Spotting divergence'],a:1,e:'ATR measures average range and helps set stops and position size.'}]},

{t:'Patterns, price action and Fibonacci',m:16,body:`
## Candlestick patterns: location beats shape
Single and two-bar patterns have almost no predictive value on their own. What makes them tradeable is **where** they appear.
- **Pin bar** (long wick rejection) at a higher-timeframe support in an uptrend: buyers defended a level.
- **Engulfing bar** after a pullback: a decisive close beyond the prior bar shows control shifting.
- **Inside bar**: compression. The break of the mother bar is a trigger, the direction comes from context.
- **Failed breakout** (price closes back inside a range after breaking out): traps breakout traders and often produces sharp reversals.

## Chart patterns
Flags, pennants and triangles are continuation patterns: a sharp move, then consolidation, then a break in the original direction. Double tops/bottoms and head-and-shoulders are reversal patterns. Common failure: trading the pattern rather than the structure. A pattern is a visual shorthand for a supply/demand imbalance. Require a level, a trend context and a risk-defined entry.

## Fibonacci retracements
Fibonacci ratios (38.2%, 50%, 61.8%, 78.6%) come from dividing numbers in the Fibonacci sequence. There is no physical reason prices must respect them; they work to the extent that many traders watch the same levels, which makes them self-referential reference zones.
> Formula: retracement level = swing high − (swing high − swing low) × ratio

Best used as **zones in confluence**: a 50 to 61.8% pullback that lands on a prior support, the 50 EMA, and a round number is a much better area than any one alone.

## Measured moves
A leg of equal length projected from a pullback low ("1:1 extension") or 127.2% / 161.8% extensions give *potential* target zones. Use them to check whether a trade has enough room for your reward:risk, not as price forecasts.

## Confluence scoring
Score 1 point each: trend alignment on higher TF, level, pattern/trigger, indicator filter agreement, session timing. Define your minimum score and **write it down**. This turns subjective feelings into a repeatable checklist.

> Warning: More confluence does not mean certainty, it means fewer, better trades. Keep checking with data. The [[Workbench|#bench]] can compare expectancy across your own scores.
`,qs:[{q:'What makes a pin bar worth trading?',o:['Its shape alone','Its location at a meaningful level in context','The color of the candle','The time of day only'],a:1,e:'Pattern shape has weak standalone value. Location at a relevant level and trend context give it edge.'},{q:'Why do Fibonacci levels often show reactions?',o:['They are natural laws of markets','Many traders watch the same levels','They predict exact turning points','Central banks use them'],a:1,e:'They are widely followed reference zones, so reactions are partially self-fulfilling.'}]},

{t:'Multi-timeframe workflow and the trade plan',m:18,body:`
## The three-screen method
Use three timeframes with a ratio of about 4 to 6 between each:
| Role | Example (swing) | Example (intraday) | Question answered |
|---|---|---|---|
| Bias | Weekly / D1 | D1 / H4 | Which side am I allowed to trade? |
| Setup | H4 | H1 | Is price at an area of interest? |
| Trigger | H1 | M15 | Is there a defined entry signal now? |

Always analyze top-down: bias first, setup second, trigger last. Skipping straight to the trigger timeframe is how traders find a beautiful long entry in a D1 downtrend.

## The pre-trade checklist
1. **Regime**: trend, range, or transition on bias TF?
2. **Direction**: does my setup align with bias?
3. **Location**: is price at a level of quality ≥ 3?
4. **Trigger**: has my written entry rule fired (not "is about to")?
5. **Stop**: where is the invalidation? How many ATRs?
6. **Target & room**: is the next obstacle at least my minimum reward:risk away?
7. **Risk**: is position size computed so the stop costs exactly 1R? ([[position size tool|#tools]])
8. **Context**: news in the next hours? Spread normal? Correlated trades open?
9. **State**: am I calm, rested and following the plan?

If any answer is "no" or "unsure", the answer is no trade.

## Writing the plan before you click
Before entering, record: pair, direction, entry, stop, target(s), 1R in dollars, reason in one sentence, screenshot. After exit, record result in R, whether you followed the plan, and your emotional state. This is exactly what the Workbench trade log captures.

## Example walk-through (illustrative)
D1: price above a rising 50 EMA, higher highs and lows → bias long.
H4: pullback into the zone where the 50 EMA, prior resistance (now support) and the 50% retracement coincide.
H1: bullish engulfing closes back above the 20 EMA → trigger.
Stop: below the pullback low plus 0.25 ATR = 1.6 × H4 ATR. Target: prior swing high at 2.2R. Risk 0.5%. No news. Calm. Take the trade; log it.

> Key idea: A plan is a decision made while calm, executed while stressed. The more you decide in advance, the fewer decisions you make with adrenaline.

> Try it: Take 20 setups in the [[Chart Lab|#lab]] using only your checklist. Count how many you skipped because a checklist item failed. Skipping is a skill.
`,qs:[{q:'In a top-down analysis, which timeframe do you examine first?',o:['The trigger timeframe','The bias (highest) timeframe','Whichever is most exciting','M1'],a:1,e:'Bias first, then setup, then trigger. It prevents trading against the dominant direction.'},{q:'If one checklist item is uncertain, you should:',o:['Take the trade at half size','Skip the trade','Move the stop','Wait for news'],a:1,e:'A written checklist is a filter. Uncertainty on a criterion means the setup does not qualify.'}]}
]});
