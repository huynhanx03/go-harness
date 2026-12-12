---
name: write-harness-skill
description: Use when creating, evaluating, or improving a reusable agent skill distributed through go-harness.
---

Create a skill that improves decisions on a recurring task and works after installation in another repository.

## 1. Define the skill boundary

- Identify the intended user, recurring job, desired result, and the observable request that should trigger the skill.
- Write one neighboring request that should not trigger it. If both requests need the same guidance, clarify the boundary before adding more instructions.
- Create a separate skill only when its trigger and result are distinct. Extend an existing skill when the new guidance belongs to its current job; keep one-off project rules in that project.
- Decide whether the skill is a technique, a decision pattern, or a reference. Use a repeatable procedure for techniques, conditional criteria for patterns, and retrieval structure for references.

## 2. Research and synthesize

- For a focused change, inspect the target skill, its linked references, relevant repository conventions, and the specific material that could change a decision.
- Resolve the reference root, existing skill, and delivery paths from the current workspace and conversation before asking the user to repeat them. Ask only when a missing answer materially changes the result.
- If the user asks for a complete review of a collection, read [Reference audit](references/reference-audit.md) and track coverage before writing.
- Use reference material to improve the skill, then write original, task-specific guidance. Keep inspiration-repository names and links out of `SKILL.md` and its references. Preserve legally required license notices and maintain separate provenance records for data and licensing where needed.
- Keep an idea only when it improves the intended task, fits Codex and Claude Code, does not duplicate a neighboring skill, and can work with the tools available after installation.
- When copies or generated guides disagree, compare their content and identify the authoritative version before adapting a rule.

For synthesis decisions and material with mixed purposes or licenses, read [Research synthesis](references/research-synthesis.md).

## 3. Design the skill package

- Use one canonical entrypoint at `skills/<name>/SKILL.md`, lowercase hyphenated names, and matching YAML `name` metadata.
- Write a concise description that names the trigger and task boundary. Do not put a workflow summary in the description.
- In `SKILL.md`, state the outcome, required context, decision criteria, procedure, important constraints, and stopping condition. Keep it as short as the task permits; there is no target line count. Remove generic advice that does not change a decision.
- Put substantial conditional detail in a linked reference and load it only for the matching case. Add a script only when repeated deterministic work becomes more reliable through code. Keep examples only when they clarify a non-obvious decision.
- Create only the resource directories the workflow uses. Avoid empty folders, placeholder examples, duplicate guides, and extra README or changelog files without a packaging need.
- For each bundled script, make clear whether to execute it or read it, how to invoke it, its required inputs, outputs, dependencies, and side effects.
- Make the skill self-contained after install. It must not depend on a reference checkout, an implicit global skill, an unlisted tool, a local-only file, or an unrequested package.
- Preserve the user's scope and authorization. An instruction to evaluate, plan, or draft does not authorize unrelated edits or external actions.
- Keep portable instructions in `SKILL.md` and host-specific metadata in the host adapter. For Codex, add `agents/openai.yaml` only when its UI metadata is useful; preserve automatic invocation and existing policy or dependency fields unless the user asks to change them. Do not run a generator over an existing metadata file without checking whether it replaces unrelated fields.
- For tool-using skills, define the authoritative state, preconditions, resolved paths, safe write boundary, post-action verification, and stop conditions. Keep tool-specific flags and state shapes in a conditional host or workflow reference.
- For skills that persist or resume shared work, read [Stateful skill operations](references/stateful-skill-operations.md). Do not impose lifecycle machinery on stateless tasks.
- For tool-using skills with several meaningful branches, secrets, or staged artifacts, read [Complex workflow contracts](references/complex-workflow-contracts.md). Keep its checks conditional on those features.

## 4. Test skill behavior

- For an existing skill, identify a real request where the current guidance misses the mark and record the result before editing. For a new skill, run the positive request without it when practical to see what guidance is actually missing.
- Match the evaluation to the skill type and observed failure. Test skill-specific behavior rather than the document's wording or structure.
- Test one realistic request that should trigger the skill and one adjacent request that should not. Add a variation when project structure, missing information, or a relevant edge state could change the advice.
- Run the positive task with the candidate skill and only the project materials needed. Use a disposable workspace for generated artifacts.
- For complex or high-impact skills, use an independent fresh-context review when available and authorized. Give the reviewer the skill and minimum task materials, not the intended answer or suspected gap.
- Evaluate decisions and outcomes: Did it find the right project context? Choose the right workflow? Preserve constraints? Produce verifiable behavior? Avoid triggering on the boundary request?
- Revise only gaps demonstrated by the run, then repeat the same request. Do not judge success by matching headings, wording, or exact strings. Report pass/fail evidence by default; use numeric scores only when the user asks for them.

For a high-impact or frequently used skill, read [Skill evaluation](references/skill-evaluation.md) and use its fresh-context scenario loop.

## 5. Validate delivery for both hosts

- Keep one source of skill content and update the README plus Codex and Claude plugin metadata when names or inventory change.
- Validate frontmatter, relative links, supporting files, plugin manifests, and any scripts. Confirm every linked reference is included in the package.
- Install from the local checkout with the supported skills CLI into disposable Codex and Claude Code locations. Confirm both hosts receive the same complete skill and that every skill appears once.
- Run the native plugin validators when available. Record environment limitations separately from manifest or content failures.
- Update or publish only when the user has requested that release action. Record the tested revision and installation path.

For install, update, or plugin metadata work, read [Cross-host delivery](references/cross-host-delivery.md).

Stop when the trigger is distinct, the positive task follows the intended decisions, the boundary task stays out, and both hosts discover the same self-contained package.
