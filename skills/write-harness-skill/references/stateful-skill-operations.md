# Stateful skill operations

Use this guide when a skill creates, updates, claims, or resumes work that must survive the current turn or coordinate with other actors.

## Define the durable state

- Name the authoritative record and the supported way to read it. Treat conversation summaries and handoff notes as pointers, not competing sources of truth.
- Identify the stable item or operation key used to find the same work again. Resolve the project, store, scope, and current status from available runtime state before asking the user to repeat them.
- Define which progress is durable, what remains tentative, and how an interrupted run resumes without duplicating completed work.

## Define valid transitions

List only states the workflow actually uses. For each transition, specify its preconditions, authorized action, evidence that establishes the new state, and recovery path if that action fails partway through.

Use the host or project's native lifecycle when one exists. Do not create a parallel status system or infer completion from a summary, missing error, or a downstream action.

## Make repeated actions safe

- Distinguish idempotent reads from writes that can create duplicates or trigger irreversible effects.
- Before retrying a write, inspect the authoritative record for an existing result or in-progress claim. Use a stable operation key or native deduplication mechanism when available.
- Record whether a failed attempt made no change, a partial change, or an unverified change. Resume from the observed state instead of repeating the whole operation blindly.

## Separate preflight from mutation

Before a side effect, read the target's current structured state, resolve the exact target and scope, check prerequisites and authorization, and determine the expected postcondition. Ask only for missing decisions that materially change the action.

After an authorized mutation, read the authoritative state again and verify the requested postcondition. If verification fails, report the actual partial or uncertain result and stop before claiming success or advancing dependent work.

## Report progress precisely

For multi-item work, report the outcome for each item as completed, skipped, blocked, or still active. Preserve active state when only a subset succeeded. Close, sync, archive, publish, or otherwise advance lifecycle state only when that action was explicitly requested and its own preconditions pass.
