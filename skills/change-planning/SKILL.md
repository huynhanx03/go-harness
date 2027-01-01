---
name: change-planning
description: Writes a behavior spec, a technical design, or an ordered implementation plan grounded in the actual repository. Use when the user asks for a spec, requirements, acceptance criteria, design doc, plan or task breakdown, or before building a change that spans several files, services or sessions. Skip single-file fixes and small changes with one obvious approach.
---

Produce only the planning document the user asked for, based on the real code, so that the next person can act without guessing.

## Choose the document

| Need | Read | Skip when |
| --- | --- | --- |
| What must change for users or calling systems | [Behavior specification](references/behavior-specification.md) | The change preserves behavior. Record what must stay the same in the plan. |
| A technical choice that affects several tasks, a contract, stored data, security or a migration | [Technical design](references/technical-design.md) | No such choice is open. Put a local decision in the plan. |
| An ordered sequence of work with checks | [Implementation planning](references/implementation-planning.md) | One small step is enough. Just describe it. |

Do not write a document to complete a set. If the goal itself is still unclear, use `brainstorm` first.

## Rules for every document

- Read the repository instructions, earlier decisions, related documents and uncommitted changes before writing. The user's instructions and the repository's rules win over the defaults here.
- If the repository already has a spec or planning tool, folder or template, follow its instructions, names and format, and continue the active change instead of starting a second one. If it has none, use plain Markdown where the repository keeps documents. Do not set up a tool unless the user asks.
- Keep behavior, technical decisions and task order in separate places. When one changes, update the others that depend on it, and keep the rest as it is.
- Mark what is verified, assumed, decided by the user, and still open. Never invent a path, command, endpoint, payload or target number.
- Do not overwrite a plan that still holds someone's unfinished tasks.
- Ask only when the answer changes behavior, scope, compatibility or safety, and give your recommended answer.
- When nobody can answer (headless, scheduled or delegated run), write the document on the safest reversible reading, list each assumption with what changes if it is wrong, and mark tasks that depend on an irreversible choice as blocked.

Planning does not authorize implementation, publishing or merging. Stop when the requested document is coherent, and report open decisions and anything the next step still needs.
