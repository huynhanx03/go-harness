---
name: execute-plan
description: Use when the user authorizes implementation from an agreed plan or asks for a multi-step change to be built.
---

Implement the agreed behavior task by task, preserving repository rules and reporting evidence accurately.

## Establish the contract and progress

- Read repository instructions, the user's latest scope, the behavior spec, technical design, implementation plan, and current working-tree diff.
- Treat the user's confirmed behavior contract as authoritative. The plan provides order and implementation detail; update or pause when it conflicts with the contract.
- In an artifact-driven project, use the active change's schema, task tracking, artifact paths, and execution instructions. Do not initialize a new workflow or create a competing task list.
- Check existing task progress before starting. Resume at the first incomplete task; do not repeat completed work. Preserve unrelated changes and avoid overwriting user edits.
- If a material product decision is unresolved, use `brainstorm` before the dependent task when installed, or ask the focused question inline. If a technical choice affects the plan, update the design or plan first.

## Execute each task

- Follow dependency order and finish one coherent, reviewable outcome at a time.
- Use the testing skill when a task calls for a test strategy, test-first delivery, or suite review and the skill is installed. Exercise behavior at the layer that owns it. When appropriate and permitted by repository rules, write a failing test, confirm it fails for the expected reason, implement the smallest fix, and confirm it passes.
- Keep tests, documentation, and verification with the task they belong to. Run the checks named by the agreed plan or user; do not claim unrun checks passed.
- Delegate only tasks that can proceed without unresolved shared contracts. Give each assignment its outcome and scope, relevant files and instructions, dependencies and interface contract, allowed actions, verification command, and expected report. Sequence producer tasks before consumers and avoid parallel edits to the same unresolved interface.
- Before accepting delegated work, inspect its diff, check scope and interface consistency, and run its authorized verification. An agent's completion summary alone is not evidence.
- Keep producer and consumer interfaces consistent across tasks. Avoid unrelated cleanup, new abstractions without a real need, and unrequested dependencies.
- Use an independent agent only when tasks are genuinely independent, their shared files and interfaces are understood, and the available harness supports delegation. Inline execution is the default for small or tightly coupled work.
- If an implementation failure or unexpected result appears, stop layering guesses and use `systematic-debugging` when installed; otherwise reproduce, trace the first incorrect transition, test one root-cause hypothesis, and fix only that cause.
- If the plan is wrong, inspect the spec and repository, state a narrow ruling for an implementation detail, and record it in the task artifact or a lightweight progress note. Ask the user when the correction would change agreed behavior, scope, or compatibility.

## Track completion and hand off

- Mark a task complete only after its outcome and required verification have evidence. Keep durable progress in the plan's task markers; for work spanning sessions, add a short progress note only when the existing artifact cannot preserve state.
- After the last task, review the change against the spec and plan. Use `verify-work` for substantial changes or when requested; otherwise report the checks actually run and any unverified requirements.
- Do not commit, merge, publish, deploy, archive, or delete a worktree unless the user or applicable workflow explicitly authorizes it.
- Report what changed, checks actually run and their results, incomplete tasks, decisions made, and remaining risks. A plan request alone does not authorize implementation.
