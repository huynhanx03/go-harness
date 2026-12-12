# Implementation plan quality

Use this guide for a change that crosses application layers, affects several routes or roles, needs a migration, has substantial UI work, or will be executed across multiple sessions. For a small change, keep the main skill's concise plan.

## Check scope before planning

- Confirm which spec or user outcome the plan serves. Preserve the explicit implementation boundary and avoid planning unrelated cleanup.
- Read the repository's working-tree status and instructions. Keep existing modifications and local conventions visible in the plan.
- Resolve product decisions before dividing implementation work. If a decision is still open, mark the dependent task as blocked instead of inventing a behavior.
- Identify relevant routes, API boundaries, data ownership, user permissions, localization, design tokens, build targets, and deploy constraints.
- Confirm paths, package scripts, dependencies, fixtures, and commands against the checkout. Treat unknown paths as unknown rather than likely.

## Plan for the project's maturity

- **Greenfield:** Treat the manifest and repository instructions as evidence; label intended files as new. Order work so the first vertical slice establishes the minimum scaffold, confirms or explicitly leaves open its data source, and completes one user journey. Record decisions the brief does not settle. Do not invent an API or claim a missing script already exists.
- **New capability in an existing product:** Reuse the product's actual routes, data owners, shared components, and conventions. Identify whether the capability extends an existing durable contract or creates a new one.
- **Behavior change:** Plan the changed journey and compatibility work from the spec. Do not let an implementation task quietly broaden the agreed behavior.
- **Behavior-preserving refactor:** Map current entry points and invariants into the new structure. Plan meaningful regression evidence at the layer that owns each behavior; do not add feature work or a spec delta unless the refactor intentionally changes an observable contract.

If source or API details are unavailable, make that uncertainty actionable: record the assumption, identify the decision owner, or add a discovery task with a concrete output that unblocks dependent work. Do not hide uncertainty inside a generic "investigate" task.

## Resolve the plan's artifact contract

If the project uses an artifact-driven workflow, inspect its root, selected schema, templates, dependency graph, and artifact-specific instructions before choosing where the plan belongs. A file named `tasks.md` is not automatically a valid task artifact: follow the schema's required headings, task syntax, verification rules, and prerequisites. Use the native artifact path when the request is for a complete native change.

Resolve the configured planning root and store through the workflow, not by assuming the current checkout is the artifact home. Preserve the selected store in follow-up commands. If a configured store is invalid or unavailable, report that error without falling back to the checkout. Honor configured lifecycle actions before writing and stop when the workflow reports a lifecycle error.

For a complete native change or implementation-ready handoff, create the required transitive artifact set in dependency order and skip only artifacts the schema explicitly marks optional or skipped. If the user requests an exact subset, honor it, state which prerequisites are missing, and label the result partial. Do not create a parallel `plan.md` or claim readiness to bypass the artifact graph. Do not initialize a workflow or create its root without the user's request.

Continue the explicitly named active change instead of creating a duplicate. When a new change is needed, use the workflow's native scaffold or CLI to create its metadata; do not hand-create a change directory or metadata files. Resolve a same-name conflict before writing. If the user explicitly requires native artifacts but no root or store is resolvable, ask whether to initialize the workflow, use an existing store, or continue with a plain plan.

When revising a plan or active native change, read its existing spec, design, and tasks. Reconcile tasks in both directions when a requirement or decision changes; keep the current intent in the same change and start a separate change only when the intended outcome changes.

## Trace behavior to ownership

For each requirement, draw the shortest useful path from entry point to observable result:

| Layer                  | Questions                                                                     |
| ---------------------- | ----------------------------------------------------------------------------- |
| Route or handler       | Where does the user or request enter? Which existing route owns it?           |
| Application or feature | Which flow composes the behavior and owns screen state?                       |
| Domain or service      | Which layer owns validation, calculations, permissions, or state transitions? |
| Data boundary          | What API, repository, cache, or persisted contract supplies the values?       |
| Shared UI              | Is there an existing component whose behavior and meaning match?              |
| Verification           | Which highest layer can drive the scenario and observe the result?            |

Do not move business rules into model or DTO structs. Do not propose a shared abstraction before the change shows a real second caller or a stable cross-feature behavior.

## Order work by real dependency

Prefer a small vertical slice that creates one observable result, then extend it for relevant states. Order tasks by dependency, not by layer labels alone.

An implementation task should state:

