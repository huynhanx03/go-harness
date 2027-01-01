# Go testing

Read this guide for Go-specific test design and implementation. Follow the module's Go version, existing libraries, package boundaries, and commands in `go.mod`, `go.work`, `Makefile`, package scripts, and CI.

For a reusable library, or a numeric or parsing package with several exported operations, also read [Go package test design](go-case-design.md). For a service, this guide is enough.

Sections: behavior boundary, table-driven tests, fixtures and helpers, real boundaries (HTTP, gRPC, database, time), fuzzing, coverage and benchmarks, reporting.

## Start from the behavior-owning boundary

- Prefer package API, handler, service, or use case that owns the rule. A direct helper test is justified for a complex algorithm with many edge cases that is difficult to reach from above.
- Keep test helpers in test files or test-only packages. A helper prepares useful state; it does not implement the expected result using production logic.
- Follow repository conventions for standard `testing`, assertion libraries, mocks, generated fakes, build tags, and integration tiers. Do not add a dependency because a pattern is familiar.

### Select package and execution tier

- Follow the package's existing choice between `package name` and `package name_test`; Go supports both. An external test package suits a library whose exported API is the contract, and is the way out of a test import cycle. In either one, assert through the behavior callers use, not unexported fields.
- Use standard test utilities such as `t.TempDir`, `t.Cleanup`, `httptest`, and `iotest` before inventing an equivalent helper. `iotest` readers and writers can force partial reads, timeouts, and errors for I/O contracts.
- Build tags, environment gates, and `testing.Short()` can separate expensive or capability-dependent tests. Verify that a CI lane actually compiles, selects, and runs each required tier; a build-tagged test with no selecting lane is not evidence. Required test dependencies must not silently turn a CI skip into green.
- Read the module and CI Go versions before relying on language or testing APIs. A newer test helper or loop-variable rule may not match the compiler used by the package or CI.

## Use table-driven tests selectively

Each table case should be independently understandable and use the same test logic. Use named subtests so a failure identifies the behavior, not a row number. The following standalone example assumes the contract defines the inclusive threshold range `[0.1, 99.9]`; the service owns validation, while the test fake exposes consequential store state.

`rules.go`:

```go
package rules

import "errors"

var ErrInvalidThreshold = errors.New("invalid threshold")

type AlertRule struct {
	Name      string
	Threshold float64
}

type RuleStore interface {
	Insert(AlertRule) error
}

type RuleService struct {
	store RuleStore
}

func NewRuleService(store RuleStore) RuleService {
	return RuleService{store: store}
}

func (s RuleService) Create(rule AlertRule) error {
	if rule.Threshold < 0.1 || rule.Threshold > 99.9 {
		return ErrInvalidThreshold
	}
	return s.store.Insert(rule)
}
```

`rules_test.go`:

```go
package rules

import (
	"errors"
	"testing"
)

type memoryRuleStore struct {
	rules []AlertRule
}

func (s *memoryRuleStore) Insert(rule AlertRule) error {
	s.rules = append(s.rules, rule)
	return nil
}

func TestRuleService_CreateThresholdBounds(t *testing.T) {
	tests := []struct {
		name      string
		rule      AlertRule
		wantErr   error
		wantRules []AlertRule
	}{
		{
			name:    "just below minimum is rejected",
			rule:    AlertRule{Name: "high CPU", Threshold: 0.09},
			wantErr: ErrInvalidThreshold,
		},
		{
			name:      "minimum is accepted",
			rule:      AlertRule{Name: "high CPU", Threshold: 0.1},
			wantRules: []AlertRule{{Name: "high CPU", Threshold: 0.1}},
		},
		{
			name:      "maximum is accepted",
			rule:      AlertRule{Name: "high CPU", Threshold: 99.9},
			wantRules: []AlertRule{{Name: "high CPU", Threshold: 99.9}},
		},
		{
			name:    "just above maximum is rejected",
			rule:    AlertRule{Name: "high CPU", Threshold: 99.91},
			wantErr: ErrInvalidThreshold,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			store := &memoryRuleStore{}
			service := NewRuleService(store)

			err := service.Create(tt.rule)
			if !errors.Is(err, tt.wantErr) {
				t.Errorf("Create() error = %v, want %v", err, tt.wantErr)
			}
			if len(store.rules) != len(tt.wantRules) {
				t.Errorf("stored rules = %v, want %v", store.rules, tt.wantRules)
				return
			}
			for i, want := range tt.wantRules {
				if got := store.rules[i]; got != want {
					t.Errorf("stored rule = %+v, want %+v", got, want)
				}
			}
		})
	}
}
```

All rows share one setup, action, and oracle shape: an expected error and complete stored state. Checking only a stored-record count would miss a valid request persisted with the wrong field values. Keep duplicate-name conflicts, permission failures, and database rollback in separate tests or tables when their setup or oracle differs. Do not add flags such as `wantConflict`, `checkAudit`, and `skipWrite` if they create different branches through the test itself.

For each table-driven test:

