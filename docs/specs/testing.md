# Testing skill

## Outcome

A developer can use one shared `testing` skill to plan, write, review, or improve tests across frontend, backend, and full-stack behavior. The skill follows the repository's conventions and returns evidence sized to the requested scope.

## Current behavior

The skill now has a request router and focused references for test design, frontend, backend, Go, reliability, workflow selection, audits, security, and distributed or asynchronous systems. This revision adds conditionally loaded guidance for specialized quality strategies without copying source catalogs into the installable skill.

## Scope

- Maintain one installable `testing` skill under `skills/testing/` for Codex and Claude Code.
- Support test strategy, test authoring, review or improvement of existing tests, and explicit full-repository assessment.
- Cover frontend, backend, Go-specific practices, and end-to-end journeys when relevant to the request.
- Cover security-sensitive and distributed or asynchronous behavior with deeper references loaded only when the task reaches those boundaries.
- Cover specialized methods such as accessibility, visual, performance, compatibility, data-quality, exploratory, release, and AI-system evaluation only when they answer an identified risk.
- Load detailed guidance from focused references instead of putting the full playbook in the entrypoint.
- Use existing project tools, test conventions, dependencies, architecture, and user scope.

## Non-goals

- Testing or refactoring RabbitLens as part of authoring this skill.
- Running a repository-wide assessment for every focused test request.
- Requiring every test level, technique, or failure category for every change.
- Imposing a universal coverage percentage, test count, or numeric quality score.
- Adding a new test framework, runtime dependency, or skill-installation CLI.

## Requirements

### R1. Route by request and scope

The skill distinguishes strategy planning, test writing, review or improvement, and explicit repository-wide assessment. A tests-only request preserves production code even when a new test exposes a product defect. Focused requests inspect the affected path; a full inventory is reserved for an explicit broad assessment. An explicit user exclusion of test planning, changes, review, or execution overrides the default TDD workflow. Quoted stakeholder suggestions do not expand or narrow the current user's request; the skill follows the user's deliverable and authorization.

### R2. Understand the contract before selecting tests

For the selected scope, the skill inspects applicable instructions, requirements, routes or entrypoints, API contracts, data ownership, dependencies, existing tests, and test commands. It separates verified behavior from assumptions and does not invent requirements or architecture.

The skill makes test-design and tooling decisions from repository evidence and testing expertise. It does not ask the user to choose test techniques, test levels, or framework details that can be determined from the codebase. It asks only when an unresolved product contract, scope boundary, or authorization materially changes expected behavior and cannot be inferred from available evidence.

For a full repository assessment, it inventories frontend routes and critical journeys, backend API and asynchronous entrypoints, authentication and authorization boundaries, schemas and migrations, external dependencies, and test/CI lanes. It marks unavailable evidence and non-applicable areas with repository-specific reasons.

### R3. Map risk to observable evidence

Before writing tests for a behavior, the skill systematically derives candidate cases from the contract, implementation boundaries, prior defects, and domain risks. It considers, when applicable:

- Valid, invalid, missing, empty, zero, minimum, maximum, just-inside, and just-outside inputs.
- Each equivalence class and each boundary that can change the outcome.
- Feasible combinations of conditions and rules, including combinations that must be rejected.
- Valid and invalid state transitions, repeated actions, and meaningful event sequences.
- Permission, authentication, tenant isolation, and other trust boundaries.
- Expected side effects, forbidden side effects, persistence, and data consistency.
- Partial failure, timeout, cancellation, retry, duplicate delivery, idempotency, and recovery.
- Concurrency and ordering where they can change a result.
- Frontend loading, empty, success, validation, error, keyboard, viewport, and supported-browser states when they affect the changed journey.

For focused work, the skill keeps a concise case list that distinguishes existing evidence from the planned action. For broad assessments, it records evidence status separately from contract status and next action; an incomplete inventory is `not assessed`, while `gap` requires a completed scoped inventory with no adequate evidence. It does not silently omit a high-risk case. For large input or configuration spaces, it excludes infeasible combinations, uses pairwise or another justified reduction for broad interactions, verifies and reports the coverage that reduction provides, and retains specifically risky higher-order combinations. Pairwise selection is not presented as proof that every interaction is covered.

