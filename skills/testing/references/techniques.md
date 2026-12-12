# Test design and case selection

Use this guide when deciding what to test, which cases matter, how to organize them, or whether the current suite gives enough evidence.

## Start with a falsifiable promise

Write the behavior as an outcome a user or caller can observe:

> Given [relevant state and role], when [action or event] occurs, then [observable result and required side effects] and [forbidden side effects] do or do not occur.

Find the source of truth in the specification, acceptance criteria, API contract, existing product behavior, or domain owner. Use implementation details to discover risk, not to invent the expected result. If sources disagree, report the conflict instead of encoding a guess.

For each behavior, ask what realistic defect could break it. Examples: a comparison changes from `<=` to `<`; the wrong tenant filter is removed; a duplicate retry creates another charge; a stale response overwrites newer state; a failed insert leaves a debit committed. A test is valuable when its oracle would reveal that defect.

## Derive candidate cases systematically

Consider each dimension that can change the expected outcome. Include it when the contract or system makes it relevant; do not add cases just to fill a checklist.

| Dimension | Questions and candidate cases |
| --- | --- |
| Ordinary behavior | What is the smallest valid success? What meaningful variations are normal? |
| Input classes | Which values are valid, invalid, missing, empty, zero, malformed, or unsupported? Are there distinct classes that follow different rules? |
| Boundaries | What are minimum and maximum values? What happens just below, at, and just above each boundary? Are values rounded, normalized, truncated, or converted? |
| Conditions | Which business rules combine? Which combinations are feasible, irrelevant, rejected, or produce different outcomes? |
| State | What states exist? Which transitions are allowed and forbidden? Do repeated actions or event order change the result? |
| Identity and trust | What happens for anonymous, authenticated, unauthorized, wrong-owner, wrong-tenant, revoked, or expired identities? Which inputs cross a security boundary? |
| Effects | What state must change? What must remain unchanged? What side effects must not occur after a denial or failure? |
| Failure and recovery | What happens on validation errors, conflicts, timeouts, partial failure, cancellation, retry, duplicate delivery, or unknown outcomes? Can the user or system recover without data loss? |
| Time and concurrency | Can clock boundaries, parallel requests, response reordering, duplicate keys, or competing writes change correctness? |
| UI states | Which loading, empty, real-zero, partial, stale, success, validation, permission, error, keyboard, viewport, or browser states affect this journey? |
| History | Which prior defects, incidents, support reports, migrations, or risky code changes make a case more important? |

Build a candidate list first, then select the cases that add distinct evidence. A useful strategy has a reason for each selected case and for each material omission. For focused work, a compact list may combine the observed evidence and next action if the distinction is clear. For broad reviews, keep separate fields for evidence status (`not assessed`, `covered`, `partial`, `gap`, `blocked`, `not applicable`), contract status (`resolved`, `open`), and next action (`retain`, `add`, `defer`, `resolve contract`, `none`). Use `not assessed` only while inventory is incomplete; a `gap` means the scoped inventory found no adequate evidence. Keep unresolved expected behavior distinct from unavailable evidence and from a test that should be added.

## Use the test-design method that fits

