---
name: verify-work
description: Reviews a change against its requirements and proves what works, then reports findings and readiness with evidence. Use when the user asks to review, check, verify or double-check code, a diff, a branch or a pull request, when a diff or review comments are just pasted, or before calling a substantial change done, fixed or ready to merge. Skip small edits already proven by their own test.
---

# Verify work

Check the change against what was agreed, and claim only what you saw happen.

A review request authorizes findings, not fixes. Do not edit code, plans or task status unless the user asked for that too.

## 1. Pin what you are reviewing

- Resolve the base and the head, and confirm that the diff is not empty and that your checkout matches the head. Include uncommitted files when the work is local.
- Read the repository instructions, the user's request, and the spec, design or plan if there is one. They win over every default here: code that follows a repository rule is not a finding. A ticked task box is not evidence.
- Read every hand-written line of the diff, with enough of the surrounding code to judge it. List the files you did not review; a partial review never ends in "no findings".

If the base or the requirements are unclear and nobody can answer, compare with the merge base of the default branch, take the requirements from the request and the commit messages, and state both assumptions.

## 2. Look for defects

- **Complete:** every requirement and deliverable in scope exists.
- **Correct:** trace each requirement or acceptance case through the code to a check that would fail without it.
- **Coherent:** the change fits the design, the repository's patterns, and the callers it did not touch.
- **Removed lines:** name what each deleted check or branch guaranteed, and confirm that every path still has it. For a removal or rename, show that the old behavior is gone, the new one works, and any promised compatibility still holds.
- **Risks that acceptance cases miss:** permissions, data integrity, failure and retry, concurrency, accessibility, performance. Take only those the change touches.

Apply [Finding evidence](references/finding-evidence.md) to every finding before you report it. It says what a finding must name, how to try to refute it, and how to set severity and confidence. For frontend work, use the expert review gate in `frontend-ui-ux` when its trigger applies.

## 3. Prove the claims

Run the repository's own build, lint and tests for the changed area, plus small local proofs without side effects, without waiting to be told each command. Leave out what the user excluded. Do not deploy, call live systems or change shared data to prove something.

Every check ends in one of three results: **pass**, **fail**, or **could not run**. A timeout, a denied tool, a crash during setup, a skipped test, or a filter that matched no tests is "could not run", never a pass.

| Claim | Proof it needs | Not enough |
| --- | --- | --- |
| Tests pass | This run's output, with the expected tests counted | An earlier run; "should pass" |
| The bug is fixed | The original symptom, run again | The code changed; a nearby test passes |
| The regression test works | It fails with the fix undone in a disposable copy, at its own assertion, and passes with the fix | It passed once |
| The requirement is met | Its acceptance case, observed | The whole suite is green |
| A delegate finished | You read its diff and ran its check | Its summary |

Then scan the diff for ways a check was made easier instead of satisfied: a skipped or deleted test, a weaker assertion, a lower threshold, a longer timeout, a new lint or type suppression, a stub or empty error handler, a new exception entry, a softened documented promise. Report each one, with its reason if the author gave one.

## 4. Report

1. **Verdict:** ready, or not ready because of a defect, a missing decision or a missing check.
2. **Findings:** blocking, then important, then minor. Give each a location, its evidence and its confidence. "None found" is a valid result; do not pad the list.
3. **Checks:** each command and its result, including those that could not run.
4. **Not verified:** requirements and files without evidence.

Call the change ready only when no blocking or important finding is open and every material requirement has evidence. Give no numeric score unless the user or a specialist gate asks for one.

If a finding needs its cause explained before it can be fixed, use `root-cause-debugging`.

## Independent review and feedback

- For a large or risky change, get a reviewer with a fresh context when one is available. Give it the contract, the diff and the user's decisions, not your conclusion. Allow it to find nothing, ask what it could not verify, and check its findings against the code.
- When you receive review comments, clear up the ambiguous ones first, because they may change the others. Check each against the code and the user's decisions, then answer with one verdict: fixed, rejected with the reason, or deferred. Handle blocking ones first.
- Reopen a rejected finding only for new evidence. If fixes keep creating new findings in the same place, stop and question the approach.
- An edit after the last review has not been reviewed. Check it before the final report.
