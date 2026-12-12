# Audit and test quality

Read this guide when the user asks for a whole-repository assessment, review of an existing test suite, test-gate verification, mutation or fault-injection evidence, or a comprehensive report.

## Run the right size of audit

A focused request traces only the affected behavior. A full audit inventories every applicable frontend and backend surface within the user's stated assessment boundary. When the user names specific systems, journeys, or routes, do not expand the audit to unrelated parts of the repository. Do not run a broad audit by default, and do not claim comprehensive coverage from a few representative paths. An assessment may be review-only; inspect existing test and CI definitions as evidence, but execute checks or change tests only when the request authorizes that work.

### Full-repository inventory

Inspect and record the applicable surfaces:

| Surface | Inventory |
| --- | --- |
| Frontend | Every route/page or screen; feature entrypoints; forms, dialogs, navigation, protected actions; supported viewports and browsers; data, loading, empty, error, stale, and recovery states |
| Backend | Every API endpoint and protocol entrypoint; handlers, services/use cases, authorization boundaries, external adapters, and public contracts |
| Persistence | Database engines, tables or schemas, migrations, constraints, transaction ownership, caches, and data-retention behavior |
| Asynchronous work | Jobs, consumers, event handlers, webhooks, outbox/inbox, retries, scheduling, and failure recovery |
| Dependencies | External APIs, brokers, filesystems, clocks, randomness, and services that affect user-visible or durable results |
| Existing evidence | Unit/component/integration/contract/E2E suites, fixtures, build tags or environment gates, skip/retry settings, test commands, CI workflows, and reported historical defects |

Trace critical user journeys across frontend action, request contract, identity and permission checks, business rule, persistence or side effect, asynchronous work, and final user-visible result. Use code, route tables, schemas, API definitions, requirements, and tests as evidence. Mark unresolvable product behavior as an assumption or question; do not invent it.

## Build a risk-to-evidence map

For every route, endpoint, asynchronous entrypoint, and data boundary in the requested scope, record existing evidence separately from contract status and planned disposition.

Evidence status:

- **Not assessed:** the scoped inventory or verification is still in progress; identify what remains to inspect. Do not use this as a final status for a completed assessment.
- **Covered:** an identified test runs and asserts the relevant behavior at a suitable boundary.
- **Partial:** a test exists but omits a material case, uses an insufficient substitute, or proves only part of the contract.
- **Gap:** after the scoped inventory is complete, no useful current test or verification exists for a material risk.
- **Blocked:** evidence could not be obtained because a named service, credential, environment, browser, or tool is unavailable.
- **Not applicable:** the surface or risk is absent from the inspected repository, with evidence for that conclusion.

Record whether the contract is resolved or open. If it is open, describe the unresolved expected behavior and its impact; do not encode a guess. Record a next action for the test work: retain adequate evidence, add a test, defer with a reason, resolve the contract, or take no action for a non-applicable risk.

Use a compact table for meaningful risks:

| Surface / behavior | Defect or invariant | Important cases | Test boundary and oracle | Contract status | Existing evidence / status | Next action | Priority |
| --- | --- | --- | --- | --- | --- |

Risk priority should reflect impact, likelihood, exploitability, data sensitivity, change history, and blast radius. Use qualitative priorities unless the project has an established risk model. Do not let a low line-coverage number or a large route count replace judgment.

For a comprehensive case inventory, each material behavior must have an evidence status, a contract status, and a next action. High-risk cases cannot disappear into a generic “covered” claim.

## Review whether tests can detect defects

Read the test and its fixture, then ask:

1. Which user-visible or system-visible behavior does this test own?
2. What realistic defect should make it fail?
3. Does the expected result come from a source independent of production logic?
4. Is the test at a boundary that can observe the promised effect?
5. Does it assert important side effects and forbidden effects?
6. Could it pass if the rule were removed, inverted, bypassed, or applied to the wrong identity?
7. Is setup isolated, deterministic, and representative of the case name?
8. Can a reviewer understand the case and diagnose failure without tracing opaque helpers?
9. Is the test actually collected and executed by the project's command or CI lane?

Classify findings by concrete evidence and consequence. Examples of weak evidence include asserting only that a call occurred, deriving `want` through the production function, snapshotting a page instead of checking its behavior, mocking both sides of an integration flow, testing a DTO assignment, or ignoring a durable side effect.

For high-risk behavior with uncertain test sensitivity, use the cheapest credible defect experiment: temporarily remove or invert a rule in a disposable copy, inject a failure at the named boundary, or run a supported mutation tool. Verify that the intended test fails for the behavior under review. Restore the disposable copy and report exactly what was changed. Mutation evidence supplements design review; do not impose a universal mutation score or chase survivors unrelated to user risk.

## Verify the test gate

When test execution is requested:

1. Find the actual local and CI commands, required services, tags, projects, filters, and environment variables.
2. Run the closest relevant test, then related suites, then the broader requested gate.
3. Confirm the intended tests were collected, assertions executed, and a failing assertion produces a nonzero command result.
4. Inspect skip, retry, quarantine, build-tag, and conditional-test behavior where they can make a green gate misleading.
5. Investigate the first failure before retrying. A retry that passes is evidence of variability, not proof that the initial result was irrelevant.
6. If a required dependency is missing, continue independent checks and mark only the dependent evidence as blocked.

