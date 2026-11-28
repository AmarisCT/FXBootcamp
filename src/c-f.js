COURSES.push({id:9,level:'P',title:'FX Options and Volatility',hours:7,
blurb:'How professionals price and trade volatility: option mechanics, Garman-Kohlhagen pricing, Greeks, delta hedging, risk reversals and butterflies, and what the options market tells a spot trader.',
outcomes:['Read FX option quotes, payoffs and conventions','Price vanilla options and compute Greeks','Explain gamma/theta and the realised-versus-implied volatility trade-off','Interpret 25-delta risk reversals, butterflies and the term structure','Convert implied volatility into expected ranges and touch probabilities'],
lessons:[
{t:'FX option basics and conventions',m:18,body:`
## Anatomy
An option gives the buyer the right, not the obligation, to exchange currencies at a fixed **strike** on or before **expiry**, in return for a **premium** paid up front.

- **European** options (exercisable only at expiry) dominate interbank FX; **American** are rarer.
- Every FX option is **two options in one**: an EUR/USD call is a call on EUR and a put on USD. Quote conventions specify which currency is the "underlying" and which is the premium currency.
- Standard **tenors**: overnight, 1 week, 1 to 3 months, 6 months, 1 year, plus beyond.
- **Expiry cut**: most interbank options expire at the **New York 10:00 am cut**; Tokyo cuts exist for some JPY pairs.

## Payoffs at expiry
| Position | Max loss | Profit |
|---|---|---|
| Long call | Premium | Unlimited above strike + premium |
| Long put | Premium | Large below strike − premium (floored at zero price) |
| Short call | Unlimited | Premium |
| Short put | Large | Premium |

**Intrinsic value** = max(spot − strike, 0) for a call. **Time value** = premium − intrinsic value. **Moneyness**: in-the-money (ITM), at-the-money (ATM), out-of-the-money (OTM).

## Premium quoting
Premium can be quoted in pips of the premium currency, percent of notional, or in volatility terms. Dealers quote **volatility**, not price: "EUR/USD one-month ATM at 7.2" means an implied annualised volatility of 7.2%, which maps to a price through the model.

## Exotics you will encounter
- **Barrier (knock-out/knock-in)** options: cheaper because they die or activate at a barrier. Large barriers near spot create **barrier risk**: dealers hedging them can push price into the barrier.
- **Digitals (binaries)**: fixed payout if a condition is met.
- **Structured products** (collars, participating forwards) used by corporates.

## Who uses options
Corporates (hedging), asset managers (overlay), hedge funds (views and volatility), banks (market making). Retail "binary options" marketed online are not these instruments and have been banned or restricted in many jurisdictions.

> Warning: Short options have capped profits and unlimited (or large) losses. Retail option *selling* is how many accounts blow up. This course is about understanding the market, not a recommendation to sell volatility.
`,qs:[{q:'A EUR/USD call is also:',o:['A USD call/EUR put','A EUR call/USD put','A put on both','A forward'],a:1,e:'Every FX option is simultaneously a call on one currency and a put on the other.'},{q:'FX dealers quote options primarily in terms of:',o:['Premium in dollars','Implied volatility','Delta only','Spread'],a:1,e:'Dealers quote implied volatility, which converts to price through the pricing model.'}]},

{t:'Pricing: Garman-Kohlhagen and put-call parity',m:20,body:`
## The model
The Garman-Kohlhagen (1983) model adapts Black-Scholes to currencies by treating the foreign (base) currency interest rate as a continuous dividend yield. With spot S, strike K, time T (years), volatility σ, domestic (quote) rate r_d and foreign (base) rate r_f:

> Formula: d₁ = [ln(S/K) + (r_d − r_f + σ²/2)·T] ÷ (σ·√T),   d₂ = d₁ − σ·√T
> Formula: Call = S·e^(−r_f·T)·N(d₁) − K·e^(−r_d·T)·N(d₂)
> Formula: Put = K·e^(−r_d·T)·N(−d₂) − S·e^(−r_f·T)·N(−d₁)

N(·) is the cumulative standard normal. All inputs except **volatility** are observable, which is why options are quoted in volatility.

## Put-call parity
> Formula: Call − Put = e^(−r_d·T) × (F − K), where F is the forward rate.

It follows from arbitrage, and it ties call and put prices at the same strike and expiry.

## Intuition
- Higher volatility → higher option prices (both calls and puts).
- Longer time → higher prices (roughly proportional to √T for ATM).
- Interest rates enter via the forward: the higher base rate lowers the forward and raises put value relative to call value.

## ATM approximation
For an ATM-forward option, price ≈ 0.4 × S × σ × √T. For EUR/USD at 1.0850 with 8% vol and 30 days: 0.4 × 1.0850 × 0.08 × √(30/365) = 0.4 × 1.085 × 0.08 × 0.2867 ≈ 0.00995, about 100 pips.

## Try the pricer
{{tool:gk}}

Experiments:
1. Set vol to 12% and see how price and vega change.
2. Move the strike far OTM and observe delta and price decay.
3. Set expiry to 1 day: gamma explodes near the strike, theta is huge.
4. Compare a call and put at the same strike: check put-call parity with the forward.

## Limits of the model
GK assumes constant volatility and lognormal returns. Real FX has **fat tails** and **smiles**: OTM options trade at higher implied volatility than ATM. Dealers adjust with a volatility surface (lesson 4).
`,qs:[{q:'In GK, the foreign (base) currency rate plays the role of:',o:['Strike','A dividend yield','Volatility','Premium'],a:1,e:'The foreign rate is treated as a continuous yield on holding the base currency.'},{q:'ATM-forward option price is approximately:',o:['0.4 × S × σ × √T','S × σ','σ/√T','S × T'],a:0,e:'The ATM approximation is about 0.4 × S × σ × √T.'}]},

{t:'The Greeks and delta hedging',m:22,body:`
## Sensitivities
| Greek | Measures | Largest when | Sign for long option |
|---|---|---|---|
| **Delta (Δ)** | Change in price per unit change in spot | ITM (near ±1) | Call +, put − |
| **Gamma (Γ)** | Change in delta per unit change in spot | ATM, short expiry | Positive |
| **Vega (ν)** | Change in price per 1 vol point | ATM, long expiry | Positive |
| **Theta (Θ)** | Time decay per day | ATM, short expiry | Negative |
| **Rho** | Sensitivity to interest rates | Long expiry | small |

Higher-order: **vanna** (delta's sensitivity to vol), **volga/vomma** (vega's sensitivity to vol): important for pricing smile products.

## Delta hedging
A dealer who sells you a call will hold roughly Δ units of the base currency to neutralise first-order spot risk. As spot moves, delta changes (gamma), requiring re-hedging: buy as spot rises, sell as it falls (for a short-gamma dealer, this is trend-following hedging that can amplify moves; for a long-gamma dealer, it dampens them).

## Gamma-theta trade-off
A **delta-hedged long option** profits when realised volatility exceeds implied and loses time decay otherwise. Over a small interval:
> Formula: P&L ≈ ½ × Γ × S² × (σ_realised² − σ_implied²) × dt

The break-even daily move is therefore σ_implied / √252 (or /√365 under calendar-day convention). If EUR/USD one-week implied is 7% (≈ 0.44% per day by 7/√252) and it moves 0.7% every day, the long-gamma holder earns; if it moves 0.2%, theta wins.

## Spot vs forward, premium-adjusted delta
In FX, delta conventions vary: **spot delta**, **forward delta**, and **premium-included delta** (when premium is paid in the base currency). Know which your counterparty is quoting; it changes strikes for "25 delta" instruments.

## Gamma and market dynamics
Large option expiries and barriers near spot concentrate gamma. Dealers hedging a large short-gamma position near a strike must sell as price falls and buy as it rises, which can create sharp, mechanical moves around expiry or barrier touches. This is a flow explanation for pinning and for sudden breaks after a barrier is hit.

> Key idea: Every option position is a bet on **realised volatility versus implied volatility** (plus direction if unhedged). Most of the options world's vocabulary reduces to that comparison.
`,qs:[{q:'Gamma is largest for:',o:['Deep ITM long-dated','ATM short-dated options','Deep OTM long-dated','Futures'],a:1,e:'ATM options near expiry have rapidly changing delta.'},{q:'A delta-hedged long option profits when:',o:['Realised volatility exceeds implied','Implied equals zero','Spot never moves','Interest rates fall'],a:0,e:'Gamma gains from large realised moves exceed theta decay only if realised exceeds implied.'}]},

{t:'The volatility surface: risk reversals and butterflies',m:22,body:`
## Beyond a single vol
Implied volatility varies by **strike** (smile/skew) and **tenor** (term structure). The set of vols across strikes and tenors is the **volatility surface**. FX dealers quote it using three market conventions:

| Quote | Definition | Reads as |
|---|---|---|
| **ATM vol** | Vol at the at-the-money (delta-neutral straddle) strike | Overall level of expected movement |
| **25-delta risk reversal (RR)** | Vol of 25-delta call − vol of 25-delta put | Skew: which direction the market pays up for |
| **25-delta butterfly (BF)** | (Vol25C + Vol25P)/2 − ATM vol | Smile curvature: demand for tails |

> Example: EUR/USD 3-month: ATM 7.5, 25Δ RR = −0.8, 25Δ BF = 0.25. The put side is 0.8 vols richer than the call side: hedging demand for EUR downside (USD upside). Vol25C ≈ 7.5 + 0.25 − 0.4 = 7.35; Vol25P ≈ 7.5 + 0.25 + 0.4 = 8.15.

Negative RR in EUR/USD means EUR puts cost more than EUR calls. Extreme RR readings relative to history flag crowded hedging and positioning risk.

## Why the smile exists
Returns have fatter tails than the model's normal, so OTM options are priced at higher vols. Skew arises from asymmetric hedging demand: JPY pairs show a bid for yen calls (safe-haven demand) in stress; commodity currencies show demand for downside protection.

## Term structure
- **Upward-sloping** (longer tenors higher): calm today, uncertainty later.
- **Inverted** (short-dated higher): an event is near or the market is stressed. Event premium: the day of a central bank meeting, overnight vols spike.
- **Event pricing**: a one-week vol ahead of a tier-1 event contains extra variance; you can back out the implied event move.

## Implied versus realised
Over long samples, implied volatility on average exceeds subsequent realised volatility (the **variance risk premium**): selling options earns that premium but suffers rare, large losses. Many retail option sellers show steady gains until a shock.

## Using the surface as a spot trader
1. **Level**: ATM vol tells you how big a normal range is.
2. **Skew changes**: a rapid move of RR toward the downside while spot is still stable suggests demand for protection.
3. **Vol-of-vol**: how fast vols are changing indicates regime shifts.
4. **Event vol**: compare implied event move with what you expect to decide whether to hold through it.
`,qs:[{q:'A negative 25-delta risk reversal in EUR/USD means:',o:['EUR calls cost more','EUR puts cost more (downside skew)','No skew','ATM vol is zero'],a:1,e:'RR = call vol − put vol. Negative means puts have higher implied vol.'},{q:'The butterfly measures:',o:['Direction','Smile curvature (demand for wings)','Time decay','Interest rate'],a:1,e:'BF is the wing average vol minus ATM, so it captures curvature.'}]},

{t:'Using volatility information in spot trading',m:20,body:`
## Expected move
Implied volatility is an annualised standard deviation. Convert it to a one-standard-deviation expected move over a horizon:
> Formula: 1σ move = S × σ_implied × √(days/365)   (daily using trading days: σ/√252)

{{tool:expmove}}

## Examples
EUR/USD 1.0850, 1-week implied 7.5%: 1σ weekly move = 1.0850 × 0.075 × √(7/365) = 0.01127 ≈ **113 pips**. One standard deviation covers about 68% of outcomes; two covers about 95% (assuming normal distribution, which understates tails).

Probability of **touching** a level is about twice the probability of finishing beyond it for a driftless process. A target 150 pips away on that horizon has z = 150/113 = 1.33, so P(finish beyond) ≈ 9% and P(touch) ≈ 18%. Use this to sanity check whether your targets are realistic.

## Practical uses
1. **Target sanity**: is your 3R target inside or beyond the 1σ range for your holding period?
2. **Stop sizing**: a stop narrower than the 1σ move for the holding period will be hit by noise often.
3. **Event decisions**: if the event-implied move is 80 pips and your stop is 40, noise may stop you out.
4. **Regime**: if realised vol is well below implied, ranges are likely tight (or the market is under-reacting). If realised exceeds implied, trends can persist.
5. **Vol cones**: compare current vol with its historical percentile; very low vol percentiles tend to precede expansion (not timing, just a regime hint).

## Expiries and barriers
Banks publish lists of large option expiries at the NY cut. Large strikes near spot sometimes act as magnets (pinning) into the cut, then volatility rebounds. Barriers near spot can lead to explosive moves once touched. Treat these as context, never as isolated trade signals.

## Should retail trade options?
Buying options limits risk to premium but suffers theta; selling options collects premium but carries tail risk. FX options are traded OTC in size; retail access is through certain brokers and listed futures options on CME. Spreads are wide at retail. For most traders, the benefit of this course is **better reading of the market**, not trading options directly.

> Rule: Never sell options without a hard risk limit, defined in advance, that survives a gap of several times the daily vol.
`,qs:[{q:'EUR/USD 1.0850, 1-week implied vol 7.5%. Approximate 1σ move over the week?',o:['25 pips','113 pips','400 pips','1,000 pips'],a:1,e:'1.0850 × 0.075 × √(7/365) ≈ 0.0113 ≈ 113 pips.'},{q:'The probability of touching a level is approximately:',o:['Equal to finishing beyond it','Twice the probability of finishing beyond it (driftless case)','Half','Zero'],a:1,e:'By the reflection principle, touch probability is about double the terminal probability.'}]}
]});

