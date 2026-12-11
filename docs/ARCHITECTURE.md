# Architecture and maintenance

## Design

A static browser application separates the data, commercial calculations and presentation. There are no package dependencies, authentication flows or external services.

```text
src/data.js                 Deterministic operational and survey data
       ↓
src/analytics.js            Selection, aggregation, cohorts, scenarios, exports
       ↓
src/app.js                  Views, navigation, filters, controls, SVG charts
       + src/styles.css    Responsive visual system and print rules
       ↓
index.html                 Accessible shell and module entry point
```

- Hash routes support direct links to eight views, such as `/#simulator`.
- All operational metrics derive from the same filtered records.
- Browser state is in memory. Filter changes reset scenario assumptions; navigating between views preserves the scenario.
- A separate result region updates when simulator controls change, keeping the focused control intact.
- Chart values have a tabular alternative; colours are not the only indicator of performance.
- Native labelled controls, keyboard focus styles, semantic table headers, a skip link and reduced-motion support are included.
- No external fonts, scripts, images, analytics or network calls are required by the dashboard.

## Local tooling

`scripts/serve.mjs` serves the project over loopback HTTP, limits served file types and prevents paths escaping the project directory. It is a local development server, not a production hosting server. Set `PORT` to use a different local port.

`scripts/build.mjs` recreates `dist/` from `index.html` and `src/`. Only the generated `dist/` folder is removed. Deploy that folder to a static host.

`tests/analytics.test.js` uses Node's built-in test runner. It verifies calculation fixtures, data reconciliation, period scopes, LTV, budget conservation, scenario boundaries, sensitivity, cohort masking and export content.

`scripts/standalone.mjs` also builds `Marketing-Command-Centre.html`, bundling the same CSS and JavaScript into a portable file that works directly from disk. Regenerate it after source changes.

## Extending the project

A production adaptation would require agreed data ownership, finance reconciliation, an acquisition identity model, measured retention and documented attribution. Add an ingestion adapter behind the existing pure calculation functions, rather than mixing API requests into presentation functions. Replace invented response assumptions with an experimentally validated model before making real investment recommendations.

## Security and privacy

There are no secrets, environment variables, customer identifiers or third-party runtime packages. The interface renders fixed project strings and numeric data. It does not accept arbitrary HTML or imported datasets. Any future import feature should add validation and safe rendering before being exposed to users.

## Known limits

This is not a full CRM, marketing mix model, finance ledger or forecasting platform. It has no saved scenarios, multi-user permissions, live integrations, statistical estimation or optimisation solver. The layout adapts to mobile; dense tables scroll horizontally. Formal assistive-technology and cross-browser audits have not been performed.