Never turn a failed command green with `|| true`, swallowed errors, hidden retries, deleted tests, weaker assertions, automatic snapshot updates, or an unreported skip. Do not claim that static inspection, test-file presence, or line coverage proves a test ran.

For a suite or CI audit, verify **liveness**, **reachability**, and **failure propagation** separately:

- **Liveness:** identify each test lane, exact command, trigger, last execution, nonzero collection count, plausible duration, and required runner/dependency. A green job that never started, ran no tests, or only reports warnings is not evidence that the suite passed.
- **Reachability:** inspect runner include patterns, workspace filters, browser projects, build tags, environment gates, credentials, OS constraints, and conditional workflow steps. Confirm the intended tests compile and are selected in a lane that provides their prerequisites. A skip is acceptable only when it is explicit, expected, and visible in the report; required CI evidence must fail or clearly block when its capability is missing.
- **Failure propagation:** confirm a failing test exits nonzero and the CI step preserves that status. Check for `continue-on-error`, ignored exit codes, empty target sets, fail-open dependency imports, thresholds the tool ignores, and reports no one reviews. If the gate itself is consequential, plant one reversible violation in a disposable copy and confirm the gate detects it.

Collection counts from a runner and CI may differ because of file patterns, projects, build tags, or test naming conventions. Compare collection using the exact CI configuration when that risk exists. Do not add a permanent guard for a one-time audit finding unless the configuration is likely to drift again.

## Use quality diagnostics in proportion to uncertainty

Start with the cheapest evidence for the question:

1. Inspect the test and its actual subject path; name a plausible defect and predict which assertion should fail.
2. For a changed behavior, run the new test against the pre-fix state and confirm it fails at the expected assertion.
3. If sensitivity remains uncertain, temporarily seed one behavior defect in a disposable copy or worktree and run the smallest relevant test selection. Record which tests detect it and restore the copy.
4. Use a mutation tool only when a concrete question remains and its operator, scope, runtime, and survivor triage cost are justified.

For custom test infrastructure—generators, schema validators, policy checks, auto-fixers, snapshot tools, or evaluation graders—test the checker with a known-good case, a known-bad case, and a near miss when false positives matter. A regex that matches the fixture it was written for is not sufficient evidence that the checker detects the intended behavior.

Treat mutation output as individual evidence, not a quality score. Separate killed mutants from actual survivors, equivalent changes, compile errors, timeouts, no-coverage cases, and infrastructure failures using the tool's definitions. Do not demand every test that imports a function to fail when that function changes; the behavior-owning test should detect the relevant regression. Do not couple a test to a private helper solely to kill a mutation that callers cannot observe.

## Triage a failed run before changing the suite

Capture the exact command, test filter, runtime/toolchain, relevant environment, seed, and first useful error. Trace the first incorrect value or event backward to its source across handler, service, adapter, persistence, and external boundaries. Decide whether the failure is a real product defect, an incorrect test oracle, a broken fixture, a collection/runner problem, an unavailable dependency, or an open contract.

Do not change expected results because the implementation currently produces a different value. First compare the assertion with the contract. If the contract is unclear, separate the observed behavior from the desired behavior and report the decision that remains. If a flaky test passes on retry, preserve the original failure as evidence and continue diagnosing it; retries are not a root-cause fix.

## Interpret evidence precisely

- **Code coverage** locates executed code. It does not establish that assertions detect wrong results.
- **Scenario coverage** maps requirements and risks to cases and evidence. It can still have a weak oracle.
- **Mutation or fault injection** tests whether selected checks detect selected defects. It does not prove all bugs are caught.
- **Race detection** finds data races in executed schedules. It does not prove transaction isolation or all concurrency behavior.
- **Fuzzing** tests generated input against an oracle. Replaying saved seeds does not show that a fuzz campaign ran.
- **E2E passing** proves only the tested journey, data, environment, and boundary configuration.
- **Snapshots** show rendered or serialized differences for the captured case; they do not prove semantic correctness.

Report each type only when it was actually measured or executed. Avoid a single coverage percentage as the quality conclusion.

## Keep reports reviewable

### Test strategy or audit

Report:

- Scope and repository surfaces inspected.
- Highest-priority risks and the scenarios that would expose them.
- Current test evidence and the boundary it covers.
- Selected tests, with the behavior and oracle each will verify.
- Justified omissions, deferred cases, blockers, and assumptions.
- Test commands to run if execution is requested.

### Test implementation or verification

Report:

- Files changed and behavior each test protects.
- Commands actually run and their results.
- Behavior-level red/green evidence when TDD was used.
- Confirmed bugs with expected versus actual behavior and reproduction.
- Failed or blocked checks and independent checks that still ran.
- Untested scenarios and residual risk, including limits of mocks, snapshots, coverage, or environment.

Do not claim “all cases covered” unless the requested inventory has a status for every material case and no high-risk gap is hidden. Do not assign a numeric score unless the user asks.

## Independent review

For a security-sensitive, financially consequential, highly concurrent, or whole-repository assessment, request a fresh review when the host has an independent reviewer and the review can add domain-specific evidence. Give the reviewer the relevant contract, case map, code/tests, and explicit review questions without telling them the intended conclusion. Resolve or report material findings before declaring the review complete. For routine focused work, a separate self-review pass is sufficient.
