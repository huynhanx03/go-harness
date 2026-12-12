# Specialized testing

Use this guide only when the product behavior or release risk calls for one of these methods. A method name is not a reason to add a test. State the claim, identify the system boundary, choose evidence that can support that claim, and disclose what the evidence cannot establish.

## Choose test size for fast, reliable feedback

Classify a test by its actual runtime and resource needs, not only its framework label. A test that starts a browser, database, or service process is larger and often less isolated than an in-memory test, even if both are called unit tests.

- Keep the narrowest behavior checks fast enough for local feedback.
- Use service and integration checks where process, protocol, database, or deployment behavior is part of the claim.
- Keep browser end-to-end checks focused on a small set of critical user journeys.
- Put expensive capacity, compatibility-matrix, and long-duration checks in a deliberate CI or release lane with a named owner and actionable failure output.
- Do not prescribe fixed ratios or pyramid percentages. Reduce feedback time and flakiness by choosing the smallest environment that still exercises the contract.

## Acceptance examples and behavior conversations

Acceptance testing, ATDD, and BDD can align product, engineering, and operations around observable examples before implementation. Use them when examples clarify a shared contract or workflow. Keep examples in domain language and make each one independently verifiable.

- Use a small set of representative examples for stakeholder-visible outcomes and important policy combinations.
- Keep detailed numeric, validation, and edge-case coverage near the rule-owning service or component; do not route every row through a browser.
- Treat a feature file as an executable contract only when it is actually discovered and run by CI.
- Avoid duplicating the same rule in prose, feature files, step definitions, and lower-level tests without distinct evidence at each boundary.

## Exploratory testing

Use time-boxed exploration when workflows, usability, integrations, or failure states are insufficiently understood to enumerate in advance. A session produces observations, not automatic regression coverage.

Before exploring, record:

- the product area, role, and risk question;
- the environment and build under test;
- the charter and time box;
- actions, relevant data, and unexpected outcomes.

Reproduce findings, distinguish product defects from environment problems, and automate confirmed regressions when a deterministic test can preserve the behavior. Do not report an unexplored area as passed because scripted tests passed.

## Accessibility and visual behavior

Accessibility evidence needs more than an automated scan. Combine the cheapest checks that answer the changed risk:

- query controls by accessible role and name;
- verify labels, descriptions, error announcements, focus order, keyboard operation, and visible focus;
- run the repository's accessibility rules or scanner for detectable violations;
- use manual assistive-technology checks for critical flows where semantics or announcement behavior cannot be established in a DOM-only test.

Automated scans detect only a subset of barriers. State which level ran and do not call a clean scan proof of full accessibility.

Visual comparison is useful when layout, typography, charts, or rendered output is itself the contract. Fix viewport, color mode, fonts, data, locale, animation, and browser version where possible. Capture named states, review the diff, and assert interaction and semantics separately. Never accept a baseline update just to clear a failure; investigate whether the change is intended and whether the capture is stable.

## Performance, capacity, and endurance

Start with a measurable user or system objective: latency distribution, throughput, resource ceiling, queue lag, or recovery time. Define the workload, data shape, concurrency, warm-up, duration, environment, and acceptable variance before selecting a tool.

- **Microbenchmark:** compare a bounded operation under controlled inputs; avoid extrapolating it to service capacity.
- **Load test:** measure expected traffic and realistic resource contention.
- **Stress test:** find behavior beyond expected capacity and verify degradation or recovery.
- **Soak test:** look for leaks, queue growth, resource exhaustion, or degradation over time.
- **Benchmark regression:** compare against an appropriate baseline with enough repetitions and noise handling; record the machine and toolchain.

Do not invent latency budgets or pass thresholds. Derive them from an existing SLO, product requirement, or agreed baseline. Avoid destructive or uncontrolled load against production; use production traffic only within an explicitly authorized, bounded program. A passing benchmark does not prove correctness under concurrency or real deployment conditions.

## Compatibility, schemas, and migrations

Test compatibility when clients, services, data, or workflow histories evolve independently.