| Shape of behavior | Method | How to apply it |
| --- | --- | --- |
| Large input domain with values that should behave alike | Equivalence partitioning | Identify non-overlapping valid and invalid classes. Select a representative from each class whose behavior differs. |
| Ordered ranges, thresholds, lengths, dates, limits | Boundary-value analysis | Test the edges where membership changes. Include the exact boundary and the adjacent values needed to distinguish likely off-by-one defects. Include zero or empty only when those values have distinct meaning. |
| Several conditions select different business outcomes | Decision table | List conditions, feasible combinations, outcomes, and required effects. Remove impossible rows and merge rows only when a condition cannot affect the result. |
| Lifecycle, workflow, stateful UI, protocol, or resource | State-transition testing | Cover important valid and invalid transitions, guard conditions, emitted effects, and sequences whose order changes the result. |
| Many stateful commands and histories | Model-based testing | Define a small independent model, valid commands and preconditions, and invariants. Generate command sequences, compare the system's observable state or events with the model, and preserve shrunk failing histories as regressions. Do not copy the production algorithm into the model. |
| Many configuration factors | Pairwise or constrained combinatorial selection | Use after identifying factors, values, and infeasible combinations. Preserve known risky interactions and any regression combination even when it is three-way or larger. State what the reduced set does not cover. |
| General rule should hold for many values or sequences | Property-based testing | State an independent invariant, generate valid structured inputs, and use shrinking or replay support. Prefer properties with an understandable oracle, such as round-trip, ordering, conservation, or idempotency. |
| Parser, decoder, sanitizer, protocol boundary, hostile input | Fuzzing | Define what constitutes a failure or invariant violation. Keep seed examples as regression cases, and distinguish replaying seeds from an active fuzzing run. |
| Two implementations or protocol versions should agree | Differential or compatibility testing | Compare against an independent trusted implementation, prior version, schema, or specified compatibility contract. Do not compare a function only to a second copy of the same algorithm. |
| Failure can occur between steps or across a durable boundary | Fault injection | Fail at named boundaries, then inspect externally observable and persisted state. Simulate an unknown outcome separately from a confirmed rollback. |
| Stable serialized or visual output is itself a contract | Golden or snapshot testing | Keep the snapshot narrow and deterministic, review diffs before accepting updates, and retain behavioral assertions for data and interaction semantics. |
| Manual exploration may reveal unknown workflows or usability failures | Exploratory testing | Explore with a concrete charter and record reproducible findings. Convert confirmed regressions into automated tests when useful. |

These methods answer different questions. A decision table discovers condition combinations; a Go table-driven test expresses cases that share code shape; coverage records exercised code; mutation asks whether assertions detect a changed behavior. None substitutes for the others.

### Decide whether to enumerate, generate, compare, or snapshot

- **Exhaust a small finite space.** Enumerate all meaningful values for small enums, booleans, short state vectors, and cheap bounded inputs when setup and diagnosis remain clear. Sampling a cheap finite domain can miss a known member for no benefit.
- **Use a property for a broad domain.** State an invariant that must hold for every generated value or operation sequence. Generate valid values directly from an independently checked model; keep “arbitrary input does not crash” separate from “valid input preserves these semantics.” Promote a shrunk counterexample into a named regression case.
- **Use fuzzing for discovery at a justified boundary.** Call the production parser/decoder entrypoint with bounded inputs; unexpected panics, hangs, resource explosions, and invariant violations should remain visible. Replaying a saved corpus is regression evidence, not an active fuzz campaign.
- **Use differential testing when an independent implementation exists.** Compare semantics with a trusted implementation, previous compatible version, standard, or provider contract. Two copies of the same algorithm are not independent oracles.
- **Use a golden or snapshot only when exact output is itself meaningful.** Keep the captured region narrow, deterministic, and reviewable; check behavior and semantics separately. Never accept an updated baseline without reviewing what changed and why.
- **Keep verification read-only.** A missing or changed golden fails ordinary verification. Generate candidate baselines through an explicit authoring/update step, review them against the intended contract, then accept them deliberately; CI must not create or silently update its own expected results. Prefer a useful structural diff over a hash-only expectation, and treat a baseline authored alongside a behavior change as characterization until its intended result is independently established.

Do not filter away most generated candidates and then call the small remainder broad coverage. Construct cases in the valid domain, track which partitions were reached, and ensure the property cannot pass because its input set was empty.

## Fit test effort to the product and the claim

Choose the suite as a portfolio, not a fixed pyramid ratio. For each candidate test, weigh the five practical concerns together: feedback speed, maintenance cost, resource utilization, reliability, and fidelity to the real boundary. Improving fidelity with a real database may cost setup time; using a fake may make an important database claim impossible. State which trade-off was chosen.

