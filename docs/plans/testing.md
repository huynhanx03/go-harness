# Testing skill implementation plan

## Context

Implement the approved behavior in [`docs/specs/testing.md`](../specs/testing.md) as one shared `testing` skill with focused references. The original skill-authoring plan did not authorize application testing; the user's later go-harness quality goal separately authorized the RabbitLens trial recorded in [`docs/skill-evaluations/testing.md`](../skill-evaluations/testing.md).

## Execution record

- The original entrypoint, README registration, and skill-platform inventory are in place. The current skill uses a short router with focused references; the entrypoint length alone does not represent the detail available to the agent.
- This revision adds workflow-selection and reliability/isolation guidance, expands test-oracle and CI-gate checks, and adds dedicated security and distributed/async references. The updated security and asynchronous acceptance scenarios passed fresh-context forward evaluations; the results and their limits are recorded in [`docs/skill-evaluations/testing-skill.md`](../skill-evaluations/testing-skill.md).
- A source-coverage correction found that the prior completion message overstated what had been read. The current update adds `specialized-testing.md` for risk-triggered accessibility, visual, performance, compatibility, data-quality, exploratory, resilience, release, AI-evaluation, and mutation-sensitivity guidance. The earlier statement that every file and every book page had been read was inaccurate; the audit now distinguishes testing guidance from unrelated source code and assets.
- Three representative baseline scenarios were evaluated before authoring. Ten fresh-context candidate prompts, including repeats after revisions, a disposable seeded-defect exercise, and a separate TDD red-to-green behavior-change run were completed; details are in [`docs/skill-evaluations/testing-skill.md`](../skill-evaluations/testing-skill.md).
- A follow-up review strengthened the Go table example's persistence oracle and added seed-preserving guidance for order-dependent failures; paired baseline and candidate pressure results are recorded in [`docs/skill-evaluations/testing-skill.md`](../skill-evaluations/testing-skill.md).
- A real-package evaluation found that `go-common/pkg/money` had 98.9% statement coverage while tests missed a `Sub` currency-mismatch regression. Task 11 adds operation-level case-design guidance, boundary regressions, and a bounded invariant fuzz target. Package tests pass at 100.0% statement coverage; the focused mismatch assertion fails against the seeded defect in a disposable copy. Evidence and limits are recorded in [`docs/skill-evaluations/testing-skill.md`](../skill-evaluations/testing-skill.md).
- Claude strict validation passed with one optional missing-icon warning. Native Claude and Codex plugins were installed from the local checkout into disposable configuration roots; the public skills CLI installed all fourteen skills to disposable Codex and Claude project paths. Each host copy contained 147 skill files with exact SHA-256 parity against the canonical `skills/` tree.
- The authorized RabbitLens trial, fresh Next.js evaluation, and their checks are recorded in [`docs/skill-evaluations/frontend-craft.md`](../skill-evaluations/frontend-craft.md), [`docs/skill-evaluations/greenfield-site.md`](../skill-evaluations/greenfield-site.md), and [`docs/skill-evaluations/testing.md`](../skill-evaluations/testing.md). These application checks are separate from the testing-skill pressure tests below.

## Repository findings

- The shared skill path is `skills/testing/`.
- At plan time, the existing skill and references `frontend.md`, `backend.md`, and `techniques.md` were early drafts; the implementation rewrote them and added Go and audit references.
- `README.md` already lists the `testing` skill.
- `docs/skill-evaluations/testing.md` is an existing RabbitLens product-test pilot. It is not an evaluation of the testing skill itself and must remain intact.
- `.codex-plugin/plugin.json` points to the shared `skills/` directory. Claude's plugin manifest has no explicit path; the native validator confirmed the default root `skills/` scan.
- At plan time, `docs/specs/skill-platform.md` listed thirteen skills and omitted `testing`; it now lists fourteen.
- The working tree has existing untracked and modified files. Preserve unrelated work and limit edits to the testing skill, its platform registration, and the documented skill-evaluation artifacts.

## Ordered tasks

### 1. Establish skill behavior before authoring

- **Outcome:** Capture how the current skill behaves on representative prompts before changing it.
- **Files:** Create `docs/skill-evaluations/testing-skill.md` for the prompt set and results. Use disposable project fixtures under `/tmp`; do not alter application code or overwrite the existing RabbitLens pilot.
- **Depends on:** The approved requirements and acceptance scenarios in `docs/specs/testing.md`.
- **Verification:** Run representative baseline prompts for Go risk planning, frontend behavior, and full-stack assessment before authoring. Record observed scope, test choices, oracle quality, and unsupported claims in `docs/skill-evaluations/testing-skill.md`; add post-authoring scenarios for test-only scope, explicit exclusions, decision-space reduction, and seeded defect sensitivity.

### 2. Rewrite the entrypoint as a request router

- **Outcome:** The skill selects the right mode, scope, shared workflow, guardrails, and reference files without loading every detail for every task.
- **Files:** Rewrite `skills/testing/SKILL.md`.
- **Depends on:** Task 1 baseline and the mode definitions in the spec.
- **Verification:** Check every mode against the corresponding acceptance scenario. Confirm the skill derives technical choices from repository evidence instead of asking the user to choose frameworks or techniques; it asks only for material product-contract, scope, or authorization gaps. Confirm a focused request does not trigger full-repository discovery, tests-only requests preserve production code, and unrelated tasks do not activate the skill.

