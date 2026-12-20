# Go services

### Network and service behavior

- Reuse configured HTTP clients and transports. Propagate request context and set time budgets. Close response bodies and bound untrusted reads. Decide how status codes, malformed content, cancellation and timeout map to the caller's contract.
- Bound retry attempts and total time. Respect cancellation during backoff and recreate request bodies when necessary. Replay writes only with a documented safety mechanism. Treat unknown write outcomes explicitly.
- Forward only approved headers and redact credentials and sensitive payloads. Preserve public response fields and status behavior. Use httptest or an existing transport seam to exercise failures, timeouts and oversized responses.
- Keep transactions within the resources they cover. Check commit errors. External side effects may require durable recovery. Verify database isolation and atomicity against the real adapter when the claim depends on them.

## Startup and configuration

- Parse configuration once at the composition root. Distinguish absent, empty and invalid values where their meanings differ. Validate ranges and relationships before opening resources. Never print secrets when reporting configuration errors.
- Construct dependencies in dependency order. Keep construction separate from starting workers or serving traffic. On failure, close already acquired resources in reverse order and preserve cleanup failures where relevant.
- Prefer explicit startup from main over init side effects. Package initialization is suitable for local immutable data when it cannot fail or need external configuration. Keep tests able to construct the relevant component without starting the whole process.
- Reuse clients and connection pools for the service lifetime. Document which owner closes them. Provide narrow dependencies to consumers that need substitution. Keep transaction-scoped handles within the transaction.

## HTTP decoding and error mapping

- Limit request bytes before decoding. Enforce the expected content type where the API requires it. Decode into an operation-specific input shape and reject trailing JSON values when the contract accepts exactly one document.
- Choose unknown-field policy with compatibility in mind. Distinguish missing fields from explicit null and zero when the operation needs all three. Validate syntax, domain rules and authorization at the appropriate boundaries.
- Map domain failures to stable response codes and safe messages. Keep internal diagnostics in the responsible logging boundary. Preserve cancellation and timeout distinctions. Test malformed, oversized, missing and valid requests.
- Reuse configured http.Client and Transport. Propagate request contexts and close response bodies. Non-2xx status codes do not automatically cause Client.Do to return an error. Decide status semantics explicitly.
- Limit response reads and detect overflow by reading at most the limit plus one byte when the contract requires rejecting oversized bodies. Bound total retry time and attempts, and respect cancellation during backoff.
- A timeout after sending a write leaves its outcome uncertain. A retry needs safe semantics or server-enforced idempotency. Recreate request bodies consistently. An idempotency key alone provides no guarantee without server-side enforcement.

## SQL and transactions

For index aware query shapes and repository parameter order, follow [Database queries](database-queries.md).

- sql.DB manages a pool. Open may validate configuration without establishing a connection. Use PingContext when startup requires a connectivity check. Set pool limits according to capacity and observe waiting.
- Use QueryContext and ExecContext with the caller's context. Close Rows, check Scan errors and check Rows.Err after iteration. Model SQL NULL explicitly when it differs from a zero value.
- A sql.Tx holds a connection. Use that transaction for every participating operation. Defer rollback after successful BeginTx, then check Commit. Calling the pool during a transaction may execute outside it or wait for a connection.
- Put the transaction around the business invariant. For stock reservation, test exact stock and insufficient stock against the real update and isolation semantics. A fake can prove policy while leaving database guarantees untested.
- A failed commit can leave the outcome uncertain. Reconcile through a stable operation identifier when necessary. External payment or message delivery does not roll back with SQL. An outbox can record publication intent atomically with the data, with delivery and deduplication handled separately.

## Service boundaries

- Keep data representation separate from decisions about allowed transitions. Place validation where the required facts are available. A simple transaction script can coordinate a use case without a separate class for every rule.
- Use a consumer-owned repository contract when it protects policy from storage details. Keep transport mapping where field visibility or independent schema evolution requires it. Preserve public defaults and error semantics.
- Distinguish rejected, failed, canceled and unknown outcomes. A timeout alone cannot establish whether a remote write happened. Match retry, reconciliation or user-visible recovery to the known state.
