# Go verification

### Performance and testing

- Establish workload, correctness baseline and target metric. Use benchmarks for isolated work, profiles for CPU or allocation cost, and traces for scheduling or waiting. Compare equivalent work under the same toolchain and environment.
- Measure allocations and escape behavior. Avoid pooling and unsafe operations without demonstrated benefit and a clear lifetime. Recheck after runtime upgrades. Bound memory and request sizes when the contract requires it.
- Test behavior with the cheapest faithful boundary. Use a small fake for policy and an integration test for real SQL or adapter semantics. Avoid mocking every private step. Assert contractual interactions when order or count matters.
- Use table tests for meaningful variations, fuzzing for parsers and invariants, and race checks for concurrent paths. Use testing/synctest where supported and appropriate for isolated asynchronous tests. Keep timeouts as failure guards and use synchronization rather than sleeps to coordinate tests.

## Review evidence

- Check exported behavior and callers before changing public signatures, defaults, error identity or serialization. Verify both success and failure after a refactor.
- For concurrent changes, exercise early exit, blocked work, bounded admission and shutdown. Use synchronization barriers in tests. Run go test -race where supported and report its scope.
- For performance changes, use representative benchmarks and profiles before and after. Use testing.B.Loop on supported versions when appropriate. Compare the same workload and toolchain. Treat compiler escape decisions as version dependent.
- For HTTP, check cancellation, timeout, non-success status, body limits and cleanup. Retry only within the operation's safety contract. Test sensitive header filtering and response shape when changing forwarding.
- For transactions, test commit and rollback failures at the owning boundary. A database transaction covers only participating database operations. Identify recovery for external effects separately.

## Test the observable contract

- Start with the caller's outcome. Use table cases for meaningful variations and name each case for the behavior. Include valid zero or empty values, rejected inputs and relevant failure recovery.
- Test a use case through its public boundary. Use a small fake for deterministic policy and a real adapter for database constraints, isolation and protocol behavior. A fake does not establish SQL atomicity.
- Inject failures before acquisition, during work, at commit and during cleanup where applicable. Inspect durable state and returned errors. A failed call does not establish rollback. Check errors.Is for preserved causes.
- Use httptest for handler status, headers and body shape. Test authorization, malformed and oversized input, timeout and response cleanup when in scope. Keep assertions independent of private call sequences.
- Synchronize concurrent tests with channels or other explicit signals. Avoid sleeps as proof of completion. Use timeouts as failure guards. testing/synctest can control time for suitable isolated tests on supported versions.
- Fuzz parsers with representative seeds and a clear invariant such as a valid round trip. Save minimized failures as regressions. Coverage explores paths and cannot determine the expected result.
- Check go test and go vet for the owning packages. Run race tests for relevant concurrent paths when supported. Staticcheck and vulnerability scanning supplement tests. Inspect reachable dependencies and actual configurations when assessing exposure.

## Measure a specific question

- Establish representative input sizes, distribution and target metric. Separate setup from measured work. Use equivalent operations and record compiler, platform and workload.
- Repeat benchmarks and compare variability before claiming improvement. Check allocations as well as time. testing.B.Loop is available on supported versions. Keep b.N for older lanes.
- CPU profiles sample running work. Heap allocation and retained memory answer different questions. Block and mutex profiles reveal different sides of contention. Execution traces expose scheduling and waiting.
- Compiler escape decisions and runtime behavior change across releases. Recheck optimizations after upgrades. Instrumented race runs are correctness evidence and unsuitable as normal performance baselines.

## Go test mechanics

- Use t.Helper in assertion helpers so failures identify the caller. Register t.Cleanup after acquiring a resource. A parent test's cleanup runs after its subtests complete.
- Create fresh mutable fixtures and dependencies per case. A parallel subtest must not mutate shared fixtures. Check the module's loop semantics before capturing table values in parallel closures.
- Do not combine t.Setenv with parallel tests or parallel ancestors. Prefer injected configuration and independent instances when tests need different environments.
- Distinguish require-style prerequisites from assertions that can safely continue. Verify returned values and observable effects. A mock expectation alone cannot establish the behavior of a real database or network protocol.
- For intermittent failures, preserve the failing seed, input and order. Repeat focused tests to investigate timing or state leaks. Use the race detector for exercised shared-memory paths and report its coverage limits.
- For fuzz targets, include valid and invalid seeds and an explicit invariant. Keep minimized failures as regression inputs when appropriate. Treat coverage as a guide to unexercised paths, not proof of correctness.
