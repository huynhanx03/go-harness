---
name: archive-change
description: Use when the user explicitly asks to archive one or more active changes in a repository's existing change workflow.
---

Archive workflow-managed changes only when the user requests it. Implementation and verification never archive changes automatically.

1. Resolve the exact change set, configured root or store, schema, and native archive instructions. Never interpret an unspecified plural request as permission to archive every active change.
2. Read the current artifacts, implementation status, verification evidence, and lifecycle requirements for every selected change.
3. For one change, follow [Native archive workflow](references/native-archive.md). For two or more, first read [Batch archiving](references/batch-archive.md).
4. Resolve incomplete work, spec synchronization, lifecycle actions, and archive conflicts before each write. Never mark work complete without evidence.
5. Run the native archive workflow and verify each resulting status and location. Report partial success per change; do not imply that a failed or skipped change was archived.

If the project has no resolvable native change workflow, do not initialize one; explain the blocker and ask whether to set it up or continue without it.