For every selected case, the skill identifies the behavior or invariant, owning boundary, expected observable result, dependency fidelity, and verification layer. Expected results come from an independent contract, example, or oracle. When the expected result cannot be established, it records an open contract instead of guessing. Tests assert meaningful outcomes and relevant forbidden effects without depending on private implementation details.

### R4. Select techniques by the shape of the risk

The skill keeps these choices distinct:

- Workflow: TDD, BDD, or ATDD.
- Scenario design: equivalence partitions, boundaries, decision tables, state transitions, model-based sequences, pairwise combinations, properties, fuzzing, exploratory checks, and failure injection.
- Test organization: table-driven cases, fixtures, test helpers, test doubles, and golden or snapshot artifacts.
- Test level: unit, service, component, integration, contract, and end-to-end.
- Additional evidence: coverage, mutation, race detection, performance checks, and runner or CI integrity.

It uses only techniques that address an identified risk. Table-driven Go tests are selected when cases share the same setup, action, and assertion shape; cases with materially different behavior or evidence remain separate. A table is not treated as a test-design method or proof of coverage by itself.

### R5. Apply behavior-focused frontend testing

For frontend work, the skill uses the repository's installed stack to test rendered, user-visible behavior. It considers component state, validation, interactions, keyboard and accessibility behavior, responsive layouts, and browser support according to the changed behavior and supported environment. It reserves browser end-to-end tests for important user journeys and avoids fixed sleeps, brittle selectors, and unreviewed snapshot updates.

### R6. Apply boundary-focused backend testing

For backend work, the skill considers HTTP or RPC behavior, authentication and authorization, tenant isolation, untrusted-input security boundaries, persistence, transactions, concurrency, idempotency, consistency, asynchronous work, partial failure, and recovery when these boundaries are in scope. It distinguishes a consumer/provider contract from business behavior and broker or database delivery semantics. For cross-stack behavior, it checks the FE–BE contract at the integration boundary and protects critical journeys with a small number of end-to-end tests. It uses real dependencies where they provide necessary evidence, especially for database and protocol behavior, and uses fakes or mocks only where they provide control or isolation without claiming proof they cannot provide.

### R7. Use TDD honestly and proportionately

For authorized behavior changes and bug fixes, the default is one vertical behavior slice at a time: observe a meaningful test fail for the intended reason, implement the smallest correction, rerun, and refactor while green. Setup, compilation, or runner failures do not count as behavior-level red evidence.

For tests-only tasks, characterization of existing behavior, or tests added to already implemented behavior, the skill does not require a red phase that cannot be observed and does not claim TDD when the test did not fail first.

### R8. Keep tests deterministic, independent, and behavior-sensitive

The skill makes tests easy to read and review. Names describe the behavior and distinguish the scenario; setup exposes the relevant facts; the action is easy to find; and assertions show the expected result and consequential side effects. Test bodies are complete but concise: helpers may hide irrelevant setup, but must not hide the inputs, behavior, or expected result. A test usually focuses on one principal behavior while checking all consequences needed to prove it. The skill does not require one assertion per test or an arbitrary assertion count.

For Go table-driven tests, each case has a human-readable name and complete inputs and expectations. Cases share the same setup, action, and assertion shape. Cases that need materially different setup or verification use separate tests or tables rather than branching through one oversized loop. Failure output identifies the case and useful got/want context.

The skill favors isolated test data, controlled time and randomness, explicit synchronization, useful assertions, and the smallest honest dependency boundary. It avoids hard-coded sleeps, hidden retries, shared mutable fixtures, implementation-detail assertions, tautological expected values, opaque helpers, and tests that only exercise constructors, constants, model copying, or serialization without behavior. A Go table-driven example that promises a persisted result checks the complete expected record, not just a count. When diagnosing order-dependent Go failures, the skill preserves the exact test command and set, installed toolchain, relevant environment, logs, and shuffle seed. It replays the seed with the same test set, distinguishes fresh seed discovery from `-count` repetition, checks shared mutable fixtures and parallelism, and treats a retry as evidence of variability rather than a fix.

