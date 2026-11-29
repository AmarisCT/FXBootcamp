# FX Boot Camp roadmap and operating manual

This file is the instruction set for the scheduled weekly release and weekly maintenance sessions. Read all of it before doing any work. The owner (Jasleen) approved this plan and asked Claude to run it autonomously: build each course on its date, keep facts current through research, and keep the site healthy. Public launch: Monday 1 March 2027. Last planned course: 23 August 2027.

## Standing rules (never break these)

1. **No course count on the site.** Say "new courses weekly". Do not write numbers of courses in site copy, the README intro, or the Amaris listing.
2. **Education only.** No promise or implication of profit. No "best broker", "best prop firm" or "guaranteed" language. Compare on criteria, name the trade-offs, and tell learners to check the provider's own current terms.
3. **No affiliate links or promotions.** Link only to official sources (regulators, exchanges, central banks, broker or platform documentation).
4. **Research before writing anything time-sensitive.** Use WebSearch and WebFetch. Open the actual pages. Prefer official and primary sources (regulators such as the CFTC, NFA, FCA, ASIC, ESMA; central banks; exchange and broker documentation; academic or institutional research). If a fact cannot be verified from a source you opened, leave it out or state it as general and approximate. Never invent a figure, a rule, a fee or a quote.
5. **Quote little.** Paraphrase sources in your own words. Do not copy text from websites or books.
6. **Date everything volatile.** Courses marked VOLATILE get `reviewed:'YYYY-MM-DD'` and `volatile:true` in the course object (shown on the course page), and every changeable fact in the lesson text says "as of Month YYYY".
7. **Protect what works.** Never delete or rename existing routes, store keys (`fxbc:*`) or course ids. Never change the meaning of saved user data. New data goes under new keys.
8. **Do not publish if tests fail.** Fix the problem or skip the release and record why in CHANGELOG.md.
9. **Money changes need the owner.** Scheduled sessions never create payment or hosting accounts, never handle API keys or secrets (never commit them), never set prices, and never turn on paywalls or change what is free. Build and test behind a flag, then record what is ready in CHANGELOG.md for the owner to approve.

10. **American English spelling** everywhere (practice, practicing, analyze, behavior, color, favor, realized, center, license, program). Check every new lesson for British spellings before release.

## Course standard (every new course)

- 5 to 6 lessons, 10 to 18 minutes each, plain language first, then precision. Short sections, lists and tables where they help. Use `> Key idea:`, `> Rule:`, `> Warning:` callouts (the lesson page builds a "Remember" box from Key idea and Rule lines, so include at least one per lesson).
- 2 or 3 knowledge-check questions per lesson (`qs:[{q,o:[4 options],a:index,e:explanation}]`). Wrong options should be plausible. Explain why.
- At least one interactive tool or figure per course where it fits: reuse existing ones (`{{tool:possize}}`, `{{tool:expect}}`, `{{tool:mc}}`, `{{tool:portfolio}}`, `{{tool:levels}}`, `{{fig:candle}}`, `{{fig:sr}}`, `{{fig:trend}}`, `{{fig:sessions}}`, `{{fig:drawdown}}`, `{{tool:tpcpractice}}`) or add a small new one in the same style (see TOOLS in src/p2-core.js and src/c-s1.js).
- Every course links learners to practice: end the last lesson with a `[[Open paper trading|#paper]]` style link (links work in paragraphs, not inside table cells, because pipes split cells) and, where relevant, the Journal.
- Outcomes: 4 to 5 "you will be able to" bullets. Blurb: one or two plain sentences.
- Lessons for beginners must define terms the first time they are used.

### File and data format

- One new file per course: `src/c-n<ID>.js` (for example `src/c-n17.js`). Files are concatenated in sorted order by `src/build.sh`, after `c-s*.js`. Keep `c-n` file names zero-padded so they sort correctly.
- Format:
  ```
  COURSES.push({id:17,level:'C',title:'...',hours:4,reviewed:'2026-11-30',volatile:false,
  blurb:'...',
  outcomes:['...'],
  lessons:[
  {t:'Lesson title',m:12,body:`
  ## Heading
  Text...

  > Key idea: ...
  `,qs:[{q:'...',o:['a','b','c','d'],a:1,e:'...'}]},
  ]});
  ```
- Do NOT use backticks inside lesson text. Do not put `|` inside table cells. Do not put `[[text|#link]]` inside table cells.
- `level`: F = Foundation (Start here), C = Core, A = Advanced, P = Professional. The Courses page groups by level.
- Course ids continue from 17 in the order below. Exams are generated from each course's quiz questions automatically.
- New features (flashcards, search, bookmarks, trainers, certificate) go in new files `src/c-x<name>.js` and are wired through the nav or existing views carefully. Keep the UI simple: the owner wants the site uncluttered, direct and easy to study. No new top-level nav items without a strong reason; put new pages under the Practice hub (`viewPractice` in src/p4-app.js).

## Release procedure (weekly)

