---
name: testing
description: Plans, writes, runs and reviews automated tests at every level, from one function to a browser journey. Use when the user asks for tests, test cases, coverage or TDD, when a behavior change or bug fix needs a test, or when a suite is weak, brittle, slow, order-dependent or suspiciously green. When a test fails and the cause is unknown, start with root-cause-debugging instead.
---

# Testing

Write tests that fail when behavior someone relies on breaks, and report only evidence you observed.

Repository instructions win over every default in this skill. Never remove work a repository rule requires because of a default here.

## Decide first

- **Where:** enter at the highest layer that owns the rule, through the interface its callers use. Run at the smallest size that can still break the promise: one process; then one machine with the real database, cache or broker; then deployed services.
- **What to replace:** a dependency only when you need control or isolation. Prefer the real one, then a fake checked against the real one, then a stub.
- **What to assert:** the result and the stored or visible state. Assert a call only when the call itself changes something outside (write, publish, charge, email), and assert that it did *not* happen where that is the promise.
- **Which cases:** one per distinct outcome and boundary. Stop when a new case would only catch a defect that an existing case already catches.

Add a test below the owning layer only for complex logic that is hard to reach from above, such as an algorithm with many edge cases.

## Stay inside the request

| Request | Do | Do not |
| --- | --- | --- |
| Plan tests | Name each risk, the case that exposes it, where it runs, and the expected result | Edit files |
| Write or change tests | Cover the changed behavior and run the related tests | Audit the whole suite |
| Tests only | Add tests and report any product defect they expose; a red test is a valid result | Change production code |
| Review tests | Find missing behavior, weak assertions, and tests that never reach the subject | Fix them unless asked |
| Assess a whole repository | Follow [Audit and quality](references/audit-and-quality.md) | Claim full coverage from samples |

If the user excludes tests, respect that and mention it only when it leaves the requested result unproven.

## Work

1. **Read** the contract, the code path, nearby tests, and the command and CI lane that run them.
2. **List the cases** before writing code. For each, name the defect it would catch and take the expected result from a source other than the implementation: the specification, a worked example, or a value calculated by hand.
3. **Write one test at a time.** Name it after the behavior and the condition. Give it one action; several assertions are fine when together they prove that one behavior. Keep the inputs that matter and the expected values visible in the test; helpers hide only irrelevant setup.
4. **See it fail** for the right reason when the behavior is new or was broken (next section).
5. **Run** the test, then the related suite. Confirm the intended tests were collected and not skipped.
6. **Report** the commands and results, defects found, and what stays unproven.

## Match the discipline to the work

| Work | Approach |
| --- | --- |
| New behavior or a bug fix with a clear contract | Red, green, refactor, one vertical slice at a time. Do not write the whole batch of tests first. |
| Tests for behavior that already exists | A pass on the first run is normal. Do not break working code to get a red, and do not call it TDD. |
| Undocumented code before a refactor | Record what it does now. That detects change; it does not prove the old result is right. |
| Structural refactor | Run the behavior tests before and after. A test that must change means the behavior changed or the test was tied to the implementation. |
| Configuration, wiring, generated output | One check on the real artifact or boundary. |
| Visual or generated content | Automate the stable rules and leave taste to a person. |

A red test counts as proof only when the intended assertion fails. In a compiled language a build error is a normal first step: add the smallest stub, then rerun until the assertion fails. A broken fixture or a missing service is not a red.

## Keep the evidence honest

- Do not weaken an assertion, skip a test, raise a timeout, add a retry, or accept a new snapshot to get a pass.
- Do not add a constructor, field, flag or export to production code that only tests use. Use the dependencies the code already takes.
- Do not test constants, plain constructors, field copies, or exact wording that is not part of a contract.
- Do not wait with a fixed sleep. Wait for a signal or a condition, with a deadline.
- Do not set coverage targets, test counts or level ratios the repository does not ask for.
- Do not claim race, fuzz, mutation, load, browser or end-to-end evidence you did not run.

## Load only what the task needs

| Reference | Load it for |
| --- | --- |
| [Case selection](references/techniques.md) | A large or tangled set of inputs, rules or states; generated, model-based or snapshot tests; a doubtful expected value |
| [Backend](references/backend.md) | API, RPC, database, transaction, idempotency, external service |
| [Frontend](references/frontend.md) | Components, forms, browser journeys, accessibility, visual checks |
| [Security and boundaries](references/security-and-boundaries.md) | Login, permissions, tenants, untrusted input, secrets |
| [Distributed and asynchronous](references/distributed-and-async.md) | Contracts between services, brokers, outboxes, long-running workflows, mixed versions |
| [Reliability and isolation](references/reliability-and-isolation.md) | Flaky or order-dependent tests, time, randomness, background work, concurrency |
| [Specialized testing](references/specialized-testing.md) | Load, migrations, data quality, resilience, release checks, AI evaluations |
| [Audit and quality](references/audit-and-quality.md) | Suite or CI audits, tests that may not detect defects, mutation checks |
| [Go](references/go.md) | Any Go test |
| [Go package test design](references/go-case-design.md) | A reusable Go library, or numeric and parsing code |

## When something is missing

- **Expected behavior is unclear:** name the smallest open decision and ask. If nobody can answer, test what the documented contract or existing callers rely on, state the assumption, and leave the open case out rather than guess it.
- **A service, credential or tool is missing:** finish the independent checks and name the claim that stays unproven.