- Identify supported producer and consumer versions and the compatibility direction: old reader/new writer, new reader/old writer, or both.
- Exercise the public wire or schema contract with representative old and new payloads, including unknown fields, defaults, enum evolution, and removed or renamed fields when relevant.
- For database changes, test the actual migration path from supported starting states, preserve existing data, and verify rollback or forward-recovery only if the system promises it.
- For long-running workflows, replay representative histories across the version change and verify the documented compatibility behavior.
- Test the built or deployed artifact when packaging, code generation, or migration wiring is part of the risk.

Do not treat two implementations agreeing as proof when both may share a defect. Keep an independent schema, prior released artifact, or explicit contract as the comparison oracle.

## Data-quality and reconciliation checks

For pipelines, imports, reports, and derived data, express quality rules as observable invariants tied to the consumer's needs. Common examples include uniqueness, completeness, allowed ranges, freshness, referential integrity, conservation, and reconciliation between source and output.

Use small fixtures that include valid data, meaningful boundary data, and defects the check must detect. Verify both a known-good dataset and a known-bad dataset so a checker cannot pass vacuously. Keep tolerated missingness, late arrivals, duplicates, and corrections aligned with the actual data contract; do not convert an expected operational condition into a defect without evidence.

## Resilience and fault-injection checks

Begin with deterministic failure injection at a named boundary: timeout, dropped connection, partial write, dependency unavailable, cancellation, process restart, or acknowledgement loss. Assert durable state, visible response, retry or recovery behavior, and forbidden duplicate effects according to the contract.

Use a fake for controllable local branches, then use the real database, broker, or service when its delivery or durability semantics are the claim. A simulated network or fake clock cannot prove real infrastructure behavior. Broader chaos experiments need an isolated target, bounded fault, abort conditions, observability, and an explicit owner; they are not a substitute for deterministic regression tests.

## Release, smoke, and canary evidence

Release checks should answer whether the intended artifact is present, can start, and can complete a small number of critical operations in the target environment. Verify the artifact identity, health/readiness contract, dependencies, and a recoverable user or service path.

Canary or progressive rollout checks need a predeclared success signal, observation window, abort threshold, and rollback decision. A canary is live operational evidence for a bounded rollout, not a replacement for pre-release tests. Confirm the check actually runs and blocks or aborts rollout when its defined failure condition occurs.

## AI and probabilistic-system evaluations

For AI-generated or nondeterministic output, define the behavior to evaluate, the dataset's intended coverage, an acceptable outcome range, and how graders are calibrated. Keep deterministic invariants as ordinary tests; use evaluator-based measures only for properties that need semantic judgment.

- Include representative, boundary, adversarial, and previously failing inputs.
- Keep known-good and known-bad examples and check that the evaluator distinguishes them.
- Review false positives and false negatives; a passing grader is not evidence until its own sensitivity is established.
- Separate prompt/model/version changes from evaluation-data changes so a score shift has an interpretable cause.
- Use repeated runs or confidence intervals when output variance affects the claim; do not promote a single stochastic run to a stable pass.
- Preserve privacy and licensing constraints for evaluation data, and avoid storing secrets or personal data in fixtures.

Use exact snapshots only for intentionally stable structure. For semantic behavior, prefer a rubric, invariant, or independent task-level oracle over exact generated wording.

## Mutation and fault-sensitivity diagnostics

Use a small, targeted mutation or seeded-defect check when a critical test suite passes but it is unclear whether its assertions detect the relevant defect class. Choose mutations tied to a requirement, such as an off-by-one comparison, removed authorization check, skipped persistence, or duplicate side effect.

- Confirm the mutant changes the intended production path and the relevant test actually runs.
- Treat a killed mutant as evidence for that specific change only.
- Inspect surviving mutants; some are equivalent, unreachable, or outside the contract.
- Do not create implementation-coupled assertions solely to kill a mutant.
- Do not impose a repository-wide score floor or recurring lane without evidence that the lane catches defects at an acceptable cost.

## Report the evidence boundary

For every specialized method, state the claim, environment, command or procedure, observed result, and remaining uncertainty. Mark a method as not applicable, not run, blocked, or passed according to observed evidence. Do not roll a clean smoke test, accessibility scan, benchmark, simulator, or canary into a general claim that the system is fully tested.
