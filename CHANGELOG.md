# Changelog

Newest first. Each weekly release and maintenance session adds an entry: date, what changed, sources used (URLs), and anything left out because it could not be verified.

## 2026-12-11 (weekly maintenance)

Scope: volatile courses 1, 13 and 18 (18 shipped within 8 weeks; 17 checked 2026-11-30 and not time-sensitive), plus a news scan on regulators, platforms, central banks and prop firms.

Changed:
- Courses 13 and 18 (reviewed 2026-12-11): ASIC wording now says the consultation closed on 16 November 2026 and that, as of December 2026, no final decision on extending the CFD order (expires 23 May 2027) was published. Sources: https://asic.gov.au/about-asic/news-centre/find-a-media-release/2026-releases/26-239mr-asic-moves-to-extend-and-strengthen-cfd-consumer-protections and https://asic.gov.au/regulatory-resources/find-a-document/consultations/cs-64-protecting-retail-investors-proposed-extension-and-amendments-to-the-cfd-product-intervention-order

Checked, no changes:
- Fed raised the target range by a quarter point to 4 to 4-1/4 percent on 9 Dec 2026 (12-0): https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm . No lesson states a current Fed rate, so no edit.
- FCA release of 25 Sep 2026 on CFD firms closing (enforcement, no rule change): https://www.fca.org.uk/news/press-releases/twenty-four-cfd-firms-closing-crackdown-misuse-uk-authorisation
- CFTC release 9333-26 (3 Dec 2026), proposed rulemaking on retail protections at clearing organizations; proposal only, does not mention forex leverage: https://www.cftc.gov/PressRoom/PressReleases/9333-26
- Course 1 (reviewed 2026-12-04, BIS 2025 data is still the latest survey) left as is.
- Build printed "syntax ok"; audit: only the expected #plan.

Could not verify:
- ASIC's proposed extension would run to 1 April 2031 per the consultation page; the draft instrument PDF (leverage details) was not read, so no change to course text.
- Trade-press items on prop-firm regulation and MetaTrader 5 news were search leads only; no official source opened, nothing added.
- US/UK/EU leverage figures and tax points were not re-opened this run.

Needs professional review: tax lesson (course 13), protection-by-region lesson (course 18) and the planned legal drafts.

## 2026-12-07

- Released course 18, Demo to Live: Brokers, Platforms and Orders (level C, 6 lessons, volatile, reviewed 2026-12-07): demo vs live, checking a firm on a register, client money and compensation by region, comparing cost and platforms, order types, first live month. Adds a pending-order figure and a two-account cost calculator (both in src/c-n18.js). Reuses the position size tool. Links to Paper trading and the Journal. No broker is named or ranked. Build printed "syntax ok"; audit reported no bad routes except the expected #plan. A separate fact-check pass found no outright errors; its wording fixes were applied.
- Sources, United States: https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html (two-thirds figure covers Q2 2021 to Q1 2022) ; https://www.law.cornell.edu/cfr/text/17/5.5 and https://www.govinfo.gov/content/pkg/CFR-2019-title17-vol1/pdf/CFR-2019-title17-vol1-sec5-5.pdf ; https://www.nfa.futures.org/members/member-resources/files/forex-regulatory-guide.html ; https://www.nfa.futures.org/faqs/investors.html
- Sources, UK and EU: https://www.fscs.org.uk/what-we-cover/investments/ ; https://www.fca.org.uk/news/press-releases/fca-warns-investors-cfds-risk-losing-out-protections ; https://www.fca.org.uk/firms/contract-for-differences ; https://www.fca.org.uk/publication/policy/ps19-18.pdf ; https://eur-lex.europa.eu/eli/dec/2019/679/oj/eng/pdf ; https://www.esma.europa.eu/press-news/esma-news/esma-ceases-renewal-product-intervention-measures-relating-contracts ; https://finance.ec.europa.eu/financial-markets/financial-markets-policy/securities-markets/investor-compensation-schemes_en
- Sources, Australia and Canada: https://moneysmart.gov.au/investment-warnings/contracts-for-difference-cfds ; https://asic.gov.au/about-asic/news-centre/find-a-media-release/2026-releases/26-239mr-asic-moves-to-extend-and-strengthen-cfd-consumer-protections ; https://cipf.ca/cipf-coverage/about-cipf-coverage ; https://www.cipf.ca/docs/default-source/default-document-library/coverage-policy-amended-july-27-2023.pdf ; https://www.ciro.ca/office-investor/looking-investment-advisor-or-firm
- Sources, platforms: https://www.metatrader5.com/en/terminal/help/trading/general_concept ; https://www.metatrader5.com/en/terminal/help/trading/one_click_trading
- Left out or kept general: whether FSCS or CIPF covers a particular forex or CFD claim (not stated on the pages read; learners are told to check); any Australian compensation scheme for CFD client money (none named on the pages read; no claim made either way); platform behavior beyond MetaTrader 5; New Zealand (covered in course 13). Guaranteed stops and the list of common platforms are stated as general knowledge, not checked against a source this run. The 100-trade gate is labeled a teaching suggestion.
- For owner review: lesson 3 (protection by region) is the part most worth a professional eye. ASIC's CFD order expires 23 May 2027, so maintenance should re-check it before then.

