# Backend testing

Read this guide for API, service, data, authorization, asynchronous processing, or external-service behavior. Inspect the actual framework, schema, migrations, dependencies, test containers, and CI lanes before choosing tools or fixtures.

For security-specific case design, read [Security and boundaries](security-and-boundaries.md). For cross-service contracts, message delivery, workflow history, or recovery across commit and acknowledgement boundaries, read [Distributed and asynchronous testing](distributed-and-async.md).

## Trace a request through its owner

Follow the relevant path from protocol entrypoint through authentication, authorization, validation, business rule, transaction/data boundary, asynchronous effects, and response. Test each promise at the highest layer that owns it. Add a lower-level test only when important logic is difficult to reach at that layer.

An HTTP response test does not automatically establish a business invariant. A service fake does not establish database constraints. A repository mock does not establish SQL, transaction isolation, or actual rollback. State which boundary a test includes and which claims it cannot support.

## API behavior and contracts

For each changed endpoint or consumer contract, derive relevant cases from its documented and implemented behavior:

- Valid request and response with required headers, schema, and significant effects.
- Missing, malformed, unsupported, and boundary input; distinguish absent from empty, zero, and null when the contract does.
- Authentication absent, invalid, expired, or revoked; authorization denied by role, owner, resource, or tenant.
- Not found, conflict, validation rejection, rate limit, dependency failure, and server failure when the endpoint promises distinct outcomes.
- Repeated request, idempotency key reuse, retry after timeout, and incompatible client version when relevant.
- Error response preserves the required context and does not perform forbidden writes or side effects.

Use the repository's actual route and contract definitions. Do not invent status codes, payload fields, or error behavior to fill a test matrix. Assert the public response and the consequential effect. Compare exact human-readable error messages only when they are a stable contract.

When exercising an HTTP client, distinguish a transport failure from an HTTP response: many clients return no transport error for a valid `4xx` or `5xx` response. Check the status, contract-relevant headers and response fields, and whether the operation caused the intended durable effect. A handler returning the expected status is insufficient when it could still call the wrong use case or create the wrong record. For malformed or unauthorized requests, also verify that protected behavior and side effects did not occur.

For provider/consumer compatibility, test both sides against a shared contract or schema where available. Contract tests establish agreement on the boundary, not the entire business flow; keep business rule tests at the rule-owning service and a small number of E2E checks for critical journeys.

For gRPC or another RPC protocol, choose the test boundary from the promise. A direct adapter call can cover mapping; a generated client against an in-process server can cover registration, serialization, interceptors, metadata, and status mapping. In-process transports do not prove TCP, TLS, DNS, load-balancer, or proxy behavior. Use a real transport or deployment-shaped test only when one of those properties is the risk. Assert status codes and structured details when callers depend on them; assert exact status text only when it is contractual.

## Authentication, authorization, and tenant isolation

Treat identity and tenant boundaries as explicit test dimensions for protected operations. Include allowed and denied cases for the actors who can reach a materially different result. For multi-tenant data, create at least two distinct tenants and verify list, read, update, delete, search, export, and background access do not cross the boundary when those operations exist.

For a reported leak or bypass:

1. Reproduce the exact sequence with distinct principals and resources.
2. Assert both the denied response and absence of disclosure or mutation.
3. Include lifecycle edges such as deletion, revocation, expiry, cache invalidation, or rapid reload when they contributed to the report.
4. Verify persisted state and subsequent reads at the boundary that owns isolation.

Do not treat a hidden frontend control or a mocked authorization result as proof that the backend enforces access.

## Database, persistence, and transactions

Use the real supported database and actual migrations when the claim involves SQL, schema, constraints, triggers, transactions, locks, isolation, or database-specific behavior. Isolate test data with a dedicated database/schema/container or uniquely owned records. Avoid shared tables with global truncation that can delete another test's data.