- Give every case a human-readable name and include the complete behavior-defining inputs and expected outcomes.
- Use `t.Run` so one case failure does not erase the identity of other cases.
- Keep case setup independent. Do not mutate shared state between rows unless sequence is the behavior being tested.
- Report `got` and `want`, the meaningful input, and a useful diff for structures.
- Use a slice when deterministic case order helps diagnosis. Avoid index-only names and unexplained map iteration.

Use separate test functions when the behavior, setup, expected error semantics, or verification differs. Tables are a readability tool, not a coverage target.

## Fixtures and helpers

- Create fresh state per test or per subtest unless shared state is part of the contract.
- Register cleanup with the test lifetime when a helper creates a database, server, connection, or process; a `defer` inside the helper runs when the helper returns, which may be before the test is done. `t.Cleanup` callbacks run when that test and its subtests finish, in last-in-first-out order.
- Do not assume package initialization or `TestMain` is per-test setup. It runs at package/test-binary lifetime; recreate mutable business state per test even when an expensive immutable server is shared.
- Treat environment variables and other process-wide state as shared. `t.Setenv` restores a value after the test but cannot be used by a parallel test or one with a parallel ancestor. A mutex around shared state does not remove sequential order dependence.
- Use package-level setup only for resources that are truly expensive and safely shared. Shared infrastructure does not justify sharing mutable domain records.
- For Testcontainers or another startup-heavy service, measure the target package first. If repeated startup is a material part of the cost and the service can be shared safely, own one instance for the test binary in `TestMain`, close it after `m.Run`, and give each test its own database, schema, or namespaced resources. Use a schema only when every relevant object is schema-scoped; database-wide extensions, roles, settings, and lock namespaces may require a separate database or container.
- Register per-test cleanup for the state the test owns, and order it so clients and pools close before the database or schema is dropped. `t.Cleanup` is last-in-first-out, so register schema removal first and pool closure second:

```go
schemaDSN, dropSchema := createTestSchema(t, shared.DSN)
t.Cleanup(dropSchema)
db := openTestDB(t, schemaDSN)
t.Cleanup(func() {
	if err := db.Close(); err != nil {
		t.Errorf("close test database: %v", err)
	}
})
```

- A shared server does not make shared mutable state safe; prove isolation before using `t.Parallel`, or keep those tests sequential/per-test isolated.
- `TestMain` owns one package test binary. `go test ./...` starts separate package processes, so package setup does not share one container across packages. Avoid `WithReuseByName` as the default: it is experimental and carries state across runs. Treat the container reaper as a fallback, not normal teardown.
- Make lifecycle cleanup explicit in `TestMain`: `os.Exit` does not run deferred functions, startup helpers must clean partial resources before returning an error, and a teardown error should fail an otherwise-green suite.

```go
func TestMain(m *testing.M) {
	suite, err := startSuite()
	if err != nil {
		fmt.Fprintln(os.Stderr, "start test services:", err)
		os.Exit(1)
	}

	exitCode := m.Run()
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	err = suite.Close(ctx)
	cancel()
	if err != nil {
		fmt.Fprintln(os.Stderr, "close test services:", err)
		if exitCode == 0 {
			exitCode = 1
		}
	}
	os.Exit(exitCode)
}
```

- Keep per-test containers when startup is not material, isolation is uncertain, or the service is part of the behavior being verified.
- Keep helper inputs explicit and defaults unsurprising. Make it easy to see which fields make this case succeed or fail.
- Call `t.Helper()` in assertion or fixture helpers so failures point to the behavior test.
- Keep tests order-independent. For an order-dependent failure, replay the full command with the same toolchain, flags, build tags and test filter, and pass the reported seed as `-shuffle=<seed>` (Go 1.17 or later). `-count=N` repeats one shuffled order, so use separate runs to look for other orders.
- Then find the shared state: package globals, fixtures, cleanup, `t.Parallel`. Narrowing with a test filter changes the order, so it is a hint, not a replay. A sequential leak may not show up under `-race`. Reset the state at its owner and rerun the failing seed. A green retry is not proof of a fix.
- Use `t.Parallel()` only after proving fixtures, global state, database rows, and test doubles are isolated and concurrency is intended.
- For table subtests, parallelize only after each case has its own state and the captured row follows the module's Go language version. Under Go 1.22 language semantics, range variables declared with := have per-iteration bindings. Assignment to an existing variable still shares it. Older modules need the version-appropriate capture pattern. Prefer a named slice when order should be stable and failures should appear in predictable order.

## Choose the real boundary for Go systems

### Services and external dependencies

Use simple fakes or stubs for external services when the test needs to control a response, inject a specific failure, or make time deterministic. Assert what the service returns and what state it changes. Avoid mocking every internal method and asserting call counts when the behavior can be observed through the owning service: such a test fails on a harmless reorder and passes with broken SQL. Assert a call, its order or its count only when that is part of the contract, such as a payment sent exactly once or not at all.

For a fake that implements a meaningful protocol or adapter contract, add a contract check against the real adapter or derive expected behavior from the actual dependency. A fake cannot prove that the real implementation follows the fake's assumptions.

