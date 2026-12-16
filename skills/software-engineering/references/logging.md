# Logging and traceability

Make operationally meaningful actions observable. Every deployed service, background worker and externally triggered operation needs a way to identify its start or receipt, outcome and consequential failures. Reuse the project's logging and telemetry facilities. Pure helpers and routine successful internal calls generally need no separate log.

## Coverage

- Record service startup, readiness transitions, shutdown and failed cleanup. Include safe configuration status and component names. Never dump configuration values.
- Record request completion at the transport boundary with a route template, method, status, duration and correlation identifiers. Record unexpected failures once at the responsible boundary. For long-running work, record acceptance, meaningful state transitions and the terminal outcome.
- Record dependency failures with the dependency name, operation, safe error category, duration and retry decision. Record retries or exhaustion when useful for diagnosis. Keep individual successful attempts at debug level or in metrics.
- Record background job identity when permitted, attempt, outcome and elapsed time. Make retry, dead-letter and recovery decisions visible. Give detached work its own lifetime and correlate it with the initiating operation.
- Record security-relevant decisions through the approved audit mechanism when required. Include safe actor references, action, target category, outcome and time. Restrict access and retention. Never expose private audit details in user-facing logs.
- Distinguish a completion/access event from an error diagnostic and a required audit event. Each answers a different question. Avoid emitting the same exception at every layer.

## Severity

Use the project's established levels consistently. Select severity by impact and expected action.

| Level | Use | Examples |
|---|---|---|
| Debug | Detailed diagnostic information for investigation | Cache miss, retry scheduling, branch selection with safe fields |
| Info | Normal lifecycle and significant successful operations | Service ready, job completed, request completion where access logging is enabled |
| Warn | Recoverable degradation or unusual conditions requiring attention | Dependency retry after transient failure, queue pressure, fallback in use |
| Error | An operation failed or an invariant broke | Exhausted retries, failed job, unexpected server error |
| Fatal or panic | Process cannot safely continue, where supported | Unrecoverable startup failure at the process boundary |

Expected validation failures, missing records and client cancellations are often routine outcomes. Follow the service's severity policy. Avoid warning on every expected rejection. Emit a fatal event only at the process owner and preserve cleanup requirements. Go's slog has Debug, Info, Warn and Error levels. Return errors from lower layers.

## Structured fields

- Use stable event messages and typed key-value fields. Keep field names consistent across services. Prefer the existing schema and naming convention.
- Include timestamp, severity, service and environment from logger configuration where available. Include operation, outcome, duration with units, and safe error category when relevant.
- Propagate trace and span context across process boundaries. Include trace_id and span_id from the active tracing integration and a validated request_id where appropriate. A request ID can correlate logs without a distributed trace. Do not trust arbitrary incoming values or put them into metrics labels.
- Use route templates, dependency names and bounded outcome categories for metrics. Avoid user IDs, request IDs, full URLs and trace IDs as metric dimensions. High-cardinality fields can be appropriate in restricted logs or traces only when justified by policy.
- Prefer one event with fields over interpolating dynamic values into the message. Keep messages stable for searching and alerting. Use sampling or rate limiting for repetitive diagnostics while preserving important failures and required audit records.

## Sensitive data

- Use an allowlist of fields. Exclude passwords, tokens, API keys, cookies, authorization headers, session identifiers, private keys, connection strings and raw credentials.
- Avoid raw request and response bodies, query strings, full URLs, SQL parameters and exception strings that may contain secrets. Log safe categories and approved identifiers. Handle personal data under the project's retention and access rules.
- Redact before the log call. A downstream filter alone can leave secrets in local output or telemetry. Do not assume hashing a secret makes it safe. Sanitize untrusted text to prevent log injection and excessive record size.
- Never use a real secret in examples or tests. Verify redaction with synthetic sentinel values, including errors returned by dependencies. Test success, failure and debug paths.

## Go implementation

Use the existing logger, or log/slog on supported Go versions when no project logger exists. Configure the handler and minimum level at startup. Choose structured output for machine ingestion. Inject the logger into owners that need it, or use the project's established context integration.

~~~go
// At the request boundary, after the operation completes.
logger.LogAttrs(ctx, slog.LevelInfo, "request completed",
    slog.String("route", routeTemplate),
    slog.String("method", method),
    slog.Int("status", status),
    slog.Int64("duration_ms", elapsed.Milliseconds()),
    slog.String("request_id", requestID),
)
~~~

This fragment assumes the fields have been validated and approved for logging. Add trace identifiers through the configured handler or tracing integration when available. Passing a context to slog does not automatically add trace IDs.

~~~go
// At the boundary that owns the failed operation.
logger.ErrorContext(ctx, "order confirmation failed",
    "operation", "confirm_order",
    "error_code", safeErrorCode,
    "request_id", requestID,
)
~~~

Return the underlying error according to the caller contract. Do not log raw err when it can contain credentials, SQL values or private data. Use a safe classification and restricted diagnostic mechanisms when more detail is required.

## Verification

- Exercise a successful request, a rejected request, a dependency timeout and a failed background job. Confirm the expected events, levels and correlation fields.
- Check that a single failure has one terminal diagnostic, with any access and audit events serving distinct purposes.
- Capture structured output with synthetic secrets in headers, payloads and dependency errors. Assert the secrets are absent at every enabled level.
- Confirm trace propagation across a real boundary when available. Verify behavior with tracing disabled and with sampling. Check log volume under repeated failure.
- Keep metrics for aggregate rates and latency, traces for operation relationships and logs for discrete events. Check alerting, retention and access controls with the owning service policy.