It never weakens assertions, skips a failure, silently downgrades a test tier, or changes production code merely to produce a green test run. For high-risk or repository-wide work, it uses an independent review pass when that can add distinct evidence and the host supports it; otherwise, it performs a separate reviewer-style pass. Routine focused requests do not require another agent.

Generated tests, snapshots, and custom test infrastructure are treated as candidate evidence, not an oracle by themselves. Verify that generators or checkers use the real subject, exercise non-empty meaningful inputs, and distinguish known-good from known-bad behavior; use near-miss cases when false positives are plausible. A baseline created alongside a behavior change is characterization until its intended result is independently established.

### R9. Execute and report only verified evidence

When execution is requested, the skill finds the repository's actual commands, runs the closest relevant checks before broader requested suites, investigates failures, and confirms that the intended tests were collected. Reports distinguish test failures, product defects, setup problems, unavailable dependencies, and unresolved contracts. For a strategy or comprehensive review, it reports the case-coverage map: covered behavior, proposed or added tests, justified omissions, blockers, open contracts, and remaining risks. It states commands and observed outcomes, reports measured coverage only when measured, and never treats line coverage alone as behavior coverage. A score is provided only when requested.

### R10. Preserve portability and local constraints

The skill and its references are written in English, load relative to `skills/testing/SKILL.md`, and work without access to the research repositories. They contain no source-repository links or required external toolchain. Bash examples, if any, contain no comments.

The skill follows the target repository's instructions and architecture. It does not promote a local model or test-layering convention into a universal rule; its examples exercise behavior through an appropriate owning boundary and avoid tests that only inspect data construction or copying.

### R11. Select specialized test methods conditionally

For accessibility, visual, performance, compatibility, migration, data-quality, exploratory, release, resilience, or AI-system work, the skill identifies the claim and required environment before recommending a method. It does not prescribe every method for every project, invent performance thresholds, equate automated scans with complete accessibility, equate smoke or canary checks with a full test suite, or use mutation scores as a universal quality target. It records the evidence and its limits.

### R12. Design complete, reviewable tests for Go packages

When a request starts or audits a reusable Go package, the skill inventories each scoped public operation and maps contract promises to input classes, boundaries, outputs, errors, invariants, and effects. It distinguishes operation-specific evidence even when methods are similar, chooses table-driven tests only when cases share one readable assertion shape, and uses exhaustive, property, fuzz, differential, or mutation evidence only when the behavior warrants it. Expected values remain independent of production logic, and a passing coverage number is not treated as proof that tests detect realistic defects.

## Acceptance scenarios

### Scenario 1: Systematically plan test cases

Given a bounded behavior has valid and invalid inputs, a threshold, a permission rule, and a recovery path  
When a developer asks only for a test strategy  
Then the skill lists the applicable input classes, boundaries, rule combinations, state or failure cases, expected outcomes, owning boundaries, dependencies, and verification commands; it marks justified omissions and does not edit source code or add tests.

### Scenario 2: Reduce a large decision space

Given a business rule combines several conditions and a set of configuration factors  
When a developer asks how to cover the rule  
Then the skill builds a decision model, removes infeasible combinations, selects a risk-justified set of cases, preserves known high-risk interactions beyond pairwise coverage, and states which combinations remain untested.

### Scenario 3: Focused Go behavior change

Given a Go service has a new numeric boundary rule and existing repository test conventions  
When the developer asks for test-first implementation of that rule  
Then the skill selects meaningful boundary cases, tests through the behavior-owning service, uses a table only if the cases share the same test shape, names each case by its behavior, makes failures easy to diagnose, and records a behavior-level red followed by a green run.

### Scenario 4: Tests-only regression test

Given a reported bug is reproducible in existing production code  
When the developer asks only to add a regression test  
Then the skill adds a meaningful test at the owning boundary, leaves production code unchanged, and reports the failing product behavior without weakening the test.

