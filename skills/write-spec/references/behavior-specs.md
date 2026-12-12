# Behavior specs

Use this guide when a change has several user roles, a multi-step flow, consequential errors, external dependencies, or unclear boundaries. Keep a routine change in the concise format from the main skill.

## Separate outcome from solution

A spec records what users and systems can observe after a change. It may name an implementation constraint when that constraint is required for compatibility, privacy, security, reliability, or by the user's explicit choice.

For each proposed requirement, ask:

- Does it describe an outcome or an internal step?
- Could two implementations satisfy it while producing the same user-visible behavior?
- Does the requirement preserve an existing contract, or introduce a new one?
- Is the behavior supported by the brief, the repository, a product owner, or a labeled assumption?

Move architecture, module names, method signatures, class hierarchies, and technology preferences into implementation notes unless they constrain a user-visible or system-level contract. Keep those details out of the requirement text so a plan can select the repository's correct implementation.

## Distinguish a new product from a change

First establish whether the product and capability already exist.

- For a greenfield product, specify the first useful user journey and its observable states. Treat behavior as proposed; do not fabricate a current route, API, dataset, or architecture to fill template sections.
- For an existing product, read the durable spec and current implementation before deciding whether the work adds, changes, or preserves behavior. Name the exact prior behavior when changing it.
- For a behavior-preserving refactor, do not create a behavior delta solely to satisfy a template. Record the current invariants and the evidence needed to preserve them in the plan. Use the native workflow's explicit no-spec option when applicable.
- A redesign, new affordance, or changed error/recovery flow changes observable behavior even when described as a refactor; specify those changes and their preserved contracts.

Keep the first release bounded to a coherent capability. Do not specify every future feature of a new product unless the user asked for a product-wide contract.

## Respect an existing specification system

Before choosing a file shape, check whether the repository has a maintained specification root, schema, or artifact workflow. Read the current capability and its surrounding conventions; use the repository's names and exact output format. If the workflow exposes artifact dependencies, resolve them rather than guessing from an old example.

When a project uses a native change workflow:

- Resolve the configured root and store through its native CLI or project configuration; do not assume the checkout root is the artifact root. Preserve the selected store on follow-up commands. If a configured store is invalid or unavailable, report that error without falling back to the checkout. Read creation instructions and any configured lifecycle actions before writing; handle them as directed and stop on a lifecycle error.
- Inventory durable capability specs separately from active changes. Treat the relevant full spec as the current contract and reuse its exact path instead of creating a near-duplicate.
- Continue the explicitly named active change instead of creating a duplicate. When a new change is needed, use the workflow's native scaffold or CLI to create its metadata; do not hand-create a change directory or metadata files. Resolve a same-name conflict before writing.
- When revising an active change, read its existing proposal, specs, design, and tasks, then reconcile every artifact affected by the revision. Keep a scope refinement in the same change; use a separate change when the underlying intent is different.
- If the user asks to continue an active change, create only the next ready artifact reported by its status. A request for a complete or implementation-ready change authorizes its required transitive artifacts.
- Follow the selected schema's supported delta operations. A modified requirement contains the complete replacement behavior, not only a note about the difference.
- Keep the proposal's motivation and scope, spec's behavior, design's technical decisions, and tasks' implementation work separate. Do not copy one artifact into another.
- Resolve the active change's artifact dependency graph and read each artifact's instructions and template before writing. They take precedence over remembered defaults. Follow the graph in dependency order and skip only artifacts the schema explicitly marks optional or skipped.
- Treat project context and artifact rules as constraints on the work, not text to copy into the deliverables. If an optional prerequisite is skipped, continue with dependent artifacts only when the workflow permits it; report the skip.
- Re-read native status after creating an artifact. Do not treat one matching file or a "done" file-existence status as proof that all outputs of a glob artifact or its dependencies are complete.
- A request for a complete native change or implementation-ready handoff includes its required transitive artifact set. If the user asks for an exact subset, deliver only that subset and identify missing prerequisites; do not call it complete.
- Do not initialize the workflow or create its root as a side effect of auto-selecting this skill. If the user explicitly requires native artifacts but no root or store is resolvable, ask whether to set up the workflow, use an existing store, or continue with plain artifacts.

If the project has no established specification system, use the concise format from the main skill. Do not add framework ceremony to an ordinary feature request.

## Make requirements testable

Write one independently meaningful obligation per requirement. Prefer a short statement with a trigger, condition, and observable result.

