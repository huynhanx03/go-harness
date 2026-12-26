# Auditing tests and the test gate

Use this guide to assess a whole suite or repository, to check that CI really runs what it claims, or to find out whether tests would detect a defect.

## Size the audit

Cover the surfaces the user named and no others. A review does not authorize edits, and a sample does not support a claim about the whole. List first, then judge:

| Surface | List |
| --- | --- |
| Frontend | Routes, forms, protected actions, loading, empty and error states |
| Backend | Endpoints and other entry points, permission checks, external adapters |
| Data | Engines, migrations, constraints, transactions, caches |
| Background work | Jobs, consumers, webhooks, outboxes, schedules |
| Existing evidence | Suites, fixtures, tags, skip and retry settings, CI lanes, known defects |

## Map risk to evidence

| Behavior and defect | Case and where it runs | Evidence | Contract | Next action | Priority |
| --- | --- | --- | --- | --- | --- |

- **Evidence:** `covered` (a test that runs would catch the defect), `partial`, `gap`, `blocked` (name what is missing), `not applicable`, or `not assessed` while the inventory is open.
- **Contract:** `clear`, or `open` with the decision needed. Do not turn an open contract into an expected value.
- **Next action:** keep, add, defer with a reason, or resolve the contract.
- **Priority:** from impact, likelihood, data sensitivity and history, not from line coverage.

## Judge whether a test can fail

Read the test and its fixture, then ask:

1. Which behavior does it own, and what realistic defect should turn it red?
2. Would it still pass if the rule were removed, inverted or applied to the wrong user?
3. Does the expected value come from outside the production code?
4. Can this level see the promised effect, including the effects that must not happen?

Common weak evidence: only counting calls, computing the expected value with production code, a page snapshot with no behavior check, both sides of an integration mocked, a stored effect nobody reads back.

When reading does not settle it, plant one defect:

1. For a new behavior or a fix, run the test against the unfixed code. It must fail at the intended assertion.
2. Otherwise change one rule in a disposable copy, and run the smallest related selection. Never edit and restore files in the user's working tree. In Go, `go test -overlay=<file>` compiles a changed copy without touching the original; files that a test reads while running are not replaced.
3. Use a mutation tool when a specific doubt remains and its runtime is worth it, on the changed code first.

Read mutation results one by one. A survivor may be a real gap, or a change nobody could observe. Compile errors and runner failures are not kills. Do not pin private details only to kill a mutant, and do not make the score a target.

## Check the gate

- **It runs.** Find the exact command, trigger, last run, and a collected-test count above zero. A job that never started or matched no files is not a pass.
- **It reaches the tests.** Check file patterns, tags, projects, environment gates and required services. A required test that is skipped because a service is missing must fail or show as blocked.
- **It fails when it should.** Look for ignored exit codes, `continue-on-error`, hidden retries, and thresholds the tool ignores. If the gate matters, plant one violation in a disposable copy and see it go red.

## What each kind of evidence means

| Evidence | Shows | Does not show |
| --- | --- | --- |
| Line coverage | Which code ran | That a wrong result would be noticed |
| Mutation or planted defect | These tests detect these changes | That all defects are caught |
| Race detector | Unsynchronized access on the paths that ran | Correct transactions, locks or ordering |
| Fuzzing | No failure in the inputs tried | Correct output for valid input, unless asserted |
| End to end | This journey with this data and setup | Any other journey |
| Snapshot | The output changed or did not | That the output is right |

## Report

Give the scope, the highest risks with their cases, what ran and its result, and the gaps with their next action. Mark a check that could not run as such, never as a pass. Do not write "fully covered" while a high-risk row is a gap, partial or blocked, and give no score unless asked.

For security, money or heavily concurrent code, ask for an independent review when one is available. Give the reviewer the contract, the map and the tests, not your conclusion.
