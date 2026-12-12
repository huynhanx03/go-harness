# Go package test design

Read this guide when starting tests for a Go package, reviewing a reusable library, or covering a domain API with multiple operations, numeric rules, validation branches, or meaningful edge cases. It expands the Go conventions in [Go testing](go.md); it is not a quota for test count or a requirement to combine every technique.

The goal is a reviewable set of tests that covers the scoped contract and fails for realistic regressions. Do not equate a long case list, line coverage, or table-driven syntax with completeness.

## 1. Establish the contract and owner

Before writing test bodies, identify:

1. The public entrypoints and the behavior each one promises.
2. The source of each promise: specification, exported documentation, API schema, accepted examples, or established behavior that must be preserved.
3. The layer that owns the outcome. For a pure library, this is usually the exported package API. For application behavior, it may be a handler, service, use case, or integration boundary.
4. The observable result: returned value, error identity or type, durable state, emitted event, response, or forbidden side effect.
5. The repository's Go version, test conventions, dependencies, commands, build tags, and CI lanes.

Read implementation code to find branches, arithmetic hazards, mutation, and failure seams. Do not let an implementation branch create a requirement that the contract does not promise. When requirements conflict or leave behavior open, record the open contract and avoid encoding a guess.

For each public operation, make a compact contract ledger before implementation:

| Operation | Accepted and rejected classes | Result and error contract | Effects or invariants | Existing evidence | Next action |
| --- | --- | --- | --- | --- | --- |
| `Operation` | Inputs that change the rule | Exact semantic outcome | State changed or preserved | Covered, partial, or not assessed | Retain, add, resolve, or defer |

Use `not assessed` while inspection is incomplete. Mark a gap only after reviewing the scoped contract and existing tests. A table of test names is not a contract ledger: the expected result and evidence boundary must be visible.

## 2. Derive cases from behavior, not line count

For every scoped promise, ask which realistic defect would violate it. Useful fault shapes include a removed guard, reversed comparison, wrong operand, incorrect error, skipped write, partial write, wrong ordering, overflow, lost cancellation, or fallback that masks a bad value.

Derive candidate cases in this order:

1. **Equivalence classes:** group inputs that should have the same behavior. Choose representatives for valid, malformed, missing, empty, zero, unsupported, and trusted versus untrusted inputs only where those classes matter to the contract.
2. **Boundaries:** test the exact transition and the nearest values on either side. For a range, distinguish below-minimum, minimum, ordinary interior, maximum, and above-maximum when each can produce a different result. For integer arithmetic, include representable edges and the first overflowing result.
3. **Decision rules:** enumerate feasible combinations for a small rule set. Include combinations that must be rejected and combinations where precedence changes a caller-visible result. Do not test condition order when order is not part of the contract.
4. **Operations independently:** similar methods can have separate guards or result paths. A test for `Add` does not prove the matching rule in `Sub`; repeat a contract witness at each public operation whose behavior could regress independently.
5. **State and sequences:** test allowed and denied transitions, repeated calls, order-dependent behavior, idempotency, and retry only when the API owns those promises.
6. **Effects:** on success, assert the complete promised state or output. On failure, assert the documented error and that prohibited writes, emissions, or disclosure did not occur.
7. **History and risk:** retain regression cases for known defects, incidents, security boundaries, money, destructive actions, concurrency, and compatibility windows.

Do not enumerate every value in a large domain. Do exhaust small finite enums and inexpensive bounded combinations when all members can be named and failures remain readable. For large spaces, choose partitions and boundaries, then add a justified property, constrained covering set, or fuzz target. State what the selected method does not cover.

## 3. Build a package-level behavior matrix

For reusable packages, inspect every exported operation within scope. For each one, trace the contract through its input validation, decision points, returned value, error, and externally visible effect. Keep separate rows when one operation can miss a behavior even if a sibling operation is covered.

For numeric or domain libraries, consider this matrix and retain only rows supported by the contract:

| Concern | Cases to consider | Evidence to assert |
| --- | --- | --- |
| Input shape | Valid forms, malformed forms, left and right operand, empty or zero value | Correct result or typed error; documented return value on failure |
| Normalization | Case, whitespace, aliases, canonical form, preserved input spelling | Exact caller-visible normalization or preservation |
| Compatibility | Supported and unknown-but-well-formed values | Accepted or rejected behavior from the public contract |
| Arithmetic | Positive, negative, zero, mixed signs, exact bounds, first overflow on each side | Exact value, error identity, and no wrapped result |
| Rounding | Below tie, exact tie, above tie, positive and negative inputs, each mode | Hand-derived expected value for each meaningful rule |
| Collection results | Empty/invalid count, one item, fewer units than recipients, positive and negative remainder | Length, order, each value, aggregate invariant |
| Formatting | Typical value, sign, precision variants, smallest signed integer | Exact documented representation without floating-point expectations |
| Failure behavior | Invalid input, dependency error, partial failure, cancellation | Error contract plus unchanged or explicitly partial state |

Do not create a full Cartesian product automatically. For example, cross every currency spelling, amount edge, rounding mode, and denominator only if the contract makes those factors interact. Otherwise, use independent witnesses for each rule plus a small number of risk-driven interactions.

### Worked case inventory: money-like arithmetic

A package contract that compares currency codes case-insensitively, preserves the first spelling, rejects malformed codes, detects overflow, and rounds rational rates needs distinct evidence for each operation:

- `Add`: same code and case variation; mismatch; malformed left and right code; positive and negative overflow; exact valid edge results.
- `Sub`: same code and case variation; mismatch; malformed left and right code; overflow in both directions; subtracting the minimum signed value from itself if the contract permits the exact zero result.
- `ApplyRate`: non-positive denominator; supported and unknown rounding modes; below, at, and above a half tie for relevant signs; zero amount and zero numerator; negative rate if supported; an intermediate product outside `int64` whose final result fits; final overflow above and below the representable range.
- `Split`: invalid part counts; one recipient; positive and negative amounts; a remainder; amount smaller than recipient count; zero amount; exact sum conservation; documented distribution order; maximum signed edge if practical.
- Formatting: ordinary positive and negative values, precision classes, and the minimum signed integer when the representation promises to support it.

This is a candidate inventory, not a mandate to test undocumented policies. If a code shape is allowed but currency membership is delegated to a caller, include a well-formed unknown code to protect that distinction. If the lower overflow limit is part of the contract, a positive overflow case alone is insufficient.

## 4. Choose table-driven tests only when they clarify

A Go table is useful when each case has the same setup, action, and assertion shape. It is a way to express selected scenarios, not a method for finding them.

Use a table when:

- Cases are independent examples of the same rule.
- Inputs and expected results fit explicit fields such as `name`, `input`, `want`, and `wantErr`.
- Every row can be understood without tracing test-only branches.
- A failure identifies the exact case and prints useful actual and expected values.

Use separate test functions when cases need different setup, boundary owner, side-effect oracle, or error handling. Use a sequence test when ordering is the behavior. Avoid one large table with booleans such as `wantWrite`, `checkError`, `skipValue`, and `allowNil` that make the test body more complex than the production rule.

An operation function can be data in a table when the operations genuinely share the same contract and assertion shape. Keep the operation name in the subtest so a failure identifies which public path regressed. Otherwise, separate `TestAdd...` and `TestSub...` functions make the behavior clearer.

```go
import (
	"errors"
	"testing"
)

func TestArithmeticRejectsMismatchedCurrencies(t *testing.T) {
	tests := []struct {
		name string
		call func(Money, Money) (Money, error)
	}{
		{name: "add", call: Add},
		{name: "subtract", call: Sub},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			got, err := test.call(New(1, "EUR"), New(1, "USD"))
			if !errors.Is(err, ErrCurrencyMismatch) {
				t.Fatalf("operation() error = %v, want ErrCurrencyMismatch", err)
			}
			if got != (Money{}) {
				t.Fatalf("operation() = %v, want zero Money", got)
			}
		})
	}
}
```

For larger tables, include complete expected records or slices, not only their length or count. Keep expected values literal or independently derived. Avoid map iteration when stable case order helps diagnosis. Do not parallelize rows until their fixtures and captured values are independent and the module's Go language version is understood.

## 5. Make the oracle independent and complete

Before writing assertions, state the bug they must detect. Compute expected values from the specification, a hand-checked example, or an independent model. Do not call production helpers to generate `want`, compare a function with itself, or use the same algorithm in the test helper and production code.

Assert the complete public result when it is inexpensive:

- Compare all contract-relevant fields, not just a count or non-nil marker.
- Check `errors.Is` or `errors.As` when callers rely on identity or type; assert exact text only when it is part of the API contract.
- Check zero or nil failure returns only if documented.
- Verify required state changes and important forbidden side effects at the owning boundary.
- For ordered output, assert each position; an aggregate sum alone cannot prove the specified order.
- Use `t.Fatal` when a failed setup makes later assertions misleading. Keep independent consequences non-fatal when doing so improves diagnosis.

For wide numeric domains, targeted boundary examples should be paired with a property or independent reference only when that adds distinct evidence. `math/big` can serve as an arithmetic oracle, but write the expected transformation and rounding policy independently; copying the production branch structure into a helper merely creates a second implementation with the same defect. For aggregate invariants, use an accumulator wide enough that the test itself cannot overflow.

Useful domain properties include conservation, monotonicity where specified, exact round-trip under documented conditions, idempotency, valid ordering, and agreement with a small reference model. Check that generated inputs are valid by construction and that the generator yields cases. Avoid properties that pass for a no-op, compare two paths sharing the same bug, or filter away almost all candidates.

## 6. Select exhaustive, property, differential, or fuzz evidence

- **Exhaustive cases:** use for small enums, all finite variants, short state vectors, and cheap bounded domains. Exhaustion is often clearer than random sampling when every case is practical to name and run.
- **Property tests:** use when a broad input space has a concise invariant and generated valid inputs can be constructed directly. Keep the generator independent and promote every useful counterexample to a stable regression case.
- **Fuzzing:** use at parsers and untrusted-input boundaries when malformed bytes can reveal panics, hangs, resource blowups, or invalid successful output. Seed valid and hostile cases. Distinguish a corpus replay from an active fuzz campaign and report the actual duration and command.
- **Differential tests:** use when an independent implementation, standard, provider, or prior compatible version is authoritative. Do not compare against a copy of the same algorithm.
- **Model-based sequences:** use for stateful APIs when a small independent model can predict state after each command. Keep preconditions explicit and retain minimized failing histories.

One method cannot answer every question. Tables make examples readable; properties cover invariants over generated inputs; fuzzing explores hostile encodings; coverage shows execution; mutation or a seeded defect checks sensitivity. Select the smallest combination that answers the risk.

## 7. Check test sensitivity without gaming the suite

Before finishing a meaningful package test, perform a reviewer-style mutation pass. Name plausible faults that should fail: remove one operation's validation, reverse a bound, change `>=` to `>`, return a partial result, alter the remainder recipient, skip a write, or allow a wrapped integer. Confirm that the relevant test reaches the behavior and that its oracle observes the changed outcome.

For a bug fix or new behavior, prefer the real red-green sequence: add the test, run it against the old implementation, confirm it fails for the intended reason, make the smallest fix, and rerun. A compile error, missing fixture, or unavailable database is not behavior-level red.

For tests-only work or already-correct behavior, a new test may pass immediately. Do not alter production code just to manufacture a red. If a concrete sensitivity doubt remains, use a disposable copy or supported mutation tool to seed one defect. Keep mutations out of the user's working tree, run the narrow relevant tests, and restore or delete the disposable copy. Classify survivors; do not add brittle assertions against private implementation details merely to kill them.

## 8. Execute and report scoped evidence

Discover commands from `go.mod`, `go.work`, `Makefile`, scripts, CI, and repository instructions. Run the narrow package first, then the broader requested suite. Include the exact command, toolchain, and relevant environment when a result depends on them.

Use coverage to locate unexecuted code, not to claim correctness. A covered branch can still return the wrong value, and a high percentage does not show that the test would fail after a realistic defect. Use `-race` for concurrent-memory risks; it does not establish transaction isolation or all possible schedules. Use benchmarks only for a stated performance question and compare equivalent workloads and environments.

At completion, report:

- Which public behavior the new or existing tests protect.
- Which cases were added, retained, or intentionally omitted and why.
- The commands that ran and their observed results.
- Any defect found, unavailable dependency, failed test, or open contract.
- The limits of fakes, properties, coverage, mutation samples, or test tiers used.

Do not claim a package is fully tested from a passing command or a coverage number alone. A defensible conclusion ties each material promise to observable evidence and names the meaningful risks that remain.