### HTTP

Choose the HTTP boundary that matches the claim:

- Call a handler with `httptest.NewRequest` and `httptest.NewRecorder` for routing, middleware, status, headers, and response behavior in-process. A recorder does not exercise HTTP transport.
- Use `httptest.NewServer` and a real `http.Client` when redirects, connection handling, or other client/server transport behavior matters.
- Use a real application server only when startup, registration, or runtime wiring is part of the risk.

Check request decoding, response schema, status, authorization, significant state changes, and forbidden writes. A handler test with a mocked repository does not establish SQL filters, database constraints, or transaction behavior.

### gRPC and RPC contracts

When protobuf or RPC behavior is part of the claim, register the real service adapter and call it through the generated client. An in-process transport such as `bufconn` can exercise message encoding, server registration, interceptors, metadata, deadlines, and returned status without opening a TCP listener. It does not test TLS, DNS, load balancing, proxies, socket behavior, or deployment networking; use the matching transport only when that risk is in scope.

Assert the response or structured status and the business effects promised by the RPC. A status alone may miss a write that should not have happened. For mixed-version compatibility, use generated clients or descriptors for the versions that can actually coexist; generating both sides from one current schema does not test an upgrade window. Check the repository's installed gRPC and protobuf versions before copying helpers or APIs.

### Database and transactions

Use the real supported database engine and actual migrations when verifying SQL semantics, constraints, isolation, transactions, locking, or concurrency. Use isolated databases or test-owned records and clean them up at the smallest safe scope. Do not use a substitute engine unless the SQL contract is compatible and that limitation is explicit.

For rollback, inject failures at meaningful steps, then read persisted state through a fresh query or connection. An assertion that `Rollback` was called does not prove the transaction left no partial state. For uncertain commit outcomes, verify the caller-visible result and persisted state separately; an unknown outcome is not proof of rollback.

### Time, concurrency, and cancellation

- Inject a clock or use the project's supported fake-time facilities when time is part of the rule.
- Synchronize on channels, wait groups, or explicit events that the code already exposes. A timeout can be a watchdog for a hung test; `time.Sleep` is not a signal that work completed.
- If the code exposes no signal, poll the visible result, such as a stored row or a fake's recorded call, until a deadline, and report the last value seen. Do not add a field, hook or wait group to production code only for a test.
- Assert the externally visible outcome under a controlled schedule: balances, records, response ordering, cancellation result, or idempotent state.
- Use the race detector when relevant and authorized. It detects data races on executed schedules; it does not prove database isolation, transaction correctness, idempotency, or every schedule.
- Ensure goroutines and background work terminate before test cleanup.
- If the behavior depends on timers and the module builds with Go 1.25 or later, consider `testing/synctest`: time is fake, and `Wait` returns once every other goroutine in the bubble is durably blocked. It suits code without real network I/O. On older versions use the project's clock seam, an injected cutoff, or explicit channels.
- A canceled `context.Context` requests that work stop; it does not prove the worker observed cancellation or exited. Assert the result and completion signal when worker lifetime matters, and keep a timeout only as a hang watchdog.

## Fuzz and property tests

Use a fuzz test only when a useful property or oracle exists, such as parser validity, safe round-trip, invariant preservation, or no panic for a specified input class. Seed it with representative valid and hostile cases. Do not replace clear finite boundary tests with random generation.

Distinguish a seed regression run from an active fuzzing campaign. When a failure is found, preserve the minimized input as a regression seed and state the command and fuzz duration actually used. Check Go-version and platform support before claiming active fuzz evidence.

## Coverage and benchmarks

Use `go test -coverprofile` or an HTML coverage view to locate code that may lack execution. By default a test measures only its own package, so add `-coverpkg=./...` when tests at a higher layer cover lower packages. Coverage identifies which statements ran, not whether a wrong result would fail an assertion; it is not a correctness percentage or a reason to add trivial tests.

Write a benchmark only when performance is part of the question. Keep setup outside the timed loop when setup is not the measured work. In a `b.N` loop, make the result observable so the compiler cannot remove the operation; `b.Loop` (Go 1.24) keeps it alive by itself. Compare repeated runs on comparable hardware with the project's benchmark tooling. A microbenchmark on a different machine, workload, or runtime does not establish production performance. Report the command and environment when making a performance claim.

## Diagnose and report

- Separate behavior failures from compile errors, fixture failures, unavailable services, and test-runner problems.
- Use `errors.Is` or `errors.As` when callers depend on error identity or type. Assert exact error text only when it is a public contract.
- Use `t.Fatal` when a test cannot continue because setup failed; prefer non-fatal checks for independent consequences that can still be diagnosed. Call `t.Fatal` and testify `require` only from the goroutine running the test. In any other goroutine use `t.Error` or `assert`, or send the error back.
- When asked to execute, run the closest relevant package or integration target first, then broader requested commands. Confirm the expected tests were collected and not skipped by build tags or environment gates.
- Report the exact command and result. State which behavior the test protects, what it does not prove, any external service required, and any untested cases.
