# Implementation planning

Turn the agreed outcome into ordered work that names real code, real dependencies and proof of completion.

## Ground the plan

- Confirm which spec or outcome the plan serves. If the behavior is still open, settle it first. If one decision is open, mark the tasks that depend on it as blocked and name who decides.
- Follow the current behavior from its entry point to the layer that owns it. Read adjacent code, shared components, tests, scripts and CI.
- Check every path and command against the checkout. Mark new files **Create** and existing ones **Modify**. Mark a command that does not exist yet as proposed.
- When source or an external contract is unavailable, record the assumption, or add a discovery task with a concrete output. "Investigate" alone is not a task.
- **New product:** the first slice sets up the minimum scaffold and completes one user journey.
- **Refactor:** list the entry points and the behavior that must not change, and plan the evidence for it. Add no features.

## Map behavior to code

For each requirement, trace the shortest path from entry to observable result: route or handler, use case, the layer that owns the rule, data source, shared UI, and the highest layer where a check can observe the result. Put each rule in the layer that already owns such rules in this repository. Use a table only when there are several requirements.

## Tasks

Each task states:

- **Outcome:** the behavior or contract it changes.
- **Files:** what to create or modify.
- **Depends on:** a decision, interface, migration or earlier task.
- **Check:** the scenario and the exact command with its working directory.

Name an interface, with exact names and types, when another task consumes it. Leave out code the implementer can derive: a wrong detail fixed too early spreads into every later task. Each step should have only one reasonable reading.

Split a task when a reviewer could reject one half and accept the other. Join tasks that would leave the product broken in between.

## Order

- Build a thin slice through all layers that produces one observable result, then extend it. Avoid one task per layer.
- **Wide mechanical change** (rename, new type, changed signature across many callers): add the new form beside the old, migrate callers in batches that each keep the build green, then remove the old form. If batches cannot stay green, say that only the end state will.
- Tasks may run in parallel only when they share no file and no unsettled interface. Say why. Otherwise give an owner and a merge order.

## Checks

- Map each acceptance scenario to one check at the highest layer that owns the behavior. Go lower only for complex logic that is hard to reach from above.
- Keep a check, and any documentation, in the task it belongs to. Reserve a last task for checks across tasks.
- Mark each check as required, or as conditional on a named service or credential.
- **UI:** the real route, narrow and wide screens and a width around each breakpoint, keyboard path, main data states, accessibility, production build. A screenshot does not prove data or keyboard behavior.
- **API or backend:** request and response, permissions, transaction boundary, and recovery from errors.
- List up to five likely inputs or failures that the spec implies and no check covers. Give each one to a task. If the expected behavior is unclear, it belongs in the spec first.

## Extra work

Add these only when the spec or the code makes them relevant: API or data compatibility, migration and rollback, secrets and audit, cache invalidation, concurrency and safe retry, performance limits, telemetry, translations, feature flags, release notes.

## Unattended execution

If the plan will run without a person, give it an end state, the exact command that proves it, a limit on time or attempts, and one line that the checks must not be weakened to pass. Then look for ways that command could pass without the work being done, such as deleting the callers or running part of the suite, and add a second check that rules them out.

## Template

Use this when the repository has no format of its own.

```markdown
# Change name: implementation plan

## Context

## Repository findings

## Ordered tasks

## Checks across tasks

## Risks and open decisions
```

## Review

- Every requirement has a task and every scenario has a check, or is marked out of scope.
- Every task traces back to a requirement. Remove utilities, cleanup and upgrades that none needs.
- Order follows real dependencies, and names match between tasks that share an interface.
- An engineer can start at the first task and reach the result without filling product gaps by guesswork.