COURSES.push({id:10,level:'P',title:'Intermarket Analysis, Rates and Cross-Asset Flows',hours:6,
blurb:'Rate futures and curves, the dollar and the global funding system, commodity linkages, equity-volatility regimes, and relative-value construction across currencies.',
outcomes:['Convert rate-futures prices into market-implied policy paths','Explain the dollar funding system, cross-currency basis and swap lines','Map commodities and terms of trade to currencies, with caveats','Detect risk regimes and recognise when correlations break','Construct relative-value trades using currency strength and pair selection'],
lessons:[
{t:'Rate futures, curves and implied policy paths',m:20,body:`
## Reading rate futures
Short-term interest rate futures (SOFR futures, fed funds futures) are quoted as 100 minus the expected average rate over the contract period.
> Formula: implied rate = 100 − futures price

> Example: A fed funds future for a future month trades at 95.40. Implied average rate = 4.60%. If the current effective rate is 4.85%, the market is pricing about 25 basis points of cuts by then, which is roughly 100% of one 25bp cut or a mix such as 50% of two.

> Formula: probability of a 25bp move at a meeting ≈ (current rate − implied rate) ÷ 0.25, adjusted for the days left in the month.

Free tools published by exchanges show probabilities derived this way for each central bank meeting. OIS curves do the same for the ECB (€STR), Bank of England (SONIA) and others.

## The curve
- **Front end (0 to 2 years)** is driven by policy expectations: the closest link to FX.
- **Belly and long end** reflect growth, inflation expectations and term premium (compensation for duration risk).
- **Spreads** between countries' curves (US 2-year minus German 2-year) are the cross-currency view of rate differentials.

## Curve shapes and dollar
| Move | Typical driver | Dollar tendency |
|---|---|---|
| Bear flattening (short yields up faster) | Hawkish repricing | Stronger |
| Bull steepening (short yields down faster) | Dovish repricing, growth fears | Weaker |
| Bear steepening (long yields up faster) | Term premium, fiscal concerns | Mixed |
| Bull flattening (long yields falling) | Safe-haven demand | Mixed |

## What to monitor weekly
1. Change in 2-year spreads (US-Germany, US-UK, US-Japan) vs the change in the pair.
2. Market-implied rate path for the next 12 months for each central bank.
3. Divergences: when the pair has moved but the spread has not (or vice versa). Divergence tends to resolve, often by the pair catching up to rates, but not always.

## Japan's special case
JGB yields were pinned for decades by yield curve control, which ended in 2024. As Japanese yields rise from low levels, the carry gap narrows, an important driver of yen strength episodes and carry unwinds.

## Caveats
Futures prices include risk premia and technical effects; implied probabilities are market-based approximations. Always consider **what would change the path**: data, communication, shocks.
`,qs:[{q:'A rate future at 95.40 implies an average rate of:',o:['95.40%','4.60%','0.954%','9.54%'],a:1,e:'Implied rate = 100 − price = 4.60%.'},{q:'A bear flattening of the US curve is typically:',o:['USD negative','USD positive','Neutral','Unrelated'],a:1,e:'Short yields rising faster reflects hawkish repricing, which tends to support the dollar.'}]},

{t:'The dollar: indices, funding and the basis',m:20,body:`
## Dollar indices
The **US Dollar Index (DXY)** measures the dollar against six currencies with fixed weights set in 1973:
| Currency | Weight (approx.) |
|---|---|
| EUR | 57.6% |
| JPY | 13.6% |
| GBP | 11.9% |
| CAD | 9.1% |
| SEK | 4.2% |
| CHF | 3.6% |

It is heavily a euro index and omits the Chinese yuan and Mexican peso. Broader indices (the Federal Reserve's trade-weighted dollar index, Bloomberg Dollar Spot) include more currencies weighted by trade. Always know what an index includes before drawing conclusions about "the dollar".

## The global dollar system
- The USD is on one side of ~88% of FX trades and is the dominant currency for trade invoicing and international debt.
- Banks and companies outside the US borrow dollars. When dollar funding is scarce, the **cross-currency basis** (the premium to swap EUR or JPY into USD) turns more negative: a barometer of dollar funding stress.
- **Fed swap lines** (since 2007 to 2008, expanded in 2020) let foreign central banks lend dollars to their banks. Announcements of swap lines tend to ease funding stress and weaken the dollar.

## Why the dollar rises in crises
Demand to **repay or roll dollar debt**, to hold safe US Treasuries, and to unwind carry trades all increase dollar demand at the same time. This is the "dollar smile" right side. It explains why USD sometimes rallies even when the crisis starts in the US.

## Reading dollar regimes
| Signal | Suggests |
|---|---|
| Rising US real yields + strong US data | Dollar-positive growth/rates regime |
| Falling VIX, weaker dollar, stronger EM | Risk-on, dollar-negative regime |
| Widening negative basis, rising VIX, higher USD | Funding stress, risk-off regime |
| Falling US yields due to growth scare | Mixed: USD may fall vs JPY/CHF but rise vs EM |

> Key idea: Before trading a single pair, identify the **dollar's regime**. Most majors share a USD leg, so most of your portfolio's risk is a USD view whether you intend it or not.
`,qs:[{q:'DXY is heavily weighted toward:',o:['Yuan','Euro','Peso','Aussie dollar'],a:1,e:'The euro has a weight of about 57.6%.'},{q:'A more negative cross-currency basis typically signals:',o:['Easier dollar funding','Dollar funding stress','Higher spreads in EUR/GBP','Lower inflation'],a:1,e:'A deeper negative basis means a higher premium to borrow dollars via FX swaps, a sign of stress.'}]},

{t:'Commodities and commodity currencies',m:18,body:`
## Terms of trade
Commodity exporters see their export income and currency respond to commodity prices:
| Currency | Main link | Caveats |
|---|---|---|
| CAD | Crude oil, energy | Correlation varies; US growth and rates often matter more |
| NOK | Brent oil, gas | Norway's sovereign fund holdings dominate flows |
| AUD | Iron ore, coal, China demand | Also trades as a risk and rates proxy |
| NZD | Dairy, agriculture | Rates differential and risk |
| ZAR, BRL, CLP | Metals, soy, copper | Also political and rate risk |

## Importers
Japan and the euro area are net energy importers: a surge in energy prices worsens the terms of trade and can weaken JPY and EUR (as in 2022).

## Gold
Gold tends to move with falling real yields and a weaker dollar. It also reflects central bank demand and haven flows. AUD has some gold linkage via mining exports.

## Correlation instability
Correlations between commodities and currencies are **regime dependent**. Check rolling correlation (e.g. 60-day) before relying on a link, and use it as one input among many. A currency can ignore oil for months and then re-link in an energy shock.

## Practical framework
1. Identify the **dominant driver** of each commodity currency this quarter (rates, risk, commodities, domestic politics).
2. Check the commodity's technical context and fundamental news.
3. Align with the dollar regime and rates.
4. Avoid trading a commodity link blindly: ask whether the pair moved on the commodity news *today*.

> Warning: "Oil up, so buy CAD" is a story, not a rule. Test any such relationship on data before using it.
`,qs:[{q:'Which statement about commodity-currency correlations is most accurate?',o:['Fixed','Regime dependent and unstable','Always zero','Only valid for gold'],a:1,e:'Correlations drift with regimes. Always check current evidence.'},{q:'A surge in energy prices tends to hurt the terms of trade of:',o:['Canada','Norway','Japan and euro area','Australia'],a:2,e:'Net importers of energy suffer deteriorating terms of trade.'}]},

{t:'Equities, volatility and risk regimes',m:18,body:`
## Risk regimes
Markets alternate between **risk-on** (equities up, volatility low, carry works) and **risk-off** (equities down, VIX up, safe havens rally). Currencies sort themselves accordingly.

## Indicators
| Gauge | Reading |
|---|---|
| VIX | Below ~15: calm. Above ~25 to 30: stress |
| MOVE index | Bond-market volatility |
| FX implied vol (e.g. CVIX-type indices) | Currency stress |
| AUD/JPY | Risk-proxy FX cross |
| Credit spreads | Funding conditions |
| Cross-currency basis | Dollar funding stress |

## Carry unwinds
JPY (and CHF) often serve as **funding currencies**: investors borrow them to buy higher-yielding assets. When volatility spikes, positions unwind: funding currencies surge, high-yield currencies fall, equities sell off. August 2024: USD/JPY fell from about 161 in early July to the low 140s by 5 August as a BoJ hike, soft US data and equity weakness combined to force a rapid unwind. Earlier cases include 1998 and 2008.

## Detecting regimes
1. **Rolling correlation** between a pair and equities (e.g. 30 and 90 days).
2. **Volatility percentiles**: compare current realised/implied vol to 1-year range.
3. **Cluster behaviour**: do high-yielders fall together while JPY and CHF rise?
4. Use rules: e.g. trade carry only when VIX < its 50-day average.

## When the playbook breaks
Relationships break when the dominant driver changes: inflation shocks can flip the stock-bond correlation positive; policy surprises can break carry logic; idiosyncratic politics (UK 2022 mini-budget) can overwhelm all.

## Position sizing across regimes
Reduce size and widen stops in high-vol regimes; keep total portfolio heat constant in R. Avoid stacking correlated risk-on trades (long AUD/JPY, NZD/JPY, S&P) as a "diversified" book.

> Rule: Record the regime label (risk-on, risk-off, transition) on each trade. After 100 trades, compare expectancy by regime.
`,qs:[{q:'In a risk-off shock, funding currencies like JPY tend to:',o:['Fall','Strengthen as carry trades unwind','Be unchanged','Be banned'],a:1,e:'Positions funded in JPY are closed, forcing yen buying.'},{q:'A reasonable way to detect a regime is:',o:['Ask social media','Use rolling correlations and volatility percentiles with written thresholds','Guess','Count candles'],a:1,e:'Objective, repeatable measures reduce hindsight bias.'}]},

{t:'Relative value and basket construction',m:18,body:`
## Why relative value
Direct USD pairs mix a currency view with a dollar view. **Crosses** (EUR/GBP, AUD/NZD, EUR/JPY) isolate relative views and reduce your USD exposure.

## The currency-strength approach
Rank currencies by recent performance against all others. Pair the **strongest** against the **weakest** to ride relative momentum. Use a stable lookback (1 to 4 weeks) and avoid recalculating every hour.

{{tool:strength}}

## Fundamental pair selection
Select pairs with **divergent policy** and **divergent growth**: strong rate hike expectations in one country against dovish repricing in another. Add a **confirming price trend** on D1/W1.

## Basket trades
A basket shorts several currencies against one (e.g. short USD vs EUR, GBP, AUD) to reduce idiosyncratic noise. Costs and correlation: baskets are not diversified if the USD leg dominates; size the **total** USD exposure as one position.

## Triangulation for entry
You can express a view through the cleaner of two routes: to be long EUR vs JPY, trade EUR/JPY directly, or construct long EUR/USD and long USD/JPY. Compare spreads, swap, and your risk control. Direct crosses cost one spread; synthetic positions cost two and give you separate stops (and the USD leg's risk).

## Hedging a USD-heavy book
If three of your positions are short USD, a hedge can be a long USD position in a currency you expect to underperform, or a reduction in size. The Correlated Risk tool in the toolkit shows how much "diversification" you really have.

## Pre-trade questions for a relative-value trade
1. What is the cause of the difference (rates, growth, policy, politics)?
2. How quickly could it close?
3. What is the carry on the pair (does swap pay me or cost me)?
4. Which event would invalidate it?
5. What is my total exposure per currency across the book?
`,qs:[{q:'Why trade crosses for relative-value views?',o:['Cheaper always','They isolate relative views and reduce USD exposure','No spreads','No swaps'],a:1,e:'A cross like EUR/GBP expresses EUR vs GBP without a dollar leg.'},{q:'A basket of three short-USD trades:',o:['Is fully diversified','Is mostly one USD view and must be sized as such','Has zero risk','Has no correlation'],a:1,e:'The shared USD leg means the positions are highly correlated.'}]}
]});
