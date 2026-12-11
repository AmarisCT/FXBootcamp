/* Course 18: Demo to Live. VOLATILE: re-check regulation, protection limits and platform behavior in weekly maintenance. */
FIG.orders=function(){return `<h4>Where pending orders sit <span class="pill">figure</span></h4><svg class="fig" viewBox="0 0 380 250" style="max-width:520px" role="img" aria-label="Buy stop and sell limit sit above the current price. Buy limit and sell stop sit below it.">
<line x1="10" x2="370" y1="125" y2="125" stroke="var(--ink)" stroke-width="2"/><text x="10" y="116" style="font-weight:600">Current price</text>
<line x1="10" x2="370" y1="55" y2="55" stroke="var(--muted)" stroke-dasharray="5 4"/><line x1="10" x2="370" y1="195" y2="195" stroke="var(--muted)" stroke-dasharray="5 4"/>
<g fill="var(--up)"><text x="10" y="45">Buy stop (breakout)</text><text x="10" y="215">Buy limit (lower)</text></g>
<g fill="var(--down)"><text x="210" y="45">Sell limit (higher)</text><text x="210" y="215">Sell stop (breakdown)</text></g>
<text x="10" y="242">Limit: better than now. Stop: worse than now.</text></svg>`};

TOOLS.costcompare=function(el){const K=kit(el);
  el.innerHTML=`<h4>Compare the cost of two accounts <span class="pill">tool</span></h4><p class="note">Use the figures each firm publishes for the same pair. Leave A and B unnamed or write your own notes elsewhere.</p>
  <div class="form">${K.F('lots','Lots per trade',0.1)}${K.F('n','Trades per month',20)}${K.F('nights','Average nights held',0)}${K.F('pv','Pip value per std lot (USD)',10)}${K.F('stop','Typical stop (pips)',25)}</div>
  <div class="form" style="margin-top:10px">${K.F('sa','A: spread (pips)',1.2)}${K.F('ca','A: commission per lot, round trip (USD)',0)}${K.F('wa','A: swap cost per lot per night (USD)',5)}${K.F('sb','B: spread (pips)',0.2)}${K.F('cb','B: commission per lot, round trip (USD)',7)}${K.F('wb','B: swap cost per lot per night (USD)',5)}</div>
  <div class="out">${K.O('ta','A: cost per trade')}${K.O('tb','B: cost per trade')}${K.O('ma','A: cost per month')}${K.O('mb','B: cost per month')}${K.O('ra','A: cost as part of 1R')}${K.O('rb','B: cost as part of 1R')}</div><p class="note">The sample numbers are made up. 1R means the money lost if your stop is hit. Slippage, currency conversion and account fees are not included.</p>`;
  K.bind(()=>{const lots=K.v('lots'),n=K.v('n'),nights=K.v('nights'),pv=K.v('pv'),stop=K.v('stop');
    [['a',K.v('sa'),K.v('ca'),K.v('wa')],['b',K.v('sb'),K.v('cb'),K.v('wb')]].forEach(([x,s,c,w])=>{
      const cost=lots*(s*pv+c+w*nights),ok=Number.isFinite(cost)&&lots>0&&pv>0;
      K.set('t'+x,ok?'$'+fmt(cost):'—');K.set('m'+x,ok&&n>=0?'$'+fmt(cost*n):'—');K.set('r'+x,ok&&stop>0?fmt(cost/(lots*stop*pv),3)+' R':'—')})})};