| Change or asset | Typical evidence posture |
| --- | --- |
| Reusable parser, library, protocol, or shared utility | Behavior regressions plus relevant boundary, property, exhaustive, compatibility, or mutation evidence. |
| Behavior change or bug fix | A test that distinguishes the corrected behavior from the prior defect; use observed red-green evidence when working test-first. |
| Structural refactor | Existing trustworthy behavior tests, plus characterization where an important behavior is otherwise unprotected. |
| Deployable application or service | A narrow startup/health smoke that touches its essential dependency when that deployment claim matters. |
| Documentation or configuration registry | Check that live commands, options, hooks, or configuration entries documented for users remain discoverable and accurate. |
| Subjective visual or generative experience | Automated stable invariants plus a human review artifact for the subjective part. |

This posture is a starting point, not a quota. Do not add a smoke test, docs-sync test, snapshot, fuzz engine, or mutation tool merely to make every row present. Use a test type only when it answers a real question about the scoped contract.

## Inspect existing type and schema guarantees without duplicating layers

Before adding repeated rejection tests, inspect boundary parsers, schemas, database constraints, and domain types that already enforce the invariant. Test untrusted input at the boundary and verify behavior through its owning service or API. Do not repeat the same check at every layer when all layers face the same trusted invariant; preserve defense-in-depth tests when layers protect different threats, such as tenant authorization, SQL constraints, output escaping, or external failure.

Types or schema constraints may make some internal states unrepresentable, but they do not replace tests for the public behavior, parser, migration, hostile input, or real database claim. A tests-only request must not change production types or schemas as a way to avoid writing its requested evidence. Follow repository architecture: data-only DTOs remain data, and business behavior is tested where its owner lives.

### Reduce combinations without hiding risk

For a small set of business rules, enumerate every feasible decision row. This often reveals missing requirements as well as missing tests. If a full combination space is too large:

1. List factors and possible values.
2. Remove impossible or irrelevant combinations with a reason.
3. Select a compact covering set for routine interactions.
4. Add specific higher-order cases for security, money, permissions, destructive operations, concurrency, past incidents, or interactions known to be risky.
5. Report the remaining uncovered combinations.

Decide whether exhaustive enumeration is practical from the number of feasible rows, setup cost, execution time, failure diagnosis, and whether reviewers can still understand the cases. There is no universal case-count cutoff. Do not sample a finite domain that is cheap to enumerate and review.

When using pairwise selection, define the factors and values, record constraints, and verify that every feasible pair appears in the selected set. Report the coverage method and the pairs or interactions it guarantees, the higher-order cases retained for specific risks, and the remaining higher-order combinations not covered. Pairwise coverage does not establish all three-way or larger interactions; do not call it exhaustive.

## Choose the boundary that owns the promise

Use the highest useful boundary that can observe the promised result with stable, understandable setup. Use lower layers only when the logic is too complex or impossible to reach above.

| Test level | Good evidence for | Does not establish by itself |
| --- | --- | --- |
| Unit or pure-function | A focused algorithm, boundary, or invariant | Wiring, persistence, permissions enforced elsewhere, or protocol behavior |
| Service/use case | Business rules, state changes, orchestration, and forbidden side effects | Actual SQL, database constraints, or a remote dependency's behavior when replaced by a fake |
| Component | Rendered interaction, validation, state transitions, and accessibility semantics in the component environment | Real browser layout, backend authorization, or production persistence |
| Integration | Real boundaries such as database, router, queue, filesystem, or API adapter | Every end-user journey or all production deployment conditions |
| Contract | Compatibility between provider and consumer request/response or schema | Full business correctness or production topology |
| End-to-end | A critical user journey across the parts named in the test | Exhaustive validation, all browsers, all backend failure modes, or a guarantee for untested schedules |

## Keep test seams aligned with real variation

Prefer existing boundaries for time, randomness, storage, network, queues, and external services. A narrow injected dependency can make an important failure deterministic when it represents a real runtime variation and is already part of the design. If testing exposes a missing seam, propose the smallest production design change that keeps the public behavior clear and has uses beyond one artificial test switch. Do not export internals, add environment flags, or create production-only hooks solely to make a test pass. A tests-only request must preserve production code and report the evidence limit instead.

