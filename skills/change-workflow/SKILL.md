---
name: change-workflow
description: Use when the user wants guidance through a substantial product or system change, from clarifying intent through planning, implementation, and verification.
---

Route the work through only the stages it needs. Preserve the user's decisions and authorization across the whole change.

## Select the current stage

Read the request, prior decisions, repository instructions, working-tree status, and any existing change, spec, design, plan, or artifact status before choosing a workflow.

| Situation | Stage |
| --- | --- |
| The goal or important user behavior is unsettled | `brainstorm` |
| A behavior contract, consequential technical design, or implementation sequence is needed | `change-planning`, selecting only the requested artifacts |
| The user authorized implementation | `execute-plan` |
| A bug, failure, or unexpected result needs investigation | `systematic-debugging` |
| The user asked for review or completion needs evidence | `verify-work` |
| The user explicitly asked to sync a change's delta into durable specs while keeping the change active | `change-lifecycle`, sync only |
| The user explicitly asked to archive one or more active changes | `change-lifecycle`, archive |

For code design, implementation, simplification or review, apply `software-engineering` when relevant. Apply its bundled Go guidance for affected Go code.

For React or frontend work, apply `react-engineering` and `frontend-ui-ux` where their code or visual decisions are involved.

The full plugin provides every stage. When an optional stage skill is absent, apply the stage's brief description inline or stop at the user's requested boundary; never rely on files outside the installed package.

## Keep the workflow proportional

- A direct, low-risk change can go straight to implementation. Do not create a spec, design document, or plan just to satisfy the workflow.
- Treat substantial work as an iterative artifact graph, not a one-way phase gate. When implementation or new evidence changes a decision, return to the artifact that owns it and reconcile affected upstream intent and downstream design, tasks, scenarios, and checks before resuming. Preserve unrelated artifacts and the user's requested boundary.
- For a substantial change, use this sequence as needed:

  ```text
  clarify intent -> behavior spec -> technical design -> implementation plan -> execute -> verify
  ```

- Skip behavior specs for behavior-preserving internal refactors. Capture the invariants in the plan and verification path.
- Skip a separate design artifact when the repository and request leave no consequential technical choice open. Put a small local decision in the plan.
- Reuse a named active change and its artifact workflow. Resolve its configured root, store, schema, and artifact dependencies before writing. Do not create parallel documents or initialize a workflow in a repository that does not use it.
- Sync durable specs and archive changes only on an explicit request. Standalone sync leaves the change active. Never sync or archive as a side effect of implementation or verification; use `change-lifecycle` in the explicitly requested mode to follow the repository's native lifecycle and verify the result.
- A request to discuss authorizes conversation and read-only discovery. A request for a spec or plan authorizes those artifacts only. A request to implement authorizes in-scope implementation and its planned verification. Never expand into publishing, merging, deployment, or destructive work without the required authorization.
- Ask only about a decision that materially changes outcome, scope, compatibility, or safety. Inspect evidence first. If the user asks you to decide, state the assumption and consequence and continue.
- Preserve progress across stages. Do not ask the user to repeat confirmed decisions or approve the same scope at each handoff.

## Handoff

At a stage boundary, report what is settled, what remains unresolved, what artifact or code changed, and the next useful stage. Stop at the boundary the user requested. Do not say a change is complete until `verify-work` or an equivalent evidence review supports the claims.
