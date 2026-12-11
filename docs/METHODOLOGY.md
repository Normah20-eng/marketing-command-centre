# Methodology and model boundaries

## Scope and provenance

All inputs are invented for a fictional Ghanaian direct-to-consumer business. Data is generated in `src/data.js` with a fixed pseudorandom seed of `20261211`. The sample includes January 2025–December 2026. These dates define the demonstration, not reporting availability; December data is synthetic even where dates are still in the future.

Operational grain: **month × market × channel × customer segment**. Acquisition is assumed mutually exclusive by channel, market and segment. Revenue includes current-period orders from new and repeat customers assigned to the channel. There is no real customer ledger and no assertion that this attribution is causal.

The invented market shares are Accra 52%, Kumasi 31% and Takoradi 17%. Segments are Everyday value (45%), Core households (38%) and Premium explorers (17%). Channel cost, order value, retention and margin assumptions are visible in the generator. These are not Ghanaian market benchmarks.

## Metric definitions

| Metric | Formula | Important boundary |
| --- | --- | --- |
| Revenue | Sum of orders × order value | Assigned revenue, including repeat orders |
| Marketing spend | Sum of synthetic channel expenditure | Illustrative marketing costs, not finance ledger data |
| Gross contribution | Sum of rounded row revenue × segment margin | Variable-cost contribution before marketing |
| Contribution after marketing | Gross contribution − marketing spend | Not EBITDA or net profit |
| Contribution return on spend | Contribution after marketing ÷ marketing spend | Descriptive return, not incremental ROI |
| Revenue / marketing spend | Revenue ÷ spend | Often called MER; deliberately not labelled causal ROAS |
| Blended CAC | Spend ÷ new customers | All selected spend is treated as acquisition expenditure |
| Budget utilisation | Spend ÷ budget | Remaining budget = budget − spend |
| Session conversion | New customers ÷ sessions | Synthetic funnel stages |
| Period change | (Current − previous) ÷ absolute(previous) | Undefined if previous is zero |

Ratios are calculated from summed numerators and denominators. They are not averages of row-level ratios. Comparisons use the immediately preceding equal-length window, except full-year 2026 compares with full-year 2025.

## Customer value and cohorts

For a row with order value `A`, monthly retention `r` and contribution margin `m`:

```text
12-month revenue LTV = A × Σ(r^t), for t = 0…11
12-month contribution LTV = revenue LTV × m
expected month-3 retention = r^3
```

This assumes one order per retained month, stable retention and value, and no discounting. Values are weighted by acquired customers when aggregated. Contribution LTV:CAC divides the acquisition-weighted contribution LTV by blended CAC. It does not multiply total period revenue by a lifetime factor.

The cohort table shows the latest six monthly acquisition cohorts relative to the selected period end. Month 0 is 100%. Cells beyond the cohort's age at that date are blank. Retention cells are modelled expectations; they are not measured observations. The top-line month-3 retention card is an expected value for all selected acquisitions, including cohorts not yet three months old, and is labelled accordingly.

## Investment simulator

The baseline is derived from the selected period, market and channel. Every included channel has a positive baseline spend and acquisition count.

For channel `i`, allocation weight `w_i`, total budget `B`, baseline spend `S_i`, baseline acquisitions `N_i`, response elasticity `e`, acquisition efficiency factor `q`, and customer value factor `v`:

```text
scenario spend_i = B × w_i / Σw
scenario acquisitions_i = N_i × (scenario spend_i / S_i)^e × q
scenario revenue_i = scenario acquisitions_i × revenue LTV_i × v
scenario gross contribution_i = scenario acquisitions_i × contribution LTV_i × v
scenario contribution_i = scenario gross contribution_i − scenario spend_i
```

The user can set the total budget from zero to twice the selected baseline spend, redistribute relative channel weights, choose elasticity (0.50, 0.72 or 1.00), and change customer value by ±15%. Weight normalisation always conserves total budget. All-zero weights are invalid. Zero allocated spend gives zero acquisitions. CAC and return ratios with zero denominators display “—”.

The budget is spent during the selected acquisition window; the projected value is realised over the following 12 months for each acquired customer. It is not a same-period revenue forecast. The comparison uses the original budget and channel mix at baseline customer value and efficiency. Displayed customer counts are rounded; calculation retains expected fractional counts.

### Sensitivity

The downside applies acquisition efficiency `0.85` and customer value `selected value × 0.85`. The upside applies `1.15` and `selected value × 1.15`. Both factors move together. These are illustrative stress cases, not quantified probabilities or confidence intervals.

### Model limitations

There is no estimation from observed data, causal lift, channel interaction, cross-channel overlap, switching cost, hard audience saturation limit, dynamic retention response, fixed overhead, tax, financing, discounting or cash flow timing. A concave response curve can overstate small-budget efficiency. The simulator does not optimise the budget automatically or recommend a mathematically “best” mix. Its purpose is to expose decision assumptions and motivate a bounded experiment.

## Brand health

The separate synthetic survey has 600 responses per market per month. Awareness, consideration and first preference each use the full sample as denominator. Aggregation pools response counts and sample sizes, not simple average percentages. Changes are reported in percentage points. The channel filter is explicitly inapplicable.

The counts represent response occasions, not deduplicated respondents. There is no real fieldwork, sampling frame, population weighting, statistical significance, competitor benchmark or confidence interval.

## Suggested validation in a real organisation

Before adapting this project, reconcile spend and revenue with finance; define attribution and acquisition deduplication; measure retention from real cohorts; include service costs and payback timing; estimate response from experiments; and set decision gates with accountable owners. Those activities have not occurred in this synthetic demonstration.
