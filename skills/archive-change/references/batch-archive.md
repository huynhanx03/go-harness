# Batch change archiving

Use this guide when the user explicitly names multiple changes or asks to archive all changes. Keep the selected set fixed throughout the operation. The repository's native commands and lifecycle instructions remain authoritative.

## Preflight the full set

1. If the request does not identify the changes or explicitly say all, list active changes and ask the user to choose. Never auto-select every active change.
2. Resolve the root or declared store once. Apply the same selected-root flags to every supported command. Confirm the root before any write; do not initialize the workflow or silently fall back from an invalid declared store.
3. Gather one current list and status for each selected change. Require every name to match exactly one active entry. Record its schema, artifact status, task counts, root, change directory, delta paths, and archive target from native status or their documented equivalents. Treat missing, duplicate, malformed, or stale status as a preflight blocker.
4. Read the native archive instructions for a selected change when the CLI supports them. Treat returned context and guidance as advisory; use lifecycle actions only when the native instructions define them. If this lookup is unsupported or invalid, continue with the supported archive command and schema guidance, without inventing lifecycle actions. Stop only when a required lifecycle decision cannot be resolved.
5. Check every archive target before the first spec write. A collision or duplicate target blocks that change from sync and archive. If its delta shares a capability with another selected change, mark that capability blocked: do not sync it or archive a change containing its delta by default. A selected change without its own preflight blocker may archive with that delta left unsynced only when its native instructions explicitly permit it and the user chooses that option. This exception never overrides the change's own collision or other blocker. If permission or its dependency on sync is unclear, leave it active. Continue only with independent capabilities whose safety is unaffected.
6. Compare artifact and task states with implementation and verification evidence. Incomplete work is not complete because a checkbox or artifact says so. Resolve each incomplete change using the native workflow's supported choice; ask the user only when the choice affects whether work is completed, synced, archived with a gap, or canceled.

Show a compact per-change status before any operation when preflight finds warnings or choices. A clean, explicitly authorized selection does not need a second blanket confirmation. Do not expand the set based on a convenience option such as “all” unless the user requested all.

## Reconcile overlapping delta specs

- Build a map keyed by the full capability path from the native status response's exact delta path list. For the `openspec` CLI, use `artifactPaths.specs.existingOutputPaths`. Never infer delta files from directory names or other artifacts.
- A conflict exists when selected changes target the same complete capability path. Read every relevant delta and inspect code or test evidence for each claim before choosing a sync order.
- If both changes are implemented and compatible, merge both deltas into the durable spec in dependency order; use change chronology only when it resolves a genuine ordering tie. Preserve both outcomes and all unmentioned scenarios.
- If only one delta is supported by code, tests, or equivalent runtime evidence, do not sync the unsupported behavior into the durable spec. Surface the gap and ask whether to finish its implementation, archive it with its delta left unsynced if the native workflow permits, skip that change, or cancel the batch. Continue only after the choice is clear.
- If deltas contradict, evidence is inconclusive, or the merge would erase one change's intent, stop the affected capability and ask for a decision. Do not guess or silently skip a delta.
- Check target collisions and inspect all chosen merges before writing. Obtain each required spec-rule snapshot before the batch's first durable-spec write. Reuse valid snapshots rather than fetching them twice.

Apply selected deltas with the semantic merge rules in [native spec synchronization](../../sync-specs/references/spec-sync.md). In a batch, keep the per-change and per-capability inclusion decision explicit. Validate and reread the combined durable specs before archiving changes that depend on them.

## Archive and report partial outcomes

- Use the native archive command once per selected change, with its resolved root/store and schema. Do not hand-move change directories or recreate CLI lifecycle behavior.
- Recheck each target immediately before its archive. If the command fails or the resulting location is uncertain, inspect state before retrying; never report a nested or ambiguous move as success.
- Process only preflight-ready changes. If a sync or archive fails, inspect status and both active and archive locations before reporting. State whether the change is verified active, verified archived, or uncertain; never infer its state from the command's exit alone. Preserve prior successful outcomes, and continue only with independent changes whose safety is unaffected.
- Do not roll back successful spec syncs or archives unless the native workflow provides a defined rollback. On retry, inspect durable specs first so already-applied deltas are not duplicated.
- Verify each archived change is at the reported target and no longer active when the CLI exposes that state. Verify synced specs separately. Run completion lifecycle actions only after the relevant successful archive.
- Report archived, skipped, and failed changes separately, with paths, sync decisions, warnings, validation evidence, and unresolved checks. A partial batch is not a complete success.
