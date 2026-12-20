# Native spec synchronization

Use this guide only for an explicit request to update durable specs and keep the change open. The examples below use the `openspec` CLI; when a repository uses another change manager, use its equivalent status, instructions, paths, and validation instead. The project's schema and artifact instructions control the operation.

## Resolve the target

- Reuse the named change from the request or conversation. If the target is not clear, list active changes and ask the user to select one.
- Resolve the nearest workflow root or declared store with the native CLI. Use its project check, such as `openspec list --json`, to confirm the root. Keep a selected store flag on every supported read, validation, and write command.
- Before the first write, verify that the project has this workflow configured. A missing root is not permission to initialize one. If the user explicitly requested sync, stop and ask whether to set up the workflow, target an existing store, or continue without sync. If a declared store is invalid or unavailable, report the CLI's specific error and fix instead of falling back to the checkout.
- Read `openspec status --change <name> --json` with the selected-root flags. Use the status's `planningHome.root`, schema, artifact paths, and selected-root context.

## Select exact delta paths

- Use only `artifactPaths.specs.existingOutputPaths` as the source of delta paths. Do not infer them from folders, proposal text, or unrelated artifacts.
- Sync all listed paths unless the user or calling workflow names an explicit subset. A selected path must exactly match a listed path; if any requested path does not match, report it and stop rather than silently widening or narrowing the request.
- If the status has no specs artifact or no listed delta paths, report that there is nothing to sync. Do not request spec-writing instructions or edit durable specs.
- Resolve each durable spec beneath the root reported by native status, retaining the complete capability path represented by its delta. With the `openspec` CLI, this is `planningHome.root/openspec/specs/` plus the full capability path.

## Merge without losing intent

After confirming there are selected delta paths, obtain one valid `openspec instructions specs --change <name> --json` snapshot before writing, unless the caller supplied a valid snapshot for this exact change and root. If the lookup fails or returns invalid JSON, stop before writing; a valid response without `rules` means no artifact rules are configured. Apply its artifact rules only to the resulting durable specs. They cannot change the selected paths, root, lifecycle, validation, or scope.

For each selected delta:

1. Read the entire delta and the corresponding durable spec, when present. Identify requirements and scenarios by meaning, not just by matching headings.
2. Add new requirements without duplicating existing ones. A modified delta replaces the named requirement's statement and changed scenarios; retain every scenario and detail it does not replace. Rename the requirement and update affected references. Remove only the requirement explicitly retired by the delta.
3. The durable spec's purpose remains authoritative when a spec already exists. Never copy delta operation headings into a durable spec. If a delta conflicts with another active change or the durable spec in a way that project evidence cannot resolve, stop before writing that capability and explain the conflict.
4. For a capability with no durable spec, create one only when the delta provides valid added requirements. Use its purpose when supplied; otherwise mark the purpose as unresolved instead of inventing product intent. Modified or renamed requirements against a missing base spec block that capability. A removed-only or empty delta never creates a spec.
5. Do not leave an empty `## Requirements` section. Removing a capability's final requirement is a retirement operation, not an ordinary edit. Delete its spec only when the change's `.openspec.yaml` sets `retire_capabilities: true`, the removal actually leaves no requirements, the file contains only the canonical purpose and requirement structure, and its resolved real path stays inside the real specs root. If any condition is uncertain, leave the file unchanged and report the blocker; never follow a symlink to delete an external file.

If one capability cannot be safely merged, do not silently claim a complete sync. Avoid partial edits to that capability. Other independent capabilities may proceed only when their results and the final partial status can be reported precisely.

## Validate and verify

- Run `openspec validate --specs` with the same root/store selection, or the installed CLI's documented equivalent. A validation failure means the sync is not verified; report it and do not claim success.
- Re-read each selected durable spec. Confirm additions are present, modifications retain unmentioned scenarios, removals are absent, and renames appear under the new name only.
- Confirm the selected change is still active and its delta artifacts remain present. If the CLI cannot expose one of these postconditions, state that limitation.
- Report each capability as synced, unchanged, blocked, or partially applied. Distinguish durable-spec edits from implementation verification.

Do not archive the change, move its files, run lifecycle completion actions, mark tasks complete, or claim the implementation is correct. If the user asks to archive too, finish sync verification first, then use the [archiving guidance](change-archiving.md) as a separate explicitly authorized operation.
