# Architecture and external contracts

Use this guidance when a change crosses process, storage or ownership boundaries. Keep a small local change within its existing architecture.

## Boundaries

- Distinguish the import graph, runtime call graph and deployment graph. Dependency direction in one graph does not prove independence in the others.
- Group decisions that change together. Identify who owns the domain vocabulary and invariants. Different contexts can represent the same real-world entity differently.
- Put a capability contract near its consumer. Connect concrete adapters at startup. Verify the behavior of a replacement adapter, including errors, consistency and lifetime.
- Use layers when they protect independent policy or release boundaries. Avoid a service, repository and mapper for every noun. Trace a real change through the graph to see whether the boundaries help.
- Prefer a transaction script for a straightforward use case. Introduce a richer domain model when transitions and invariants need a consistent owner.

## APIs

- Define operations around the caller's task. Preserve status, field presence, error shape and authorization behavior. Treat wire schemas as contracts with existing consumers.
- Validate syntax, domain constraints and permissions at the points where the necessary facts are available. Bound request size, page size and expensive operations.
- Use stable ordering and clear pagination semantics. For concurrent updates, use version checks or conditional requests when lost updates are unacceptable.
- Distinguish authentication from authorization and enforce tenant isolation on the resource access path. Avoid forwarding credentials or private fields to unrelated services.
- Evolve APIs with compatibility tests and a migration path. Check old clients, omitted fields and enum additions. Document deprecation and rollback conditions.

## Distributed effects

- A successful transport exchange does not by itself establish business completion. A deadline can leave the outcome unknown. Trace the durable state after each failure point.
- A local transaction covers participating operations. An outbox can commit publication intent with local data. A relay can publish twice after a crash. Use a stable event identity and a consumer inbox or idempotent effect when duplicates matter.
- Commit an inbox record and its local effect together. Acknowledge delivery after the required durable work. Check concurrent delivery through a uniqueness constraint. External effects require their own idempotency or reconciliation contract.
- For long-running workflows, preserve durable state and version history. Replayed workflow code must remain compatible with recorded decisions. Keep external side effects in the platform's activity boundary and design for repeated attempts.
- Use ordering guarantees only within their documented scope. Wall clocks can differ and do not establish causality. A stale lease holder may resume after a pause. Use fencing or a storage-enforced version when stale writes would violate an invariant.

## Capacity and recovery

- Measure arrival rate, service time, work in flight and tail latency at the same boundary. Queues absorb bursts and can amplify latency under saturation. Bound queues and define rejection or backpressure.
- A cache is a copy with a freshness contract. Include all result-changing inputs in the key. Consider concurrent stale fills after invalidation, negative caching and stampedes. Select TTL, version checks or refresh coordination according to the tolerated staleness.
- Apply timeouts, retry budgets and bulkheads to slow dependencies. A circuit breaker changes failure behavior and needs a recovery policy. Avoid fallback data that falsely appears current or complete.
- Roll out compatibility changes in an order that allows old and new versions to coexist. Identify rollback limits for persisted data and external side effects. Test recovery from partial deployment.
- Choose data structures by required operations, input size and memory budget. Check worst-case behavior for untrusted input. Measure real workloads before changing algorithms or introducing a cache.
