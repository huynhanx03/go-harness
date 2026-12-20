---
name: change-planning
description: Use when a change needs a behavior specification, a consequential technical design, or a repository-specific implementation plan.
---

# Change planning

Produce only the planning artifacts requested. Read repository instructions, prior decisions, the working tree, and any active change schema and artifact dependencies first.

## Select the requested work

- When a behavior contract is requested or required by the native workflow, read [Behavior specification](references/behavior-specification.md). Explore unresolved product intent before writing requirements.
- When a technical design is needed for consequential decisions across tasks or system boundaries, read [Technical design](references/technical-design.md). Keep local implementation choices in the plan.
- For an ordered, verifiable implementation sequence, read [Implementation planning](references/implementation-planning.md). Use actual repository paths, dependencies and commands.
- For a complete native change, follow its configured artifact dependencies and instructions. Create only the required artifacts in dependency order. For an explicitly requested subset, stop there and identify unresolved prerequisites.
- For behavior-preserving refactors, capture invariants in the plan without inventing a spec delta. Skip a separate design when no consequential decision remains.

## Boundaries

Keep behavior, technical decisions and task ordering distinct. Reconcile affected artifacts when decisions change. Follow the project's native workflow when present and avoid initializing one without authorization. Planning does not authorize implementation, publishing, syncing or archiving.

Stop when the requested artifacts are coherent and ready for their intended handoff. Report unresolved decisions and any partial artifact set.
