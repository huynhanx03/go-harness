# Go-harness quality plan

## Context

Improve go-harness as a self-contained set of reusable Codex and Claude Code skills. The goal is that an agent can take an idea through a useful spec and plan, then build a distinctive, responsive website or carefully refactor an existing one with less corrective work from the user. Testing guidance must produce meaningful, readable frontend and backend tests that detect the behavior they claim to protect.

The repo already has a shared skill package, a public skills CLI path, a workflow skill set, a frontend design skill, React engineering guidance, and a testing skill. The active worktree contains existing uncommitted files; preserve them and change only artifacts needed for this plan.

## Repository findings

- `docs/specs/skill-platform.md` is the existing product contract. It already defines one shared package, the workflow skill inventory, cross-host installation, RabbitLens Vite review, and a separate Next.js product page. This plan extends those acceptance conditions rather than adding a parallel platform spec.
- `skills/frontend-ui-ux/` contains the main design workflow, catalog, scripts, and license notices. `skills/react-engineering/` owns React state, component composition, data flow, Next.js boundaries, and measured performance.
- `skills/testing/` contains the test workflow and conditional references for frontend, backend, Go, reliability, security, distributed systems, and specialized methods.
- `skills/write-harness-skill/` defines skill boundaries, complete reference audits, synthesis, behavior evaluation, and cross-host delivery.
- `.codex-plugin/plugin.json`, `.claude-plugin/plugin.json`, `README.md`, `CREDITS.md`, and `skills/frontend-ui-ux/licenses/` define current package and legal-notice surfaces. Preserve required notices; keep research names and links out of installed instructions.
- The reference area contains 14 top-level repositories and a large mix of skill guidance, notes, code, fixtures, catalogs, assets, archives, and books. Inventory each class and record whether it was read, parsed, indexed, missing, or excluded. Do not present an inventory or heading scan as a full read.
- Repository guidance supplied for this task requires meaningful behavior tests written top-down from the behavior-owning layer. Models and DTOs remain plain data; tests that only exercise constructors, constants, serialization, or copies are excluded.

## Ordered tasks

### 1. Establish a safe baseline and source inventory

- **Outcome:** Preserve current user work and know exactly which references, books, notes, package files, and application checkouts are available.
- **Files:** Record the coverage and rights audit in `docs/skill-evaluations/reference-audit.md`; do not move research source names into installed skill content.
- **Depends on:** Existing platform spec and current checkout.
- **Verification:** Inventory all top-level reference checkouts, revisions, file counts, sizes, symlinks, archives, and licenses. Enumerate current, historical, and mirrored skill entrypoints; follow linked references; classify books and notes by relevant topics. Use `read`, `parsed`, `indexed`, `missing`, or `excluded` with a rationale. Preserve existing dirty and untracked files.

### 2. Complete the applicable guidance audit

- **Outcome:** All material that can change skill decisions for authoring, specs/plans, frontend craft, React implementation, and testing has a traceable disposition.
- **Files:** Update `docs/skill-evaluations/reference-audit.md`; update installed skills only for demonstrated transferable gaps.
- **Depends on:** Task 1.
- **Verification:** Read every in-scope skill entrypoint and linked reference, historical variant, repository instruction, relevant note, and relevant book chapter. Compare duplicates and version drift. Parse structured catalogs and inspect their schemas, provenance, and license. Mark unrelated product implementations, binary assets, dependencies, and historical artifacts with an explicit exclusion reason. For each candidate idea, record `keep`, `adapt`, or `omit`, the decision it changes, and the required rights. Do not claim to have read material marked only as indexed.

### 3. Strengthen the idea-to-delivery workflow

- **Outcome:** Agents guide vague requests to concrete behavior without interrogating users about facts available in the repo, and produce implementation-ready specs and plans when asked.
- **Files:** Review and revise `skills/brainstorm/`, `skills/change-workflow/`, `skills/write-spec/`, `skills/write-design/`, `skills/write-plan/`, `skills/execute-plan/`, `skills/systematic-debugging/`, `skills/verify-work/`, `skills/sync-specs/`, and `skills/archive-change/`; reconcile `docs/specs/skill-platform.md` and this plan. Apply state, branch, credential, and artifact-contract references only where the workflow needs them.
- **Depends on:** Tasks 1–2.
- **Verification:** Exercise a vague greenfield request, a complete behavior change, a behavior-preserving refactor, a project with an existing artifact workflow, and a stateful multi-stage skill that resumes after a partial failure. Check that requirements, acceptance, design decisions, tasks, commands, verification, sync, archive, branch applicability, credential handling, stage artifacts, durable state, retries, and postconditions remain distinct and are only created or executed within authorization. Resolve only observed gaps and preserve existing repository-native lifecycle rules.

