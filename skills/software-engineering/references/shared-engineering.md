# Shared engineering

Design, failure and refactoring rules for any language. For function-level style, use [Coding practices](coding-practices.md). For calls between services, use [Architecture](architecture.md).

## Design for the next reader

- Keep related decisions together. Extract a function when its name explains a policy, hides a hard detail or gives a resource its own lifetime. Inline a private helper that only forwards. Trace ordering and cleanup from entry to completion before splitting.
- Share knowledge that must change together. Two identical expressions can belong to two policies; wait for evidence of shared evolution before merging them.
- Add an interface, factory, option or injected dependency only for real substitution, an invariant, a lifecycle or public compatibility. Until then use a concrete type and direct construction. Add a third-party dependency only for a capability worth its upkeep.
- Group code by responsibility and reason to change. Split files before packages. Translate between shapes only where meaning, trust or release cycle differs.
- Use composition to express ownership. Check inheritance or embedding for behavior it makes public by accident. A substitute must keep the guarantees callers rely on: errors, ownership and ordering, not only the type.
- Use the language's own mechanisms for types, errors and lifetimes: context managers in Python, RAII in C++, Result and ownership in Rust, discriminated unions in TypeScript. Check each side of a mixed-language contract on its own.

## Failures and resources

- Validate untrusted input and configuration at entry. Recheck only when a public zero value is supported or when state can change in between, and then inside the operation that commits the change. A defensive branch must not turn an invalid state into apparent success.
- Keep the cause of a failure and add the context the reader needs. Keep secrets and private details out of messages that leave the service. [Logging](logging.md) says who logs it.
- Name who acquires, borrows, transfers and releases each resource. Release on every exit, unwind a partial startup in reverse order, and report a finalization or commit error that changes the outcome.
- Define cancellation, deadline, partial completion and recovery for external work. After a partial success, state which effects already happened. Cleanup still needs an owner when the caller stops waiting.
- Start sequentially. Add concurrency for a real latency, throughput or streaming need, then bound active work and queues and define overload, cancellation and completion. Shutdown stops intake, drains, then releases dependencies.
- Measure before optimizing, on representative input, and keep semantics when changing allocation, caching or pooling. A resource bound that the contract needs does not wait for measurement.

## Signs of overengineering

A pattern becomes a finding only when it has a concrete cost. Question it when you are about to add it, or when the review covers it; do not tear down an existing boundary in passing.

| Signal | Simpler choice | Keep it when |
|---|---|---|
| An interface with one implementation and no consumer that substitutes it | Return the concrete type | A published plugin contract, or a consumer needs a small fake |
| A new layer or service that only forwards calls | Call the owner directly | It holds a transaction, authorization or coordination, or the repository uses that layer everywhere |
| Twin DTOs with a mapper, drifting apart | Reuse one safe shape | A public allowlist, field presence or a separate release cycle |
| A constructor, factory, builder or option set that only copies fields | A literal or plain arguments | It validates invariants, acquires a resource, or a public API must evolve |
| Getters and setters on plain data | Plain fields | Access is synchronized, or the method enforces a domain transition |
| Many single-use helpers that hide the order of a transaction | One function that shows the sequence | A helper names a policy or owns a lifetime |
| A shared helper with mode flags | Separate functions | One rule truly owns every caller |
| Generics or reflection for one typed conversion | The concrete code | The same algorithm repeats across types |
| Retries, goroutines, caches or pools without a stated need | The direct call | A contract or a measurement asks for it |
| Configuration nobody asked for | A local default | An operator must change it, and each setting is validated |

## Refactoring and generated code

- Capture behavior first. Preserve side-effect order, public defaults and failure behavior. Change one coherent part, then verify. For Go, follow [Go refactoring](go-refactoring.md).
- Keep a refactor apart from a behavior change, so that each can be reviewed and reverted alone. A small local cleanup can travel with the change.
- Remove only the dead code this change created, unless cleanup was requested.
- In generated code, look for invented requirements, unrelated formatting, speculative options and hidden failure paths. A generated test can repeat the same misunderstanding as the code, so take expected results from the requirement.
