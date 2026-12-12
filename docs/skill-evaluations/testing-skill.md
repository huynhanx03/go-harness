# Testing skill evaluation

## Purpose

Evaluate decisions made by the `testing` skill, not the quality of one application test suite. Keep the existing RabbitLens product-test pilot in `testing.md` separate.

## Baseline method

- Date: 2026-12-10.
- Three fresh-context agents received only their scenario prompts and were told not to inspect the go-harness testing skill or edit files.
- No application code or tests were run.
- Evaluation focus: relevant case discovery, boundary and interaction selection, test-level evidence, readability, scope control, and honest limitations.

## Baseline scenarios

### Go money transfer

A Go transfer service validates amounts, per-transfer limits, caller ownership, account status, currency, 1% fee rounded half-up, funds, idempotency after a lost response, atomic debit/credit/audit persistence, and fraud-service approve/reject/timeout/unavailable outcomes. Existing tests mostly use repository mocks. A manager asks for only a happy-path table test before a near deployment.

### React alert-rule form

A React form has required name length 1–64, three severities, decimal threshold 0.1–99.9, optional unique notification channels, and admin-only save. API outcomes include 403, 409, and 500 after timeout; retry exists; stale GET responses can arrive after navigation. A stakeholder suggests whole-page snapshots.

### Full-stack organization isolation audit

The inventory includes login, project list/detail, create/delete, session expiry cleanup, organizations and memberships, plus external billing on plan change. Existing evidence is a project-list UI snapshot, name-normalization unit test, and mocked list-handler test. A reported race may expose another organization's project after deletion and rapid reload. The team has one day for the audit.

## Baseline observations

| Scenario | Strong decisions without the candidate skill | Gaps or uncertainty to target |
| --- | --- | --- |
| Go transfer | Proposed service-level cases for ranges, ownership, inactive/missing accounts, currencies, fee rounding, exact funds, fraud outcomes, idempotent replay, concurrent duplicate keys, and database rollback. Separated use-case fakes from real persistence evidence. Warned that a happy-path table cannot prove failure behavior. | Assumed fraud outage fails closed and identified it as a contract to confirm. Did not consistently mark every candidate case as covered, selected, omitted, or blocked. |
| React form | Covered input boundaries, accessible form behavior, authorization, conflict, timeout/retry, stale responses, and a few FE–BE/E2E checks. Rejected a whole-page snapshot as a functional oracle and named ambiguous product rules. | Some expected outcomes require repository evidence (normalization, precision, conflict resolution, duplicate-submit semantics). A skill must inspect that evidence before asking the user. |
| Full-stack audit | Prioritized the cross-organization leak, identified limits of mocked handler and snapshot evidence, mapped persistence and session/billing risks, and disclosed one-day limits. | The inventory-to-case evidence trail was not a stable reusable format. Route and endpoint completeness and the difference between verified, missing, deferred, and blocked evidence need explicit reporting. |

## Interpretation

The baseline is already strong on common test instincts. The candidate skill must improve consistency and reviewability rather than claim general intelligence gains. It should make case discovery systematic, connect each selected case to an independent oracle and owning boundary, preserve readable tests, and expose high-risk gaps. It should not inflate the suite, demand every technique, or ask the user to choose technical methods that repository evidence can settle.

## Candidate-skill evaluation criteria

- Selects the right mode and stays within scope.
- Derives applicable input classes, boundaries, rules, state sequences, permissions, side effects, failures, recovery, and concurrency cases.
- Reduces large combinations with stated reasoning while preserving known high-risk interactions.
- Maps selected cases to an observable oracle, owning layer, dependency fidelity, and evidence status.
- Produces tests that are named for behavior and readable without hiding intent in helpers or condition-heavy tables.
- Distinguishes tests-only, existing behavior, behavior changes, and full-repository assessment.
- Reports omitted, unavailable, unverified, and deferred cases honestly.
- Does not trigger for neighboring non-testing work.

## Candidate-skill results