1. Attach and clone both repos if needed (`AmarisCT/FXBootcamp` with push access; `AmarisCT/Amaris` only when it needs an update).
2. Read this file and CHANGELOG.md. Work out the current Monday and find the row for this week in the schedule. If earlier rows are missing from CHANGELOG.md (a missed week), ship the oldest unreleased item first, then the current one if time allows. Never skip silently.
3. Research the topic (rules above). Take notes with source URLs and dates. Re-check anything you plan to state as a number.
4. Write the course file. Draft the whole course, then re-read it as a skeptical beginner and as a skeptical professional. Remove anything unverified.
5. `./src/build.sh` must print `syntax ok`. Then run `python3 tools/audit.py` (needs Playwright and Chrome; if unavailable, load index.html with any headless browser and confirm there are no console errors and every new `#course-ID`, `#lesson-ID-N` and `#exam-ID` route renders). The audit must report no bad routes except `#plan` (expected when no profile exists).
6. Update README.md only if a feature was added. Append a CHANGELOG.md entry: date, course or feature, sources used (URLs), any facts left out because they could not be verified.
7. Commit (one commit per release) and `git push origin main`. If rejected, fetch and rebase, then push.
8. Verify the live site loads after a minute or two: https://amarisct.github.io/FXBootcamp/#course-ID
9. End the session with a short summary for the owner: what shipped, what needs their review, and anything skipped.

## Weekly maintenance procedure (research and keep current)

Run weekly, separate from the release task:

1. List every course with `volatile:true` plus any course shipped in the last 8 weeks.
2. For each, re-check its time-sensitive facts against the current official sources (regulatory rules and leverage limits, platform and broker features and fees, prop firm rules, central bank policy rates and meeting dates, exchange and contract specifications, tax thresholds, platform names and features). Also scan current news for developments in forex and trading platforms that make a lesson wrong or incomplete (a regulator banning a practice, a platform shutting down, a major rule change).
3. Change only what is wrong or stale. Keep the author's structure. Update the "as of" wording and `reviewed` date. Add a CHANGELOG.md entry per course changed with source URLs.
4. Fix any broken links to official sources.
5. If nothing changed, record "checked, no changes" in CHANGELOG.md with the date and which courses were checked.
6. Run the same build, audit and push steps as the release procedure.

## Schedule

"Ships" means live by the end of that Monday's session. IDs are fixed.

| Week of | ID | Ships | Level | Notes |
| --- | --- | --- | --- | --- |
| 2026-11-30 | 17 | Building a Trading Plan | C | Ties to the Workbench, paper trading and journal |
| 2026-12-07 | 18 | Demo to Live: Brokers, Platforms and Orders | C | VOLATILE. Compare criteria, never rank brokers. Regulation and client-money protection by region |
| 2026-12-14 | 19 | Reviewing Your Trades | C | Uses the journal: process vs result, weekly review routine, how to read the coach report |
| 2026-12-21 | 20 | Candlesticks and Chart Patterns in Practice | C | Lighter holiday week. Add chart figures |
| 2026-12-28 | 21 | Support, Resistance and Supply and Demand | C | First monthly review: write a short owner summary in CHANGELOG.md |
| 2027-01-04 | 22 | Trend and Momentum Indicators Done Properly | C | Moving averages, RSI, MACD, ATR, and what they cannot do |
| 2027-01-11 | 23 | Sessions, Timing and Spreads | C | Add a sessions tool if possible |
| 2027-01-18 | 24 | Money Management Systems | C | Also build review flashcards (from lesson quizzes) and lesson search |
| 2027-01-25 | 25 | The 30-Day Starter Plan | F | Guided daily path. Also build bookmarks |
| 2027-02-01 | 26 | Breakout Trading | C | Also build a breakout trainer like the TPC trainer and a strategy page |
| 2027-02-08 | 27 | Range and Mean Reversion | C | Trainer and strategy page. Owner arranges beginner testing this week: write the feedback checklist in CHANGELOG.md |
| 2027-02-15 | 28 | Swing Trading on Daily and 4-Hour Charts | C | Fix issues from beginner testing |
| 2027-02-22 | - | Hardening week | - | Accuracy pass over every course shipped; accessibility (contrast, keyboard, labels, reduced motion) in all five themes; phone layout; fix dead links; check the home page and Practice hub copy are still plain and short; update README |
| 2027-03-01 | - | PUBLIC LAUNCH | - | Update the Amaris studio site: in AmarisCT/Amaris edit `data/projects.json` entry `fx-boot-camp` (no course counts), add a `data/log.json` entry, run `python3 scripts/build_projects.py`, commit, push. Final check of all pages |
| 2027-03-08 | 29 | Fibonacci and Pullback Variants | C | |
| 2027-03-15 | 30 | Multi-Timeframe Analysis | A | |
| 2027-03-22 | 31 | News and Data-Release Trading | A | VOLATILE. Calendar dates and typical release times by source |
| 2027-03-29 | 32 | Carry Trade and Rate Differentials | A | VOLATILE. Use current policy rates only with "as of" dates |
| 2027-04-05 | 33 | Trend-Following Systems | A | |
| 2027-04-12 | 34 | Scalping and Day Trading: The Reality | C | Costs, spreads, evidence on retail results from regulator disclosures |
| 2027-04-19 | 35 | Gold and Silver | A | |
| 2027-04-26 | 36 | Oil and Commodity Currencies | A | |
| 2027-05-03 | 37 | Stock Indices and Risk Sentiment | A | |
| 2027-05-10 | 38 | Crypto Basics for FX Traders | A | VOLATILE. Risks, custody, regulation by region |
| 2027-05-17 | 39 | Futures, CFDs and Spot Compared | A | VOLATILE. CFD availability differs by country, for example not available to US retail |
| 2027-05-24 | 40 | Central Banks Deep Dive | A | VOLATILE. Fed, ECB, BoJ, BoE: tools, meeting cycles, current stance with "as of" |
| 2027-05-31 | 41 | Reading the Economic Calendar | A | Build a calendar explainer tool |
| 2027-06-07 | 42 | Positioning and Sentiment (COT data) | A | |
| 2027-06-14 | 43 | Correlation and Portfolio Building | A | |
| 2027-06-21 | 44 | Statistics for Traders | P | |
| 2027-06-28 | 45 | Backtesting in Spreadsheets | P | |
| 2027-07-05 | 46 | Python Backtesting | P | Code shown as text blocks only |
| 2027-07-12 | 47 | Prop Firms and Funded Accounts | A | VOLATILE. Describe how challenges generally work and the risks. Do not name or rank firms |
| 2027-07-19 | 48 | Tax and Record Keeping | A | VOLATILE, EXTRA CARE. General principles for US, UK, Canada and Australia from official tax authority pages. State clearly it is not tax advice and to consult a qualified professional. Add a visible "needs professional review" note to the owner in CHANGELOG.md |
| 2027-07-26 | 49 | Machine Learning and AI in Trading: Myths and Reality | P | |
| 2027-08-02 | 50 | Building a Track Record and a Trading Business Plan | A | |
| 2027-08-09 | 51 | Capstone: the 100-Trade Challenge | A | Build a challenge tracker on top of paper trading and the journal (100 closed trades, final journal review) |
| 2027-08-16 | - | Certificate feature | - | Printable completion certificate (client-side, no backend) |
| 2027-08-23 | 52 | Final Review and Certification Path | A | Last planned course. Then switch to maintenance-only and propose a year-two plan to the owner |

