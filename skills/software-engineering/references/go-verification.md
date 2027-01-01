# Go verification

Use this guidance to choose evidence for a Go change and to support a performance claim. For test design, cases, fixtures, doubles and flaky tests, use the testing skill.

## Checks to run

- Use the repository's own commands first. Otherwise run gofmt, go test and go vet for the changed packages and their callers.
- A passing go test is not a passing go vet. go test runs only a small set of vet checks. A lost cancel function, a copied lock, a malformed struct tag or a t.Fatal in another goroutine needs a separate go vet ./... run.
- Run go test -race for changes to shared state. It covers executed paths only.
- To see whether tests at a higher layer reach the changed code, add -coverpkg=./...; by default each test measures only its own package. Coverage shows what ran, not what was checked.
- Report the commands, their results and the checks that did not run.

## Evidence by kind of change

- Public signatures, defaults, error identity or serialization: check exported behavior and callers. Verify both success and failure after a refactor.
- Concurrency: exercise early exit, blocked work, bounded admission and shutdown with synchronization barriers.
- HTTP: check cancellation, timeout, non-success status, body limits and cleanup. Test sensitive header filtering and response shape when changing forwarding.
- Transactions: test commit and rollback failures at the owning boundary, then read the durable state. A failed call does not establish rollback, and a fake does not establish SQL atomicity. Identify recovery for external effects separately.

## Performance claims

- Establish the workload, a correctness baseline and the target metric first. Use benchmarks for isolated work, CPU and allocation profiles for cost, and execution traces for scheduling or waiting.
- Use representative input sizes and distribution. Separate setup from measured work. Compare equivalent operations under the same toolchain, platform and environment, and record them.
- Repeat benchmarks and compare variability before claiming improvement. Check allocations as well as time.
- testing.B.Loop needs Go 1.24. In 1.24 and 1.25 it prevents inlining inside the loop and can report extra allocations and time, so do not compare it with a b.N benchmark or with 1.26. Keep b.N for older versions.
- Avoid pooling and unsafe operations without demonstrated benefit and a clear lifetime.
- Compiler escape decisions and runtime behavior change across releases. Recheck optimizations after upgrades. Race-instrumented runs are unsuitable as performance baselines.