## 2026-12-04 (weekly maintenance)

Scope: volatile course 13, course 17, and the time-sensitive passages (found by text search) in the other courses, all of which went live within the last 8 weeks. Plus a news search on regulators, platforms, central banks and prop firms.

Changed:
- Course 1 (now flagged volatile, reviewed 2026-12-04): turnover figures moved from the 2022 BIS survey to April 2025 (about $9.6 trillion a day; USD 89%, EUR 29%, JPY 17%, GBP 10%; FX swaps about 42%, spot 31%, forwards 19%). Updated the matching quiz answer. Added "as of December 2026" to the leverage table. Source: https://www.bis.org/statistics/rpfx25_fx.htm (published 30 Sep 2025).
- Courses 1 and 6 area and glossary (src/c-a.js, c-c.js, c-d.js): the 4pm London WMR fix window is five minutes (3:57:30 to 4:02:30), not one minute; widened 15 Feb 2015. Name now "WMR". Sources: https://www.lseg.com/content/dam/ftse-russell/en_us/documents/other/wmr-fx-benchmarks-June-2025.pdf and https://www.fca.org.uk/publication/occasional-papers/occasional-paper-46.pdf
- Course 13 (reviewed 2026-12-04): added a New Zealand row (30:1 major, 20:1 minor pairs, effective 18 Nov 2027): https://www.fma.govt.nz/assets/Compliance/Leverage-condition-for-derivatives-issuers.pdf . Added ESMA's 24 Feb 2026 reminder that perpetual-style products can fall under CFD measures: https://www.esma.europa.eu/press-news/esma-news/esma-reminds-firms-their-obligations-under-cfd-product-intervention-measures . "As of" wording updated.

Checked, no changes:
- US retail forex deposit minimums of 2% major and 5% other currencies, from the 2010 final rules (consistent with 50:1 and 20:1): https://www.cftc.gov/sites/default/files/idc/groups/public/@newsroom/documents/file/forexfinalrule_qa.pdf
- UK FCA CFD limits (30:1 to 2:1), 50% margin close-out, negative balance protection (page does not itself name the 30:1 majors tier): https://www.fca.org.uk/publications/policy-statements/ps19-18-restricting-contract-difference-products
- Section 1256 60/40 and year-end mark-to-market: https://www.irs.gov/pub/irs-pdf/f6781.pdf
- Bank of Japan raised to about 1.25% in September 2026; no lesson states a current BoJ rate: https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260918a.pdf
- Course 17: no changes (CFTC statistic checked 2026-11-30, not re-opened).
- Build printed "syntax ok"; audit: only the expected #plan.

Could not verify (left out or unchanged):
- A blog claim of a new NFA notice on prop-firm marketing (I-26-12), and claimed SEC and CFTC prop-firm actions: no official source found.
- ASIC extension: official page could not be fetched this run; search results showed no final decision, so the 2026-11-30 wording is kept (proposal).
- ASIC and EU 30:1 figures, Section 988 election detail and UK spread-betting tax treatment were not re-confirmed on official pages.
- Historical case-study figures and other non-volatile content were not re-checked.

Needs professional review: tax lesson (course 13) and the legal drafts.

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
