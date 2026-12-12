---
name: write-spec
description: Use when a new or changed product or system behavior needs agreed scope and observable acceptance before implementation.
---

Write the smallest complete behavior contract that lets product and engineering agree on what must change.

## Classify the starting point

- **Greenfield:** Define the first intended capability from the brief. Do not invent current behavior, routes, APIs, data sources, or architecture. Mark existing behavior as absent or unknown; record consequential assumptions.
- **Existing capability:** Inspect its current contract and implementation. Reuse its established capability identity and describe only the behavior delta and compatibility that must remain.
- **Behavior-preserving refactor:** Do not invent a product requirement or spec delta. Use `write-plan` to capture the implementation boundary and preserved behavior. Follow the native workflow's no-spec mechanism when one exists.
- **Bug fix:** State the observable failing behavior and the corrected result under the same trigger; include a scenario that distinguishes them.

## Inspect the current contract

- Read the request, applicable repository instructions, relevant specs, and tests. Establish current behavior when it exists; do not treat a missing greenfield implementation as a gap to fill with guesses.
- If the user is still exploring what outcome they want, or a material product decision is unresolved, use `brainstorm` when installed or conduct focused discovery inline. Inspect evidence before asking; ask only a question whose answer changes behavior, scope, compatibility, or acceptance. If the user delegates the decision, state your proposed choice and its consequence.
- When revising an existing change, read its related proposal, spec, design, plan, and verification mapping. Trace the revision upstream to motivation and scope and downstream to design, tasks, scenarios, and checks; reconcile each affected artifact while preserving unrelated content. Start a new change when the underlying intent is different or the original can close independently.
- Check whether the project has an established specification workflow. Follow its root, format, capability names, delta terms, and configured artifact dependencies. Continue the named active change or use its native scaffold for a new one; never hand-create change metadata. Use artifact status and instructions/templates as the authority when available. Do not initialize a missing workflow as a side effect; if the user requires native artifacts but no root or store is resolvable, ask whether to set it up, use an existing store, or continue with plain artifacts.
- Separate verified facts, user constraints, assumptions, and unresolved decisions. Ask only about a decision that materially changes behavior, scope, compatibility, safety, or acceptance. If the user asks you to decide, state the assumption and its consequence.

## Define the behavior

- State the outcome in one sentence from the user's or system consumer's perspective.
- Keep motivation, current behavior, proposed behavior, constraints, non-goals, and implementation approach distinct. Include non-goals only when they prevent a likely scope misunderstanding.
- Describe requirements as observable behavior, not preferred code structure. Include implementation constraints only when required by compatibility, security, reliability, architecture, or the user's explicit choice.
- Keep one independently testable obligation per requirement. Use the repository's normative wording; do not strengthen a preference into a hard requirement.
- Cover the main success path and add only the error, permission, empty, stale, partial, or recovery scenarios that change what a user or system can observe or do.

## Write and review the spec

- Use the repository's established location and format. If none exists, use the short template below and omit headings that do not apply.
- For an existing capability, name the prior behavior that changes and state what remains compatible. In a delta-based workflow, use its supported change operations against the current capability; a `MODIFIED` requirement contains its complete replacement behavior.
- Write each acceptance scenario in the local format, usually Given / When / Then. A scenario must exercise its requirement, name relevant roles and preconditions, and be observable without relying on private implementation details or exact copy unless copy is contractual.
- Trace every requirement to at least one scenario. Confirm the plan can map each scenario to real implementation and verification without deciding product behavior again.
- Keep the request's scope. For a complete native change or implementation-ready handoff, create the schema's required transitive artifact set in dependency order and follow each artifact's own instructions and template; skip only artifacts the schema marks optional or skipped. If the user requests an exact subset, honor it and label any missing prerequisites and the result as partial. Never implement as part of writing planning artifacts.

```markdown
# Change name

## Outcome

## Current behavior

## Scope

## Requirements

## Acceptance scenarios

## Constraints and assumptions

## Open decisions
```

The spec is ready when its scope is coherent, requirements and scenarios agree, material decisions are resolved or clearly open, and the chosen repository workflow can accept the requested artifact set. For a native artifact workflow, multi-role flows, consequential errors, external dependencies, or unclear state boundaries, read [Behavior specs](references/behavior-specs.md).
