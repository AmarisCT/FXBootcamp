# FX Boot Camp

A free, interactive forex education site: a chart trainer, a strategy Workbench with real statistics, 14 calculators, a personal strategy page (TPC) and a "What's your strategy?" discovery that builds a personalized course.

Educational only. Not financial advice. Leveraged trading carries a high risk of loss.

## It is one static file
`index.html` has no build step and no server. Progress, results and Workbench data are stored in each visitor's own browser (localStorage).

## Publish with GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → `main` / root. The site appears at `https://<owner>.github.io/<repo>/`. Add a custom domain in the same screen if you want one.

## Edit and rebuild
Source lives in `src/`. After editing, run `./src/build.sh` to regenerate `index.html`.

| File | Contents |
| --- | --- |
| `p1-head.html` | HTML head, styles, header and footer |
| `p2-core.js` | Markup parser, math, candle generator, calculators |
| `c-a.js` to `c-h.js` | Courses 1 to 15 |
| `c-s1.js`, `c-s2.js` | TPC strategy page and course 16 |
| `c-s3.js` | "What's your strategy?" discovery and personalized plan |
| `c-s0-prompt.js` | TPC master prompt text |
| `p4-app.js`, `tail.html` | Views, router, start-up |

To add a strategy, copy the pattern in `c-s1.js` (registry entry, page sections, widgets) and `c-s2.js` (its course).


## Paper trading and journal

`src/c-s4.js` is the paper trading platform (simulated market, orders, stops and targets). `src/c-s5.js` is the automatic journal: every closed paper trade and every TPC trainer chart is analysed with fixed rules, graded on process, and summarised in a coach report. Data stays in the browser (`fxbc:ptacct`, `fxbc:ptmkt`, `fxbc:praclog`, `fxbc:jnotes`).
