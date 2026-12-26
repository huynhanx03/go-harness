# Telemetry queries

Contents: [Trust a result](#trust-a-result) · [Metrics](#metrics) · [Thanos](#thanos) · [Logs](#logs) · [Traces](#traces)

## Trust a result

Keep these with every result you may cite: query, window, step, limit, and rows shown out of rows found. A cut result can prove that something exists. It cannot prove "none", "all" or a total.

**Signs that a result is incomplete**

| Source | Look for |
| --- | --- |
| Prometheus, Thanos | `warnings` in the response body, even with status 200. A dashboard may hide them. |
| Loki | as many lines as the limit (100 unless you set it); the newest lines come first |
| Jaeger | as many traces as the limit; `errors` in the response; a warning on the trace that spans were cut |
| Any source | the newest few minutes: ingestion lags, so a drop at the right edge is not yet a finding |

**Time units differ.** A wrong unit gives an empty window, not an error.

| API | Unit |
| --- | --- |
| Prometheus, Thanos | Unix seconds or RFC 3339 |
| Loki | Unix nanoseconds or RFC 3339 |
| Jaeger `/api/traces` | Unix microseconds |
| Jaeger `/api/v3/...` | RFC 3339 |
| Jaeger `/api/dependencies` | Unix milliseconds |

## Metrics

**Start from the alert.** The condition began before the alert fired: onset is roughly the start time, minus the rule's `for`, minus part of the rate window. Look at least 15 minutes before that.

**No series, 0 and NaN are different answers.**

- No 5xx has ever been counted: the error ratio is empty, not 0.
- No traffic at all: the ratio is NaN.
- The target is gone: `up{job="x"} == 0` is empty. Use `absent(up{job="x"})`.
- Before calling a metric empty, check that the metric and each label value exist in that window.

**Aggregate both sides before dividing.** Without `sum`, each error series is divided by itself and the ratio is always 1. This form also returns 0 for services with traffic but no errors:

```promql
(sum by (service) (rate(req_total{status=~"5.."}[5m]))
  or 0 * sum by (service) (rate(req_total[5m])))
/ (sum by (service) (rate(req_total[5m])) > 0)
```

**Percentiles.** Use `histogram_quantile(0.99, sum by (le) (rate(x_bucket[5m])))`.

- If `le` is dropped, the result is empty.
- If the result equals the highest finite bucket, the histogram is saturated and the real value is higher. Report "above N".
- Never average percentiles across instances.

**Windows.** Make the rate window at least four scrape intervals long. In a range query, also make it at least as long as the step; otherwise the time between points is never read. With a step of 1h, `rate(x[5m])` misses a 10-minute burst. Use a shorter step, or `max_over_time(rate(x[5m])[1h:1m])`.

**Counters.**

- Apply `rate` first, then `sum`. The reverse turns one restart into a huge spike.
- `increase` is an estimate and returns fractions.
- A series that appears with its first error shows an increase of 0. For rare errors read the raw value, or the logs.

**Rankings.** Find the top series with an instant `topk`, then plot those names. `topk` in a range query changes its members at every step.

## Thanos

- **Partial data.** By default, a store that is down makes results lower or empty and adds a warning, not an error. Before claiming "none" or a total, repeat the query with `partial_response=false`.
- **Doubled sums.** If the replica label is visible in results, deduplication is not applied to it. Pass that label as `replicaLabels[]`.
- **Old data looks missing.** By default only raw samples are read. Once raw retention has passed, every window is empty. Set `max_source_resolution` to `5m` or `1h`, and use rate windows several times longer than that resolution.
- **Old spikes look flat.** A downsampled gauge is plotted as its average. Use `max_over_time` to find peaks.

## Logs

1. Narrow by time, then by indexed labels, then by text. Parse fields last.
2. Prove that a field exists before filtering on it. Many stores answer a misspelled field with an empty value, not an error.
3. "No errors in the logs" needs three facts: the workload ran in that window, its logs arrived, and neither level nor sampling removed them. A search for an ordinary line from the same workload shows the first two.
4. Count by error text first, then read a few examples of each. The most frequent error is often a consequence; the first new one is closer to the cause.
5. Follow one failing request through every service by its trace or request id. One complete path is better evidence than many matching lines.

## Traces

**Read the Jaeger version first.** Version 2.21 removed `/api/traces` (search), `/api/services` and `/api/operations`; `/api/traces/{id}` stayed. On newer versions use `/api/v3/traces`, `/api/v3/services` and `/api/v3/operations`. A dashboard plugin may still call the old paths: search then fails while opening a trace by id works.

**Search.**

- The result is a limited set, not the slowest traces. To find slow ones, filter by minimum duration or an error tag and narrow the window.
- Minimum duration matches one span, not the whole trace.
- Always send a limit, and report it.

**What a missing trace means.** It may have been sampled out, dropped under load, expired, or never linked because context was not passed on. It does not prove that the request did not happen. Sampling decided at the start of a request does not favor failed ones. For the same reason, never compute rates from sampled traces; use metrics.

**Reading a trace.**

- Compare a slow trace with a normal one for the same operation before naming a span.
- Time in a parent that no child covers is missing instrumentation or local work, not proof of either.
- A trace that ends at a service boundary usually means lost context. Continue there with logs.