## Coins and paid membership

**Model (like DataCamp):** a generous free tier that teaches real skills, plus a paid membership for the advanced material. Free learners should always be able to learn something complete and useful. Membership is for depth, not for locking basics.

**Built already:** coins (`src/c-s6.js`, page `#rewards`). Learners earn coins for lessons and exams; coins convert to a discount code for paid courses. Constants are in one `COIN` object (placeholder numbers, owner to confirm). Coins come from progress, so they cannot double count. Codes are client-side only and are not valid for real money until a server checks them.

**What is free and what is paid (proposed, owner to confirm):** levels F and C (Start here, Build your toolkit) free forever, plus all practice tools, paper trading, journal and the strategy check. Levels A and P (Go deeper, Advanced) are the membership. Free learners can read the first lesson of each paid course as a preview.

| When | Step | Notes |
|---|---|---|
| Dec 2026 | Owner decisions | Price points (monthly, annual), free trial or not, coin rate and cap, refund policy. Record the answers here. |
| Dec 2026 to Jan 2027 | Pricing and Membership page (`#membership`) | Plain comparison of Free vs Member. No prices shown until the owner sets them. "Pro" badge on A and P courses. Still no gating. |
| Jan 2027 | Legal pages | Terms, Privacy, Refunds, and a clear education-only disclaimer. Draft from official templates and ask the owner to review. Not legal advice. |
| Feb 2027 | Backend plan | Pick the simplest option (Stripe Payment Links or Checkout plus a small serverless function). The owner creates the Stripe account and adds secrets in the host dashboard. Claude writes the code, never holds keys. |
| Mar 1 2027 (launch week) | Membership soft launch | Sign-in by email link, Stripe Checkout, webhook sets "member". Server verifies coin codes and applies the discount, so codes cannot be forged. Behind a flag first, then owner turns it on. |
| Apr 2027 | Preview gating | Paid-level lessons after the first lesson require membership. Existing progress and coins are kept. |
| Aug 2027 | Certificates for members | Ties into the certificate feature already scheduled. |
| After | Annual plan, gift codes, team seats | Only if the owner wants them. |

**Rules for coins and money copy:** never promise profit from learning or from membership. Say what is included, the price, and how to cancel. Coins are a learning reward, not a currency or an investment, and have no cash value.

## After the last course

Continue the weekly maintenance task. Add new courses only when the owner asks, or propose a year-two list in CHANGELOG.md.
