COURSES.push({id:12,level:'A',title:'FX Crises and Case Studies',hours:5,
blurb:'Seven landmark episodes, from the 1992 pound crisis to the 2024 yen carry unwind, with the mechanism, the market structure and the concrete lessons for risk and strategy design.',
outcomes:['Explain why pegs, floors and policy conflicts produce asymmetric, gappy outcomes','Recognize carry-unwind and funding-stress signatures','Quantify how gaps and weekend or thin-hour events defeat stops','Extract concrete rules for sizing, event risk and correlation from each case'],
lessons:[
{t:'Black Wednesday, 1992: when a peg breaks',m:14,body:`
> Case: Pound sterling leaves the European Exchange Rate Mechanism, 16 September 1992.

## Setup
The UK joined the ERM in October 1990 with sterling pegged against the Deutsche Mark within a 6% band. After German reunification, the Bundesbank held rates high to fight inflation, forcing partners to keep rates high to defend their pegs. The UK was in recession and needed lower rates. This was a **policy conflict**: the exchange-rate commitment required tight policy; the domestic economy needed loose policy.

## The break
Speculators (including George Soros's Quantum Fund, reportedly profiting about $1 billion) built large short sterling positions. On 16 September the Bank of England bought sterling heavily and raised its base rate from 10% to 12%, then announced a rise to 15%. By evening the government withdrew sterling from the ERM. Sterling fell sharply against the Mark over the following weeks.

## Mechanism
- The currency was priced as if within a band, so one-way risk had little cost (carry was modest) and a potentially huge payoff.
- Defending required rates that the domestic economy could not tolerate: a credibility problem.
- Once reserves were being drained and political will faltered, the move was a one-way gap.

## Lessons
1. **Pegs and bands create asymmetric payoffs** for those who bet on their break, and gap risk for those who rely on them.
2. **Policy conflict is the signal**, not the headline rate: when exchange-rate policy contradicts domestic needs, something gives.
3. **Carry cost versus payoff**: the best trades have tiny costs to wait and large payoffs if right.
4. **Size and survive**: speculators with large conviction still had to size so they could survive volatility in the weeks before the break.

> Try it: Use the [[Gap risk tool|#tools]] with a 30-pip stop and a 600-pip gap to see the loss in R for an unhedged position on the wrong side of a peg break.
`,qs:[{q:'The core cause of the 1992 sterling crisis was:',o:['Weak spreads','A conflict between the peg\'s policy requirements and domestic needs','Gold prices','Weekend gaps'],a:1,e:'The UK needed lower rates but the peg required higher ones, undermining credibility.'},{q:'Pegged-currency regimes make bets against the peg:',o:['Symmetric','Asymmetric: low carry cost with potentially large payoff','Illegal','Free of risk'],a:1,e:'While the peg holds, shorting costs little; when it breaks, the move can be very large.'}]},

{t:'Plaza and Louvre: when policymakers move the dollar',m:14,body:`
> Case: The 1985 Plaza Accord and the 1987 Louvre Accord.

## Background
The US dollar surged in the first half of the 1980s on high US interest rates and large capital inflows, leaving large US trade deficits and strong protectionist pressure.

## Plaza (September 1985)
Finance ministers of the G5 (US, Japan, West Germany, France, UK) agreed to coordinate to bring the dollar lower, including intervention. Over the following two years the dollar fell sharply against the yen and the mark (USD/JPY fell from the 240 area before the meeting to roughly 150 by early 1987).

## Louvre (February 1987)
The G6 agreed the dollar had fallen far enough and pledged to stabilize rates around prevailing levels. Stability proved temporary; the 1987 equity crash followed in October.

## Mechanism
- A **credible, coordinated, public** policy signal changed expectations, and flows followed.
- The move was **trend-like for months** rather than one gap, rewarding trend followers.
- Policy coordination faded as domestic priorities diverged.

## Lessons
1. **Governments can and do decide exchange-rate levels** for periods, especially when a currency's strength becomes a political problem.
2. **Intervention works best when it aligns with fundamentals and communication** (coordinated, believable) and fades when it fights them.
3. **Trend followers** benefit from policy-induced regime shifts, not only from market-driven ones.
4. **Watch political economy**: trade deficits, protectionist pressure and G7/G20 statements can be leading indicators of intervention risk (Japan 2022 and 2024 are modern examples).
`,qs:[{q:'The Plaza Accord was designed to:',o:['Strengthen the dollar','Coordinate policy to bring the dollar lower','Fix exchange rates permanently','Ban speculation'],a:1,e:'G5 ministers agreed to weaken the overvalued dollar.'},{q:'Which style often benefits from policy-induced regime shifts?',o:['Scalping','Trend following','Short volatility','Random entry'],a:1,e:'Coordinated policy moves often drive months-long trends.'}]},

{t:'2008: the dollar surge and the carry collapse',m:16,body:`
> Case: The global financial crisis and the dash for dollars.

## Before the crisis
Carry trades flourished in the mid-2000s: investors borrowed in JPY and CHF and held AUD, NZD, GBP and emerging-market currencies. AUD/JPY rose from the 70s to above 100 by 2007. Volatility was low and positions were crowded.

## The unwind
From the summer of 2008, as bank failures spread, volatility spiked and funding markets froze. Investors needed dollars to repay obligations and to hold Treasuries. EUR/USD fell from about 1.60 in July 2008 to about 1.24 in late October. AUD/JPY fell from above 100 in 2007 to below 60 in October 2008. Cross-currency basis blew out. The Federal Reserve expanded **dollar swap lines** with foreign central banks in the autumn of 2008, helping ease the squeeze.

## Mechanism
- **Leverage plus crowding plus low volatility** created a fragile equilibrium.
- When volatility rose, risk limits forced simultaneous deleveraging: correlated moves across carry pairs.
- Dollar funding demand overwhelmed the "dollar is the problem" narrative: USD rose despite the US being the epicenter.

## Lessons
1. **Correlations go to one in a crisis.** Multiple carry positions are one position.
2. **Carry earns like selling insurance**: size so that a 20 to 30% adverse move is survivable.
3. **Monitor volatility and funding signals**: VIX, basis, credit spreads, to cut exposure early.
4. **Liquidity vanishes**: spreads widened sharply and fills deviated from quotes.
5. **Official action matters**: swap lines were the turning point for funding stress.

{{tool:portfolio}}
`,qs:[{q:'In late 2008, the US dollar rose mainly because of:',o:['US growth','Demand for dollars for funding and safety','Lower US rates','Bank profits'],a:1,e:'Funding needs and flight to safety increased demand for dollars.'},{q:'The best risk lesson for carry traders from 2008 is:',o:['Add leverage','Correlations rise in crises; size for large adverse moves','Ignore volatility','Hold all positions'],a:1,e:'Positions that looked diversified moved together; sizing must reflect that.'}]},

{t:'SNB, January 2015: the floor that vanished',m:14,body:`
> Case: The Swiss National Bank removes the EUR/CHF minimum exchange rate, 15 January 2015.

## Setup
In September 2011 the SNB set a floor of 1.20 CHF per euro to stop franc appreciation during the euro crisis, promising to defend it with unlimited purchases of foreign currency. By late 2014, with the ECB moving toward quantitative easing, the cost and scale of defending the floor were growing.

## The shock
On 15 January 2015 the SNB unexpectedly abandoned the floor and cut its deposit rate further into negative territory. EUR/CHF fell from about 1.20 to a low near 0.85 within minutes before recovering to around 1.00: a move of roughly 15% to 30% depending on the measure. USD/CHF, GBP/CHF and other CHF pairs also gapped violently. Liquidity evaporated: many stop orders filled far from their levels, some not at all.

## Consequences
Some retail brokers and clients suffered **negative balances**; several brokers became insolvent or required rescues. Traders who were short CHF against the floor (long EUR/CHF) saw losses far beyond their stops. Brokers in several jurisdictions strengthened leverage and margin rules afterward.

## Mechanism
- The floor made the **short-franc trade look nearly riskless** for years: low volatility, small carry, big hidden tail.
- When a policy backstop is withdrawn, the price **gaps** to a new equilibrium. There are no trades in between.
- Liquidity providers pulled quotes, so stops became market orders with no one on the other side.

## Lessons
1. **Pegs and floors hide tail risk**: low volatility is not low risk. Size positions as if the floor could fail.
2. **Stops do not protect against gaps.** Model your loss as a multiple of R: the Gap risk tool shows a 30-pip stop turning into −50R or worse in a 1,500-pip gap.
3. **Use brokers with negative balance protection** and strong capital; check their handling of extreme events.
4. **Avoid concentration in "safe" carry** positions on currencies with managed regimes.
5. **Surprise policy events** are the ones that matter: the SNB had denied it would remove the floor shortly before doing so.

{{tool:gap}}
`,qs:[{q:'What did the SNB do on 15 January 2015?',o:['Raised the floor','Removed the EUR/CHF minimum rate','Pegged to USD','Sold francs'],a:1,e:'It abandoned the 1.20 floor, triggering a violent move in CHF.'},{q:'Why did stops fail in this event?',o:['Gaps and liquidity withdrawal made fills far from stop levels','Stops are illegal','Spreads narrowed','Brokers refused to quote'],a:0,e:'With no liquidity at intermediate prices, stops executed at distant prices.'}]},

{t:'Brexit and the October 2016 flash crash',m:14,body:`
> Case: Sterling on referendum night (23 to 24 June 2016) and the flash crash of 7 October 2016.

## Referendum night
Polls and betting markets had favored "Remain". As results came in overnight, GBP/USD fell from roughly 1.50 to a low of about 1.32 within hours, a drop of about 8 to 10%, the largest daily fall for a major currency in decades. Spreads widened enormously and some brokers suspended trading.

## Flash crash, 7 October 2016
In thin Asian-session hours, GBP/USD dropped about 6% in a few minutes (from roughly 1.26 to the 1.18 area on some feeds) and recovered most of it almost immediately. Contributing factors cited in the Bank for International Settlements' report included algorithmic trading, thin liquidity, and news-driven selling of sterling. It illustrated how **fast, automated markets can gap even without a policy decision**.

## Lessons
1. **Binary events**: when a market is positioned for one outcome, the surprise causes a gap. Treat referendums, elections and policy decisions as gap events, with size reduced or hedged by options.
2. **Polls are not probabilities of certainty.** Never put on a position as if a 75% outcome is a lock.
3. **Thin hours amplify errors**: Asian hours for GBP, weekends, holidays, rollover.
4. **Stop placement and order type** matter: market stops in a flash crash may fill at absurd prices; some traders use stop-limit orders, which risk non-fill. Neither is a complete answer; **smaller size** is.
5. **Plan for platform failure**: spreads blew out and platforms lagged. Keep a way to manage positions by phone or backup.

## A pre-event checklist
- Is this a binary or fat-tail event? What is the market positioning?
- What is my loss in R at 3× and 5× normal stop slippage?
- Is liquidity normal, or thin (time of day)?
- Is my size reduced or flat?
`,qs:[{q:'Which hours made the October 2016 GBP flash crash worse?',o:['London afternoon','Thin Asian-session liquidity','NY open','Weekly open'],a:1,e:'Low liquidity in Asian hours let algorithms and orders move price rapidly.'},{q:'Best response to a binary event?',o:['Add leverage','Reduce size or stay flat, and plan for gaps','Trust polls','Remove stops'],a:1,e:'Gap risk cannot be controlled with stops, only with position size.'}]},

{t:'The yen: intervention and the 2024 carry unwind',m:18,body:`
> Case: USD/JPY from 115 to 152 (2022), interventions, and the August 2024 unwind.

## 2022 to 2024 trend
While most central banks hiked aggressively in 2022, the Bank of Japan kept rates negative and capped 10-year JGB yields (yield curve control). The interest-rate gap widened, and USD/JPY rose from about 115 in January 2022 to about 152 in October 2022, then eventually to around 160 in 2024. Yen-funded carry trades paid handsomely and became crowded.

## Intervention
Japan's Ministry of Finance intervened to buy yen in September and October 2022, and again in 2024 (around late April/early May and in July). Interventions produced sharp 3 to 5 yen drops within minutes, often reversing partially afterwards unless backed by policy shifts. Verbal warnings ("rapid and one-sided moves") often preceded them.

## August 2024 unwind
The Bank of Japan raised its policy rate to about 0.25% on 31 July 2024. US data weakened, equities sold off and the carry trade unwound quickly: USD/JPY fell from about 161 in early July to the low 140s on 5 August; Japan's Nikkei index fell around 12% in a day, its worst since 1987. Volatility spiked, then partially reversed within days.

## Mechanism
- **Crowded carry** with a policy catalyst (BoJ) and a risk trigger (US data and equities) produced a **disorderly exit**.
- Authorities (MoF) set **soft ceilings** by threatening intervention.
- Liquidity thinned during the unwind, and positions in yen crosses (AUD/JPY, MXN/JPY) suffered most.

## Lessons
1. **Trend plus carry is attractive until it isn't**: set stops and reduce size when positioning and political risk rise.
2. **Intervention risk** grows with speed and level; monitor MoF rhetoric, level thresholds and BoJ meetings.
3. **Know the catalyst calendar** for the funding currency's central bank.
4. **Yen crosses carry more gap risk than they appear**: check ATR in pips and use R sizing, not pip stops.
5. **Don't extrapolate policy forever**: the longest-running policy regimes also end.

{{tool:expmove}}
`,qs:[{q:'August 2024 USD/JPY drop was primarily a:',o:['Slow trend','Rapid unwind of yen-funded carry trades','Intervention only','Data glitch'],a:1,e:'A BoJ hike, weaker US data and equity weakness triggered a fast carry unwind.'},{q:'Intervention often produces:',o:['Permanent trend change','Sharp, sometimes partially reversing moves','No effect','Narrow spreads'],a:1,e:'Interventions create fast moves that may retrace unless supported by fundamentals or policy.'}]},

{t:'March 2020: the dash for dollars',m:14,body:`
> Case: The COVID-19 liquidity shock.

## Sequence
In late February and March 2020 equity markets fell rapidly as the pandemic spread. Volatility reached levels last seen in 2008. Investors sold assets, including US Treasuries and gold at times, to raise cash. The US dollar index rose by roughly 8% within a couple of weeks in March. Cross-currency basis spreads widened sharply, indicating dollar scarcity. The Federal Reserve cut rates to near zero and, in mid-March, expanded and enhanced its dollar swap lines with major central banks and added other central banks to the program. Dollar strength then reversed over the following months.

## Market microstructure
Spreads in major pairs widened, and exotic pairs became nearly untradable at times. Reported prices at some brokers deviated from interbank levels. Even safe-haven JPY and CHF moved inconsistently as multiple forces collided.

## Mechanism
- A **liquidity shock** differs from a growth shock: assets are sold regardless of fundamentals to meet margin and funding calls.
- The global reliance on dollar funding creates a **dollar squeeze** when risk aversion spikes.
- **Policy response** (swap lines, QE) then ended the squeeze.

## Lessons
1. **In a liquidity crisis, correlations spike and diversification fails**: size down, widen stops in R terms and avoid exotic pairs.
2. **Watch funding indicators** (basis, USD borrowing costs, VIX) for early signs.
3. **Official actions** can reverse conditions quickly: have rules for rapid re-entry or staying flat.
4. **Broker risk is real**: platform reliability, spreads and margin policy in stress.
5. **Recovery periods** can be as violent as crashes; avoid recklessly "buying the dip" without risk limits.

## Cross-case checklist (use before every major event)
| Question | Why |
|---|---|
| Is there a peg, band or floor involved? | Gap risk |
| Is positioning crowded in one direction? | Unwind risk |
| Is liquidity normal at this time of day? | Slippage |
| What happens to my book if correlations go to 1? | Portfolio risk |
| What is my loss in R if my stop fills 5× away? | Survivability |
| Who can intervene, and at what level? | Official risk |
`,qs:[{q:'The primary driver of the March 2020 dollar surge was:',o:['Trade surplus','A global scramble for dollar liquidity','Lower US rates','Oil'],a:1,e:'Dollar funding needs and risk aversion pushed the dollar higher.'},{q:'Which action eased the dollar squeeze?',o:['Banning short selling','Expanded Fed swap lines','Higher margin','Lower VIX'],a:1,e:'Swap lines allowed foreign central banks to supply dollars to their banks.'}]}
]});

