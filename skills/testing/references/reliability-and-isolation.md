# Reliability and isolation

Read this guide when tests are flaky, use shared fixtures or external systems, depend on time or randomness, start background work, or behave differently across local and CI runs.

## Make each test own its mutable state

Prefer a fresh fixture for each test or subtest. A mutex can prevent simultaneous memory access; it does not undo state changes or make two sequential tests independent. A test that passes alone but changes another test's result has leaked state.

- Give each test its own records, fake clock, random source, temporary directory, output file, and browser context when those resources are mutable.
- Keep test names and setup aligned: set every field that affects the oracle instead of relying on an invisible factory default.
- Register cleanup at the lifetime of the test that owns the resource. Close servers, databases, listeners, files, and worker processes on both success and failure paths.
- Treat process-wide state such as environment variables, current directory, global clocks, singletons, ports, and static caches as shared. Restore it safely; do not run tests in parallel when the framework or resource cannot isolate it.
- Share an expensive immutable service only when the test data is isolated and the service's contract permits sharing. A separate client or connection pool does not imply separate server-side data.

Run tests individually and in the project's normal suite. If order dependence is plausible, use the runner's shuffle or random-order feature and preserve the seed for exact replay. Shuffling helps discover leaks; creating independent fixtures fixes them. Parallel execution is a separate stressor and is safe only after fixture, cleanup, and external-resource ownership are clear.

## Control time, randomness, and external inputs

Use deterministic inputs whenever the expected behavior can be expressed that way:

- Pass a timestamp or cutoff when a calculation needs one instant. Use a controllable clock or fake timer when the system reads time repeatedly or behavior depends on timers.
- Seed a random generator or inject a deterministic source when a particular sequence matters. Record the seed on failure; do not assert a flaky random outcome.
- Use local servers, emulators, or controlled boundary fakes for deterministic error cases. Use recorded real responses or provider contract checks when handwritten fixtures could drift from an external API. Filter credentials, tokens, personal data, and other secrets before retaining recordings.
- Preserve the relevant toolchain, runtime, browser, locale, timezone, feature flags, and environment when replaying a CI-only failure.

Do not freeze or replace more of the system than the claim needs. For a function that just compares timestamps, passing the timestamp is often simpler than adding a clock interface. Do not use mutable package globals as a shortcut; parallel tests can interfere through them.

## Coordinate asynchronous work with signals

Wait for the event the contract needs: a channel message, completion signal, visible state, request, response, navigation, or condition-based framework assertion. A duration passing is not evidence that work finished.

- Use a synchronization primitive to establish ordering between the test and the worker. A timeout is a watchdog that fails a hang; it is not the success condition.
- Distinguish a cancellation request from a worker that has observed cancellation, cleaned up, and exited. Assert the completion boundary when resource lifetime matters.
- In browser tests, use locator assertions and explicit request/response gates for asynchronous UI. Do not make `networkidle` a universal readiness condition: polling, streaming, analytics, and long-lived connections may keep it from occurring or make it unrelated to the user-visible state.
- Test a real timer interval only when timing is the behavior. Control the clock or timer for the boundary decisions, and keep any wall-clock watchdog finite and proportionate.
- If no signal exists, consider whether an existing observable completion boundary is available. Bounded condition polling may be a last resort for an explicitly eventual contract; choose a real deadline, fresh observations, a useful timeout diagnostic, and never interpret retries as proof of determinism.

Never replace a fixed sleep with a faster polling loop that has no bound. Never accept a retry that turns an intermittent red into an unreported green. Record flakes, reproduce with the original command and environment, and fix the cause: leaked state, uncontrolled time, response ordering, resource contention, or a true product race.

## Test concurrency invariants, not a lucky schedule

Concurrency tests should control the schedule enough to reach the risky overlap and assert a contract invariant afterward. Use a start barrier or held dependency to align competing operations; then inspect results and durable state such as one winner, no oversell, no duplicate event, or a complete worker shutdown.

A data race is only one class of concurrency defect. Race detectors find unsynchronized memory access on paths they executed. They do not establish transaction isolation, correct locking policy, idempotency, absence of deadlock, or correctness for every event order. Stress repetitions and randomized scheduling increase the chance of finding a bug; they are evidence about the exercised runs, not a proof of all schedules.

Ensure every goroutine, browser worker, queue consumer, and child process created by a test has a bounded, owned lifecycle. Do not use a cleanup timeout to conceal a worker that was never signaled to stop.

## Diagnose without hiding the failure

On a flaky failure, preserve the exact command, filters, seed, build tags, environment, runtime, and failure artifacts before changing them. Reproduce once in the same conditions, then use narrower runs to isolate likely causes; label a filtered run as diagnostic if filtering changes the order or population. Trace data and events across component boundaries to identify where the first incorrect state appears.

Classify the result as a product behavior failure, test-oracle/setup failure, runner or collection failure, dependency/environment issue, or unresolved contract. Fix the cause at its owner. Do not add sleeps, broad retries, larger timeouts, skipped tests, weaker assertions, or silent fallbacks as a substitute for diagnosis.

