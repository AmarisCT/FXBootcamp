# Changelog

Newest first. Each weekly release and maintenance session adds an entry: date, what changed, sources used (URLs), and anything left out because it could not be verified.

## 2026-11-30

- Released course 17, Building a Trading Plan (level C, 5 lessons): purpose and plan parts, goals/market/schedule, checkable entry/stop/exit/no-trade rules, risk limits and stop-trading rule, routine/checklist/journal, testing and review. Reuses the sessions figure and the expectancy, position size and Monte Carlo tools. Links to Paper trading and the Journal. Build printed "syntax ok"; audit reported no bad routes except the expected #plan.
- Sources: CFTC customer advisory "Eight Things You Should Know Before Trading Forex" https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html (about two-thirds of retail customers at registered dealers lost money after costs in the period the CFTC measured; leverage can cause losses beyond a deposit); SEC Investor.gov bulletin on forex for individual investors https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/foreign (dated 2011; used only for the point that commission-free is not cost-free).
- Left out: exact percentages and the measurement quarters from the CFTC page (page shows no publication date, so the lesson says "roughly two-thirds" in the period measured). The one percent per trade figure is described as a common teaching convention, not a regulatory rule, because no official source was opened for it.
- For owner review: the course is not marked volatile; consider whether you want the CFTC statistic refreshed in maintenance.

## 2026-11-30 (weekly maintenance)

Checked: course 13 (regulation, tax, scams; now flagged volatile with a reviewed date), course 15 (event and central bank playbook), course 11-12 time-sensitive passages by search. No course shipped in the last 8 weeks.

Changed (course 13 only):
- Added "as of November 2026" to the regulators table and the reviewed date and volatile flag.
- Australia row: ASIC consulted (CS 64, closed 16 Nov 2026) on extending its CFD order past its May 2027 expiry. Proposal only, leverage limits unchanged in the proposal. Source: https://asic.gov.au/about-asic/news-centre/find-a-media-release/2026-releases/26-239mr-asic-moves-to-extend-and-strengthen-cfd-consumer-protections
- Prop firms: added that no official rule specific to challenge programs was found, and that the FCA lists at least one prop-style firm as unauthorized. Source: https://www.fca.org.uk/news/warnings/funded-trader

Checked, no changes needed:
- UK FCA CP26/8 (March 2026) has nothing on retail CFD or forex leverage: https://www.fca.org.uk/publication/consultation/cp26-8.pdf
- CFTC release 9266-26 (July 2026) concerns uncleared swap margin, not retail forex: https://www.cftc.gov/PressRoom/PressReleases/9266-26
- Fed held the target range at 3.75 to 4.00 percent on 28 Oct 2026 (10-2 vote). Course 15 states no current rate, so no edit: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm

Could not verify: US 50:1 and 20:1 leverage caps and the UK 30:1 figure were not re-opened on official pages this run (searches showed no sign of change). Section 988 and UK spread-betting tax treatment not re-checked. Prop-firm registration claims in trade press (May 2026) were not checked against NFA records and were left out.

Needs professional review: tax lesson (course 13) and the planned legal drafts.

## 2026-11-28

- Set up the autonomous release schedule (ROADMAP.md), the audit script (tools/audit.py) and the "last reviewed" line for volatile courses.

## 2026-11-28
- Added coins and rewards page (`#rewards`): earn for lessons and exams, redeem for discount codes toward paid Advanced and Professional courses (client-side only for now).
- Strategy check simplified, charts pan sideways like TradingView.
- Roadmap now includes the paid membership plan and rule 9 (money changes need the owner).

## 2026-11-29
- Sharing and search: page description, link-preview image (og.png), per-page browser titles, robots.txt, sitemap.xml.
- Study aids: daily streak, review of missed questions (#review), lesson search (#search), email sign-up block (hidden until EMAIL_ENDPOINT is set).
