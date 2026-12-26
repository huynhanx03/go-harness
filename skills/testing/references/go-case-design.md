# Go package test design

Use this guide for a reusable Go library, or for a numeric or parsing package whose exported operations are the contract. For a service, test from the entry point that owns the behavior and use [Go testing](go.md) instead: its lower layers are covered through that entry point.

The goal is a reviewable set of tests that covers the scoped contract and fails for realistic regressions. A long case list, line coverage, or table syntax does not show that.

## 1. Establish the contract

Before writing test bodies, identify:

1. The exported entrypoints in scope and the behavior each one promises.
2. The source of each promise: specification, exported documentation, accepted examples, or established behavior that must be preserved.
3. The observable result: returned value, error identity or type, state, or forbidden side effect.

Read the implementation to find branches, arithmetic hazards, mutation, and failure seams. Do not let an implementation branch create a requirement that the contract does not promise. When requirements conflict or leave behavior open, record that and avoid encoding a guess.

When several operations are in scope, keep a compact ledger:

| Operation | Accepted and rejected classes | Result and error contract | Existing evidence | Next action |
| --- | --- | --- | --- | --- |
| `Operation` | Inputs that change the rule | Exact semantic outcome | Covered, partial, or not assessed | Retain, add, resolve, or defer |

Mark a gap only after reviewing the contract and existing tests. For one changed operation, a short list is enough.

## 2. Derive cases from behavior

For every scoped promise, ask which realistic defect would violate it: a removed guard, reversed comparison, wrong operand, incorrect error, partial result, wrong ordering, or overflow. Derive cases in this order:

1. **Equivalence classes:** choose representatives for valid, malformed, empty, zero, and unsupported inputs only where those classes matter to the contract.
2. **Boundaries:** test the exact transition and the nearest value on either side. For integer arithmetic, include representable edges and the first overflowing result.
3. **Decision rules:** enumerate feasible combinations for a small rule set, including those that must be rejected. Do not test condition order when order is not part of the contract.
4. **Operations independently:** similar operations can have separate guards. A test for `Add` does not prove the matching rule in `Sub`.
5. **State and sequences:** test transitions, repeated calls, and order-dependent behavior only when the API owns those promises.
6. **History:** retain regression cases for known defects.

Exhaust small finite enums and cheap bounded combinations. For large spaces, choose partitions and boundaries, then add a justified property or fuzz target, and state what the selection does not cover.

## 3. Check the package as a whole

Keep only the rows the contract supports:

| Concern | Cases to consider | Evidence to assert |
| --- | --- | --- |
| Input shape | Valid forms, malformed forms, left and right operand, empty or zero value | Correct result or typed error; documented return value on failure |
| Normalization | Case, whitespace, aliases, canonical form, preserved input spelling | Exact caller-visible normalization or preservation |
| Compatibility | Supported and unknown-but-well-formed values | Accepted or rejected behavior from the public contract |
| Arithmetic | Positive, negative, zero, mixed signs, exact bounds, first overflow on each side, an intermediate that overflows although the final result fits | Exact value, error identity, and no wrapped result |
| Rounding | Below tie, exact tie, above tie, positive and negative inputs, each mode | Hand-derived expected value for each meaningful rule |
| Splitting or allocating | Invalid count, one recipient, fewer units than recipients, positive and negative remainder | Length, order, each value, exact sum conservation |
| Formatting | Typical value, sign, precision variants, smallest signed integer | Exact documented representation without floating-point expectations |
| Failure behavior | Invalid input, partial failure | Error contract plus unchanged or explicitly partial state |

Do not build a full Cartesian product. Cross two factors only when the contract makes them interact. Otherwise use one independent witness per rule plus a few risk-driven combinations.

For arithmetic, `math/big` can serve as an independent oracle if you write the expected rounding yourself instead of copying the production branches. Sum in a type wide enough that the test itself cannot overflow.

## 4. Continue with the shared guides

- Table structure, subtests, fixtures, and fuzz mechanics: [Go testing](go.md).
- Choosing between examples, exhaustive checks, properties, fuzzing, and comparison with another implementation, and building the oracle: [Case selection and expected results](techniques.md).
- Checking that tests fail for a seeded defect, and reporting evidence: [Auditing tests and the test gate](audit-and-quality.md).