COURSES.push({id:13,level:'C',title:'Trading as a Business: Regulation, Tax, Scams and Careers',hours:4,reviewed:'2026-12-11',volatile:true,
blurb:'The non-chart half of trading: regulators and protections, tax treatment, realistic return and capital planning, how to spot scams and prop-firm traps, and the institutional career landscape.',
outcomes:['Verify a broker\'s regulatory status and understand what protection it gives','Understand the broad shape of US forex tax treatment and what records to keep','Plan capital, expectations and drawdown budgets realistically','Recognize the common scams and sales patterns in retail trading','Map institutional FX roles and the skills they require'],
lessons:[
{t:'The regulatory landscape and what protection means',m:14,body:`
*General information, not legal advice. Rules change; verify with the regulator.*

## Who regulates what
*As of December 2026. Regulators revise these rules, so confirm current limits on the regulator's own site.*

| Region | Main bodies | Notable retail rules |
|---|---|---|
| United States | CFTC and NFA | Retail forex dealers must register as RFEDs, minimum capital, leverage caps (50:1 majors, 20:1 minors), many brokers apply FIFO and no-hedging rules |
| United Kingdom | FCA | Leverage limits (30:1 majors), negative balance protection, standard risk warnings |
| European Union | National regulators under ESMA rules (e.g. CySEC, BaFin) | Leverage limits, negative balance protection, bonus ban, standardized risk warnings. In February 2026 ESMA reminded firms that newer products such as perpetual futures can fall under these CFD rules |
| Australia | ASIC | Leverage limits introduced in 2021, protections for retail clients. In late 2026 ASIC consulted (closed 16 November 2026) on extending its CFD order beyond its current May 2027 expiry; as of December 2026 this was a proposal, not a final decision |
| New Zealand | FMA | New leverage caps for retail derivatives (30:1 major pairs, 20:1 minor pairs) are due to take effect on 18 November 2027 |
| Offshore jurisdictions | Varied, often weak | High leverage, limited recourse |

## What regulation does and does not do
- **Does**: set capital requirements, require segregation of client money, limit leverage, mandate disclosure, provide complaint and enforcement channels.
- **Does not**: prevent trading losses, guarantee a broker's solvency, or make slippage disappear. Some regimes provide compensation schemes up to a limit; forex positions are generally *not* covered by securities-investor-protection schemes in the US.

## Verify before you deposit
1. Find the regulator's name and registration number on the broker's site.
2. Look the firm up **on the regulator's own site** (in the US, the NFA's BASIC database shows registration and disciplinary history).
3. Confirm the **legal entity** serving your country: many brokers have a regulated entity for one region and an unregulated offshore one for others.
4. Read the client agreement: segregation, negative balance protection, requote/last look and slippage policy.
5. Check independent reviews for **withdrawal problems**.

## Leverage rules in context
Regulators cap retail leverage because data from brokers consistently show that a majority of retail clients lose money. Higher leverage lets small errors compound faster. Remember: you can run an offshore 500:1 account at 20:1 effective leverage, but the *option* to go higher tempts many to do so.

## Personal responsibility
You are also responsible for compliance in your own jurisdiction: some regions restrict certain products (CFDs in the US), and cross-border accounts can have tax and legal consequences.
`,qs:[{q:'Regulation primarily provides:',o:['Guaranteed profits','Conduct rules, capital requirements and recourse, not protection from trading losses','Zero slippage','Free data'],a:1,e:'Regulation reduces counterparty and conduct risk but not market risk.'},{q:'A broker\'s website says it is regulated. Best verification step?',o:['Trust the banner','Check the regulator\'s own register for that specific legal entity','Ask in a chat group','Check follower counts'],a:1,e:'Confirm the license and entity directly with the regulator.'}]},

{t:'Taxes and record keeping (US-focused overview)',m:14,body:`
*General information, not tax advice. Rules differ by country and change; consult a qualified tax professional.*

## US basics for retail forex
- **Spot forex** is generally taxed under **Internal Revenue Code Section 988** by default: gains and losses are treated as **ordinary** income or loss. Ordinary losses can offset other ordinary income without the usual capital-loss limits, but gains are taxed at ordinary rates.
- Some traders may be able to **elect out** of Section 988 for certain transactions by making a timely, contemporaneous election, in which case capital gain/loss treatment applies. The election has formal requirements; get professional advice before relying on it.
- **Regulated futures and certain options contracts** (Section 1256) receive 60/40 long-term/short-term treatment and mark-to-market at year end.
- **Trader tax status** (for those who qualify as being in the business of trading) allows some additional deductions and elections, with strict criteria.

## Outside the US
Treatment varies widely: some countries tax forex gains as income, some as capital gains, a few exempt certain products (such as spread betting in the UK, currently). Tax status can also depend on how often you trade and whether it is your business.

## Records to keep
1. Broker statements and annual tax documents.
2. A trade log with dates, instruments, sizes, results and fees.
3. Deposits and withdrawals, including exchange rates used.
4. Expenses (data, platforms, education) with receipts.
5. Any elections made, with dates.
Your [[Workbench|#bench]] trade log is a performance record, not a tax record. Use broker statements for official figures.

## Practical tips
- Set aside part of profits for taxes if you have taxable gains.
- If losses create a tax benefit, do not let that influence trading decisions.
- Keep trading capital in an account separate from personal spending.
- Review your situation yearly with a tax professional familiar with traders.
`,qs:[{q:'Under default US rules, retail spot forex gains and losses are generally:',o:['Always long-term capital','Ordinary under Section 988 unless an election applies','Tax-free','Taxed as gifts'],a:1,e:'Section 988 treats spot forex results as ordinary income or loss by default.'},{q:'Which records matter most for tax?',o:['Social media posts','Broker statements and full trade/expense records','Screenshots only','None'],a:1,e:'Official statements and complete records support your reporting.'}]},

{t:'Capital, expectations and the business plan',m:16,body:`
## Realistic return expectations
Professional macro and systematic funds target annual returns of roughly 8 to 20% with drawdowns of 10 to 20%, and many underperform. A Sharpe ratio above 1 is considered strong. The viral claims of 10%, 50%, or 100% per *month* are either survivorship, undisclosed risk, or fraud. A retail trader who risks 0.5% per trade with expectancy of 0.2R and takes 200 trades a year earns about 0.5% × 0.2 × 200 = **20%** (before costs, and assuming the edge is real), which is already extraordinary.

> Formula: annual return ≈ risk per trade × expectancy (R) × trades per year.

## Income math
> Formula: capital needed = target income ÷ expected net return.

To earn $50,000 a year at a realistic 10% net return you need about $500,000 of trading capital. Small accounts cannot replace income; trying to force it leads to oversized risk, which is the most common failure mode.

## Account sizing
- Trade with capital you can **afford to lose entirely**, separate from living expenses.
- Keep 6+ months of living expenses in cash outside the account.
- Do not add money to recover losses.
- Consider the **learning cost**: expect that your first one to two years may be net negative. Budget it as education.

## The business plan
| Section | Questions |
|---|---|
| Objective | Skill development, supplementary return, or professional path? |
| Capital | Starting amount, source, max loss you accept |
| Time | Hours per week for study, analysis, review |
| Strategy | Which system, with what evidence (Workbench stage) |
| Risk | Risk per trade, heat, daily/weekly limits, drawdown ladder |
| Costs | Broker, data, tools, taxes |
| Milestones | Demo → live pilot → scale-up criteria |
| Review | Monthly performance, annual plan |
| Exit | When would you stop trading, and how? |

## Compounding and patience
At 15% annual compounding, $10,000 becomes about $20,000 in five years. That is a good outcome, and slow. Growth comes from **survival, consistent small edges and reinvestment**, not from big swings.

> Warning: If you need the money in the next year, do not trade it.

Fill in the business plan table in a document, store it with your [[Workbench|#bench]] strategy, and review it each quarter.
`,qs:[{q:'0.5% risk, 0.2R expectancy, 200 trades per year gives roughly what annual return (before costs)?',o:['2%','10%','20%','100%'],a:2,e:'0.5% × 0.2 × 200 = 20%.'},{q:'To produce $50,000 per year at a 10% net return you need about:',o:['$50,000','$150,000','$500,000','$5 million'],a:2,e:'$50,000 ÷ 0.10 = $500,000.'}]},

{t:'Scams, hype and prop-firm reality',m:16,body:`
## Patterns to recognize
| Pattern | How it works | Red flags |
|---|---|---|
| Signal sellers / "gurus" | Sell trade calls, courses, mentorships | Screenshots instead of audited records, lifestyle marketing, no losing trades shown |
| Managed accounts / "AI bots" | Promise returns for deposits | Guaranteed returns, pressure, no regulated entity |
| Fake brokers / clones | Mimic real firms, take deposits | Domain differs by one letter, no register entry, withdrawal fees |
| Romance/"pig butchering" | A friendly contact introduces a trading platform | Fake dashboards showing growth, then blocks withdrawals |
| Recovery scams | Offer to retrieve lost money for a fee | Unsolicited contact after a loss |
| Copy-trading hype | Follow top performers | Survivorship bias; hidden risk; short track records |
| Robots / EAs | Black-box strategies with backtests | Curve-fitted, no live verification, huge drawdowns concealed |

## Prop firms
Proprietary trading "challenge" firms let traders pay a fee to attempt an evaluation (profit target, max drawdown) and then receive a share of profits on a funded account.
- **The model**: many evaluation fees are paid and most participants fail; the firm's revenue often comes largely from fees. Check how the firm actually earns and whether "funded" accounts are real or simulated.
- **Regulation is unsettled**: as of December 2026 no official rule written specifically for challenge-style programs was identified in the sources reviewed, and the UK FCA has listed at least one prop-style firm on its unauthorized-firm warning list. Check the regulator's warning list and the firm's legal entity.
- **Read the rules**: daily loss limits, trailing drawdowns, consistency rules, restricted news trading, payout conditions.
- **Do the math**: if the pass probability is p and the fee is F, the expected cost of getting funded is roughly F ÷ p, before considering payout thresholds.
- Treat it as a **paid test**, not an investment, and never let it replace sound risk practice.

## How to evaluate any performance claim
1. **Sample size and period**: 6 months of profits is not a track record.
2. **Drawdown disclosed?** Returns without maximum drawdown are meaningless.
3. **Verification**: independent audits and verified brokerage statements; screenshots can be faked, and some verification services only show an account's own statistics.
4. **Realism**: smooth, high returns (Sharpe > 3, "no losing months") are a warning sign.
5. **Incentives**: how does the seller get paid? If it is by selling, not by trading, treat results as marketing.
6. Paste the trades into the [[Strategy validator|#tools]] to see what the confidence interval says.

## If you have been scammed
Stop sending money, preserve evidence, contact your bank or card issuer, report to your national regulator and consumer-protection or law-enforcement authority, and beware of recovery scammers.
`,qs:[{q:'A "trading robot" with a perfect backtest and no live record is best treated as:',o:['Proven','Unverified and probably curve-fitted','Guaranteed','Low risk'],a:1,e:'A backtest without live verification and costs is weak evidence.'},{q:'The best test for a proposed prop-firm challenge is:',o:['Marketing','Computing the expected cost to get funded and checking rules and payout conditions','Social media popularity','Leverage'],a:1,e:'Expected cost ≈ fee ÷ pass probability, and the rule set determines the pass rate.'}]},

{t:'The institutional world and career paths',m:14,body:`
## Roles in the FX ecosystem
| Role | What they do |
|---|---|
| **Spot / forward trader** (dealing bank) | Makes markets for clients, manages inventory and risk |
| **FX sales** | Covers clients (corporates, funds), brings flow and information |
| **Options trader** | Prices and risk-manages volatility books |
| **eFX / algo / quant** | Builds pricing engines, execution algorithms, research |
| **Macro / hedge fund PM or analyst** | Takes directional or relative-value views |
| **Corporate treasury** | Hedges currency exposures for operating businesses |
| **Asset manager FX overlay** | Hedges or manages currency exposure of portfolios |
| **Central bank / regulator** | Policy, reserves, supervision |
| **Prime brokerage / credit risk** | Credit lines and risk for clients |

## How a desk runs
Banks and funds impose **risk limits** (position limits, VaR, stop-loss levels per trader and per desk), daily P&L attribution, and independent risk oversight. Traders who breach limits or lose beyond a threshold lose risk capital. Your risk plan is the personal version of this.

## Skills employers look for
- Market understanding (rates, macro, flows).
- Statistics and probability, coding (Python, SQL), data handling.
- Communication and clear reasoning under uncertainty.
- Evidence of process: a documented, tested approach (your Workbench record is exactly that).

## Credentials and licenses (general)
Common professional credentials include the **CFA** (investment analysis), **FRM** (risk management) and **CMT** (technical analysis). In the US, associated persons of retail forex firms and futures intermediaries take NFA/FINRA-administered exams such as the **Series 34** (retail off-exchange forex) and **Series 3** (futures). Requirements vary by role and jurisdiction.

## Paths from retail to professional
1. Build a verifiable, documented process and statistics.
2. Learn institutional concepts (rates, options, execution) via courses like these.
3. Network, and consider roles in corporate treasury, fintech, brokerage research, or analytics before front-office trading.
4. Competitions and prop-firm programs can serve as evidence, but evaluate the cost and terms carefully.

## Staying a retail trader
Perfectly fine. The aim is to be **a good risk manager with a tested process**. The edge of a professional is infrastructure, capital and information; the edge of a disciplined retail trader is flexibility, patience and zero career risk.
`,qs:[{q:'Banks control trader risk using:',o:['Hope','Position limits, VaR and stop-loss rules','No rules','Only profit targets'],a:1,e:'Desks operate within explicit risk limits and independent oversight.'},{q:'The most transferable asset from your retail work to a professional career is:',o:['A screenshot of one winning trade','A documented, tested process with honest statistics','High leverage experience','A large following'],a:1,e:'Evidence of method and statistics demonstrates how you think about risk and uncertainty.'}]}
]});
