# Data visualization

Use this guide for metrics, dashboards, charts and data-heavy tables. Calculations and thresholds belong to the product's own logic, not to the chart.

## Start from the question

| Question | Show |
| --- | --- |
| What needs attention now? | A status summary or a ranked list with severity and age |
| How did it change over time? | A line chart, or a time-ordered table |
| Which is larger? | A sorted bar or dot plot from a shared zero |
| What makes up the total? | A stacked bar or a table with the total and shares |
| How are values spread? | A histogram or box plot with the sample size |
| What is the exact value? | A table or a labeled list |

If a sentence or a table answers faster, use that. Do not add a chart, sparkline, ring or gauge to fill space, and never draw a trend from a single value.

Use the chart library that is already installed. For one small, static shape, plain SVG or CSS is lighter than a new dependency.

## Define each metric

Before showing a number, know what it counts and excludes, its scope, unit, period, how it is aggregated, what it is compared with, and how fresh it is. Show the unit and the comparison next to the value.

- Keep a rate apart from a total, and an estimate apart from a measurement.
- Compare equal periods with the same denominator. Mark a period that is still running.
- Use one time range and one set of filters for the number, the chart and the table that belong together.
- Color a value only when the product defines what the state means, and say the state in words too.

## Compose a dashboard

- Lead with what changes the next action. Keep the top row to those few values.
- Separate health, workload, trend and inventory when they answer different questions.
- Sort exceptions by severity, age or a sort the user chose, and say which one is active.
- When data refreshes by itself, keep the selection, scroll position and time range, and let people pause it. Do not animate every change.

## Make charts readable

- Label axes, units and period in the chart or right beside it. A tooltip adds detail; it does not carry the only label.
- Start bars at zero. If a line chart does not start at zero, make the axis obvious.
- Sort categories by value or by a stable product order.
- Limit the series to what people can tell apart, and label lines directly when there are few. Never rely on hue alone: add a label, line style or shape.
- Keep one color meaning across screens and themes. Give shapes and lines 3:1 contrast against the background and against their neighbors when people must tell them apart.
- Show gaps as gaps. A missing sample is not zero and is not a straight line between its neighbors.
- For long histories, aggregate and say so. Keep outliers that matter.

## Tables

Align numbers to the end of the cell with `tabular-nums`, keep the unit in the header or the cell, and keep signs and decimals consistent. Keep the identifying column first. Put sorting on real buttons in the headers and expose the sort direction.

## Keyboard and assistive technology

- Put a one-sentence summary near the chart: the takeaway, the range and the main change.
- Offer the exact values as a table or a download when people need them.
- Give the chart a name. Make series toggles and range controls real buttons with a visible state.

## Test with awkward data

Try no samples, one sample, zero, a negative, a very large value, a missing interval, long names and many rows. Use the cases the product can really produce, and check that totals, labels and summary still agree.
