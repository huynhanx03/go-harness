---
name: software-engineering
description: Writes, changes, refactors and simplifies application or library code in any language, with detailed Go guidance. Use when the user asks to implement, change, design, clean up, simplify, rename or move code, asks how code should be named, structured or commented, or pastes code to improve, even when the edit looks obvious. Also covers logging, database queries, API and service boundaries, and tools that AI agents call. When the cause of a failure is unknown, start with root-cause-debugging; to review a diff or prove that a change works, use verify-work; for test design, use testing.
---

# Software Engineering

**Repository instructions and established conventions win over every default in this skill.** When they differ, follow the repository and say so. Never remove something a repository rule requires, such as a log line, a layer or a comment, because a default here advises against it.

## Workflow

1. Fix the mode and the scope: implement, design, review or explain. A review or a plan changes no files. Read the repository instructions, the owning code, its real callers, tests, manifests and supported versions.
2. Trace inputs, outputs, side effects and the failures that matter. Note compatibility, trust boundaries and who owns each resource.
3. Settle unknowns from local evidence. Ask only about a choice that changes safety, compatibility or scope. If nobody can answer, take the safest reversible reading, state it as an assumption and continue. Stop only before a step that is destructive or outside the request.
4. Make the smallest cohesive change that solves the problem. Add a boundary only for a real policy, lifetime or independent change, and preserve public contracts.
5. Before handing back code, check the real diff with [Implementation quality](references/delivery-quality.md). Report the evidence and the gaps.

## References

Open only what the change touches. For mixed projects, check the shared contract on each side.

| The change involves | Read |
|---|---|
| Functions, control flow, data shapes | [Coding practices](references/coding-practices.md) |
| Design, abstractions, failures, refactoring, or judging needless complexity | [Shared engineering](references/shared-engineering.md) |
| Services, public APIs, events, retries, idempotency, caches or rollout order | [Architecture](references/architecture.md) |
| Names of files, packages, functions, variables or fields | [Naming](references/naming.md) |
| Comments, doc comments, TODOs, workarounds | [Comments](references/comments.md) |
| Where a type, constant or function belongs | [File organization](references/file-organization.md) |
| Logs, correlation, sensitive data in logs | [Logging](references/logging.md) |
| Queries, indexes, pagination, schema changes, repository methods | [Database queries](references/database-queries.md) |
| A tool or connector that an AI agent calls | [Agent tools](references/agent-tools.md) |

For Go code, add:

| The change involves | Read |
|---|---|
| Version gates, packages, types, API shape | [Go design](references/go-design.md) |
| Functions, errors, pointers, I/O | [Go coding](references/go-coding.md) |
| Goroutines, channels, locks, timers | [Go concurrency and lifetime](references/go-concurrency.md) |
| HTTP, SQL, startup, shutdown, container limits, external effects | [Go services](references/go-services.md) |
| gRPC, GraphQL or a command line program | [Go integration boundaries](references/go-integrations.md) |
| Slices, maps, aliasing, serialization | [Go data ownership](references/go-data-ownership.md) |
| Dependency wiring, module changes, caches | [Go dependencies](references/go-dependencies.md) |
| Untrusted input, credentials, protected resources | [Go security](references/go-security.md) |
| Metrics, traces, alerts, profiles | [Go observability](references/go-observability.md) |
| Moving, renaming or restructuring existing code | [Go refactoring](references/go-refactoring.md) and [Go semantic navigation](references/go-navigation.md) |
| Which checks to run, benchmarks; for test design use testing | [Go verification](references/go-verification.md) |
| Worked examples: interface, producer, SIGTERM shutdown | [Go examples](references/go-examples.md) |

Stop when the requested outcome and its real risks are covered.