### 4. Strengthen frontend design for greenfield and refactor work

- **Outcome:** The skill selects the right mode, derives page scope from the brief or existing product contract, creates a specific visual direction, and improves existing screens without breaking working behavior.
- **Files:** Review and revise `skills/frontend-ui-ux/` references and its review scripts only when evidence identifies a gap. Preserve `skills/frontend-ui-ux/licenses/` and `CREDITS.md`.
- **Depends on:** Tasks 1–3.
- **Verification:** Cover greenfield, existing-product refactor, new screen in an existing product, and review-only requests. Use the spec or plan for route scope; do not invent pages or duplicate an existing route inventory. Inspect each in-scope rendered screen and relevant user states, not only a contact sheet. Check accessibility, responsive behavior, truthful content, performance, component reuse, and product-specific visual hierarchy.

### 5. Strengthen React implementation guidance

- **Outcome:** Agents use the project's React, Vite, Next.js, shadcn/Radix, routing, data, and form conventions while keeping components understandable and performance claims measurable.
- **Files:** Review and revise `skills/react-engineering/` and its references; cross-link `skills/frontend-ui-ux/` only at the visual/implementation boundary.
- **Depends on:** Tasks 1–4.
- **Verification:** Check state ownership, server/client boundaries, async loading/error/empty states, component composition, library reuse, API version fit, accessibility semantics, and measured performance. Reject needless abstraction, duplicated component libraries, unverified dependency upgrades, and speculative memoization.

### 6. Strengthen production-grade testing guidance

- **Outcome:** The testing skill derives a readable, risk-complete case set and selects an honest test boundary and oracle for FE, BE, and full-stack behavior.
- **Files:** Review and revise `skills/testing/` and its references; update `docs/specs/testing.md`, `docs/plans/testing.md`, and `docs/skill-evaluations/testing-skill.md` when the behavior contract changes.
- **Depends on:** Tasks 1–2.
- **Verification:** Cover behavior modes, top-down ownership, test design methods, Go table-driven case selection, React behavior, API contracts, auth, persistence, transactions, external failures, async recovery, concurrency, idempotency, accessibility, browser behavior, determinism, oracle sensitivity, CI liveness, and honest reporting. Keep TDD red evidence distinct from setup failures and first-run passing tests. Assert complete behavior without trivia tests or implementation lock-in.

### 7. Validate the shared package and legal boundaries

- **Outcome:** One self-contained skill set installs and resolves references in both hosts, while required copyright and license notices remain intact.
- **Files:** Update `README.md`, `.codex-plugin/plugin.json`, `.claude-plugin/plugin.json`, `CREDITS.md`, or skill files only where validation demonstrates a needed change.
- **Depends on:** Tasks 3–6.
- **Verification:** Parse frontmatter and manifests, resolve every relative link, inspect packaged files, run available native validators, then install into disposable Codex and Claude locations. Confirm each skill appears once and works without the reference checkout. Do not remove license notices or claim a host installation from a manifest check alone.

### 8. Evaluate a greenfield Next.js website

- **Outcome:** A fresh site built from a concise product brief demonstrates that the workflow delivers a usable, distinctive, responsive first pass without inventing product claims.
- **Files:** Build only in a disposable fixture under `/private/tmp` unless an existing project path is explicitly in scope. Record prompts, decisions, checks, screenshots, and limitations in `docs/skill-evaluations/` without copying external source names into the installed skill.
- **Depends on:** Tasks 3–7.
- **Verification:** Produce the brief/spec/plan before implementation, build the agreed page with the available Next.js stack and installed UI primitives, run its behavior checks and production build, and inspect desktop, narrow, and intermediate widths. Evaluate content truth, primary action, keyboard/accessibility, image behavior, route scope, and performance. If dependencies or browser tooling are unavailable, use the strongest available local path and report the exact gap.

### 9. Evaluate an existing-product refactor in RabbitLens

