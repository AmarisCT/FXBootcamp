COURSES.push({id:3,level:'C',title:'Risk Management and Position Sizing',hours:6,
blurb:'The course that decides whether you survive: R-multiples, sizing formulas, expectancy, drawdown math, correlation, portfolio heat and the written risk plan professionals run.',
outcomes:['Size any trade in any pair so the stop costs exactly one R','Compute expectancy, breakeven win rate and Kelly fraction','Forecast drawdown and losing streaks with Monte Carlo','Measure correlated exposure across currency pairs','Write a risk plan with loss limits and scaling rules'],
lessons:[
{t:'R-multiples and risk per trade',m:14,body:`
## One unit of risk
Define **1R** as the amount you lose if a trade hits its stop, in account currency. All results are then expressed as multiples of that: a winner that makes twice what you risked is +2R, a stop-out is −1R. This makes trades comparable across pairs, timeframes and account sizes.

> Formula: R-multiple of a trade = (exit − entry) ÷ (entry − stop) for a long. Position risk = 1R = account × risk fraction.

## How much per trade?
Professionals commonly risk **0.25% to 1%** of equity per trade. The right figure follows from survivability, not ambition. Look at how many consecutive losses it takes to lose 25% of the account:

| Risk per trade | Losses in a row to reach −25% |
|---|---|
| 0.5% | 58 |
| 1% | 29 |
| 2% | 15 |
| 5% | 6 |
| 10% | 3 |

Losing streaks of 6 to 10 are normal for strategies with a 40 to 50% win rate. At 5% risk, an ordinary streak is a crisis.

## Fixed fractional vs fixed dollar
**Fixed fractional** (a constant % of current equity) shrinks size in drawdown and grows with success, which keeps ruin mathematically out of reach. **Fixed dollar** is simple but ignores equity changes. Start with fixed fractional of **0.5%** until you have a forward-tested edge.

> Rule: Risk is chosen before the trade, in dollars, from the stop. Never the other way round.
`,qs:[{q:'A $20,000 account risks 0.5% per trade. What is 1R?',o:['$50','$100','$200','$500'],a:1,e:'0.5% of $20,000 = $100.'},{q:'You enter long at 1.0900, stop 1.0860, exit 1.0980. What is the R-multiple?',o:['+1R','+1.5R','+2R','+2.5R'],a:2,e:'Risk = 40 pips, gain = 80 pips, so +2R.'},{q:'Which is the primary reason to keep risk per trade small?',o:['Brokers require it','Normal losing streaks must not threaten survival','Smaller trades win more often','Taxes'],a:1,e:'Streaks of many losses are statistically normal, so risk must be small enough to survive them.'}]},

{t:'Position sizing: the exact formulas',m:18,body:`
## The core formula
> Formula: Position (lots) = (Equity × Risk%) ÷ (Stop distance in pips × Pip value per lot)

Pip value per standard lot, in USD:
| Pair type | Example | Pip value per lot |
|---|---|---|
| USD is the quote currency | EUR/USD, GBP/USD, AUD/USD | $10 |
| USD is the base currency | USD/JPY, USD/CHF, USD/CAD | 100,000 × pip size ÷ price |
| Cross | EUR/JPY, EUR/GBP | 100,000 × pip size × (quote→USD rate) |

## Worked example: EUR/USD
Equity $5,000, risk 1% = $50, stop 25 pips. Lots = 50 ÷ (25 × 10) = **0.20 lots** (two mini lots). Check: 0.20 × 25 × $10 = $50 ✓.

## Worked example: USD/JPY
Equity $10,000, risk 0.5% = $50, entry 150.00, stop 149.50 = 50 pips. Pip value per lot = 100,000 × 0.01 ÷ 150 = $6.667. Lots = 50 ÷ (50 × 6.667) = **0.15 lots**. Check: 0.15 × 50 × 6.667 = $50 ✓.

{{tool:possize}}

## Volatility-based stops
Instead of a fixed number of pips, size the stop to the market: **stop = k × ATR(14)** with k typically 1.5 to 3. Then size from that stop. On a day when ATR doubles, the stop doubles and the lot size halves, so risk stays one R.

> Example: ATR(14) on H4 EUR/USD = 40 pips. Stop = 1.5 × 40 = 60 pips. Risk $100 → lots = 100 ÷ (60 × 10) = 0.167 → round **down** to 0.16.

## Rounding and minimums
Always round the position **down**. If the minimum lot makes your risk exceed your limit, skip the trade or widen the account allocation. Never tighten the stop to fit the lot size.

> Warning: Stops are not guaranteed. In gaps your loss can exceed 1R. Size so that a 3R loss on one trade is survivable ([[Gap risk tool|#tools]]).
`,qs:[{q:'Equity $5,000, 1% risk, EUR/USD, 25-pip stop. How many lots?',o:['0.10','0.20','0.50','2.00'],a:1,e:'$50 ÷ (25 × $10) = 0.20 lots.'},{q:'Volatility doubles (ATR doubles) and you keep a 1.5 ATR stop. To keep 1R constant, position size should:',o:['Double','Stay the same','Halve','Quadruple'],a:2,e:'The stop distance doubles, so lots must halve to keep dollar risk constant.'},{q:'Your calculated size is 0.173 lots. You trade:',o:['0.18','0.17','0.20','0.25'],a:1,e:'Round down so risk never exceeds the planned amount.'}]},

{t:'Reward:risk, expectancy and the payoff structure',m:18,body:`
## Expectancy
Expectancy is the average result per trade in R. It is the single most important number in a strategy.
> Formula: Expectancy = (Win rate × Avg win) − (Loss rate × Avg loss) − costs, all in R.

> Example: 40% win rate, average win 2.5R, average loss 1R, cost 0.05R: 0.40×2.5 − 0.60×1 − 0.05 = **+0.35R** per trade. Over 100 trades the expected total is +35R.

## Breakeven win rate
> Formula: Breakeven win rate = Loss ÷ (Win + Loss) for the same units. With reward:risk of RR: 1 ÷ (1 + RR).

| Reward:risk | Breakeven win rate (no costs) |
|---|---|
| 1 : 1 | 50.0% |
| 1.5 : 1 | 40.0% |
| 2 : 1 | 33.3% |
| 3 : 1 | 25.0% |
| 4 : 1 | 20.0% |
| 0.5 : 1 | 66.7% |

## Two ways to the same place
- **Trend/breakout** systems: low win rate (30 to 45%), large winners (2 to 5R). Painful streaks, big wins.
- **Mean-reversion/scalping** systems: high win rate (60 to 75%), small winners (0.4 to 0.9R) and occasional big losers. Smooth equity until the tail event.

Win rate by itself says nothing. A 70% system with 0.4R wins and 1R losses has expectancy 0.7×0.4 − 0.3×1 = −0.02R, a loser. **Profit factor** = gross profit ÷ gross loss; values above about 1.3 after costs are respectable.

## Kelly criterion
For a repeated bet with win probability p and payoff ratio b = avg win ÷ avg loss, the growth-optimal fraction is:
> Formula: f* = p − (1 − p) ÷ b

Full Kelly gives huge drawdowns and assumes you know p and b exactly. Practitioners use **a quarter to a half** of Kelly, and in FX retail often less than 1% regardless.

{{tool:expect}}

> Key idea: You don't need a high win rate. You need positive expectancy after costs, sufficient sample, and risk small enough to reach that sample.
`,qs:[{q:'Win rate 35%, average win 3R, average loss 1R, zero costs. Expectancy?',o:['+0.40R','+0.05R','−0.05R','+1.05R'],a:0,e:'0.35×3 − 0.65×1 = 1.05 − 0.65 = +0.40R.'},{q:'Breakeven win rate for 2:1 reward:risk ignoring costs?',o:['25%','33.3%','50%','66.7%'],a:1,e:'1 / (1 + 2) = 33.3%.'},{q:'Why is a 70% win rate not necessarily good?',o:['It is impossible','Average wins may be smaller than average losses, making expectancy negative','High win rates mean higher spreads','Brokers cap it'],a:1,e:'Expectancy depends on both win rate and payoff size. Small wins and large losses can produce a negative expectancy.'}]},

{t:'Drawdown, losing streaks and risk of ruin',m:18,body:`
{{fig:drawdown}}
## The asymmetry
A loss of 50% needs a gain of 100% to recover. Drawdowns are not linear: this is why the aim is to stay far from the steep part of the curve.

## Streaks are normal
For a strategy with loss probability q per trade, over n trades the longest losing streak is roughly:
> Formula: longest streak ≈ ln(n × (1 − q)) ÷ ln(1 / q)

For q = 0.55 and n = 100 that is ln(45) ÷ ln(1/0.55) ≈ 6.4 losses in a row. A "bad run" is a statistical certainty, not evidence the system is broken.

## Risk of ruin
Ruin means falling below a level you cannot trade from. In the simplest even-money gambler's model with win probability p and equal stakes, the chance of losing a fraction of capital depends on edge and stake size: bigger stakes and thinner edges raise ruin probability dramatically. With a positive-expectancy system and small fixed-fraction risk, ruin probability is negligible. With negative expectancy, *any* sizing ends in ruin; sizing only controls how fast.

## Simulate your own distribution
The Monte Carlo tool runs 1,000 possible orderings of the same win rate and payoff. Try these:
1. 45% win, 2R, 1% risk (positive expectancy 0.35R). Note the median and worst drawdowns.
2. Same but 5% risk. Compare the drawdown distribution.
3. 55% win, 0.8R winners (looks great) with 1% risk. Expectancy is −0.01R before costs.

{{tool:mc}}

## Setting risk from drawdown tolerance
Decide the drawdown you can tolerate **psychologically and financially** (say 20%). Run Monte Carlo and choose the risk per trade whose **95th percentile max drawdown** stays under that. That is how professionals back into risk per trade.

> Rule: Time under water (how long to regain a high) matters as much as depth. Expect months, not weeks, in a normal drawdown.
`,qs:[{q:'After a 40% loss, what gain is needed to break even?',o:['40%','50%','66.7%','100%'],a:2,e:'0.6 × (1+g) = 1 → g = 66.7%.'},{q:'A strategy has q = 0.6 loss rate, n = 100. Roughly the longest losing streak is:',o:['2','4','7','12'],a:2,e:'ln(40)/ln(1/0.6) = 3.69/0.51 ≈ 7.2.'},{q:'How should you choose risk per trade using simulation?',o:['Pick the highest that has positive median result','Choose risk so the 95th percentile drawdown stays within your tolerance','Use your account size','Use the broker maximum'],a:1,e:'Tail drawdowns, not medians, break traders. Tolerance determines risk.'}]},

{t:'Portfolio risk and correlation',m:16,body:`
## You can only be long or short a *currency*
Every pair is a bet on two currencies. Decompose positions into currency legs:
| Position | Exposure |
|---|---|
| Long EUR/USD | Long EUR, short USD |
| Long GBP/USD | Long GBP, short USD |
| Short USD/CHF | Short USD, long CHF |
| Combined | Short USD three times, long EUR, GBP, CHF |

Three "different" trades have become one large short-dollar bet. If USD rallies broadly, all three lose together.

## Correlation
Correlation measures how outcomes move together, from −1 to +1. Typical historical ranges (they shift over time and regime):
| Pair of pairs | Typical correlation |
|---|---|
| EUR/USD and GBP/USD | +0.6 to +0.9 |
| EUR/USD and USD/CHF | −0.8 to −0.95 |
| AUD/USD and NZD/USD | +0.8 to +0.95 |
| USD/CAD and oil | −0.4 to −0.7 (varies a lot) |

> Warning: In crises correlations spike toward 1. Diversification you counted on vanishes exactly when you need it.

## Combining risks
For positions with risks r₁, r₂ and correlation ρ:
> Formula: combined risk = √(r₁² + r₂² + 2·ρ·r₁·r₂)

Two 1% risks with ρ = 0.8 produce combined risk of √(1 + 1 + 1.6) = 1.90%, almost the full 2%. With ρ = 0 it is 1.41%.

{{tool:portfolio}}

## Portfolio heat limits
A common professional structure:
- **Per trade**: 0.5 to 1% of equity
- **Open risk (heat)**: all open stops combined ≤ 3 to 5%, with correlated trades counted as one position or sized together
- **Per currency**: no more than 2 positions with the same currency exposure
- **Daily loss limit**: stop trading after −2R (or −2%)
- **Weekly loss limit**: stop after −5R

## Parametric VaR (concept)
Value at Risk estimates the loss not exceeded with some confidence over a horizon. For a position with daily σ: VaR₉₅ ≈ 1.65 × σ × position value. Banks use VaR for limits; remember it says nothing about the tail beyond the cutoff, which is exactly what ruins accounts.
`,qs:[{q:'Long EUR/USD, long GBP/USD, short USD/CHF. Net USD exposure?',o:['Long USD','Short USD','Neutral','Cannot tell'],a:1,e:'Each position is short USD, so you hold three versions of the same bet.'},{q:'Two 1% risks with correlation 0.8. Combined risk is closest to:',o:['1.00%','1.41%','1.90%','2.00%'],a:2,e:'√(1+1+2×0.8) = √3.6 ≈ 1.90%.'}]},

{t:'Risk protocols, scaling and the written risk plan',m:16,body:`
## Circuit breakers
Professionals write rules that remove discretion when emotions are highest.
1. **Daily loss limit** (e.g. −2R): after hitting it, close the platform.
2. **Weekly loss limit** (e.g. −5R).
3. **Consecutive loss rule**: after 3 losses in a row, stop for the day and review.
4. **Drawdown ladder**: −5%: halve risk. −10%: trade demo until two good weeks. −15 to −20%: stop, full strategy review.
5. **News rule**: no new trades within a fixed window of tier-1 releases (or trade only the post-release setup).

## Anti-martingale, never martingale
**Martingale** (doubling after losses) wins small amounts often and ends in total ruin. **Anti-martingale** (scaling risk with equity, reducing after drawdown) is the sustainable direction. Never add to a losing position to "average down".

## Scaling up
Increase risk only when **all** are true: forward or live sample of at least 100 trades; expectancy positive with confidence interval above zero; plan adherence above 90%; account at a new equity high. Increase in small steps (e.g. 0.5% → 0.6%).

## Gap and tail risk
Stops fail in gaps. Examples include weekend gaps, central-bank surprises, and the January 2015 Swiss franc move. Mitigate: avoid holding through high-risk events, size for 3 to 5R tail losses, avoid exotic pairs with thin books, and use brokers with negative-balance protection.

{{tool:gap}}

## The written risk plan (template)
- Max risk per trade: ___%
- Max open heat: ___%
- Max positions / per currency: ___
- Daily / weekly loss limits: ___R / ___R
- Drawdown ladder: ___
- Instruments allowed: ___
- No-trade conditions: ___
- Scale-up criteria: ___
- Who reviews my plan monthly: ___

Put this at the top of your [[Workbench|#bench]] Rules tab (risk field). Print it and keep it by the screen.
`,qs:[{q:'Which is the safest sizing philosophy?',o:['Martingale','Anti-martingale: reduce after drawdown, scale up with proven equity','Double down at support','All-in on high conviction'],a:1,e:'Reducing after losses and scaling up cautiously with equity keeps drawdowns survivable.'},{q:'Position sizing should assume:',o:['Stops always fill','Gaps can produce losses beyond 1R','Brokers refund slippage','News never affects fills'],a:1,e:'Stops are not guaranteed. Gap losses of multiple R happen and must be survivable.'}]}
]});

