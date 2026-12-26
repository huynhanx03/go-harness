---
name: execute-plan
description: Implements an agreed plan or multi-step change task by task, checks each task before the next, and keeps progress that survives an interrupted session. Use when the user says to implement, build, continue, resume, or finish a plan, spec, task list, or change with several steps, including when the plan is just pasted. Skip one-step edits and requests that only ask for a plan.
---

Build the agreed behavior one task at a time. Report only what the evidence supports.

## Before the first task

- Read the repository instructions, the user's latest scope, the spec, design and plan, and the working-tree diff.
- The user's instructions and the repository's rules win over the defaults here. The agreed behavior outranks the plan, which supplies order and detail.
- If the project tracks tasks in its own tool or file, use that. Do not start a second task list.
- Run the existing checks for the area you will touch once, so a failure that was already there is not blamed on your change.
- When resuming, trust the repository over notes: compare the recorded progress with the real files and commits, rerun the baseline if the code moved, and continue at the first unfinished task. An approval from an earlier session counts only if it is written down, and only for what it names.

## For each task

1. Follow dependency order. Finish one reviewable result before starting the next.
2. Test at the layer that owns the behavior. For a behavior change, write the failing test first when the repository allows it, and confirm it fails for the expected reason. Keep tests and documentation in the task they belong to. Use `testing` for strategy.
3. Run the checks the plan names, plus the repository's own build, lint and tests for the code you touched. The plan limits what you build, not what you verify. Skip a check only when the user excluded it or it cannot run here, and say so.
4. Mark the task done only when its result has evidence. Record the command, its result, and any decision you made with what it costs if wrong.

Keep the change inside the plan: no unrelated cleanup, no unrequested dependency, no abstraction without a second real need.

## When something does not fit

- **A check fails or the result is unexpected:** stop stacking guesses and use `root-cause-debugging`.
- **The plan is wrong on a detail:** check the spec and the code, choose the narrowest correction, update the spec, design or plan that owns the detail, and continue.
- **The correction would change agreed behavior, scope or compatibility:** ask, and meanwhile finish the tasks that do not depend on the answer.
- **Nobody can answer (headless, scheduled or delegated run):** take the safest reversible reading, state it as an assumption, and continue. Stop a task only when its next step is destructive, irreversible or outside the request. Then finish the rest, and end with the blocked task, the question, and your recommended answer.

## Shared working trees and delegation

- Uncommitted changes you did not make belong to someone else. Never run commands that discard or hide them, such as `git checkout -- <path>`, `git restore`, `git stash`, `git reset --hard` or `git clean`, and tell any delegate the same.
- Work inline by default. Delegate only a task that is large, independent, and shares no unresolved file or interface with another.
- Give a delegate the outcome, scope, relevant files, interfaces, allowed actions, the check to run, and the report you expect: done, done with concerns, needs context, or blocked. Never resend an unchanged brief to one that got stuck.
- Record the base commit before delegating. Afterwards read the full diff from that commit and run the check yourself. A delegate's summary is not evidence.

## Finish

- Review the whole change against the spec. Use `verify-work` for a substantial change or when asked.
- Do not commit, push, merge, publish, deploy or delete a worktree unless the user or a repository instruction authorizes it.
- Report what changed, the checks run with their results, unfinished tasks, decisions made, and remaining risks.
