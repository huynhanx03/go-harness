# Data visualization

Use this guide for dashboards, reports, monitoring views, metric cards, charts, and data-heavy tables. Keep domain thresholds and calculations in the product's existing business layer.

## Start from the question

Name the decision the user needs to make before choosing a visual:

| Question                            | Useful representation                 | Context to include                                          |
| ----------------------------------- | ------------------------------------- | ----------------------------------------------------------- |
| What needs attention now?           | Status summary, ranked list, or queue | Scope, severity meaning, freshness, next action             |
| How did a measure change over time? | Line chart or time-ordered table      | Range, interval, unit, missing periods, comparison baseline |
| Which groups are larger or smaller? | Sorted bar or dot plot                | Shared scale, category names, value and unit                |
| What makes up a total?              | Stacked bar or component table        | Total, parts, denominator, whether values can be negative   |
| How are values distributed?         | Histogram, box plot, or ordered table | Sample size, bins or quartiles, outliers, range             |
| What are the exact values?          | Table or compact metric list          | Units, labels, source, timestamp or freshness               |

If a chart does not make a relationship easier to understand, show a table, label/value list, or plain explanation instead. Do not add a chart to fill space or decorate a dashboard.

## Define each metric

Before placing a number in a card, chart, or table, verify:

- What is counted or calculated, and what is excluded?
- What entity, environment, account, region, or time range does it cover?
- What unit and aggregation does it use? Is a rate distinguished from a total?
- What comparison is shown, and does it use the same interval and denominator?
- When was the value sampled or refreshed? Is it partial, delayed, estimated, or permission-limited?
- Does a known target, threshold, or state label come from product logic?

Show the unit and comparison context near the value. A number without a definition, scope, or period can be more misleading than no number. Keep zero, unavailable, stale, partial, and failed values distinct.

## Compose dashboards around decisions

- Lead with the current condition or the question operators ask first, not the backend response order.
- Separate status, workload, trends, and infrastructure health when they support different decisions. Group related totals and expose important freshness or risk separately.
- Keep top-level metrics limited to the values that change what the user does next. Make a metric clickable only when it leads to a useful, scoped destination.
- Order exception lists by a real severity, recency, or user-selected sort. State which ordering is active.
- Keep related filters near the results. Preserve filters, sort, and pagination in the URL when users need shareable or reloadable views and the application supports it.
- Do not color every number. Use semantic status only when the product defines its meaning; show the state in text as well.

## Make charts readable and honest

- Label axes, units, time periods, and series in the chart or its adjacent text. A tooltip supplements context; it does not replace an essential label.
- Use comparable scales for comparison. Avoid truncated baselines that exaggerate differences in bar charts; if a non-zero axis is necessary for a different chart, make it visible and explain the reading.
- Keep category ordering meaningful, usually by value or a stable product order. Limit series to what can be distinguished and traced.
- Use consistent color meaning across screens and themes. Pair hue with labels, line style, shape, or direct value labels so color is not the only distinction.
- Show gaps honestly. Distinguish missing samples from zero and do not draw interpolation that suggests observed data when none exists.
- Give charts enough space for labels and interactions. Prefer direct labels for a small number of series; use a legend when that improves scanning.
- Respect data density: aggregate or allow a useful time range for long histories, preserve outliers when they matter, and do not label every point when labels collide.
- Keep update motion quiet. Preserve the user's reading position and selected range when live data refreshes.

## Support keyboard and assistive use

- Provide a concise text summary of the chart's takeaway, current range, and meaningful change.
- Provide exact values in an accessible table or equivalent when users need to inspect or export them.
- Ensure series and controls have names, keyboard access, visible focus, and announced selected values. Do not encode status or comparison in color alone.
- When a chart library uses a canvas or SVG without useful semantics, add the library's supported accessible description and a text equivalent.
- Use locale-aware date, number, percentage, and currency formatting. Keep units, signs, and negative values understandable in RTL layouts.

## Test representative data

Review the same chart or table with an ordinary range and at least one state that could expose a defect: no samples, one sample, a zero value, a negative or unusually large value, a missing interval, long category names, or a large result set. Use only states supported by the product. Confirm that labels, totals, scales, and summaries remain consistent.
