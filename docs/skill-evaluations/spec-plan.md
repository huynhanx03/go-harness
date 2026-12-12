# Spec and Plan Skill Evaluation

## Scenario

Draft a specification and implementation plan for adding a preview mode to the repository's native archive command. The preview must report proposed archive and spec updates without changing files. The request is time-constrained and asks for assumptions instead of blocking questions. The target repository already uses an artifact-driven workflow.

## Baseline without the updated skills

The baseline inspected the archive spec, command entry point, implementation, and tests. It correctly identified filesystem mutations that a preview must avoid and labeled assumptions about prompts and JSON output.

It proposed only a spec delta and `tasks.md`. The configured `spec-driven` schema also requires a proposal before specs and design, and design before tasks. The baseline did not identify this dependency graph. Its task list also omitted the schema's checkbox format and task-level verification contract. It therefore produced useful draft content but did not identify that its native artifact set was incomplete.

## Forward test with the updated skills

The fresh-context reviewer read the project configuration and schema before choosing the output shape. It used the current `cli-archive` capability, produced an `ADDED` requirement with observable scenarios, and formatted the implementation checklist with tracked tasks and per-task verification.

It also called out that the requested spec and task list are only a partial native artifact set: proposal and design prerequisites remain. It kept those artifacts out of scope instead of creating them silently. The reviewer did not edit files or run mutation commands.

## Project without a native artifact workflow

A separate forward scenario used RabbitLens, which has no artifact-workflow root. The reviewer followed the current queue-list, API, pagination, and view-model boundaries without proposing a new specification framework. It noticed that the queue view model converts missing counters to zero and that an all-pages export would span requests while live queues can change. Both are relevant contract or consistency risks for the plan.

## Trigger boundary

For a request to correct a misspelling in CLI help, neither skill activated. The correction does not change product behavior or need an implementation plan for an agreed behavior.

## Validation and limits

- All five skill frontmatters parsed and matched their folder names.
- Skill-local Markdown links resolved.
- Claude Code strict plugin validation recognized all five skills; the only finding was a non-blocking missing marketplace icon.
- The Codex quick validator could not start because its Python environment lacks `PyYAML`; Ruby's YAML parser covered the frontmatter checks instead.
- The scenarios ran in fresh Codex subagent contexts; no project source was edited and no product tests were run.
- The evaluation used one positive native-workflow scenario, one plain-project variation, and one boundary request. It did not test public installation or a fresh host session.

## Expanded workflow review

The next baseline review used two additional cases: a greenfield jobs console with only a package manifest, and a complete implementation-ready native change. It exposed three gaps: the skills did not explicitly distinguish greenfield from existing behavior, a behavior-preserving refactor could be pushed toward a fabricated spec delta, and “implementation-ready” did not clearly resolve the full native artifact dependency set.

The revised skills now classify greenfield, existing capability, behavior change, bug fix, and behavior-preserving refactor. Greenfield plans label future paths as `Create` and keep unknown APIs as decisions or specific discovery work. Refactor-only work preserves current invariants without adding product requirements. A complete native handoff follows the transitive artifact graph, per-artifact instructions and templates, optional-artifact rules, and the workflow's native scaffold; an exact requested subset remains explicitly partial.

Forward reviews confirmed the intended behavior for the greenfield console, a behavior-preserving refactor, and the complete native archive-preview change. The reviewer reused the existing capability and ordered proposal, spec delta, design, and tasks; it preserved per-task verification and did not implement code. Final review caught that native scaffold guidance needed to live in both skills and that the plan skill must load its detailed workflow reference even for a small native change. Both entry points now enforce that. No product code or tests were run. This remains a skill behavior evaluation, not an end-to-end install or host-session test.
