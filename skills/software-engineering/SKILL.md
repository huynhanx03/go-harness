---
name: software-engineering
description: Use when designing, implementing, simplifying, refactoring, or reviewing application or library code in any language, including idiomatic Go and Go production behavior.
---

# Software Engineering

Deliver code that preserves the intended contract, fits the owning module and supported runtime, and can be verified at the relevant boundary. All guidance is included in this package.

## Shared workflow

1. Identify the requested mode and scope. Inspect repository instructions, owning code, callers, tests, manifests and supported runtimes. A review or plan leaves files unchanged.
2. Trace inputs, outputs, side effects and consequential failures. Identify compatibility, trust boundaries and ownership. State assumptions that could change correctness.
3. Start with a cohesive implementation. Introduce boundaries for actual policies, lifetimes or independent change. Preserve public contracts and avoid speculative abstractions.
4. Use the language's own type, error and resource conventions. Bound external work and protect sensitive data. Apply only guidance relevant to the change.
5. Before handing back code, use [Implementation quality](references/delivery-quality.md) to review the actual diff, run relevant checks and fix in-scope findings. Report evidence and remaining gaps.

## Included guidance

- For writing functions, control flow, data and error handling, use [Coding practices](references/coding-practices.md).

- For changes across services, storage, APIs or deployment boundaries, read [Architecture](references/architecture.md).
- For design, simplification and review in any language, read [Shared engineering](references/shared-engineering.md). It covers cohesion, abstractions, architecture, failure handling and common generated-code mistakes.
- For a review of abstractions, layers, error handling or AI-generated complexity, use [Review patterns](references/review-patterns.md) to test costs and exceptions.
- For services, workers and external operations, apply [Logging and traceability](references/logging.md) to cover lifecycle, outcomes, failures and sensitive data.
- For writing or reviewing comments, doc comments, TODOs and workarounds, use [Clean code comments](references/comments.md).
- For declaration order, struct and DTO placement, constants or file layout, use [File organization](references/file-organization.md).
- For naming files, packages, functions or methods, read [Naming](references/naming.md).
- For affected Go code, read [Go design](references/go-design.md) for version gates, packages, types, APIs, errors and context.
- For implementing Go functions, slices, maps, pointers and resource handling, use [Go coding](references/go-coding.md).
- For Go resource ownership, workers, shared state or shutdown, read [Go concurrency and lifetime](references/go-concurrency.md).
- For database queries and repository methods, use [Database queries](references/database-queries.md) for index design, parameter order and caller contracts.
- For Go HTTP, SQL, startup or external effects, read [Go services](references/go-services.md).
- For Go dependency wiring, module changes or caches, read [Go dependencies](references/go-dependencies.md).
- For Go collection ownership, aliasing or serialization, read [Go data ownership](references/go-data-ownership.md).
- For Go RPC, GraphQL or CLI integrations, read [Go integration boundaries](references/go-integrations.md).
- For Go changes involving untrusted input, credentials or protected resources, read [Go security](references/go-security.md).
- For Go symbol navigation, renames or changes with many callers, use [Go semantic navigation](references/go-navigation.md).
- For Go metrics, tracing, alerts or profiling in production, use [Go observability](references/go-observability.md).
- For Go tests, performance or analysis, read [Go verification](references/go-verification.md).
- For concrete Go transformations, read [Go examples](references/go-examples.md).

Apply the shared decisions first. Go guidance applies only to affected Go code. For mixed projects check the shared contract on each side. Use the included guidance directly. Stop when the requested outcome and its relevant risks are covered.
