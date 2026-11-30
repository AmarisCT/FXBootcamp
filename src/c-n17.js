COURSES.push({id:17,level:'C',title:'Building a Trading Plan',hours:4,reviewed:'2026-11-30',volatile:false,
blurb:'Turn a loose idea into a written plan you can follow, test on paper and review honestly. Covers goals, markets and times, entry and exit rules, risk limits, and the rules for when to stop.',
outcomes:['Write a one-page trading plan with a clear market, timeframe and routine','Turn a strategy idea into entry, exit and no-trade rules that someone else could follow','Set per-trade, daily and weekly risk limits before you place a trade','Build a pre-trade checklist and a stop-trading rule','Use paper trading and the journal to test and improve the plan'],
lessons:[
{t:'Why a plan, and what goes in it',m:12,body:`
## The problem a plan solves
A **trading plan** is a written set of rules that says what you will trade, when, how much you will risk, and when you will stop. Without one, every decision is made in the moment, while a price is moving and emotions are high. That is the worst time to decide.

A plan does not predict the market. It makes your own behavior repeatable, so you can find out whether your approach works and fix it when it does not.

## The parts of a plan
| Part | The question it answers |
| --- | --- |
| Purpose | Why am I doing this and what does success look like? |
| Market | Which pairs and which hours will I trade? |
| Method | What exact setup do I look for? |
| Risk | How much can I lose per trade, per day and per week? |
| Routine | What do I do before, during and after each session? |
| Review | How and when do I check that the plan works? |

> Key idea: A plan is a set of decisions made in advance, when you are calm, so you do not have to make them under pressure.

## Be honest about the odds
Regulators are plain about this. The US Commodity Futures Trading Commission (CFTC) has published an advisory saying that, in the period it measured, roughly two-thirds of retail customers of registered off-exchange forex dealers lost money after costs. It also warns that leverage magnifies losses and that you can lose more than you deposit. A plan does not remove that risk. It gives you a way to manage it and to learn cheaply on a demo account first.

> Warning: Anyone who promises steady or guaranteed profit from a plan, a system or a course is selling something. Be wary of it, and check the CFTC and NFA registration tools before trusting a firm.

> Rule: Write the plan before you trade it, even on paper. If it is not written, it is not a plan.
`,qs:[{q:'What is the main job of a trading plan?',o:['To predict where price will go next','To make your decisions repeatable and made in advance','To guarantee a profit if you follow it','To replace risk limits'],a:1,e:'A plan does not forecast. It fixes your rules ahead of time so you act consistently and can measure the result.'},{q:'Which part of a plan answers how much you can lose in a day?',o:['Purpose','Market','Risk','Routine'],a:2,e:'Risk limits (per trade, per day, per week) belong in the risk section.'},{q:'A course says following its plan makes profit near certain. The best response is to:',o:['Trust it because it has a written plan','Treat it as a warning sign and check regulators','Double your size to benefit sooner','Skip demo trading'],a:1,e:'Regulators warn about promises of guaranteed returns. A plan manages behavior; it cannot remove market risk.'}]},

{t:'Goals, market and schedule',m:12,body:`
## Set process goals, not profit goals
A goal like "make 10 percent a month" depends on the market, which you do not control. A **process goal** depends only on you.

| Weak goal | Better process goal |
| --- | --- |
| Make money every week | Follow every rule on every trade this month |
| Never lose | Keep every loss at or below the planned risk |
| Trade a lot | Journal every trade the same day |

> Key idea: Judge yourself on whether you followed the plan. The result of any single trade is mostly noise.

## Choose a small market
Beginners often watch too many pairs. Pick one to three pairs and learn how they behave: typical spread, typical daily range and the hours when they are most active. The sessions figure below shows when the main financial centers overlap, which is when activity is usually higher.

{{fig:sessions}}

## Pick your hours
Decide which hours you can trade with full attention. If you work during the day, a daily or 4-hour chart that you check once or twice a day may fit better than a fast chart you cannot watch. Write down the start and end time and stick to it.

## Define your timeframe
Your **timeframe** is the candle length you use to make decisions, for example 1 hour or daily. Choose one main timeframe and, if you want, one higher one for context. Keep it fixed for at least the testing period.

## Capital you can afford to lose
Only trade money you can afford to lose completely. Write down the account size you will use on the demo and, later, on any live account. Do not change it mid-test.

> Rule: Write down your pairs, hours and main timeframe. Do not change them until your review says there is a reason.
`,qs:[{q:'Which is a process goal?',o:['Earn 5 percent this week','Never have a losing trade','Log every trade in the journal the same day','Beat other traders'],a:2,e:'A process goal is under your control. Profit and win rate are not.'},{q:'Why start with only one to three pairs?',o:['Other pairs cannot be traded','You learn how a few markets behave instead of skimming many','It guarantees lower costs','Brokers require it'],a:1,e:'Depth beats breadth early. You learn spread, range and active hours for each pair.'},{q:'When should you change your pairs and hours in the plan?',o:['After every loss','When a review shows a reason','Whenever a new idea appears','Never, under any circumstances'],a:1,e:'Change the plan based on review evidence, not on a single result or a mood.'}]},

{t:'Writing rules: entries, exits and no-trade conditions',m:16,body:`
## Rules must be checkable
A good rule can be answered yes or no by someone looking at the chart. "Enter on a strong trend" is vague. "Enter when price closes above the prior swing high on the 1-hour chart and the 1-hour trend filter I defined is up" is checkable.

## The four rule groups
1. **Setup:** the conditions that must be true before you even consider a trade.
2. **Entry:** the exact trigger, such as a candle close beyond a level.
3. **Stop:** the price where the idea is wrong. Place it where the setup is invalidated, not where the loss feels comfortable.
4. **Exit:** where you take profit, and whether you move the stop. Decide this before entering.

> Key idea: The stop is part of the entry decision. If you cannot name the stop, you do not have a trade.

## Reward relative to risk
The **risk to reward ratio** compares what you risk to what you aim to gain. Risking 20 pips to aim for 40 is 1 to 2. A ratio on its own says nothing about whether a plan works, because it also depends on how often the setup wins. Use the expectancy tool to see how win rate and reward work together.

{{tool:expect}}

## No-trade rules
Many of the best rules say when not to trade. Examples you might write: major news about to be released, a spread wider than your limit, price in the middle of a range with no level nearby, or you are tired, rushed or upset.

## Test a rule with a second reader
Give your rules to a friend or re-read them tomorrow. If two people would mark the same trade differently, the rule is still vague. Tighten it.

> Rule: Every setup needs a written entry, stop and exit before you place the trade. No stop, no trade.

## Start simple
One setup is enough. A plan with one clear setup that you follow is far more useful than a plan with ten that you half-follow.
`,qs:[{q:'Which rule is checkable?',o:['Enter when the trend looks strong','Buy when it feels right','Enter on a 1-hour close above the prior swing high','Trade when confident'],a:2,e:'A checkable rule can be answered yes or no from the chart alone.'},{q:'Where should the stop go?',o:['Wherever the loss feels comfortable','At a round number near entry','Where the trade idea is shown to be wrong','As close as possible to avoid any loss'],a:2,e:'The stop marks where the setup is invalidated. Size the trade to fit the stop, not the stop to fit the size.'},{q:'Why include no-trade rules?',o:['They reduce the number of lessons','Avoiding poor conditions protects you from avoidable losses','They guarantee higher profit','Brokers require them'],a:1,e:'Skipping poor conditions such as wide spreads or imminent big news removes many avoidable losses.'}]},

{t:'Risk limits and the stop-trading rule',m:16,body:`
## Risk per trade
The most important number in the plan is how much of your account you risk on one trade. Many educators suggest keeping it small, often one percent or less, so a string of losses does not end your account. That is a common teaching convention, not a rule from a regulator, so choose a number you can live with and write it down.

## Position size follows from risk
Once you know your risk amount and your stop distance, the size is a calculation, not a feeling.

> Rule: Position size equals the amount you are willing to lose divided by the loss per unit if the stop is hit.

Use the size calculator with demo numbers to practice.

{{tool:possize}}

## Costs count
The spread and any commission are part of the loss. Include them when you decide whether a trade is worth taking. The SEC investor bulletin on forex notes that commission-free does not mean cost-free, because dealers may build their charge into the spread.

## Daily and weekly limits
Add two more limits so a bad stretch cannot grow:
- **Daily loss limit:** if your losses for the day reach this amount, you stop for the day.
- **Weekly loss limit:** if losses for the week reach this amount, you stop and do a full review before trading again.

## Leverage is not a target
Leverage lets a small deposit control a larger position, which magnifies gains and losses. The CFTC notes that you can lose more than you put in. Your limit should come from the risk per trade, never from the maximum leverage your broker offers.

## The stop-trading rule
Write down the conditions under which you stop completely: hitting a limit, breaking a rule twice in a day, or trading while upset. Then actually stop.

> Key idea: Limits protect you from your worst days. They only work if they are written down and followed.

> Warning: Increasing size after a loss to win it back is one of the quickest ways to turn a small loss into a large one.
`,qs:[{q:'How should position size be decided?',o:['By how confident you feel','From the amount you will risk and the stop distance','By the maximum leverage available','By copying a friend'],a:1,e:'Size comes from risk amount divided by loss per unit at the stop, so it stays consistent.'},{q:'What does a daily loss limit do?',o:['Stops you trading for the day once the limit is reached','Raises your size after a loss','Cancels your stop-loss orders','Resets your account'],a:0,e:'It caps a bad day. Once it is hit, you stop and review rather than chase.'},{q:'After a loss, you feel the urge to double size to recover. The plan says to:',o:['Double size once','Follow the same risk rule and stop if a limit is hit','Remove the stop','Trade a different pair at random'],a:1,e:'Raising size after a loss is a classic mistake. The risk rule stays the same.'}]},

{t:'Routine, checklist and journaling',m:14,body:`
## A routine reduces mistakes
Write your routine in three parts.

**Before the session**
- Check the economic calendar for major releases.
- Mark the levels and note the trend on your main timeframe.
- Confirm your daily and weekly loss limits and how much risk is left.

**During the session**
- Look only for your written setup.
- Run the checklist below before every trade.
- Do not move a stop farther away.

**After the session**
- Record every trade in the journal, including ones you skipped and why.
- Rate yourself on rule-following, not on profit.

## The pre-trade checklist
A checklist is a short list of yes or no questions you answer before entering. Keep it to about six items.

| Question | Why it matters |
| --- | --- |
| Is this my written setup? | Stops improvising |
| Is the stop placed where the idea is wrong? | Defines risk |
| Is the size set from my risk amount? | Keeps loss controlled |
| Is the spread within my limit? | Controls cost |
| Is major news about to land? | Avoids spikes |
| Am I calm and within my limits? | Protects against tilt |

> Rule: If any answer is no, skip the trade. Skipping is a valid trade decision.

## Journal the right things
Record the date, pair, setup, entry, stop, exit, risk, result, and whether you followed the plan. Add one line on how you felt. The journal is what lets the later review find patterns.

> Key idea: Track whether you followed the rules separately from whether the trade made money. A good trade can lose and a bad trade can win.

[[Open the journal|#journal]]
`,qs:[{q:'What should you do if one checklist answer is no?',o:['Take the trade at half size','Skip the trade','Widen the stop','Ask a friend after entering'],a:1,e:'The checklist is a gate. Any no means the trade does not meet your plan.'},{q:'Why record skipped trades in the journal?',o:['They count as wins','They show whether your skips followed the rules and what you learned','They reduce the spread','They are required by law'],a:1,e:'Skipped trades reveal discipline and help you judge whether your no-trade rules are right.'},{q:'A trade followed every rule and lost. How should you rate it?',o:['A bad trade','A good decision with a normal outcome','A reason to scrap the plan','A reason to double size'],a:1,e:'Single outcomes are noisy. A rule-following loss is part of any real edge.'}]},

{t:'Test, review and improve the plan',m:15,body:`
## Test on paper first
A new plan is a hypothesis. Test it on the paper trading account before any real money. The goal is not to prove the plan is great. It is to find out whether you can follow it and what the results look like over enough trades.

> Warning: A handful of trades tells you almost nothing. Wins and losses cluster by chance, so plan for a larger sample, such as several dozen trades at the least, before judging the method.

## Version the plan
Give the plan a version number and date. Change it only at your scheduled review, never in the middle of a losing run. Record the reason for each change in your journal.

## A simple review routine
Once a week, answer these questions from the journal:
1. Did I follow the plan on every trade?
2. Did I break a risk limit? Why?
3. Which setups worked and which did not, with the sample size noted?
4. Did costs (spread and commission) change the result?
5. What is one change, if any, I will test next week?

Use the Monte Carlo tool to see how much a normal run of losses can vary even for a plan with a real edge.

{{tool:mc}}

## When to go live
Even after good paper results, a live account feels different. If you decide to go live, regulators advise checking registration and reading the account agreement first, and starting small. The later course on moving from demo to live covers brokers and platforms.

> Key idea: Improve the plan one change at a time, at a scheduled review, using the journal as evidence.

## Your one-page plan
Before you finish, write your plan on one page: purpose, pairs and hours, timeframe, setup, entry, stop, exit, risk per trade, daily and weekly limits, checklist and review day. Then start the paper trading practice.

[[Open paper trading|#paper]]

[[Open the journal|#journal]]
`,qs:[{q:'Why test a plan on paper first?',o:['Paper results are always accurate','To learn whether you can follow it and see results without risking money','Brokers require paper trading','It removes the need for stops'],a:1,e:'Paper trading tests the rules and your discipline at no financial risk, though it cannot reproduce live emotions.'},{q:'When should you change the plan?',o:['In the middle of a losing run','At a scheduled review, using journal evidence','After one big win','Never'],a:1,e:'Changing rules mid-run is just improvising. Use scheduled reviews and evidence.'},{q:'Why is a sample of five trades a weak basis for judging a plan?',o:['Five trades is too many','Results cluster by chance so small samples mislead','Journals only work with ten trades','Spreads change after five trades'],a:1,e:'Short runs of wins or losses are normal. You need a larger sample before drawing conclusions.'}]},
]});
