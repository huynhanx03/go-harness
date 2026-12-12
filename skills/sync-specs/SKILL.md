---
name: sync-specs
description: Use when the user explicitly asks to merge a change's delta specs into durable specs while keeping the change active.
---

Sync updates durable product specs without closing the active change. Read [spec-sync.md](references/spec-sync.md) for the native adapter and merge safeguards.

1. Resolve the named change, project root or store, and its artifact workflow. Do not initialize a workflow or guess a root.
2. Read native change status to identify exact delta paths. Respect an explicit subset and stop on missing, ambiguous, or unsupported inputs before requesting spec-writing instructions.
3. Semantically merge selected deltas into their matching durable specs, preserving unmentioned requirements and scenarios. Stop before writing when the merge would require guessing or overwrite unrelated work.
4. Run the native spec validation and inspect the resulting durable specs against the selected deltas.
5. Verify the change remains active and its delta files remain intact. Report updated capabilities, validation evidence, and any blocked or skipped paths.

Never archive, mark tasks complete, or infer implementation correctness as a side effect of syncing specs.
