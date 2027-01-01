# Architecture and external contracts

Use this when a change crosses a process, storage or ownership boundary. Keep a small local change inside the existing architecture.

## Boundaries

- Distinguish the import graph, the runtime call graph and the deployment graph. Independence in one does not prove it in the others.
- Group decisions that change together. Identify who owns the domain vocabulary and invariants. Two contexts may represent the same real-world entity differently.
- Put a capability contract near its consumer and connect concrete adapters at startup. When replacing an adapter, verify errors, consistency and lifetime, not only the types.
- Use layers where they protect independent policy or release boundaries. Trace one real change through the graph to see whether a proposed boundary helps.
- Prefer a transaction script for a straightforward use case. Introduce a richer domain model when transitions and invariants need one consistent owner.

## APIs

- Define operations around the caller's task. Treat status, field presence, error shape, defaults and authorization behavior as contract.
- Validate syntax, domain constraints and permissions where the needed facts are available. Bound request size, response size and expensive operations.
- Page a list operation from its first version; added later, paging breaks callers that expect every row. Use a stable order, an opaque cursor and a documented maximum. Lower an oversized page size to the maximum instead of failing. Signal the end with an empty cursor, not with a short page.
- Use version checks or conditional requests when a lost update is unacceptable.
- Let the error tell the caller what to do: repeat this call, restart the whole read-decide-write, or stop until the state changes. In gRPC these are UNAVAILABLE, ABORTED and FAILED_PRECONDITION.
- Separate authentication from authorization, and enforce tenant isolation on the path to the resource. Do not forward credentials or private fields to unrelated services.

## Evolving a contract

- Assume old and new versions run together, during a rollout and after a rollback. Change readers first and writers second, in two releases: every reader must accept the new field, enum value, event or cache format before anything produces it. Test with both versions running.
- JSON parsers can be stricter than binary ones. Strict or generated JSON decoding may reject an unknown field or enum name that binary protobuf would accept.
- A changed default, a removed field and a renamed JSON field break clients even when the code compiles. Check old clients and omitted fields. Document deprecation and what cannot be rolled back: persisted data and external effects.

## Distributed effects

- A successful response does not prove business completion, and a deadline can expire after the work was done. Trace the durable state after each failure point.
- An outbox commits the intent to publish together with local data. Its relay can still publish twice after a crash, so give each event a stable identity.
- A consumer records the event id under a uniqueness constraint in the same transaction as its effect, and acknowledges after that commit. An external effect needs its own idempotency or reconciliation.
- An idempotency key is a server-side contract. Commit the key and the effect in one transaction. Store the request parameters and reject the same key with different ones. For a repeat, return the original result, not "already exists". Document how long a key is honored.
- In a workflow engine that replays history, workflow code must stay compatible with recorded decisions. Version changes to it, keep side effects in activities, and design activities for repeated attempts.
- Rely on ordering only within its documented scope. Wall clocks differ between machines and do not prove causality. A paused lease holder can resume after its lease expired; use a fencing token or a storage-enforced version when a stale write would break an invariant.

## Timeouts, retries and capacity

- Set a deadline on every remote call. Some clients, gRPC included, wait forever by default. Pass the remaining time on to the next call. Give a slow dependency its own concurrency limit, so that it cannot use up the whole service.
- Retry only what is safe to repeat, and retry at one layer. Before adding a retry, list the ones already there: client library, RPC policy, workflow activity, queue redelivery, the caller. Prefer the layer that knows whether the call is safe to repeat. Layers multiply: three tries at each of five layers is 243 calls.
- Space retries with exponential backoff and random jitter, and cap attempts and total time. Check that jitter is really on; some libraries default to none. Limit retries as a share of traffic so that an outage does not multiply load.
- A circuit breaker adds a second mode that is hard to test and needs a recovery policy. Do not add a fallback whose data looks current or complete when it is not.
- Bound every queue and define rejection or backpressure. A queue absorbs a burst but only adds latency under sustained overload. Measure arrival rate, service time, work in flight and tail latency at the same boundary.
- A cache is a copy with a freshness contract. Put every input that changes the result into the key. Consider stale fills racing with invalidation, negative caching and stampedes. Choose TTL, version checks or refresh coordination by the staleness you can accept.
- Choose data structures by operations, input size and memory budget, and check the worst case for untrusted input. Measure before adding a cache or changing an algorithm.
