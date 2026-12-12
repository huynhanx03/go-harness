---
name: testing
description: Use when planning, writing, running, or reviewing software tests, applying TDD to a behavior change, investigating flaky or weak tests, assessing frontend, backend, and full-stack evidence, or selecting a specialized testing method for a concrete risk.
---

# Testing

Design tests that expose defects in behavior users or other systems rely on. Cover every material case in scope, keep each test easy to understand, and report evidence without overstating it.

## Choose the request mode

| Request | Work mode |
| --- | --- |
| Plan test coverage | Inspect the requested behavior and produce a risk-to-evidence plan. Do not edit source or test files. |
| Write or change tests | Inspect the owning behavior, derive cases, write tests using project conventions, and run only the checks authorized by the request. |
| Tests only | Add or improve tests without changing production code. Report any product defect a test exposes. |
| Review test quality | Find concrete missing behavior, weak or tautological oracles, and tests that do not reach the real subject; support findings with evidence. |
| Upgrade or detect weak tests | Repair the requested test gaps or locate concrete anti-patterns such as skipped tests, inert gates, vacuous assertions, hidden retries, or mock drift. |
| Full repository assessment | Inventory the requested frontend and backend surfaces, map risks and current evidence, then implement and run checks only when requested. |

Treat `tests only`, read-only review, and plan-only as constraints on every mode. Do not turn a focused request into a repository-wide audit. Infer technical choices from the repository and testing expertise; ask only when unresolved product behavior, scope, or authorization cannot be established from available evidence.

The user's test scope controls the workflow. If the user explicitly excludes test planning, edits, review, or execution, honor that boundary. Do not inspect unrelated tests, create a test case inventory, or apply TDD unless that work is authorized or necessary to complete the requested task. Mention a material verification limit only when it affects the requested result.

If the task does not request testing and explicitly excludes it, stop after honoring that boundary. Do not continue through the test workflow below.

## Work from behavior to evidence

1. **Set the boundary.** Identify the requested change, affected behavior, and whether the user wants a plan, implementation, review, execution, or full audit. Treat quoted stakeholder suggestions as context; follow the current user's requested deliverable and authorization. If the user asks for a risk strategy broader than a proposed test deliverable, explain the broader risks without implementing beyond the authorized scope. Respect repository instructions and existing specifications.
2. **Inspect the contract and owner.** For authorized test work, read the relevant requirements, entrypoints, implementation, schemas or API contracts, nearby tests, package scripts, and CI configuration. Trace the behavior to the highest layer that owns the promise. For full assessments only, inspect the complete user-defined surface inventory in the audit guide below. If testing is explicitly out of scope, inspect only what the requested task requires.
3. **Build the case inventory.** Read [Test design and case selection](references/techniques.md). Derive candidate cases from the contract, input partitions and boundaries, decision rules, states and sequences, permissions, side effects, dependency failures, recovery, concurrency, and prior defects. For focused work, keep a compact list that distinguishes existing evidence from the planned action. For broad assessments, use separate evidence-status and next-action fields, and mark unresolved contracts separately. Use `not assessed` while inventory is incomplete; mark a `gap` only after the scoped inventory confirms no adequate evidence. Never silently omit a high-risk case.
4. **Choose the test level and oracle.** Test at the behavior-owning boundary with an expected result independent of the implementation. Use the real dependency when its behavior is part of the promise; use a fake or mock only for control or isolation, and state what it cannot prove. Avoid duplicating the same assertion at every layer.
5. **Write for diagnosis.** Name tests after the behavior and meaningful condition. Make setup, action, and result easy to find. Keep inputs and expectations visible; hide only irrelevant setup in helpers. Each test should have a concrete defect it would catch and useful failure output.
6. **Execute and report.** Follow the user's execution scope and project commands. Confirm the intended tests were discovered and the assertions ran. Diagnose failures before changing code or expectations. Report actual commands and results, defects, measured coverage if measured, untested cases, and limits.

Load the narrowest relevant guide:

- Read [Frontend](references/frontend.md) for React, browser, form, accessibility, responsive, or visual behavior.
- Read [Backend](references/backend.md) for API, authorization, persistence, external services, transactions, or asynchronous behavior.
- Read [Security and boundaries](references/security-and-boundaries.md) for authentication, authorization, tenant isolation, untrusted input, privacy, or abuse risks.
- Read [Distributed and asynchronous testing](references/distributed-and-async.md) for RPC or message contracts, event consumers, brokers, outboxes, retries, long-running workflows, or recovery across services.
- Read [Go](references/go.md) for Go test structure, table-driven cases, fixtures, fuzzing, concurrency, or database testing.
- Read [Go package test design](references/go-case-design.md) when starting or auditing a reusable Go package, deriving cases across exported operations, or choosing between examples, exhaustive checks, properties, fuzzing, and mutation evidence.
- Read [Workflow selection](references/workflow-selection.md) when deciding between TDD, characterization, tests-only work, structural refactoring, or acceptance testing.
- Read [Reliability and isolation](references/reliability-and-isolation.md) for fixtures, nondeterminism, async work, retries, time, concurrency, or flaky tests.
- Read [Specialized testing](references/specialized-testing.md) for accessibility or visual checks, performance and capacity, compatibility or migrations, data quality, exploratory sessions, release checks, or AI-system evaluations.
- Read [Audit and quality](references/audit-and-quality.md) for whole-repository audits, CI evidence, suite reviews, mutation checks, or reporting.

## Apply TDD when the work calls for it

For an authorized behavior change or bug fix where tests are in scope, use the repository's TDD convention when the contract and observable boundary are clear. Work in one meaningful vertical slice at a time: write the behavior test, run it and inspect why it fails, implement the smallest correct change, then rerun. Review the design after the slice is green; TDD is a feedback discipline, not a substitute for architecture or product reasoning. A compile error, broken fixture, or test-runner failure is not a behavior-level red. An explicit test exclusion overrides this default; do not add or execute tests under the label of TDD.

When adding tests to already implemented behavior, documenting existing behavior, or doing tests-only work, a test may pass on its first run. Do not delete or rewrite working production code just to manufacture a red phase, and do not claim TDD unless the intended behavior test was observed failing first. For undocumented legacy behavior, distinguish a characterization of what exists from a test of what should exist before changing expectations.

## Preserve test integrity

- Follow the target repository's architecture and test rules. Start at the highest layer that owns the behavior; add lower-level tests only for complex logic that is hard to reach from above.
- Do not add tests for constructors, constants, exact error wording, simple model copies, or serialization without behavior.
- Do not weaken assertions, skip failures, hide failures with retries, update snapshots blindly, or change production code only to make tests pass.
- Do not use fixed sleeps as synchronization. Do not claim race, fuzz, mutation, performance, browser, or end-to-end evidence that was not actually run.
- Do not impose a coverage target, test count, test-level ratio, or numeric score unless the user or repository requires it.
- Keep tests readable and maintainable: arrange, act, and assert one primary behavior; use several assertions when they establish that behavior's complete contract.

## Stop and explain a limit

If expected behavior is genuinely ambiguous and repository evidence cannot resolve it, state the smallest unresolved decision and its impact before asserting that behavior. If a service, credential, browser, database, or tool is unavailable, continue independent checks and name exactly which claim remains unverified. Do not describe a plan as executed work or a passing test as proof of untested behavior.
