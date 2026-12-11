# Marketing Command Centre

**Executive marketing intelligence. Commercial decisions made visible.**

An independent portfolio project by **Nana Kwaku Normah Awuah, MCIM** connecting marketing investment, customer economics, brand health and board-level reporting.

> **Synthetic demonstration:** Every business metric, customer segment and survey response is invented. Akwa Consumer Co. is a fictional business. Nothing here represents an employer's or client's performance, a historical professional achievement or a validated investment forecast.

[Open the live demo](https://normah20-eng.github.io/marketing-command-centre/) · [View source on GitHub](https://github.com/Normah20-eng/marketing-command-centre)

![Marketing Command Centre executive overview](docs/dashboard-preview.jpg)

## The business question

**Where should the next cedi of marketing investment go—and what would we need to know before committing it?**

A revenue chart cannot answer that on its own. This project brings together contribution after marketing, acquisition cost, modelled customer value, retention assumptions and brand signals. It turns those inputs into a transparent scenario and a concise decision brief.

## Explore the application

| View | Executive question |
| --- | --- |
| Executive overview | Is growth creating contribution, and where should attention go? |
| Marketing finance | How much have we invested, and what remains after variable costs? |
| Customer intelligence | Are the acquired customers likely to justify their acquisition cost? |
| Growth analytics | Where does the funnel lose volume, and which channels warrant investigation? |
| Investment simulator | What changes when the budget, channel mix or customer value changes? |
| Brand intelligence | Is recognition translating into consideration and preference? |
| Board brief | What decisions and measurement questions belong in the next review? |
| Methodology | What does each number mean, and what does it not prove? |

Filters cover reporting period, market and channel. The brand survey uses period and market only, explicitly indicated in that view. Comparisons use equal-length prior periods. The simulator adopts the selected scope and resets when it changes.

## Open the dashboard directly

Open **Marketing-Command-Centre.html** in your browser. This self-contained edition works without installation or a local server. It is generated from the same source with `node scripts/standalone.mjs`.

## Run locally

Requires **Node.js 22 or newer**. There are no third-party runtime dependencies and no package installation step.

```sh
node scripts/serve.mjs
```

Open [the local dashboard](http://127.0.0.1:4173). Stop the server with `Ctrl+C`.

```sh
node --test
node scripts/build.mjs
```

The build produces a standalone static site in `dist/`. You can also use `npm start`, `npm test` and `npm run build` on systems with npm installed. Serve the app over HTTP; double-clicking `index.html` is not supported because it uses JavaScript modules.

## A five-minute walkthrough

1. Start with Q4 2026, all markets and all channels. Compare revenue with contribution after marketing.
2. Select Kumasi. Inspect channel CAC and the customer segment economics.
3. Open Investment simulator. Move a channel weight and increase or reduce the budget.
4. Change the diminishing-returns assumption and the customer value assumption. Observe how the contribution estimate and sensitivity range change.
5. Export the scenario JSON. Open Board brief and export the separate performance memo or filtered source CSV.

## Commercial judgement demonstrated

- **Revenue is not profit:** contribution subtracts variable costs and marketing spend, with omitted costs stated.
- **Average return is not incremental return:** observed revenue/spend is not labelled as causal ROAS.
- **Customer quality matters:** acquisition cost is interpreted alongside a finite, contribution-based value model.
- **A scenario is a hypothesis:** the response curve, sensitivity assumptions and limitations are visible.
- **A recommendation needs a test:** suggested reallocations are paired with holdouts, cohort validation and stop rules.

These are project capabilities and design choices, not claims about career outcomes.

## Simulator in brief

For each selected channel:

```text
allocated spend = total budget × channel weight / sum of weights
new customers = baseline customers × (allocated spend / baseline spend)^elasticity
12-month revenue = new customers × modelled 12-month revenue LTV
12-month contribution = new customers × modelled contribution LTV − allocated spend
```

The default elasticity is 0.72, an illustrative assumption. The alternative values are 0.50 and 1.00. Sensitivity moves acquisition efficiency and customer value by ±15% together. It is not a statistical confidence interval.

Returning to the baseline budget and mix reproduces baseline acquisition. A zero budget gives zero acquisitions and undefined CAC/return ratios, displayed as “—”. An all-zero allocation is rejected with a clear message.

## Data and architecture

- **Data:** 1,080 deterministic monthly records across 24 months, three Ghanaian markets, five channels and three mutually exclusive segments. A separate 72-row synthetic survey dataset powers brand health.
- **Interface:** responsive HTML, CSS and native JavaScript modules; native SVG charts with tabular alternatives.
- **Calculation layer:** pure functions, separate from rendering.
- **Privacy:** no login, analytics tracking, server database, API key, external font, remote script or real customer data. Scenarios remain in browser memory and reset on reload. Downloads are created locally.
- **Testing:** Node's built-in test runner. No dependency installation is required.

The earlier framework stack was a proposal. This implementation deliberately uses a small static architecture for easy inspection, deployment and maintenance. AI assisted with implementation; the assumptions and business logic are documented for independent review.

## Documentation

- [Metric definitions and simulator methodology](docs/METHODOLOGY.md)
- [Synthetic data dictionary](docs/DATA_DICTIONARY.md)
- [Architecture and maintenance](docs/ARCHITECTURE.md)
- [Verification results](docs/VERIFICATION.md)
- [Publishing to GitHub and a static host](docs/PUBLISHING.md)
- [Interview walkthrough](docs/INTERVIEW_GUIDE.md)

## Status

Published on GitHub and live on GitHub Pages. All 17 calculation tests passed, the remote CI and deployment workflows succeeded, and hosted filters and simulator interactions were verified on 11 December 2026. See the verification report for completed checks and limitations.

## License

No open-source license has been selected. Public availability does not grant an open-source licence; contact the repository owner about reuse.