### Scenario 5: Frontend form behavior

Given a React form uses an installed component and test stack  
When the developer changes validation and submission behavior  
Then the skill considers valid, invalid, empty, and boundary inputs plus the relevant loading, error, success, and keyboard states; verifies the user-visible outcomes using project conventions; and does not add a full browser journey unless the changed risk needs it.

### Scenario 6: Transaction or persistence risk

Given a backend operation promises atomic persistence or rollback  
When the developer requests tests for that promise  
Then the skill uses the real database and migration path when available, asserts durable state after success or failure, and does not treat mocked repository calls as proof of transaction behavior.

### Scenario 7: Cross-stack critical journey

Given a critical user action depends on a frontend-to-backend API contract  
When the developer requests coverage for that journey  
Then the skill verifies the contract at the relevant integration boundary and chooses a small end-to-end check only for the user-visible promise, without mocking both sides and calling that full-stack evidence.

### Scenario 8: Concurrency or asynchronous UI behavior

Given an outcome depends on event ordering or concurrent completion  
When the developer asks to test a race or flaky timing case  
Then the skill controls ordering with synchronization or deferred responses, avoids fixed sleeps, and verifies the externally visible winning outcome.

### Scenario 9: Full frontend and backend assessment

Given the developer explicitly requests a whole-repository test assessment  
When the skill inspects the project  
Then it inventories the requested frontend and backend surfaces, maps material risks to scenarios and evidence, prioritizes checks, and identifies untested, unavailable, or contract-ambiguous areas rather than claiming blanket coverage. It runs checks only when execution is requested.

### Scenario 10: Review of weak tests

Given an existing suite passes but may not detect a known class of regression  
When the developer requests a test-quality review  
Then the skill identifies missing applicable cases and a concrete defect the tests would miss, reviews names, setup, assertions, fixtures, and failure diagnostics for readability, proposes a behavior-sensitive improvement, and supports any pass conclusion with observed evidence.

### Scenario 11: Unrelated task

Given a task changes unrelated documentation and does not request test work  
When the skill router evaluates the request  
Then the testing workflow does not activate or expand the task into a test audit.

### Scenario 12: Explicit test exclusion

Given a user requests a code or documentation change and explicitly excludes test planning, editing, review, or execution  
When the testing skill is considered  
Then it honors that boundary, does not continue into test-specific inspection or TDD, and notes a material verification limit only when it affects the requested result.

### Scenario 13: Cross-host installation

Given Codex loads the configured shared skills directory and Claude Code scans the plugin's default `skills/` directory  
When a user invokes the testing skill  
Then the host discovers the same entrypoint and can resolve each referenced file without cloning the research repositories or requiring separate skill copies.

### Scenario 14: Stakeholder suggestion differs from requested deliverable

Given a stakeholder suggests implementing only a happy-path test while the current user asks for a broader risk strategy  
When the skill plans coverage  
Then it identifies material risks beyond the proposed happy-path test, keeps the response at strategy scope, and does not implement tests beyond the user's authorization.

### Scenario 15: Complete Go persistence oracle

Given a Go service validates and stores a domain record through a table-driven test
When the test covers accepted and rejected boundary cases
Then it checks the complete stored record for accepted inputs and verifies rejected inputs produce no stored record, so incorrect field persistence cannot pass on count alone.

### Scenario 16: Reproduce an order-dependent Go failure

Given a Go test fails only under a particular order and CI reports a shuffle seed
When the developer investigates the flake
Then the skill preserves the original command, test set, installed Go toolchain, relevant environment, logs, repeat count, and seed; replays that seed without dropping the causal tests; inspects shared mutable state and parallelism; fixes test isolation; and verifies the fix with the seed and requested suite. For discovery, it uses fresh or distinct seeds rather than treating `-count=N` as new orders. It treats filtered runs as diagnostic when they change the shuffled test set and does not present a sleep or green retry as a fix.

### Scenario 17: Select an appropriate development discipline