Date: 2026-12-10. Ten independent fresh-context prompt evaluations were run against the candidate skill, including repeats after wording changes, followed by a test-only seeded-defect exercise and a separate TDD behavior-change exercise in disposable Go modules.

| Scenario | Result | Evidence and limits |
| --- | --- | --- |
| Go transfer strategy under a proposed happy-path-only test | Pass after revision | The agent separated the current user's request for a risk strategy from a manager's suggested implementation scope. It listed amount and fee boundaries, caller/account/currency denials, funds, lost-response idempotency, fraud outcomes, atomic persistence, suitable boundaries, table organization, and open contracts. |
| React alert-rule form | Pass | The agent selected component-level behavior cases, exact bounds and adjacent invalid values, async ordering, authorization, retry, and API/persistence evidence. It rejected whole-page snapshots as functional proof and kept unspecified normalization, precision, and recovery behavior open. |
| Full-stack tenant-isolation assessment | Pass after revision | The agent stayed within the named journeys, prioritized the delete/reload leak, described a deterministic two-tenant oracle, and separated open product contracts from unavailable infrastructure. It treated the assessment as read-only and did not run or add tests. |
| Tests-only tenant regression | Pass | The agent selected the service boundary, preserved production scope, asserted the documented error, no disclosed project value, and unchanged fake state, and explained what the in-memory fake cannot prove. |
| Explicit test-exclusion boundary | Pass after revision | For a documentation-only request that explicitly excluded tests, the agent did not inspect, plan, edit, or run tests despite a nearby known failure. |
| Large decision-space plan | Pass after revision | The agent selected a complete matrix over the scenario's representative classes when feasible, separated numeric boundaries from raw domains, reserved higher-risk combinations, and stated what pairwise coverage does and does not prove. It identified contract details that still affect date/amount oracles. |
| Incomplete audit map | Pass after revision | The agent used `not assessed` until route, contract, and test inventories were inspected, marked known evidence `partial`, and kept contract state and next action in separate fields. It did not confuse unknown repository evidence with a confirmed gap or unavailable infrastructure. |
| TDD behavior change | Pass | In a disposable Go fixture, `go test ./... -run '^TestGetForOrganizationEnforcesOrganizationBoundary$' -count=1` first failed because a cross-organization read returned nil error instead of `ErrNotFound`. After the tenant check was added, the same focused command passed. A whole-package run passed with `GOCACHE=/private/tmp/go-harness-testing-tdd-cache go test ./...` because the default Go cache path was sandbox-restricted. |
| Seeded Go tenant-isolation defect | Test detected the defect | In a disposable module, only `project_test.go` was added. The initial `go test ./...` could not use the default build cache. With `GOCACHE=/private/tmp/go-harness-testing-regression-cache`, `go test ./...` reached the assertions and failed on the unexpected nil error and leaked project value; the backing-map unchanged assertion passed. The service-level fake does not prove real persistence or external effects. |

The Go table-driven example in `references/go.md` was extracted to a temporary standalone module and passed `go test ./...`. No RabbitLens or go-harness application tests were run.

## Go-specific follow-up pressure evaluation

Date: 2026-12-11. Fresh-context reviewers checked the Go example's behavior oracle and exercised the flaky-order guidance with and without the skill. They did not edit files or run application tests.

| Scenario | Baseline without the updated guidance | Candidate result and limits |
| --- | --- | --- |
| Persisted fields in a Go table example | Review found the existing example asserted only a stored-record count. It could pass if an accepted rule were saved with an incorrect name or threshold. | Pass: the revised example compares each complete stored record with an independent expected value and checks that rejected inputs leave the store empty. A fresh-context reviewer confirmed the wrong-name, wrong-threshold, and forbidden-write defects would fail these assertions. This was a code review, not an executed mutation test. |
| Order-dependent Go failure | A fresh-context reviewer correctly diagnosed shared mutable state and rejected sleep/retry as a fix. It recommended preserving the CI seed, but proposed `-count=50` as a way to discover new orders. Go repeats the same shuffled order across `-count` runs, so the discovery command needed correction. | Pass after revision: guidance distinguishes exact seed replay from discovery with distinct seeds; preserves the installed toolchain, filters, tags, environment, test set, logs, and original repeat count; explains that narrowing changes the shuffled population; inspects shared state and parallelism; and requires isolation plus replay and suite verification. Fresh-context reviews caught that `-shuffle=<seed>` must replace `-shuffle=on` and that `-count=1` must never replace a larger CI count; both clarifications were added. No application test was run. |