COURSES.push({id:4,level:'C',title:'Trading Psychology and Performance',hours:4,
blurb:'The behavioural science behind most trading failure, and the systems (checklists, loss limits, journals, reviews) that turn a plan into executed behaviour.',
outcomes:['Name the cognitive biases that cost traders money and counter each with a rule','Judge decisions by process quality instead of single outcomes','Run a tilt protocol and a pre-trade routine','Journal in a way that produces data you can act on','Conduct a weekly and monthly performance review'],
lessons:[
{t:'How your brain sabotages trading',m:14,body:`
## Prospect theory
Kahneman and Tversky showed that people weigh losses roughly **twice** as heavily as equal gains (their 1992 estimate of the loss-aversion coefficient was about 2.25). For traders this produces three characteristic errors:
1. **Cutting winners early**: locking in a gain to relieve the anxiety of giving it back.
2. **Holding losers**: avoiding the pain of realising a loss (the *disposition effect* documented by Shefrin and Statman, 1985).
3. **Moving stops** away "just a little".

Combine them and you get small wins and large losses: a negative payoff structure created by psychology, not by the market.

## The catalogue
| Bias | What it looks like | Counter-rule |
|---|---|---|
| Loss aversion | Widening or removing stops | Stops are placed at entry and only moved in your favour |
| Overconfidence | Larger size after a few wins | Risk is fixed and changes only by written scale-up rule |
| Recency | Believing the last 3 trades define the system | Judge only on 30+ trade blocks |
| Confirmation bias | Seeking charts that support your view | Write the invalidation before entry |
| Gambler's fallacy | "I'm due a win" after losses | Every trade is independent: same size, same rules |
| Hot hand / illusion of control | Over-trading during a lucky streak | Daily trade cap |
| Sunk cost | Staying in a loser because of time already spent | Ask: "Would I enter this now at this price?" |
| FOMO | Chasing a move already underway | Only enter on trigger. Missed trades are not losses |
| Anchoring | Fixating on entry price | Evaluate trades against current structure |

> Key idea: You cannot remove biases. You can only build rules that bind you before the bias arrives.
`,qs:[{q:'Loss aversion most directly leads a trader to:',o:['Take profits too late','Move stops further away to avoid realising a loss','Use ATR','Trade the news'],a:1,e:'Realising a loss is painful, so traders avoid it by widening or removing stops.'},{q:'Which counter-rule fits revenge trading best?',o:['Increase size to recover','Stop trading after a defined number of losses and review','Switch pairs immediately','Remove the stop'],a:1,e:'A predefined stop-for-the-day rule removes the in-the-moment decision.'}]},

{t:'Process over outcome',m:12,body:`
## Decision quality vs result quality
In an uncertain game the outcome of a single decision is dominated by luck. Poker players call judging decisions by outcomes "resulting". Use this grid:
| | Good outcome | Bad outcome |
|---|---|---|
| **Followed plan** | Deserved win | Acceptable loss (cost of business) |
| **Broke plan** | Dumb luck (dangerous: it reinforces rule-breaking) | Deserved loss |

Your performance goal is to maximise the **followed-plan** share, not the P&L of the week. P&L is the lagging result of a long run of correctly executed expectancy.

## Variance is large
With a 45% win rate, the probability of at least one run of 5 consecutive losses in 100 trades is high, and so is the chance a profitable system shows a negative month. Over 20 trades the 95% confidence interval for your expectancy spans most of the range from clearly good to clearly bad. Judging in small samples is the main way good strategies get abandoned.

## Making R emotionally small
Risk so small that one loss is boring. If a −1R loss changes your mood, your size is too large for your psychology, regardless of the math.

## Process KPIs (track weekly)
- **Plan adherence %** = trades fully following rules ÷ total (target ≥ 90%)
- **Setups taken ÷ setups seen** (target ~100%: skipping valid setups after losses is a bias)
- **Average R on plan-adhering trades** (strategy performance)
- **Average R on rule-breaking trades** (the cost of indiscipline)

The Workbench Verdict tab computes the last two for you.
`,qs:[{q:'You broke your rules, but the trade won. This is best described as:',o:['A good trade','Dumb luck that can reinforce a bad habit','The system working','An edge'],a:1,e:'The decision was bad even though the outcome was good. Rewarding it makes rule-breaking more likely.'},{q:'What is the best weekly indicator of discipline?',o:['Weekly P&L','Plan adherence %','Win rate','Number of trades'],a:1,e:'Adherence measures execution quality, which is under your control.'}]},

{t:'Emotional control, tilt and routines',m:14,body:`
## Tilt
Tilt is an emotionally driven deviation from your plan, usually after a loss or a missed move. Typical signs: increasing size, shortening analysis, entering without a trigger, moving stops, trading outside your session.

## The tilt protocol
1. **Name it**: "I'm tilting" (labelling reduces intensity).
2. **Hard stop**: after 2 to 3 consecutive losses or −2R, you stop. This is automatic.
3. **Physical reset**: stand up, walk, water, 10 slow breaths.
4. **Journal** what you felt and what triggered it.
5. **Return rule**: next session begins with minimum size on the first two trades.

## If-then plans (implementation intentions)
Research on implementation intentions shows "if X then Y" plans improve follow-through. Examples:
- If price is within 0.5 ATR of my stop and I want to move it, then I do nothing and close the chart for 10 minutes.
- If I feel the urge to re-enter immediately after a stop-out, then I wait for the next bar close and check the checklist first.
- If it is within 30 minutes of tier-1 news, then I do not open new trades.

## Environment and physiology
Sleep, caffeine, hunger and stress change risk preferences. Trade when rested; do not trade when angry, anxious or hungover. Reduce screen time: constantly watching floating P&L amplifies loss aversion. Use alerts and bracket orders so you are not tempted to micro-manage.

## Pre-session routine (10 minutes)
1. Check the calendar for the day.
2. Review bias on higher timeframes and mark levels.
3. Read your risk plan top to bottom.
4. Rate your state (1 to 5). If below 3, trade demo or do not trade.
5. Set the day's loss limit alarm.

> Rule: The trade is not the decision. The decision is whether you are in a state to follow the plan. Skip sessions where you are not.
`,qs:[{q:'An if-then plan is useful because:',o:['It predicts the market','It pre-commits behaviour so you need less willpower in the moment','It increases leverage','It reduces spreads'],a:1,e:'Pre-commitment shifts decisions to a calm moment before emotions arrive.'},{q:'The best response to three consecutive losses is:',o:['Increase size to recover','Stop for the day and review','Switch strategy immediately','Remove stops'],a:1,e:'A hard stop prevents revenge trading and gives a chance to examine whether the losses were normal variance or rule-breaking.'}]},

{t:'Journaling and performance review',m:14,body:`
## What to record on every trade
Date and time, pair, direction, setup name, entry, stop, target, size, risk in dollars, **result in R**, whether you followed the plan, your emotional state before entering, a screenshot, and one sentence on what you would do differently.

## Weekly review (30 minutes)
1. Count trades and compute **total R, average R, win rate, plan adherence**.
2. List each rule violation and its cost in R.
3. Look for patterns: by setup, by session, by pair, by emotional state.
4. Write one **process improvement** for next week (not a strategy change).

## Monthly review
- Compare actual expectancy and drawdown to the backtest/forward-test bootstrap range (Course 11).
- Review the largest winners and losers for lessons about execution rather than outcomes.
- Update the risk plan if scale-up or scale-down criteria are met.

## MAE and MFE analysis
Record **maximum adverse excursion** (the worst floating loss before exit) and **maximum favourable excursion** (the best floating profit). Plot them: if winners almost never go more than 0.5R against you, a tighter stop would cut losses without hurting winners. If many stop-outs later hit your target, the stop may be inside normal noise. This turns "feel" into evidence.

## Metrics worth watching
| Metric | Why |
|---|---|
| Expectancy by setup | Drop or fix setups that bleed |
| Average R by session | Find your best hours |
| Average R by emotional state | Quantifies what tilt costs |
| Plan adherence trend | Your most controllable number |
| Max drawdown vs bootstrap 95th pct | Is current pain normal? |

Use [[the Workbench|#bench]] for logging, segmentation and the Verdict tab.
`,qs:[{q:'MFE analysis helps you determine:',o:['Spread cost','How much unrealised profit trades typically reach, informing targets and exits','Win probability','Broker quality'],a:1,e:'Maximum favourable excursion shows how far trades tend to go in your favour before exit.'},{q:'A good weekly review change is:',o:['Change strategy rules every week','One concrete process improvement','Increase risk','Stop journaling when winning'],a:1,e:'Small, specific process fixes accumulate, while constant strategy changes destroy the sample.'}]},

{t:'Building discipline and a professional routine',m:12,body:`
## Rules over willpower
Willpower is a depletable resource. Systems are not. The more of your behaviour you turn into a checklist, an alarm, a limit or a written rule, the less you rely on mood.

## The professional day
- **Before**: calendar, bias, levels, state check, risk plan.
- **During**: only trade written setups. One screen of information. No news channels with commentary.
- **After**: log, screenshot, close. No post-session chart watching.
- **Weekly**: review. **Monthly**: performance and plan audit.

## Process goals beat P&L goals
Set goals you control: "100% plan adherence this month", "log every trade", "no trades within news windows". Avoid goals like "make $2,000 this month": they pressure you to force trades.

## Handling a losing month
Drawdowns are the cost of doing business. Run the drawdown ladder from Course 3. Ask in order: (1) Did I follow the plan? (2) Is the loss within the bootstrap range? (3) Has the market regime changed? Only if the answer to (3) is yes with evidence do you consider changing the strategy. Otherwise keep executing.

## Accountability
Share your journal stats (not P&L bragging) with a mentor or trading partner. External review catches drift in rules that you cannot see in yourself.

## When trading is the wrong activity
If you cannot follow rules even on demo, if trading is disrupting sleep, relationships or finances, or if you are trading to chase losses or feel excitement, step back. Treat that as important information, not failure. Seek support if gambling-like patterns appear.

> Key idea: Long-term trading is a performance discipline, closer to athletics or surgery than to gambling. Results follow routines.
`,qs:[{q:'Which monthly goal is best?',o:['Earn $3,000','Achieve 95% plan adherence and log every trade','Win 70% of trades','Avoid all losses'],a:1,e:'Process goals are controllable and lead to results over time.'},{q:'You hit a drawdown. The first question to ask is:',o:['Which new indicator to add?','Did I follow the plan?','How to increase risk?','Which pair is hot?'],a:1,e:'If you broke rules, the fix is discipline. If you followed rules, check whether the drawdown is within the expected range before touching the strategy.'}]}
]});