- **Outcome:** the behavior or contract this task changes.
- **Files:** verified existing entry points to modify and clearly justified new files to create.
- **Depends on:** a prior decision, interface, migration, or task when required.
- **Verification:** the meaningful scenario and command that provide evidence.

Keep tasks independently reviewable when possible. Split work when a task has unrelated behavior, different owners, independent risk, or a result that can be verified separately. Combine steps that would leave the product broken or impossible to verify when separated.

For greenfield work, distinguish **Create** paths from confirmed **Modify** paths. If a later task consumes a new interface, state the producer and consumer shapes consistently in both tasks. Assign ownership and merge order when tasks share files; do not imply they can run in parallel if they share an unresolved contract.

Avoid these plan shapes:

- One task per layer that never completes a user-facing behavior.
- A long list of tiny edit commands that hides the actual outcome.
- A task that says “implement the rest” without naming its behavior.
- Parallel tasks that edit the same interface without an owner or merge order.
- New utilities, generic frameworks, cleanup, or package upgrades with no requirement that needs them.
- A plan that treats a test command as the feature itself.

Keep the implementation contract proportional. Use exact signatures, file responsibilities, values, and interface handoffs only where they prevent a real ambiguity. Add a traceability table when several requirements or scenarios make inline mapping hard to review; omit it for a small change.

## Put verification beside implementation

Map each acceptance scenario to a check at the highest layer that owns the behavior. Add a lower-level check only for complex logic that is difficult to reach through that layer. Do not test only plumbing or constructor assignment.

For behavior-changing work, consider a test-first loop when the repository supports it:

1. Write one meaningful scenario at the owning layer.
2. Run it and confirm it fails for the missing behavior.
3. Implement the smallest change that satisfies the scenario.
4. Run the scenario again, then run the relevant suite.
5. Refactor while preserving the passing behavior.

Each command should name the working directory, target, and expected evidence. Use the actual package script and fixture. Label checks as required, conditional on a service or credential, or optional for a larger release gate.

Keep each task's verification and any documentation it requires beside that task. Reserve a final task for integration checks across completed work, not for tests or documentation that belong to earlier behavior.

For a native task artifact, put each task's required verification beside that task when the schema expects it. Map every acceptance scenario to the check that owns it. Keep project-specific testing constraints authoritative; do not invent tests that assert constants or plumbing.

For a substantial plan, include only global constraints shared by multiple tasks. Add a short review-focus list for high-impact failure modes not covered by task checks, and assign each item to an owning task or integration check. A concern that changes user-visible behavior belongs in the spec before it becomes plan work.

For UI work, include checks relevant to the changed journey: actual rendered route, desktop and phone widths, a width around each breakpoint, keyboard path, representative data states, locale or theme, accessibility scan, and production build. Do not claim a screenshot proves data correctness or keyboard behavior.

For API or backend work, include request/response behavior, permissions, persistence or transaction boundaries, and observable error recovery when relevant. Avoid lower-layer-only tests for behavior owned above.

## Plan compatibility and operational work

Add extra tasks only when the spec or code path makes them relevant:

- API or persisted-data compatibility, migration, rollback, and dual-read/write periods.
- Permission checks, secrets, privacy, input validation, and audit events.
- Cache invalidation, stale data, concurrent updates, idempotency, and retry.
- Performance budgets, load behavior, or telemetry affected by the change.
- Generated assets, documentation, translations, feature flags, or release notes that users need.

Name who or what needs a follow-up when it cannot be handled in code. Do not make speculative risk sections longer than the change.

## Use a dependency map for a long plan

For a plan with several contributors or substantial interfaces, list the important dependencies explicitly:

```text
Task A: define the response contract
Task B: render the result (depends on A)
Task C: add the recovery path (depends on A and B)
Task D: verify the full journey (depends on B and C)
```

When tasks can run independently, say why they do not share the same files or interface. If a task produces a contract consumed by another task, name the produced and consumed shapes so drift can be reviewed early.

## Final plan audit

Check the plan against the spec and checkout:

- Every requirement appears in a task or is explicitly out of scope.
- Every important scenario has a verification path.
- Task order reflects actual dependencies and shared interfaces.
- Commands, paths, fixtures, and scripts exist.
- The plan identifies the owning layer without putting business logic in model structs.
- The UI plan reuses installed project components and preserves relevant accessibility and responsive behavior.
- Risks, assumptions, and blocked decisions are precise and actionable.
- The plan does not authorize implementation, publishing, merging, or release beyond the user's request.

The plan is ready when a developer can start at the first task, reach the intended behavior without filling product gaps by guesswork, and prove the result with the listed evidence.