| Vague statement         | Observable direction                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| The page is fast        | State the relevant interaction and an agreed timing target, if one exists                                  |
| Errors are handled      | Name the failure condition, retained context, feedback, and recovery action                                |
| The layout is intuitive | Name the task, the information available before acting, and the action's result                            |
| Access is secure        | Identify the role or permission boundary and the allowed or denied operation                               |
| Empty values look good  | Distinguish an empty collection, a real zero, an unavailable value, and a failed request where they differ |

Do not invent numerical service targets. If speed, availability, or scale must be measurable but no target exists, record the target as an open decision instead of choosing one silently.

## Model the user journey and states

For every important flow, identify:

1. **Entry:** route, initiating action, role, existing context, and required inputs.
2. **Decision:** facts and choices the user needs before acting.
3. **Action:** the operation, its consequence, and confirmation or undo behavior.
4. **Result:** what changes, where the user lands, and how the outcome is announced.
5. **Recovery:** how the user continues after invalid input, failed service, lost permission, conflict, timeout, or stale data.

Describe only states the product can actually reach. A state table can expose gaps before writing scenarios:

| Condition                  | User can see                           | User can do                                  | System outcome                          |
| -------------------------- | -------------------------------------- | -------------------------------------------- | --------------------------------------- |
| Request pending            | Progress and relevant context          | Continue elsewhere or wait                   | Preserve the current input              |
| No matching items          | Why the result is empty                | Clear filters or create an item when allowed | Keep the query context                  |
| Real numeric zero          | Zero with its unit and scope           | Continue the task                            | Do not convert zero to missing          |
| Partial or restricted data | Which values are unavailable           | Use values that are valid                    | Do not infer a successful overall state |
| Failed action              | What failed and what remains unchanged | Retry, correct, or leave                     | Preserve recoverable input              |

Adapt the columns to the product. Do not require every row when the system has no such state.

## Write focused scenarios

Use Given / When / Then to explain a useful starting condition, the user's action, and the result they can observe. Add a scenario when it clarifies a separate rule, role, boundary, or recovery path.

Good scenarios:

- Describe product behavior instead of private method calls or database fields.
- Use the real roles, terminology, permissions, and routes from the repository.
- Keep one main outcome per scenario. Move unrelated cases into separate scenarios.
- State relevant preconditions explicitly, including data freshness or access when they change the outcome.
- Avoid fixed error strings unless exact copy is a contractual requirement.

Avoid scenarios that merely restate a requirement with different names, exhaustively enumerate irrelevant permutations, or test that a constructor returned the fields passed to it. A meaningful scenario should fail if the behavior it describes is removed.

## Cover important boundaries proportionately

Review the change for boundaries that can alter a user's decision or the system's promise:

- First use, repeat use, and a partially completed flow.
- Required, optional, invalid, and newly unavailable input.
- Empty results, real zero, partial values, stale data, and request failure.
- Role and permission differences, including a user losing access during the flow.
- Duplicate submit, refresh, browser back, conflict, and retry where the flow supports them.
- Locale, date, number, unit, time-zone, theme, or viewport changes when presentation or interpretation is affected.
- Compatibility with an existing API, saved data, URL, or integration.

Select cases by impact and likelihood. Record a scenario only when the condition changes visible behavior, data integrity, permission, or recovery. Do not add a checklist-shaped spec that commits the product to unsupported behavior.

## Keep deltas coherent

For a change to an established product, describe what is added, changed, and preserved. Use the repository's established capability names and spec format. Avoid copying the entire existing specification into a change proposal or repeating motivation in the behavior contract.

When a requirement modifies an existing behavior:

- Name the prior behavior that changes.
- Describe the new result under the same trigger or condition.
- Include a scenario that distinguishes the old result from the new one.
- State compatibility or migration consequences if existing users, clients, or stored data are affected.

Keep unrelated improvements in a separate scope. A spec should be small enough that one implementation plan can trace each requirement to code and meaningful verification.

One change should have one coherent intent. Split independently valuable outcomes when they can ship separately or need separate product decisions. Keep related requirements together when separating them would make the behavior or recovery path incomplete.

## Review the handoff

Before handing off, trace each requirement to one or more scenarios and verify:

- A reader can tell what the user is trying to accomplish and why.
- No critical outcome depends on an unstated role, source of truth, or product decision.
- Unknown, zero, unavailable, partial, denied, pending, and failed states are distinct where they matter.
- The scenarios can be verified through the layer that owns the behavior.
- The plan can locate real repository paths without redefining the intended behavior.
- Assumptions and open decisions are visible, narrow, and assigned to the right person when known.