COURSES.push({id:18,level:'C',title:'Demo to Live: Brokers, Platforms and Orders',hours:4,reviewed:'2026-12-11',volatile:true,
blurb:'Move from practice to a real account carefully. Check who you are dealing with, learn what protects your money and what does not, place orders correctly, and start small.',
outcomes:['Explain what changes between a demo account and a live one','Verify a firm on its regulator register and spot common warning signs','Tell apart segregated money, compensation schemes and negative balance protection in your region','Compare accounts on total cost and terms without relying on rankings','Place market, limit and stop orders and run a careful first live month'],
lessons:[
{t:'What changes when money is real',m:12,body:`
## Demo and live are not the same test
A **demo account** uses pretend money on a practice server. A **live account** uses your money. The buttons look alike, but several things differ.

| Area | On demo you may see | On live you should expect |
| --- | --- | --- |
| Fills | Orders filled at the price you clicked | Some **slippage**, meaning a fill at a different price than expected |
| Spread | Tidy, stable quotes | The **spread** (gap between the buy and sell price) can widen sharply around news and the daily rollover |
| Costs | Easy to ignore | Spread, commission and overnight swap come out of your balance |
| Emotions | Calm | Hesitation, early exits, moving stops, trying to win losses back |
| Size | Large pretend balance | The money you can really afford, which is often much smaller |

The paper trading tool on this site is simpler still. It runs on a simulated market, opens trades at market only, and closes a stop at exactly the stop price. A real market gives no such promise.

> Key idea: Demo shows whether you know the buttons and can follow your rules. It cannot show how you or your fills will behave with real money.

## The base rate
Many regulators require firms to tell customers how often retail accounts lose money. The US Commodity Futures Trading Commission (CFTC) published an advisory saying that about two-thirds of customers at registered forex dealers lost money over a one-year period in 2021 and 2022. Going live is optional. Staying on demo is a perfectly good decision.

## Gates to pass before going live
Write your own numbers, then hold to them. An example:
1. A written trading plan, unchanged for the whole test.
2. A set number of demo trades, for example 100, all journaled.
3. No broken risk limits in the most recent month.
4. Results after estimated costs that you have looked at honestly, including the losing runs.
5. A sum of money you could lose entirely without affecting rent, food, debts or savings goals.

The counts here are teaching suggestions, not a rule from any regulator.

> Warning: Do not borrow, use credit or use money you need for bills to fund a trading account.

> Rule: Go live because you passed gates you set in advance, never because a demo week felt easy or someone urged you to.
`,qs:[{q:'Which is a realistic difference on a live account?',o:['Spreads disappear','Fills can differ from the price you expected','Stops always fill exactly','Emotions matter less'],a:1,e:'Slippage is possible on live orders, especially in fast markets.'},{q:'Your demo week was very profitable. What does that show?',o:['You are ready for large size','Your live results will match','Little on its own, because the sample is small and demo conditions differ','Costs do not matter'],a:2,e:'A short demo run can be luck and does not include real fills or real pressure.'},{q:'What money is suitable for a first live account?',o:['A loan you plan to repay from profits','Money you can lose entirely without harm to your life','Your emergency fund','A credit card cash advance'],a:1,e:'Only risk money whose loss would not affect essentials or debts.'}]},

{t:'Check who you are dealing with',m:15,body:`
## Regulation is the first filter
A **broker** or **dealer** is the firm that takes your orders and holds your deposit. In much of retail forex the firm is also your **counterparty**, meaning it takes the other side of your trade. A **regulator** is the public body that licenses firms and sets rules for them. Start there, before you look at spreads or platforms.

## Where to check, as of December 2026
| Where you live | What to look for | Where to look |
| --- | --- | --- |
| United States | CFTC registration and NFA membership | NFA BASIC database |
| United Kingdom | Authorization by the Financial Conduct Authority (FCA) | FCA Financial Services Register |
| European Union | Authorization by a national regulator | That regulator's own register |
| Australia | An Australian financial services (AFS) license | ASIC Professional Registers |
| Canada | A firm regulated by the Canadian Investment Regulatory Organization (CIRO) and registered where you live | CIRO directory and your provincial securities regulator |

If you live somewhere else, find your own financial regulator and use its register.

## How to check properly
1. Type the regulator's web address yourself. Do not follow a link the firm sent you.
2. Search the exact **legal company name**, not only the brand name.
3. Match the license number, the website address, the email domain and the phone number against the register entry.
4. Read what the firm is **permitted** to do. Being listed for one activity does not cover everything.
5. Check disciplinary history and warning lists. In the US, also look up the people who run the firm.
6. Read your account agreement and see which company, in which country, you are actually signing with. One brand can run several companies with very different protections.

> Warning: Scammers copy the names and license numbers of real firms. A correct number on a website proves nothing until the contact details match the register.

## Warning signs
- Promised or "guaranteed" returns, or a coach who trades for you.
- A stranger or new online friend steering you to a platform.
- Pressure to deposit quickly, bonuses tied to trading volume, or requests to pay in crypto or to a personal account.
- A new "fee" or "tax" demanded before you can withdraw.
- An invitation to move to the firm's offshore company for higher leverage.

> Key idea: A register search takes minutes and can save the whole deposit. A good-looking website is not evidence.

> Rule: No verified register entry that matches the company you are signing with means no deposit.
`,qs:[{q:'What should you search for on a register?',o:['The advertising slogan','The exact legal company name and its details','The influencer who recommended it','The spread'],a:1,e:'Brands can differ from legal entities, and copies of real firms rely on you not matching the details.'},{q:'A website shows a real license number but a different phone number and web domain from the register. You should:',o:['Deposit a little to test it','Treat it as a possible clone and not deposit','Trust it because the number is real','Ask the website chat whether it is genuine'],a:1,e:'Cloned firms borrow real numbers. Mismatched contact details are a serious warning.'},{q:'A platform asks for a "release fee" before paying your withdrawal. This is:',o:['Normal everywhere','A common sign of fraud','A guaranteed refund','A regulator charge'],a:1,e:'Demands for extra payments to unlock your own money are a classic fraud pattern. Stop paying and report it.'}]},

{t:'What protects your money, region by region',m:18,body:`
## Three different protections
These are often mixed up.

- **Segregated client money:** the firm keeps your deposit apart from its own funds. This helps if the firm fails, but shortfalls can still happen.
- **Compensation scheme:** a fund that may pay eligible clients when a failed firm cannot return what it owes. It has conditions and a ceiling.
- **Negative balance protection:** you cannot lose more than the money in your trading account.

None of the three protects you from losing on your trades.

## Compare, as of December 2026
| Region | Key points |
| --- | --- |
| United States | Off-exchange retail forex deposits do **not** get the protections of exchange-traded futures accounts |
| United Kingdom | Client money rules, retail CFD limits and negative balance protection. FSCS may pay up to £85,000 on a valid investment claim against a failed firm |
| European Union | Retail CFD limits and negative balance protection. National compensation schemes with a minimum of €20,000 for eligible investors |
| Australia | Retail CFD leverage limits, margin close-out, negative balance protection and a ban on certain inducements |
| Canada | CIPF may cover missing property at an insolvent member, up to C$1 million per account category, in eligible accounts |

### United States
The required risk disclosure says that your deposits with a retail forex dealer have no regulatory protections of the kind that apply to exchange-traded accounts. The dealer may mix them with its own funds, and if it goes bankrupt you may be treated as an unsecured creditor. NFA does not allow its members to claim that forex deposits are "segregated". You may also owe losses beyond your deposit.

### United Kingdom and European Union
**CFD** stands for contract for difference, the product much retail forex uses here. Retail clients get leverage caps (30:1 on major currency pairs), automatic closing of positions when account funds fall to 50% of the required margin, and negative balance protection. In the EU these limits began as temporary ESMA measures in 2018 and are now applied by national regulators. Compensation applies when a firm fails and cannot return what it owes. Whether a particular claim qualifies depends on the scheme's rules, so check them.

### Australia
ASIC's order for CFDs sold to retail clients is due to expire on 23 May 2027. As of December 2026 ASIC has proposed extending it (its consultation closed on 16 November 2026), and the extension needs ministerial approval; no final decision had been published when this was last checked. ASIC's Moneysmart site warns that you may still lose money if the provider fails. Do not assume any fund will make up the difference.

### Canada
CIPF, the Canadian Investor Protection Fund, covers property missing when a CIRO member firm is insolvent, not losses in value. Eligible accounts are those used for securities or commodity and futures business. Do not assume a forex or CFD account qualifies. Ask the firm and CIPF in writing.

> Warning: Becoming a "professional" or "wholesale" client, or moving to an offshore company, can remove protections. The UK FCA has warned that opting up may move client funds out of segregated accounts. Higher leverage is not a fair trade for that.

> Key idea: Protection depends on the exact company you sign with and how you are classed, not on the brand name.

> Rule: Keep at the broker only the money you are actively trading with.
`,qs:[{q:'What does negative balance protection do?',o:['Stops you losing any trade','Limits your loss to the money in the trading account','Pays you if your strategy fails','Guarantees your stop price'],a:1,e:'It stops the account from going into debt. You can still lose everything in it.'},{q:'Which is true for US off-exchange retail forex deposits, as of December 2026?',o:['They are insured like bank deposits','They are segregated with priority in bankruptcy','They lack the protections given to exchange-traded accounts','A scheme guarantees them in full'],a:2,e:'The required disclosure warns that these deposits can be treated as unsecured claims if the dealer fails.'},{q:'A firm offers 500:1 leverage if you move to its offshore company. The main concern is:',o:['The platform color','You may give up protections that came with your regulated account','Spreads cannot change','It lowers your risk'],a:1,e:'A different company in a different country means different rules, often with far weaker protection.'}]},

{t:'Compare accounts and choose a platform',m:15,body:`
## Compare on criteria, not on rankings
There is no single best broker. "Top 10" pages are often paid advertising. Build your own short list from regulated firms and score each on the same questions.

| Criterion | Question to answer |
| --- | --- |
| Legal entity | Which company and regulator applies to me? |
| Total cost | Spread, commission, swap, conversion and inactivity fees together? |
| Execution | What is the written policy on slippage, requotes and price changes? |
| Position rules | Is the smallest trade size small enough for my risk limit? |
| Money | How do deposits and withdrawals work, how long do they take, what do they cost? |
| Platform | Does it support the orders and charts my plan needs? |
| Help | Is there a clear complaints process and an outside dispute service? |

## Count the whole cost
One account may have a wider spread and no commission. Another may have a narrow spread plus a commission per lot (a **standard lot** is 100,000 units of the first currency). Only the total matters. If you hold overnight, add the **swap**, the daily financing charge or credit.

{{tool:costcompare}}

## Platforms
A **platform** is the software where you see prices and send orders. Common choices are MetaTrader 4 or 5, cTrader, TradingView connected to a supported broker, or the firm's own web and phone app. Pick one that you can use without mistakes. Try its demo with the same company type and account type you would open.

## Position rules differ
- With **netting**, you have one position per pair. A new order in the opposite direction reduces, closes or reverses it.
- With **hedging**, you can hold several separate positions in one pair, even in opposite directions.
- US retail forex dealers may not carry offsetting positions. Closing follows a **first in, first out** (FIFO) order, with some room to pick the oldest trade of a given size.

## Read before you sign
Find the margin close-out level, the order execution policy, when the firm may change or cancel a trade, fees for inactivity or withdrawal, and how to complain.

> Key idea: A low headline spread can hide a higher total cost. Compare cost per trade in the same units.

> Rule: Choose using written terms from the company you will sign with, checked on the day you open the account.
`,qs:[{q:'Account A: wider spread, no commission. Account B: narrow spread plus commission. Which is cheaper?',o:['Always A','Always B','Work out total cost for your size and holding time','Neither has costs'],a:2,e:'Add spread, commission and swap in money terms for the trades you actually make.'},{q:'In a netting account you are long 1 lot and sell 1 lot of the same pair. The result is:',o:['Two open positions','The position is closed','A guaranteed profit','A position of 2 lots long'],a:1,e:'Netting keeps one position per pair, so an equal opposite order closes it.'},{q:'Why is a "best brokers" list a weak guide?',o:['It may be paid promotion and may not match your region or needs','Brokers cannot be compared','All brokers are identical','Lists are illegal'],a:0,e:'Check each firm yourself against the same criteria and the register.'}]},

{t:'Placing orders without surprises',m:16,body:`
## Bid and ask
The **bid** is the price you can sell at. The **ask** is the price you can buy at. You buy at the ask and sell at the bid, so a new trade usually starts slightly behind by the spread.

## The main order types
A **market order** deals now at the available price. A **pending order** waits for a price you choose.

{{fig:orders}}

| Order | Placed | Typical use | Main risk |
| --- | --- | --- | --- |
| Buy limit | Below the current price | Buy a pullback | May never fill |
| Sell limit | Above the current price | Sell a rally | May never fill |
| Buy stop | Above the current price | Buy a breakout | May fill worse than your level |
| Sell stop | Below the current price | Sell a breakdown | May fill worse than your level |
| Stop-limit | A stop that places a limit order | Cap the entry price | May not fill at all |

## Protective orders
A **stop-loss** closes a trade that has moved against you. A **take-profit** closes it at your target. In MetaTrader 5, a long position's stop and target are checked against the bid, and a short position's against the ask. So on a short trade, a widening spread can trigger your stop although the bid-price chart never touched it.

A normal stop is a trigger, not a price promise. In a fast market or across a weekend gap, the fill can be worse. Some firms sell **guaranteed stops** for a fee. Read their conditions.

## Trailing stops can switch off
A **trailing stop** follows price as it moves in your favor. In MetaTrader 5 it runs in the platform on your device, not on the server. If the platform is closed, it stops following. A stop-loss level it already set remains. Other platforms differ, so check yours.

## Execution and requotes
With some account settings, if the price has moved you get a **requote**, a new price to accept or refuse. With market execution, the order fills at the price available, without asking you again.

## One-click trading
One-click buttons are fast, which cuts both ways. In MetaTrader 5, closing a position or removing a stop this way happens at once with no confirmation, so after any quick order, check that a stop is attached.

## Before you press the button
1. Right pair and direction?
2. Size in lots matches the risk calculation? (0.10 and 1.00 are one keystroke apart.)
3. Stop and target on the correct sides?
4. Order type and expiry as intended?
5. After sending, does the open position show your stop?

> Key idea: A limit asks for your price or better and may not fill. A stop gets you in or out once a level trades, and the price can slip.

> Rule: Every live trade has its stop-loss on the broker's server before you look away.
`,qs:[{q:'Price is 1.1000. You want to buy only if it breaks above 1.1030. Which order?',o:['Buy limit at 1.1030','Buy stop at 1.1030','Sell limit at 1.1030','Sell stop at 1.1030'],a:1,e:'A buy stop sits above the current price and triggers on a move up.'},{q:'In MetaTrader 5, which price checks the stop-loss of a short position?',o:['The bid','The ask','Yesterday close','The midpoint'],a:1,e:'Closing a short means buying back, which happens at the ask.'},{q:'You rely on a MetaTrader 5 trailing stop and close the platform. What happens?',o:['It keeps following on the server','It stops following, though a stop level already set stays','The position closes at once','The spread is frozen'],a:1,e:'The trailing function runs in the platform, so it needs the platform running.'}]},

{t:'Your first live month',m:14,body:`
## The goal is execution, not income
Treat the first month as a test of the plumbing and of yourself. Success means correct orders, kept limits and a complete journal, whether the balance is slightly up or down.

## Set up safely
1. Open the account with the verified company. Use a unique password and two-step sign-in if offered.
2. Send a **small deposit**, then request a withdrawal early and confirm it arrives. This test lowers risk but does not prove the firm is safe.
3. Check the minimum trade size and the pip value (the money one pip of movement is worth).
4. Decline leverage you do not need.

## Size down
Use the smallest size that lets you follow your plan, with money risk per trade at or below your demo setting, ideally lower. If the broker's smallest trade already risks more than your limit, the account is too small for that stop. Skip the trade.

{{tool:possize}}

## Keep a fill log
For each trade, note the intended price, the filled price, the spread at entry and any swap. After a few dozen trades, compare with the costs you assumed on demo.

## Stop rules for the first month
Decide these now:
- A daily and weekly loss limit.
- A month-end review date, with no size increase before it.
- Stop and return to demo if you move a stop away from price, add to a losing trade, or trade to win money back.

## If something goes wrong
Save screenshots, statements and messages. Complain to the firm in writing. If that fails, use the outside dispute service or regulator for your region. If you suspect fraud, stop sending money and report it. Be wary of anyone who offers to recover losses for an upfront fee.

## Records
Download statements regularly. You may need them for tax and for disputes.

> Key idea: Scale up only after live results show you can follow the plan, and in small steps. Staying small, or going back to demo, is not failure.

> Rule: First test a withdrawal, then trade the smallest size, then review before changing anything.

Keep practicing alongside the live account. Rehearse any new setup on paper first, and use the journal to compare how you behave in each.

[[Open paper trading|#paper]]

[[Open the journal|#journal]]
`,qs:[{q:'What is a good measure of success for the first live month?',o:['Doubling the account','Correct orders, kept limits and a full journal','Trading every day','Using the maximum leverage'],a:1,e:'The first month tests execution and behavior. A month is too short to judge an edge.'},{q:'Why request a small withdrawal early?',o:['It guarantees the firm is safe','It checks that money can come back, while the amount at risk is small','It lowers the spread','Regulators require it of traders'],a:1,e:'It is a useful practical check, though not proof of safety.'},{q:'The smallest allowed trade would risk more than your limit. You should:',o:['Take it and hope','Remove the stop','Skip the trade','Raise your limit just this once'],a:2,e:'Your risk limit comes first. If size cannot fit it, there is no trade.'}]}
]});