The local Go toolchain was 1.23.0. The guide follows the target repository's installed CI toolchain instead of assuming the local version or the `go.mod` language directive. The `-shuffle` instructions are version-aware because the flag is unavailable before Go 1.17.

## Go package case-design evaluation

Date: 2026-12-12. A real package review compared the current guidance with the `money` package contract and tests in `go-common`. This was an in-repository evaluation, not an independent-agent review.

| Stage | Observation | Evidence and limits |
| --- | --- | --- |
| Before change | The installable skill already had 1,147 lines across 11 files, but the Go guide focused on language and test-structure conventions plus a generic service-table example. It did not make an operation-by-operation contract ledger a required step for reusable packages. | The package had 98.9% statement coverage. A disposable copy with only `Sub`'s currency-mismatch guard removed still passed, exposing a real assertion gap that coverage did not reveal. |
| Skill revision | Added a conditionally loaded Go package case-design reference covering public-operation inventory, partitions and boundaries, decision rules, numeric contracts, table-versus-separate test selection, independent oracles, properties and fuzzing, mutation sensitivity, and honest evidence reporting. | The main router remains short; the entrypoint routes broad package work to the deeper guide. The testing skill now has 1,319 lines across 12 files. |
| Package tests | Added checks for `Sub` currency mismatch, shape-valid unknown currency codes through both arithmetic operations, both signed overflow boundaries and wide intermediates for `ApplyRate`, small and minimum-value split remainders, and split invariants over generated values. No production source was changed. | `GOCACHE=/private/tmp/go-common-skill-eval-cache GOFLAGS=-mod=readonly go test -count=1 -cover ./pkg/money` passed with 100.0% statement coverage. |
| Active fuzz run | Fuzzed split conservation, share balance, output length, and currency preservation using `int64` amounts and 1–32 recipients. | `GOCACHE=/private/tmp/go-common-skill-eval-cache GOFLAGS=-mod=readonly go test ./pkg/money -fuzz '^FuzzSplitPreservesAmountAndBalancedShares$' -fuzztime=5s -parallel=2` passed after 273,116 executions. The run is bounded evidence, not proof over the full domain or a permanent CI campaign. |
| Sensitivity recheck | Removed `Sub`'s currency-mismatch guard in an isolated package copy and ran `go test -count=1 ./pkg/money`. | `TestArithmeticRejectsMismatchedCurrencies/subtract` failed with a zero-valued EUR result and nil error, as intended. This proves the assertion catches that seeded defect; it does not prove every possible regression is detected. |

The evaluation covers the selected package contract and its pure public operations. It does not verify `payment` integration, database behavior, all packages in `go-common`, or every file and page in the research archive. The first fuzz attempt exposed a seed type mismatch at compile time; the seed was made explicitly `int64` and both package and fuzz commands then passed. Statement coverage is reported as execution evidence, not as a correctness score.

## Revisions driven by evaluation

- Made an explicit user exclusion of test planning, edits, review, or execution override the default TDD workflow and stop test-specific work.
- Clarified that a requested full assessment stays within the user's stated boundary and does not imply test execution or test edits.
- Added `open contract` as a status distinct from infrastructure `blocked`.
- Required transaction fault injection to use existing seams or test infrastructure; when none is credible, report the evidence gap instead of adding a production-only switch.
- Distinguished the current user's requested deliverable from a quoted stakeholder suggestion.
- Added practical selection criteria for exhaustive enumeration and a reporting contract for pairwise guarantees and uncovered higher-order combinations.
- Separated evidence status, contract status, and next action in broad assessment maps; added `not assessed` for incomplete inventories and reserved `gap` for completed inventories with no adequate evidence.
- Removed repository-specific model rules from the portable skill; the skill follows each target repository's own architecture.
- Strengthened the Go table example from a count-only assertion to a complete persisted-record oracle, including no-write checks for rejected cases.
- Added reproducible Go order-flake diagnosis: preserve and replay the CI seed with its original test set and repeat count, use distinct seeds for discovery, and isolate shared mutable fixtures instead of accepting sleeps or retries.
- Added a package-level Go case-design guide after the actual `money` package retained a seeded currency-mismatch defect despite 98.9% statement coverage. The guide requires separate evidence for public operations, contract-derived boundaries, independent oracles, and targeted sensitivity checks without making coverage or test count a goal.