For each transaction promise, identify the durable invariants before writing tests. Example: a transfer either records a debit, credit, and audit event together, or leaves all three unchanged. Inject a failure after each meaningful mutation point and during commit where the system can observe such failures. Use existing test seams, database facilities, or controlled dependencies; do not add production-only switches just to force a test failure. If no credible injection path exists, report the evidence gap rather than treating a mocked rollback call as proof. Read the persisted result through a fresh query/connection.

Distinguish outcomes precisely:

- **Confirmed rejection before commit:** no durable state or forbidden side effect.
- **Confirmed rollback:** the database reports rollback and persisted state confirms no partial change.
- **Unknown commit outcome:** the caller lost the response and cannot infer whether commit occurred; verify reconciliation or idempotent replay.
- **Partial success across systems:** define which system is authoritative, how compensation or an outbox is handled, and what users observe.

If the database or service is unavailable, run independent tests and identify transaction/persistence claims as blocked. A fake database or substitute engine does not fill that evidence gap.

## External services and test doubles

Prefer the real local dependency when it is practical and necessary to verify the contract. Use a stub or fake to control a boundary response, inject a named failure, or make a test deterministic. Keep the real service's business logic and validation in the test path.

For each double, state:

- Which external behavior it replaces.
- Which success, denial, timeout, malformed response, or unavailable case it can return.
- What the test proves about the system under test.
- What remains unverified about the real dependency.

Test important adapter mapping against the real library or a provider contract. Do not build a complex fake that silently duplicates production logic or assert that internal collaborators were called in a particular order unless that interaction is itself contractual.

If several implementations must obey the same port contract, reuse a small contract suite against the fake and the real adapter where the real dependency is practical. A fake-only green result proves only that the fake and test agree. If the real implementation needs credentials, a network, or a slower service, keep its check in an explicit lane and report when that lane did not run.

## Idempotency, retries, and asynchronous work

For idempotency, test the durable result, not just the response code:

- First request creates one result.
- Same key and same payload returns the defined prior result without duplicating effects.
- Same key with a different payload follows the documented conflict or replay rule.
- Concurrent duplicates produce only the allowed number of durable results.
- A retry after a lost response or unknown commit outcome recovers safely.

For jobs, queues, events, webhooks, and outboxes, consider duplicate delivery, ordering, delayed delivery, poison messages, retry exhaustion, cancellation, partial processing, and replay only when those conditions can change the contract. Assert acknowledgement, durable state, emitted follow-up events, and recovery behavior at the appropriate boundary. Do not claim “exactly once” from a single successful run.

When a transaction writes business state and an outbox record together, verify that both commit or neither does. Then test the dispatcher and consumer's documented retry/deduplication behavior separately. At-least-once delivery can legitimately repeat; require idempotent effects and stable event identity where promised rather than inferring exactly-once delivery.

## Concurrency, time, and consistency

Use explicit synchronization and controlled schedules to expose races. Coordinate goroutines, workers, or requests with barriers, channels, latches, or repository-supported fake time. Use bounded timeouts only as hang guards. Avoid hard-coded sleeps.

Test concurrent database operations with the production engine and enough independent connections to create the intended contention. A Go race detector finds executed memory races; it does not prove a serializable transaction, deduplication, or every interleaving.

For consistency rules, assert the complete relevant invariant: related rows, counters, balances, status, indexes, or emitted records agree after each outcome. Check immediate and subsequent reads when visibility or eventual consistency is part of the contract.

## Review backend test readability

- Name the business operation and outcome, not the repository method under test.
- Make role, tenant, input, and initial state visible.
- Keep one meaningful rule or failure path per test; group only cases with the same setup and oracle.
- Assert durable and externally visible state, including important no-change outcomes.
- Use helpers for repeatable fixture setup, not hidden business rules or expected-value calculations.
- Include enough failure context to distinguish request, actor, resource, and persisted result without printing secrets.
- Keep destructive operations isolated and scoped to test-owned data.