- **Outcome:** The same frontend guidance improves an existing Vite screen while preserving product behavior, API meaning, component conventions, and recovery states.
- **Files:** Use an isolated worktree or disposable branch of `self/RabbitLens`; do not overwrite existing user changes. Capture evaluation artifacts under a disposable directory and preserve agreed screenshots in the evaluation record only if useful.
- **Depends on:** Tasks 3–7.
- **Verification:** Inspect the existing route, data states, installed components, and tests. Capture a baseline from the same revision and compare identical data, theme, locale, role, and viewport after the refactor. Run relevant UI tests, build/type checks, browser interaction, keyboard, and responsive checks. Verify every route in the agreed scope, not a representative contact sheet alone.

### 10. Run independent expert review and close the loop

- **Outcome:** UI craft, interaction/accessibility, and React implementation have separate evidence-backed passes; test and workflow skills perform as intended in fresh contexts.
- **Files:** Update `docs/skill-evaluations/` and fix only supported findings in the owning skill or fixture.
- **Depends on:** Tasks 8–9.
- **Verification:** Provide the same implementation scope and evidence to two independent UI/UX reviewers and one React reviewer. Each reviewer scores the five gate criteria, cites evidence, and returns PASS or REVISE. Every reviewer must reach 17/20 or higher with no criterion below 3 and no unresolved high-severity finding. Resolve findings and re-review until all pass. Separately check skill positive triggers, boundary requests, missing context, and relevant failure cases. Label self-review as self-review and never as expert approval.

### 11. Finalize evidence and completion state

- **Outcome:** The installed package, evaluation records, and user report agree about what works and what remains unverified.
- **Files:** Reconcile specs, plans, package metadata, evaluations, and README. Preserve unrelated work.
- **Depends on:** Tasks 1–10.
- **Verification:** Re-run applicable structural checks, focused app checks, browser capture, expert review after fixes, and both host installation checks. Report source coverage by status, package rights, exact commands and outcomes, screenshots, bugs found, remaining risks, and any unavailable validation. Mark this goal complete only when required acceptance criteria pass.

## Requirement-to-task map

| Platform acceptance | Owning tasks |
| --- | --- |
| Idea to delivery workflow | 2–3, 10 |
| Spec/plan correctness and native lifecycle | 3, 10 |
| Frontend greenfield and refactor behavior | 4, 8–10 |
| React architecture and component/library reuse | 5, 9–10 |
| Frontend/backend test quality | 6, 8–10 |
| Codex/Claude installation and source independence | 1–2, 7, 11 |
| License and source-use obligations | 1–2, 7, 11 |

## Risks and open decisions

- The reference collection is large and includes unrelated product code, binaries, historical variants, generated copies, and localized material. Use explicit coverage statuses and do not claim a byte-for-byte review where only guidance was in scope.
- Network access may prevent installing a fresh Next.js starter or plugin. Prefer local cached dependencies and disposable locations; report unavailable external validation without altering active user configuration.
- RabbitLens may have existing uncommitted work. Isolate the trial and preserve the user's current checkout.
- Visual quality is evaluated by rendered evidence and independent reviewers, not by line count, catalog size, self-review, or a single screenshot.
- Keep required license notices even when the installed skill contains no source links or names.

## Completion record

Local acceptance checks completed on 2026-12-12:

- The applicable reference and book audit is reconciled in [`../skill-evaluations/reference-audit.md`](../skill-evaluations/reference-audit.md), including explicit `read`, `parsed`, `indexed`, and `excluded` boundaries.
- The skill set was exercised through a fresh Next.js brief/spec/plan and production build, and through the RabbitLens Vite refactor with matching dark-theme route captures and independent UI, interaction, and React reviews. Evidence and remaining browser/broker limits are recorded in the evaluation files.
- RabbitLens passed 227 Vitest files / 712 tests, production build, lint, typecheck, formatting, focused detail checks, route parity capture, all 38 Chromium E2E tests, and the isolated 8-test shell subset.
- Claude and Codex native plugins and the public skills CLI path were installed into disposable configurations. All four installed skill trees matched the canonical 147-file source tree by SHA-256.
- Required licenses and asset-level rights metadata remain intact. Installed skill instructions contain no research-repository names or links; official API links used for version-sensitive guidance remain in the frontend catalog.

The GitHub installation route was exercised from a local checkout because this work did not publish a release. No commit, push, or deployment was made. Firefox and WebKit browser binaries and a live RabbitMQ broker were unavailable, so those environments remain outside the verification evidence.