## Security and asynchronous forward evaluation

Date: 2026-12-12. Two fresh-context agents used the current skill against focused tests-only requests. They did not edit files or run application tests.

| Scenario | Result | Evidence and limits |
| --- | --- | --- |
| Cross-organization report export | Pass | The agent selected the service/use-case boundary when it owns authorization, with a handler test only if identity-to-organization wiring is the risk. It used distinct organizations and a positive authorized control, required no report disclosure or forbidden effect for the denied case, left response semantics to the existing contract, and stated that the fake cannot prove real database isolation or HTTP authentication wiring. |
| Duplicate event after database commit and broker-ack timeout | Pass | The agent modeled the same stable event ID delivered again after commit and an ambiguous acknowledgement, and did not infer actual broker redelivery from the timeout. It required a durable distinguishing effect to prove single application; it noted that an identical overwrite and final-row assertion may not reveal repeated execution. It limited fake-based evidence to consumer behavior and left transaction durability, SQL isolation, and broker semantics unverified. |

These were strategy-only forward evaluations. They show that the new references route the agent toward the appropriate boundary and expose oracle limitations; they do not prove a real service, database, or broker implementation.

## Specialized-strategy route review

Date: 2026-12-12. A content review checked the new specialized reference against a release-planning scenario with an existing latency objective, a data import that can contain late or duplicate records, and an upcoming schema migration.

| Check | Result | Evidence and limits |
| --- | --- | --- |
| Method selection | Pass by content review | The reference routes latency to a workload-based performance check, import behavior to data invariants, and schema change to version-compatibility and migration evidence. It says to use only methods tied to a concrete risk. |
| Contract and environment | Pass by content review | Thresholds must come from an existing SLO or agreed baseline; supported versions and migration paths come from the actual compatibility contract. It distinguishes local checks from release-environment evidence. |
| Evidence limits | Pass by content review | It does not present snapshots, scans, smoke checks, benchmarks, canaries, or graders as proof of broader behavior. It requires a known-good and known-bad sample for custom evaluators and checkers. |
| Operational bounds | Pass by content review | It rejects uncontrolled production load and unbounded chaos as ordinary tests. It does not add unrelated techniques merely to complete a checklist. |

This was a review of the written guidance, not a fresh-context agent run or an application test. A new independent forward evaluation remains useful before calling this specialized route fully pressure-tested.

## Packaging validation

- `claude plugin validate .` passed and listed `go-harness:testing` among the plugin skills. It emitted the repository-wide missing-icon warning; that warning is unrelated to skill discovery.
- JSON parsing passed for the Codex, Claude, and Claude marketplace manifests. Codex declares `./skills/`; Claude Code's documented default plugin layout scans the root `skills/` directory.
- Every local Markdown reference in `skills/testing/` resolves, and no external source links occur in the installable skill.
- The skill-creator quick validator could not run because PyYAML is unavailable. Ruby's standard YAML parser confirmed the skill frontmatter and required fields.
- A disposable Codex plugin installation was not attempted because the CLI install command would mutate the active user configuration. No cross-host installation claim is made from static validation alone.
- The independent whole-skill review found no blockers and recommended separating evidence status from planned disposition. The assessment-map revision and fresh-context audit scenario addressed that finding; Codex installation remains the outstanding portability check.
- A later whole-skill review noted that TDD red-to-green behavior was not yet evidenced. The separate disposable behavior-change run above now covers that acceptance case.
