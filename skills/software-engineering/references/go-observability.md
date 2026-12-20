# Go observability in production

Use this guidance when adding instrumentation or diagnosing a service. Follow the existing telemetry stack and its ownership and privacy rules. Read [Logging and traceability](logging.md) for event content and redaction.

## Choose the signal

- Use logs for discrete events and diagnostic context, metrics for aggregate rates and distributions, and traces for relationships across operations. Use profiles to locate resource consumption when investigating performance.
- Measure request or job count, failures and duration at a meaningful boundary. Use a counter for cumulative events and a histogram for latency distributions. Use gauges for current values such as queue depth. Define units and keep label values bounded.
- Avoid IDs, raw paths and error messages as metric labels. Use route templates and stable outcome categories. For Prometheus, aggregate histogram buckets before calculating a percentile across instances.
- Define alerts from a service objective and sustained impact. Check the query against real traffic, including low traffic and missing data. Document the owner and response procedure. Choose thresholds with the service team.

## Trace boundaries

- Propagate the active context into HTTP, database and messaging clients. Use existing instrumentation where available. Add spans for meaningful operations when automatic instrumentation leaves a diagnostic gap.
- End spans on every path. Record errors and set failure status according to the operation's outcome and the tracing library's semantics. Avoid recording sensitive error text or payloads.
- Inject and extract trace context using the configured propagator at process boundaries. Correlate logs with the active span. Verify behavior across an actual boundary and when sampling drops a trace.
- Estimate volume before adding spans or attributes. Follow the deployment's sampling and retention policy. Avoid duplicate spans from overlapping middleware and client instrumentation.

## Diagnose resource use

- Choose CPU profiles for active computation, allocation profiles for allocation churn, heap profiles for retained memory, and mutex or block profiles for contention and waiting. Use execution traces for scheduling and latency timelines.
- Restrict profiling endpoints to authorized operators. Avoid exposing pprof on the public application router. Account for collection overhead and sensitive profile contents. Use targeted collection when investigating a symptom.
- Compare equivalent workloads and toolchains. Record the observed metric and remaining uncertainty before claiming an improvement.