### 3. Build the case-discovery and risk-to-test guide

- **Outcome:** Agents systematically discover applicable cases, choose a test design and organization based on the behavior and risk, and make omissions visible instead of defaulting to one technique.
- **Files:** Rewrite `skills/testing/references/techniques.md`.
- **Depends on:** Task 2 entrypoint structure.
- **Verification:** Review case-discovery examples for valid and invalid classes, boundary points, feasible rule combinations, states and sequences, permissions, consequential side effects, partial failure and recovery, time, and concurrency. Review selection guidance for model-based sequences, pairwise selection, properties, fuzzing, failure injection, test doubles, and snapshots. Confirm high-risk omissions need reasons, infeasible combinations are excluded, pairwise guarantees and uncovered interactions are reported, test seams represent real variation rather than production-only hooks, and broad audits distinguish evidence status from next action and open contracts.

### 4. Expand frontend, backend, and Go guidance

- **Outcome:** Each stack-specific reference provides useful decisions without prescribing tools absent from the repository.
- **Files:** Update `skills/testing/references/frontend.md` and `skills/testing/references/backend.md`; create `skills/testing/references/go.md`.
- **Depends on:** Task 3 terminology and selection guide.
- **Verification:** Review frontend examples for rendered user behavior, form equivalence classes and boundaries, pending/empty/success/error states, keyboard/accessibility, responsive behavior, supported browsers, async ordering, and visual snapshots. Review backend examples for HTTP or RPC contracts, authorization and trust boundaries, persistence, transactions, concurrency, idempotency, async work, partial failure, and recovery. Review Go examples for complete named table cases, shared versus different test shapes, useful failure output, subtest isolation, fixtures, `httptest`, real database boundaries, fakes, fuzzing, and race-test limits. Check that each example is readable without hiding its behavior in helpers, exercises the behavior-owning boundary, and does not promote a local architecture rule into a universal constraint.
- **Follow-up verification:** Review the table oracle against an incorrect persisted-field defect and confirm the full-record comparison detects it. In a fresh-context flaky-order scenario, check that the guidance retains and replays the seed with the original repeat semantics, does not mistake `-count` for fresh orders, uses filters only for diagnosis after exact replay, and rejects sleep or green retry as a fix.

### 5. Add full-audit and test-quality guidance

- **Outcome:** An explicit repository-wide request produces a traceable risk inventory and an honest evidence report; reliability checks are applied when useful.
- **Files:** Create `skills/testing/references/audit-and-quality.md`.
- **Depends on:** Tasks 2–4.
- **Verification:** Map a full frontend/backend assessment to route, API, data, worker, external-service, and CI inventories within the user's stated scope. Require a case-coverage map that marks existing evidence, new tests, justified omissions, blockers, and unresolved contracts. Confirm the guide prioritizes risk without silently dropping high-risk cases or claiming every surface received the same depth of testing. Include failure triage, test collection, deterministic execution, mutation or fault-injection use, coverage interpretation, readable failure reports, and report structure without universal quotas.

### 6. Reconcile platform registration and relative references

- **Outcome:** The skill remains a single installable capability with discoverable files across Codex and Claude Code.
- **Files:** Update `docs/specs/skill-platform.md` to list `testing` and correct the skill count; update `README.md` only if its current description does not match the final trigger; update host metadata only if packaging verification shows a real discovery gap.
- **Depends on:** Tasks 2–5.
- **Verification:** Resolve every relative reference from `skills/testing/SKILL.md`. Inspect both plugin manifests and follow the README's documented installation path in clean disposable Codex and Claude configurations where available. Report unavailable host tooling instead of treating a manifest parse as proof of installation.

### 7. Pressure-test and revise the skill

- **Outcome:** The same scenarios show that the skill improves test decisions without broadening scope or inventing evidence.
- **Files:** Update the skill references and `docs/skill-evaluations/testing-skill.md` only where a concrete scenario exposes a failure. Keep disposable application fixtures outside the repository unless a small stable fixture is needed for repeatable evaluation.
- **Depends on:** Tasks 1–6.
- **Verification:** Repeat the baseline prompt set with the skill in clean contexts. Include seeded defects for test-sensitivity checks and restraint cases for tests-only, focused scope, unsupported dependencies, already-passing characterization tests, and unrelated work. Review whether the agent considered the applicable case dimensions, selected a justified set, produced readable tests with useful diagnostics, and disclosed omissions. Confirm behavior-level red claims have observed command evidence; a fabricated or setup-only red is a critical failure. Resolve critical failures and rerun affected cases. Report remaining minor limitations instead of hiding them behind an aggregate score.

### 8. Add deep guidance for security and distributed workflows

