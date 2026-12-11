# Verification report

Verified on **11 December 2026**. This report covers local checks and the published GitHub Pages deployment.

## Automated calculation checks

**17 tests passed, 0 failed**, using Node.js v24.22.3 and the built-in test runner.

Coverage includes:

- deterministic synthetic generation, unique row grain and funnel ordering;
- an independently specified aggregation fixture;
- undefined ratios for empty/zero-denominator inputs;
- equal-duration nonoverlapping comparison periods;
- reconciliation of segment, market and channel totals;
- finite 12-month LTV boundary cases;
- exact baseline scenario reproduction;
- conservation of arbitrary allocation budgets;
- diminishing-return versus constant-efficiency response;
- zero budget, zero-weight channels and all-zero allocation;
- invalid input rejection;
- independent value and acquisition efficiency assumptions;
- baseline reconciliation across 96 period/market/channel scopes;
- survey denominators and channel-filter exclusion;
- future cohort observation masking;
- filtered board-brief values and disclosures;
- CSV escaping and record count.

The browser entry file and calculation modules passed syntax checks. The static build completed. The standalone bundle also passed a syntax check and was exercised in the browser over local HTTP.

## Browser checks

Completed in the in-app browser:

- all eight views rendered their expected headings;
- combined period, market and channel filters changed reporting scope and metrics;
- changing total budget, channel weights, elasticity and customer value changed simulator results;
- Reset restored the baseline;
- zero budget displayed zero acquisitions and contribution, with undefined CAC and return ratios shown as “—”;
- all-zero allocation displayed an actionable warning;
- the scenario JSON downloaded and its channel budgets reconciled to the selected budget;
- the filtered CSV downloaded with 135 Q4 records plus the header;
- the board brief downloaded and included the synthetic-data disclosure and calculated reporting values;
- standalone simulator controls and board-brief export worked;
- no captured browser console errors or warnings appeared during the completed checks.

An initial browser export automation call timed out. A later direct check confirmed the exports; the timeout was not counted as a passing check.

## Visual checks

Desktop overview and simulator screenshots were inspected. The layout was also inspected at a narrow **390-pixel** viewport. Document width matched viewport width, with dense tables contained in horizontally scrollable regions. A tablet-width view was observed as well. Temporary viewport overrides were cleared.

Screenshots:

- `dashboard-preview.jpg`
- `simulator-preview.jpg`
- `mobile-preview.jpg`

Minor issues found during review were corrected: negative zero in the baseline comparison, the skip link resetting the active view, and scenario assumptions appearing reset after navigation while their model state persisted.

## Published deployment checks

- [Source repository](https://github.com/Normah20-eng/marketing-command-centre) published from commit `6a79c182857ea130a62cb5b94c9f07fa20c6595d`.
- [Remote CI](https://github.com/Normah20-eng/marketing-command-centre/actions/runs/48821626355) passed the calculation tests and static build.
- [GitHub Pages deployment](https://github.com/Normah20-eng/marketing-command-centre/actions/runs/48822090468) completed successfully.
- [Live demo](https://normah20-eng.github.io/marketing-command-centre/) loaded over HTTPS with the synthetic-data disclosure visible.
- Selecting Accra changed Q4 revenue from GH₵3.5M to GH₵1.9M. The simulator adopted the selected market.
- Raising customer value by 15% increased projected contribution by GH₵248,086 while acquisition counts remained unchanged. Reset restored the baseline.
- No browser console errors or warnings were captured during these hosted checks.
- Exports and responsive layout were verified locally; those full checks were not repeated on the hosted version.

## Scope and limitations

- The portable HTML was tested over local HTTP. Direct `file:` navigation could not be tested through the browser automation policy. The bundle has all CSS and application code inline and no imported modules or external runtime dependencies.
- No real-device, cross-browser or formal screen-reader audit was conducted.
- No employer/client data, credentials, analytics tracking or real performance claims are included.