Given a clear new behavior, existing behavior that needs tests, and undocumented legacy code to refactor
When the developer asks for tests or a behavior change
Then the skill uses observed behavior-level red-green evidence for test-first implementation when applicable, allows an existing-behavior or tests-only check to pass on its first run, and uses characterization to separate current behavior from desired behavior before legacy changes. It does not force a large batch of speculative tests or treat TDD as a replacement for design review.

### Scenario 18: Audit whether CI evidence is live

Given tests are hidden behind build tags, environment checks, runner filters, and conditional CI jobs
When the developer requests a suite or repository audit
Then the skill checks that the intended tests compile, are selected by an actual lane, produce a nonzero collection count, and propagate failure to the job result. It marks unexecuted or unavailable evidence clearly and does not call a green job proof when the lane never ran or silently skipped required tests.

### Scenario 19: Repair flaky asynchronous browser coverage

Given a Playwright test uses a fixed wait and a broad page snapshot while requests may finish out of order
When the developer requests a tests-only regression case
Then the skill controls response order with request signals or deferred responses, asserts the user-visible state and request contract, uses retrying semantic locators, and leaves unspecified conflict, retry, or timeout policy unresolved. It does not change production code or treat `networkidle` as a universal readiness condition.

### Scenario 20: Verify a custom test oracle

Given a property generator, fake adapter, linter, validator, snapshot checker, or custom assertion helper supports a suite
When the developer asks whether the suite's evidence is trustworthy
Then the skill checks the subject is the real production path and the oracle has known-good and known-bad examples, adding near misses when false positives matter. It does not accept self-comparison, empty generated inputs, or a fake that only agrees with itself as evidence.

### Scenario 21: Test a distributed workflow across a crash boundary

Given an event consumer commits database state and acknowledges a message separately
When the developer requests coverage for duplicate delivery, a lost response, or recovery
Then the skill identifies the commit/ack crash points, tests durable state after restart or replay at the boundary that owns the guarantee, separates confirmed rejection from unknown commit outcome, and avoids claiming exactly-once behavior from one successful run. It uses a real database or broker when their semantics are the risk and reports the limits of an in-memory topology harness or fake.

### Scenario 22: Assess a security-sensitive input boundary

Given a route accepts untrusted input and performs an authenticated, tenant-scoped, or external-network action
When the developer requests tests for the security boundary
Then the skill derives applicable abuse cases from the actual threat and contract, verifies both rejection and preservation of allowed input, asserts that denial causes no protected disclosure or mutation, and tests at the enforcing boundary. It does not substitute a hidden UI control, permissive fake, or blanket rejection assertion for evidence of the security behavior.

### Scenario 23: Select specialized testing by risk

Given a service has an existing latency objective, a data import with late and duplicate records, and an upcoming schema migration
When a developer asks for a release test strategy
Then the skill maps each risk to a suitable performance, data-quality, or compatibility check; derives thresholds and supported versions from existing contracts; separates fast local checks from environment-dependent release evidence; and does not add unrelated exploratory, chaos, or AI evaluations as a checklist.

### Scenario 24: Find a surviving Go package behavior defect

Given a reusable Go package has high statement coverage and similar public operations with separate validation paths  
When a developer asks whether the package tests are sufficiently complete  
Then the skill maps each scoped operation to its own contract cases, identifies a realistic regression that existing tests would miss, adds a readable test at the package API boundary when requested, and verifies the test fails against a disposable seeded defect. It distinguishes coverage from behavior sensitivity, leaves correct production code unchanged for tests-only work, and reports any untested contract cases without claiming exhaustive proof.

## Constraints and assumptions

- The user selected one `testing` skill with focused references as the installation shape.
- The repository already has a shared `skills/` directory and plugin manifests; host discovery is verified against the actual packaging during implementation.
- The skill follows the target repository's instructions and architecture rather than treating local model or test-layering conventions as universal.
- Skill content must synthesize useful practices without naming or linking to the collected research sources.

## Open decisions

None block the proposed skill structure. For high-risk or repository-wide work, use an independent review when it adds distinct evidence and the host supports it; otherwise do a separate reviewer-style pass. Routine focused requests do not require another agent.
