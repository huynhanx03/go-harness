# Native change archiving

Use the repository's installed change manager, selected schema, configured root or store, and lifecycle instructions. The examples below use the `openspec` CLI; for another manager, use its equivalent status, instructions, archive, and verification operations. Do not reproduce a directory move when the native command owns syncing, conflict handling, or archive metadata.

## Select and inspect the change

- Prefer the explicitly named change. If none is named, infer it only when conversation context or a single active change makes it unambiguous; otherwise ask the user to choose from active changes. For two or more changes, use [Batch archiving](batch-archive.md).
- If a store is named or declared in project configuration, resolve it using the CLI and keep the selected `--store <id>` on every supported follow-up command. Do not silently fall back to the checkout when a declared store is invalid or unavailable. Report the CLI's specific error and ask whether to register or select an existing store.
- Read `openspec instructions archive --change <name> --json` when supported, plus `openspec status --change <name> --json`. Use the returned schema, artifact paths, context, operation guidance, and lifecycle data as inputs. If an older CLI lacks archive instructions, continue with its native archive command and available schema guidance.
- Confirm the project root before any write. If no root exists, stop; never initialize the workflow or create artifact files as a side effect. Ask whether the user wants to set up the workflow or continue without it.
- Read the proposal, delta specs, design, tasks, and relevant implementation. Check task completion against code and verification evidence; task markers alone do not prove the behavior.

## Resolve preconditions

- If required artifacts or tasks are incomplete, name the exact items and ask whether to finish them first, archive while incomplete if the native workflow permits it, or cancel. Do not mark tasks complete to satisfy the archive step.
- If prior verification found a blocking defect, disclose it and ask whether to fix it before archiving or archive with the finding if the native workflow permits that choice. Missing verification evidence is not a pass; report it accurately.
- If an applicable required verification check has no usable evidence, name the check and ask whether to run it, archive with the gap if the native workflow permits it, or cancel. Do not require checks that the scope or schema marks optional or not applicable.
- Inspect each delta against its durable capability spec. Preserve capability paths and existing content. If a delta cannot be reconciled without inventing behavior or overwriting conflicting work, stop and explain the conflict.
- When the native workflow offers a choice to sync specs, archive without syncing, or cancel, summarize the affected specs and use the user's choice. Do not claim a delta was applied unless the resulting durable spec confirms it.
- Handle lifecycle actions according to their configured mode. Run automatic actions at the instructed point, ask before suggested actions, and stop before further writes when a lifecycle error is reported.
- Check the native archive target for collisions and use the CLI's date-prefix and naming rules. Never overwrite an existing archive.

The explicit archive request authorizes the archive operation. Ask again only when a newly discovered incomplete state, conflict, or configured confirmation step requires a decision.

## Archive and verify

- Run the native archive command with the resolved change and store. Do not hand-move directories or duplicate spec synchronization owned by the CLI.
- If the command fails, inspect what changed before retrying. Do not report success or run a second move against an uncertain state.
- After success, verify the change is at the reported archive location, it no longer appears as active when the CLI exposes that check, and any requested spec sync is present. Recheck lifecycle completion actions when configured.
- Report the change name, schema, archive location, whether specs were synced, incomplete-work warnings, and checks that could not be verified. Archiving does not claim that implementation behavior is correct unless it was separately verified.
