# The next fifty years of work

What happens to a junior analyst’s job when software can do some of the routine work? The finance section compares U.S. employment projections with investors’ views on training analysts. Across 16 job families, you can change how quickly automation takes hold and compare the outlook for 2031, 2036, 2046, 2056, 2066 and 2076 against 2026.

**Open the site: <https://xiaowen-chen-learner.github.io/future-job-market/>**

[![The top of the site: the title above a route map with stops from 2026 to 2076 and three lines for rapid, steady and gradual automation](assets/screenshots/hero.png)](https://xiaowen-chen-learner.github.io/future-job-market/)

It is one page with no build step, no tracking and no outside requests. Everything it needs is in this repository.

## What it shows

Pick a year and an automation scenario to update the outlook and the job-family ratings.

| Section | What it answers |
| --- | --- |
| The short version | The base case in one paragraph, and all six years side by side |
| Outlook | What the world looks like in the chosen year, what the job market looks like, what is close to certain and what is open |
| People | How many people of working age each region and country has, from UN projections |
| Jobs | Sixteen families of work rated from "much less" to "much more" employment than in 2026, across the six years, with closer looks at finance and investment, at AI-native service firms, and at the new rails for transactions (AI agents, blockchains and quantum computing) |
| Reasoning | The five steps the outlook is built on, and two simple models you can change yourself |
| Evidence | What forecasters disagree about, which early signs would tell the scenarios apart, three views that go further or faster than this site (an investor's forecast of two speeds in 2027, with the gap between computer occupations and the average worker measured and five predictions to mark in a year; a bank's case for superintelligence within five years; and Elon Musk's case that work becomes optional, with a check of the robot arithmetic), and how earlier predictions about work turned out |
| Solution: what to do | What follows for people who work or study, teachers and schools, employers and policy makers, and what depends on the scenario. Three closer looks: what not to do (seven habits that pass for keeping up with AI, each checked against published studies), starting over (an essay's claim that every protection of a career will soon be gone, sorted into four kinds and tested, with three ways of beginning again on one time line) and working for yourself (ten small-business ideas from a Chinese-language post, tested against the site's evidence) |
| Sources | Every source cited on the page, with links, the method notes, and the posts on X that inform the Solution section and the investor views on finance |

Enter a birth year to see how old you would be at each stop. Once you scroll, a bar at the top of the screen keeps the year and scenario within reach and lists the sections, so any part of the page is one tap away.

![The job table: sixteen families of work rated at six dates, with the detail for the selected family beside it](assets/screenshots/jobs.png)

## How the argument is built

The page separates what can be counted from what has to be judged, and labels each.

1. **Start with the people.** Everyone who will be of working age in 2041 has already been born, so the size and age of the workforce is the most reliable input. Figures are the UN's World Population Prospects 2024, medium variant.
2. **Add what has momentum.** Technology adoption, ageing, the energy transition and warming each have a known direction and an uncertain speed.
3. **Count tasks, not jobs.** Machines take over tasks. Jobs are bundles of tasks and get rearranged.
4. **Let the economy answer back.** Cheaper tasks raise demand, shift spending, and create kinds of work that did not exist before.
5. **Leave the last step open.** Who benefits depends on choices about hours, pensions, education, tax and ownership. Those are laid out as a range, not forecast.

Three scenarios carry the uncertainty about speed. They differ in the year machines do half of today's work tasks.

| Scenario | Half of today's tasks automated by | Rough odds |
| --- | --- | --- |
| Gradual | 2060 | 39% |
| Steady (base case) | 2045 | 47% |
| Rapid | 2035 | 14% |

The anchor years span McKinsey's published range for that milestone. The odds are the average probabilities economists gave to slow, moderate and rapid AI progress in a 2025–26 survey published by the Federal Reserve Bank of Chicago.

### What is evidence and what is judgment

- **Measured or officially projected:** population, age structure, dependency ratios, official employment projections, published survey results. Each statement carries a link to its source.
- **Stylised models:** the "tasks done by machines" curve and the "jobs in new kinds of work" curve. Both are simple formulas with stated assumptions, shown on the page with sliders so the assumptions can be changed.
- **Judgment:** the job-family ratings and the descriptions of the far horizons. These are marked "interpretation" on the page.

The farther out you look, the more the outlook depends on assumptions. The scenarios exclude wars, pandemics and financial crises. They are for comparing possible outcomes and do not provide personal, financial or career advice.

## Run it locally

```sh
git clone https://github.com/Xiaowen-CHEN-Learner/future-job-market.git
cd future-job-market
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly in a browser also works.

## Check the numbers

```sh
node tools/verify.mjs
```

This recomputes the figures quoted in the text from the population data and the two models, and fails if any of them no longer match. It also checks that every link inside the page has somewhere to land. Run it after changing the data, the wording or the page structure.

GitHub runs the same check on every push to `main`: [![Check the numbers](https://github.com/Xiaowen-CHEN-Learner/future-job-market/actions/workflows/verify.yml/badge.svg)](https://github.com/Xiaowen-CHEN-Learner/future-job-market/actions/workflows/verify.yml)

## What is in the repository

```
index.html                    page structure
assets/css/styles.css         all styles, light and dark
assets/js/data-population.js  UN population data, 2026 to 2076 in five-year steps
assets/js/data-content.js     scenarios and the text for the six years
assets/js/data-reference.js   job families, reasoning steps, evidence tables, sources
assets/js/charts.js           the route map and the charts (hand-written SVG)
assets/js/app.js              state, the two models, and rendering
assets/fonts/                 Overpass and Source Serif 4, with their licences
assets/share.png              the picture shown when the link is shared
assets/apple-touch-icon.png   the icon phones use for a home-screen shortcut
assets/screenshots/           the two pictures in this README
tools/verify.mjs              number and link checks
.github/workflows/verify.yml  runs those checks on GitHub after every push
reference/                    notes on the posts and talks the site draws on, by topic
```

To change the content, edit the two `data-*.js` content files. Each statement lists the ids of its sources in an `s` array, and the ids are defined at the bottom of `data-reference.js`.

The link above is served by GitHub Pages from the `main` branch, root folder (repository Settings, then Pages). The empty `.nojekyll` file tells Pages to serve the files as they are.

## The reference folder

[`reference/`](reference/) holds notes on the posts, talks and essays collected for the site, filed by topic: work and careers, working with AI, where AI is heading, and change to education. Most are second-hand accounts, so each note says who posted it, which talk it reports, what could be checked against another source, and where the site uses it. They inform the Solution section, the closer looks under Jobs and one of the Checks on the view; no figure in the outlook rests on them. To add one, add a note to the topic file, then an entry with `kind: "post"` to the sources in `data-reference.js`.

## Sources and credits

The full list, with links, is in the Sources section of the site. The main ones:

- United Nations, *World Population Prospects 2024*, medium variant (CC BY 3.0 IGO), through Our World in Data
- US Bureau of Labor Statistics, *Employment Projections 2025–2035*
- World Economic Forum, *Future of Jobs Report 2025*
- International Monetary Fund and International Labour Organization studies of AI exposure
- McKinsey Global Institute estimates of automation potential
- Autor, Chin, Salomons and Seegmiller on new work, 1940–2018
- Federal Reserve Bank of Chicago working paper 2026-07, a survey of forecasts of AI's economic effects

Fonts: [Overpass](https://overpassfont.org/) and [Source Serif 4](https://github.com/adobe-fonts/source-serif), both under the SIL Open Font License. The licence texts are in `assets/fonts/`.

Compiled on 30 November 2026, last updated on 18 December 2026. Research, writing and build assisted by Claude.