- **Outcome:** Security and asynchronous-system tasks receive enough detail to test the enforcing boundary and failure history without loading that detail for unrelated work.
- **Files:** Add `skills/testing/references/security-and-boundaries.md` and `skills/testing/references/distributed-and-async.md`; route to them from the entrypoint and relevant backend sections. Refine `backend.md` and `go.md` only where RPC or boundary behavior needs stack-specific detail.
- **Depends on:** Tasks 3–5 and acceptance scenarios 21–22.
- **Verification:** For security, confirm the guide derives cases from an actual trust boundary, checks both allowed and denied behavior, and asserts no protected disclosure or side effect on denial. For distributed work, confirm it separates contracts from broker/database semantics, identifies commit/ack crash windows, distinguishes retryable failure from unknown outcomes, preserves event/schema compatibility, and states the limits of simulated topology or fake dependencies. Do not recommend production fault injection or use sensitive production data as an ordinary test fixture.

### 9. Re-run independent forward evaluations

- **Outcome:** Fresh agents can select the right references and apply the new security and distributed guidance without being primed with the intended answer.
- **Files:** Update `docs/skill-evaluations/testing-skill.md` only after reviewing the actual candidate outputs.
- **Depends on:** Task 8.
- **Verification:** Run a security-sensitive tests-only scenario and an asynchronous Go recovery scenario in fresh contexts. Check scope, behavior-owning boundary, complete observable oracle, real-versus-fake limits, contract uncertainty, and whether the agent avoids test-only production hooks or invented guarantees. Revise only for observed gaps and rerun the affected scenario.

### 10. Add conditionally loaded specialized test strategies

- **Outcome:** The skill can recommend specialized evidence when a concrete risk calls for it, without turning every test request into an unbounded checklist.
- **Files:** Add `skills/testing/references/specialized-testing.md`; route to it from `skills/testing/SKILL.md`; update this spec, plan, and evaluation record.
- **Depends on:** Tasks 3, 5, 7, and source review of test-strategy and evaluation material.
- **Verification:** Review acceptance scenario 23 against the new reference. Confirm it derives objectives and thresholds from contracts, distinguishes evidence tiers and environments, avoids production load or chaos without explicit bounded authorization, and states the limits of accessibility scans, snapshots, benchmarks, canaries, and graders. Confirm no source repository names or links enter the installable skill.

### 11. Deepen Go package case design

- **Outcome:** A developer can assess a reusable Go package operation by operation, derive a complete but risk-scoped case set, and distinguish line coverage from tests that detect defects.
- **Files:** Add `skills/testing/references/go-case-design.md`; route to it from `skills/testing/SKILL.md` and `skills/testing/references/go.md`; add the package-sensitivity requirement and acceptance scenario to `docs/specs/testing.md`.
- **Depends on:** Existing Go guidance, the package contract, current tests, and the repository's test rules.
- **Verification:** Review the selected package's contract and existing evidence before editing. Add only tests for meaningful missing behavior. Run the requested package tests, then seed a realistic defect in a disposable copy and confirm the new test fails for the expected assertion. Record the baseline, changes, commands, observed results, and limits in `docs/skill-evaluations/testing-skill.md`. Preserve unrelated working-tree changes and do not alter correct production behavior to manufacture a red phase.

## Requirement-to-task map

| Spec requirement | Owning tasks |
| --- | --- |
| R1 Request modes and scope | 1, 2, 7 |
| R2 Contract and repository discovery | 2, 5, 7 |
| R3 Risk-to-observable evidence | 2, 3, 5, 7–10 |
| R4 Technique selection | 3, 4, 7–10 |
| R5 Frontend testing | 4, 7 |
| R6 Backend testing | 4, 7, 8, 9 |
| R7 TDD behavior | 2, 7 |
| R8 Determinism and independence | 3–5, 7–9 |
| R9 Execution and reporting | 2, 5, 7–9 |
| R10 Portability and constraints | 2, 4, 6–10 |
| R11 Specialized methods | 3, 5, 7, 10 |
| R12 Go package test design | 2, 3, 4, 7, 11 |

## Verification

- Use the existing skill-authoring validation workflow if the repository provides one; do not add a dependency just to validate prose.
- Check frontmatter, relative links, directory names, English-only content, and absence of source-repository links in the installed skill.
- Inspect Bash examples, if any, and remove comments as required.
- Run the same prompt suite before and after skill changes; preserve transcripts or structured findings sufficient to review decisions and scope.
- Verify that generated tests in seeded-defect fixtures actually fail when the named defect is present. A static pattern check alone is not evidence of test sensitivity.
- Validate shared discovery in both hosts when the necessary tools are available. Do not claim cross-host installation from file presence alone.

## Risks and open decisions

- **Host discovery:** Codex declares the shared `skills/` path. Claude Code's default plugin layout scans the root `skills/` directory, confirmed by the official plugin validator. No extra manifest path is needed.
- **Eval ceiling:** Some prompt cases may already be handled well without the skill. Compare paired baseline and skill behavior and avoid claiming broad improvement from saturated or one-off results.
- **Source drift:** Framework APIs can change. Examples should follow the project's installed framework version when used, and the skill should not encode a package default that contradicts the repository.
- **Scope:** Skill pressure tests validate skill behavior. Applying the finished skill to RabbitLens is a separate task and remains out of scope here.
