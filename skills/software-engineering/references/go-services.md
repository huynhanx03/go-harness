# Go services

## HTTP clients and servers

- Reuse configured http.Client and Transport values. Propagate the request context and set a time budget: a zero Client.Timeout means no limit.
- Non-2xx status codes do not cause Client.Do to return an error. Decide how status codes, malformed content, cancellation and timeout map to the caller's contract.
- Close response bodies and bound untrusted reads. Read at most the limit plus one byte when oversized bodies must be rejected.
- Set ReadHeaderTimeout on a server; without it and ReadTimeout, a slow client can hold a connection forever. Limit request bodies with http.MaxBytesReader, which returns an error at the limit, not io.LimitReader, which ends the input silently.
- Decode into an operation-specific input shape. Enforce the expected content type where the API requires it. Choose unknown-field policy with compatibility in mind. Distinguish missing fields from explicit null and zero when the operation needs all three. Validate syntax, domain rules and authorization at the appropriate boundaries.
- Map domain failures to stable response codes and safe messages. Keep internal diagnostics out of responses and log them as described in [Logging and traceability](logging.md). Forward only approved headers and redact credentials and sensitive payloads.
- Test malformed, oversized, missing, slow and valid requests with httptest or an existing transport seam.

## Retries and unknown outcomes

- Bound retry attempts and total time. Respect cancellation during backoff and recreate request bodies when necessary.
- A timeout after sending a write leaves its outcome uncertain. Replay a write only with safe semantics or idempotency the server enforces; an idempotency key alone guarantees nothing.
- Distinguish rejected, failed, canceled and unknown outcomes. Match retry, reconciliation or user-visible recovery to the known state.

## Startup and configuration

- Parse configuration once at the composition root. Distinguish absent, empty and invalid values where their meanings differ. Validate ranges and relationships before opening resources. Never print secrets when reporting configuration errors.
- Keep construction separate from starting workers or serving traffic. For construction order and cleanup on failure, follow [Go dependencies](go-dependencies.md).
- Prefer explicit startup from main over init side effects. Package initialization is suitable for local immutable data when it cannot fail or need external configuration. Keep tests able to construct the relevant component without starting the whole process.

## Shutdown

- Handle SIGTERM as well as interrupt. Container platforms send SIGTERM first and kill the process when the grace period ends (30 seconds by default in Kubernetes). Keep the whole drain shorter than that.
- For net/http, ListenAndServe returns as soon as Shutdown starts, so main must wait for Shutdown itself to return. Shutdown does not wait for hijacked connections such as WebSockets. [Go examples](go-examples.md) has a complete version.
- For gRPC, GracefulStop waits for pending calls with no time limit. Run it in a goroutine and call Stop when the drain budget ends.
- A failed bind or serve error must end the process, not leave it waiting for a signal.
- Order: stop taking requests and messages, wait for owned workers, then close pools and flush telemetry.

## Running in a container

- CPU: before Go 1.25, or when the go line in go.mod is below 1.25, GOMAXPROCS defaults to the node's core count and a small CPU limit causes throttling. Set it from the CPU limit. From 1.25 the default follows the limit, not the CPU request; remove a manual setting only after checking what it was for.
- Memory: when the container has a fixed memory limit and the Go process is its only large consumer, set GOMEMLIMIT (Go 1.19) 5 to 10 percent below it. The limit is soft and does not count memory allocated outside the Go runtime, such as by C libraries. Do not set it close to what the service normally needs: the process then spends its CPU in garbage collection instead of failing clearly.

## SQL and transactions

For index aware query shapes and repository parameter order, follow [Database queries](database-queries.md).

- sql.DB manages a pool. Open may validate configuration without establishing a connection. Use PingContext when startup requires a connectivity check. Set pool limits according to capacity and observe waiting.
- Use QueryContext and ExecContext with the caller's context. Close Rows, check Scan errors and check Rows.Err after iteration. Model SQL NULL explicitly when it differs from a zero value.
- A sql.Tx holds a connection. Use that transaction for every participating operation. Defer rollback after successful BeginTx, then check Commit. Calling the pool during a transaction may execute outside it or wait for a connection.
- Put the transaction around the business invariant. For stock reservation, test exact stock and insufficient stock against the real update and isolation semantics. A fake can prove policy while leaving database guarantees untested.
- A failed commit can leave the outcome uncertain. Reconcile through a stable operation identifier when necessary. External payment or message delivery does not roll back with SQL. An outbox can record publication intent atomically with the data, with delivery and deduplication handled separately.

## Service boundaries

- Keep data representation separate from decisions about allowed transitions. Place validation where the required facts are available. A simple transaction script can coordinate a use case without a separate class for every rule.
- Use a consumer-owned repository contract when it protects policy from storage details. Keep transport mapping where field visibility or independent schema evolution requires it.
