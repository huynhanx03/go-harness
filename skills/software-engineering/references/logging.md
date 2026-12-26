# Logging and traceability

An operator must be able to find a failed operation, see why it failed and repeat it. Reuse the project's logger, field names and telemetry. Pure helpers and successful internal calls need no log.

## What to log

- **Service:** startup, readiness, shutdown and failed cleanup, with component names. Never dump configuration values.
- **Unit of work:** one completion event per request or consumed message, with the route template or topic, method, status, duration and correlation ids. Include who called and what the call was about. Capture those identifying inputs before validation, so a rejected request can still be traced.
- **Long-running work:** acceptance, meaningful state changes and the final outcome.
- **Dependency failure:** dependency, operation, error, duration, retry decision, and the request id the dependency returned.
- **Background job:** job identity, attempt, outcome and elapsed time. Make retry, dead-letter and recovery decisions visible. Correlate detached work with the operation that started it.
- **Security decision:** use the project's audit mechanism when one is required: actor reference, action, target, outcome and time. Restrict access, and keep audit details out of user-facing text.

A completion event, an error diagnostic and an audit event answer different questions. One failure may produce all three.

## Who logs an error

Default: add context, return the error, and log it once where it is handled: the request boundary, the consumer, or the code that swallows it and continues. A log at every layer makes one failure look like several, and the lower layer cannot know whether the caller will recover.

- Code that swallows an error always logs it. No failure may be silent.
- If the repository logs at every error check, do the same in new code, and never delete such a log as a duplicate.

## What a failure log needs

- The error itself, a stable message, the operation and an error category.
- The ids needed to find and repeat the call: the entity id, the user or account id, the request id and trace_id.

Ids belong in logs and traces. The limit on high-cardinality values applies to metric labels.

~~~go
// In the HTTP handler: the error is handled here, so it is logged here.
if err := orders.Confirm(ctx, orderID); err != nil {
    logger.ErrorContext(ctx, "order confirmation failed",
        "operation", "confirm_order",
        "order_id", orderID,
        "request_id", requestID,
        "error", err,
    )
    writeError(w, err)
    return
}
~~~

A lower layer would only wrap and return the error. Passing ctx to slog does not add trace ids by itself; the handler or tracing integration must do it.

## Severity

Use the project's levels consistently. Choose by impact and expected action.

| Level | Use | Examples |
|---|---|---|
| Debug | Detail for investigation | Cache miss, each retry attempt, branch taken |
| Info | Normal lifecycle and significant success | Service ready, job completed, request completed |
| Warn | Something degraded and the operation continues | Retries exhausted with a fallback in use, queue pressure |
| Error | The operation failed or an invariant broke | Failed request or job, unexpected server error |
| Fatal | The process cannot continue, where supported | Unusable configuration at startup |

Validation failures, missing records and client cancellations are usually routine, so do not warn on each one. Only the process owner may emit a fatal event, after cleanup.

## Fields

- Use stable messages and typed key-value fields rather than values inside the message. Give durations a unit.
- Configure the logger once at startup, with structured output, and take timestamp, severity, service and environment from that configuration. In Go, use log/slog when the project has no logger.
- Propagate trace context across process boundaries and include trace_id and span_id. Validate an incoming request id before trusting it.
- In metric labels use route templates, dependency names and bounded outcome categories. Never use user ids, request ids, trace ids or full URLs there.
- Rate-limit or sample repetitive diagnostics. Never sample away failures or audit records.

## Sensitive data

- Never log passwords, tokens, API keys, cookies, authorization headers, session identifiers, private keys, connection strings or payment data. Prefer a user id to a name, phone number or address, and follow the project's privacy rules.
- Do not log whole bodies, query strings or full URLs. Pick the fields you need.
- If an error text can carry one of these, remove that part and keep the rest. Do not drop the error.
- Log chosen fields, never a whole object. A redacting method on a secret type does not cover every path: in Go, a type whose String and LogValue both redact is still printed raw by json.Marshal, by %#v, and by slog's JSON handler when it sits inside a struct.
- Redact before the log call, because a downstream filter leaves the secret in local output. Escape and truncate untrusted text. Hashing a secret does not make it safe to log.

## Verify

- Exercise a success, a rejection, a dependency timeout and a failed job. From the logs alone, find the entity, the reason and the related calls.
- Put a synthetic secret in headers, payloads and dependency errors, then assert that it appears at no enabled level.
- Check correlation across a real process boundary, with tracing disabled and with sampling. Check log volume under repeated failure.
