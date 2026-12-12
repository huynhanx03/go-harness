---
name: write-plan
description: Use when an agreed product or system behavior needs a repository-specific implementation sequence and verification plan.
---

Turn the agreed outcome into ordered work that names real code, real dependencies, and evidence of completion.

## 1. Read the agreed contract and repository

- Read repository instructions and the agreed spec or requirements. Check the current branch and working tree so the plan preserves existing changes.
- Classify the work as greenfield, a new capability in an existing product, a behavior change, or a behavior-preserving refactor. Do not make an existing-code plan for a greenfield project or add product behavior to a pure refactor.
- If the desired behavior is materially open, use `brainstorm` or `write-spec` when installed, or resolve it through focused discovery before task breakdown. If a consequential technical approach is open, settle it with `write-design` when installed or record an explicit dependency; do not hide it in an implementation task.
- Detect an established planning workflow. Read its root configuration, current capability spec, artifact schema, dependency graph, and artifact-specific instructions/templates. Use its task artifact and completion format when the request asks for a native change; do not create a competing plan or claim an incomplete artifact set is ready.
- In an existing product, inspect the relevant route, feature, data flow, shared components, tests, and adjacent implementation patterns. Follow behavior from entry point to the layer that owns it. For greenfield work, inspect the manifest, repository conventions, existing assets, and available requirements; distinguish planned files from verified existing paths.
- Read package scripts, tool versions, fixtures, and CI conventions. Verify existing paths and commands against the checkout. Label justified future paths as `Create`; derive commands from available scripts or mark new commands as proposed or conditional.
- Identify the existing contract, compatibility constraints, permission model, localization, and design tokens that the change must preserve.
- If source code or an external contract is unavailable, do not invent its paths, endpoints, payloads, or commands. Record the assumption or create a narrowly scoped discovery task only when its result is needed to unblock later tasks.

## 2. Map behavior to implementation

For each requirement and acceptance scenario, identify:

- The user-visible behavior to add or preserve.
- The owning layer: route, feature, domain/service, shared component, or platform.
- Verified existing files to change and proposed new files justified by the work.
- Dependencies or decisions that determine task order.
- The highest useful check that proves the behavior.

Use a short requirement-to-task map when a plan has multiple requirements or scenarios. A small change can reference them inline. Do not leave an accepted behavior without an implementation task and a verification path.

Prefer a small vertical slice that reaches the user-visible result. Group work by dependency and ownership. Keep each task small enough to review independently; split tasks that change unrelated behavior. Avoid creating an abstraction until more than one real caller needs it.

## 3. Make tasks executable and verify them

- Map every acceptance scenario to a meaningful check. Test through the highest layer that owns the behavior; add lower-level coverage only for logic that is hard to reach above.
- Follow repository test rules. Avoid tests that only check constants, constructors, exact strings, or serialization without behavior.
- For UI changes, include the relevant viewport widths, data states, keyboard path, theme or locale, and browser evidence. Use real project fixtures and named scripts.
- State the exact command and working directory. Distinguish checks that are required from optional checks that need unavailable services or credentials.
- Include migration, API compatibility, security, performance, or rollback work only when the spec or repository makes it relevant.

Each task should say what observable result it owns, which verified or proposed files it touches, what it depends on, and how completion will be checked. Name consumed and produced interfaces when another task or contributor relies on them; omit interface blocks when tasks are independent. Keep verification beside the task that owns the behavior, reserving a final task for cross-cutting integration checks. Keep details at the level an implementer cannot safely infer, not as a transcript of the code.

## 4. Write the plan

Use the project's established artifact, location, and style. If no format exists, structure a plan as:

```markdown
# Feature implementation plan

## Context

## Repository findings

## Ordered tasks

## Verification

## Risks and open decisions
```

Each task states the change, verified existing or clearly proposed new files, dependencies, and observable result. Keep commands next to the behavior they verify or in a short verification section. Do not invent existing paths, scripts, endpoints, or architecture.

For a complete native change or implementation-ready handoff, follow the resolved schema's required transitive artifact set, dependency order, per-artifact instructions/templates, and task format. Skip only artifacts the schema explicitly marks optional or skipped. If the user requested an exact subset, keep the deliverable within that scope and name the remaining prerequisites instead of marking the change complete. Do not initialize a new workflow or create its root unless the user asks.

## 5. Self-review

- Trace every requirement to at least one task and every acceptance scenario to a check.
- When a plan or upstream artifact changes, reconcile the contract, design, task order, producer/consumer interfaces, and verification mapping in both directions. Remove orphan tasks and restore any accepted outcome that lost its implementation or check.
- Confirm task order follows real dependencies and no task assumes an unresolved product decision.
- Check commands and paths against repository files and package scripts.
- Check that native artifact dependencies and task syntax are satisfied, or clearly identify the requested partial handoff.
- Keep the plan proportional: include decisions, dependencies, and checks that change implementation; omit code the implementer can derive from the spec and repository.
- Preserve the user's requested scope and execution authorization. A plan does not authorize implementation when the user only asked for planning.

The plan is ready when an engineer can follow it in sequence and verify each important result without guessing.

For any native artifact workflow, or for multi-layer changes, substantial UI work, migrations, or long execution plans, read [Implementation plan quality](references/implementation-plan-quality.md).
