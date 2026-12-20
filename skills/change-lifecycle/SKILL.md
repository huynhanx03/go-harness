---
name: change-lifecycle
description: Use when the user explicitly requests syncing a change's spec deltas or archiving one or more active changes in an existing workflow.
---

# Change lifecycle

Resolve the exact requested change set, native workflow root or store, schema, and current status. Do not initialize a workflow or infer permission to close every active change.

## Select the operation

- **Sync only** — Read [Spec synchronization](references/spec-synchronization.md) and [Native spec merge safeguards](references/spec-sync.md). Merge selected deltas into durable specs, validate them, and leave the change active.
- **Archive one** — Read [Change archiving](references/change-archiving.md) and [Native archive workflow](references/native-archive.md). Check implementation and verification evidence and lifecycle requirements before archiving.
- **Archive multiple** — Also read [Batch archiving](references/batch-archive.md). Resolve inclusion, conflicts and outcomes per change.
- **Sync and archive** — Complete and verify the requested sync before the separately authorized archive operation. Follow native lifecycle requirements and preserve unrelated specs.

Never archive as a side effect of syncing or verifying. Never mark tasks complete without evidence. If the native workflow or selected changes cannot be resolved, report the blocker without guessing. Verify each operation's result and report partial success explicitly.