Avoid duplicate tests that assert the same result at every layer. Keep a few integration and end-to-end checks for wiring and behavior that smaller tests cannot prove.

## Build an independent oracle

An oracle decides whether the observed result is right. Derive it from a contract, worked example, small independently calculated value, trusted external implementation, or persistent state read through a separate boundary.

- Check outcomes callers care about: return value, response, visible state, persisted state, emitted event, or decision.
- Check consequential non-events: no charge, no write, no retry, no cross-tenant disclosure, no duplicate record, or no lost draft.
- Assert every effect needed to distinguish success from a partial success. For a transfer, checking only `nil` error is insufficient if balances, ledger, and audit must agree.
- Use the narrowest stable assertion that proves the contract. Avoid asserting exact human-readable text unless wording is contractual.
- Do not compute `want` by calling production code or copying its logic. Keep expected constants and fixtures independent of the system under test.
- For a validator, sanitizer, filter, access check, or security transformation, test both sides when the contract calls for them: the unsafe or unauthorized case is rejected, and safe/authorized input is preserved. A test that proves only “something was rejected” can pass if the code rejects everything.
- Use distinct, non-default field values when they reveal dropped, swapped, defaulted, or mis-associated data. Compare the full record or response only when its complete shape is contractual; otherwise assert the smallest set of relevant fields without binding unrelated defaults.
- A custom matcher, fake, test generator, linter, validator, or mutation oracle is itself software. Give it known-good inputs that must pass, known-bad inputs that must fail, and near-miss inputs that must not trigger when false positives matter.
- Use a diff or structured mismatch when it makes failures easier to understand. Name the direction of `got` and `want` clearly.

Before accepting a test, state the plausible defect it should catch. If removing the relevant behavior would leave the test green, improve the oracle or remove the test.

## Organize tests for review

### Names and shape

- Name a test after the business behavior and outcome, not merely the function name or implementation step.
- Keep one principal behavior per test. Assert all consequences needed to establish that behavior; do not split related state checks into tests that lose context.
- Separate cases when their setup, decision path, or oracle differs materially.
- Keep scenario names readable in CI output and diagnostics.

### Tables and fixtures

Use table-driven tests when cases share setup, action, and assertion shape. Each row should carry a meaningful name, complete inputs, and expected result. Keep row values declarative. A table that contains several switches and conditional assertion branches is usually hiding distinct behaviors; split it into separate tests or tables.

Use fixtures and builders for repeated, irrelevant setup. Keep behavior-defining fields visible at the call site. Avoid giant default fixtures where a hidden default changes the case being tested. A helper should improve setup or diagnostics, not act as a second test framework or oracle.

### Test body

Make the setup, action, and verification recognizable without mandatory comments in trivial tests. For a complex sequence, label meaningful phases and explain only decisions that cannot be inferred from the code. Avoid an assertion-only test with no obvious behavior under test and avoid helper chains that force a reviewer to open several files to understand it.

## Review a case set before implementation

For each requirement or high-risk behavior, ask:

- Is there at least one test for every distinct outcome and relevant rule branch?
- Are boundary values chosen to distinguish the expected behavior from likely off-by-one or rounding mistakes?
- Are invalid state transitions, permission denials, and forbidden side effects covered where they matter?
- Are external failures and recovery paths modeled at the boundary that owns them?
- Does a database, browser, contract, or concurrency claim use a test level that can actually prove it?
- Is the expected value independent, and would the test still pass if the target behavior were removed or changed to a plausible wrong value?
- For a rejection rule, is valid input also shown to retain its intended value and effects?
- Are broad combinations reduced with stated reasoning while important interactions remain explicit?
- Can a reviewer identify the behavior, inputs, oracle, and failure meaning quickly?
- Does each test fail for the defect it claims to prevent?

For a focused change, this review can be a short pass over the case list. For a broad assessment, preserve a case map and report evidence status for every material risk.
