# Skill evaluation

Use this guide when a skill is important, frequently reused, recently changed, or likely to mislead work if it triggers incorrectly.

## Test behavior rather than prose

A skill is successful when it changes an agent's choices and produces a better user-visible result. Matching headings, phrases, or file names is not evidence of a useful skill.

Before editing an existing skill, choose a realistic request that exposes a specific failure or omission. For a new skill, try the request without the candidate guidance when practical. Record what the agent did, which decision was wrong or missing, and what evidence would prove improvement.

## Build a small scenario set

Create a scenario set that exercises:

| Scenario                | What it checks                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| Positive trigger        | The skill is discovered and its workflow fits the intended request                               |
| Boundary request        | A neighboring task does not load unrelated guidance or take unrelated action                     |
| Missing context         | The agent inspects available evidence, labels assumptions, and asks only for a material decision |
| Failure or edge state   | The agent preserves correct behavior for the boundary the skill claims to handle                 |
| Existing-system variant | The agent respects a different but valid project structure or convention                         |

For a small narrow skill, combine scenarios only when each distinction remains observable. For a high-impact skill or a rule sensitive to prompt wording, run at least five fresh-context examples for each critical variant. If five examples are disproportionate, record the reduced sample and the remaining uncertainty.

Use a clean or disposable project context. Include only the repository material and tools that will be present after installation. Keep unrelated reference repositories out of the runtime so hidden dependencies become visible.

For a stateful or staged tool workflow, derive scenarios from its declared branches and transitions. Exercise each material route, a case where a branch condition changes, and a missing or invalid handoff. If credentials are involved, test both configured and unavailable access without exposing a secret in the prompt, command, log, or report. Confirm retries resume from observed state without duplicating completed side effects.

Choose reviewers by the kind of correctness the task needs. For a cross-domain skill, use independent reviews for distinct domains instead of asking one generic reviewer to approve everything. For skills that rely on changing facts or licensed assets, verify freshness and item-level rights; for interface skills, inspect the rendered result and representative interaction states.

Choose the scenario method based on the kind of skill:

| Skill kind | Main evaluation |
| --- | --- |
| Discipline | Apply realistic pressure and check whether the agent follows a known rule. Record the specific pressure and rationalization behind a failure. |
| Technique | Apply the method to a new case, then vary a meaningful edge condition. |
| Pattern | Check recognition, correct application, and a counterexample where it should not apply. |
| Reference | Ask retrieval and application questions, then test for common missing cases. |
| Output contract | Check whether the requested artifact has the required parts and order without imposing unrelated wording. |

Run evaluations only when the user or task authorizes them. Keep scenario prompts, logs, and fixtures outside installable skill directories.

## Define observable evaluation criteria

Choose a few criteria before running the scenarios:

- Was the trigger correct for positive and neighboring requests?
- Did the agent inspect the correct repository context and follow local instructions?
- Did it choose the right path or guide for the task variant?
- Did it preserve the user's scope, project behavior, and authorization?
- Did it produce a result that can be reviewed or verified at the owning layer?
- Did it avoid unsupported claims, invented files, and unlisted tools?
- Did repeated runs converge on the same useful decisions without copying a rigid template blindly?

Record pass/fail evidence, uncertainty, and unresolved findings by scenario. Use numeric scores only when the user asks for them. Do not count quoted counterexamples, repeated phrases, or a clean structural validator as proof of task quality.

## Use a skill-level red-green-refactor loop

1. **Red:** run the target scenario without the candidate guidance and observe the specific failure.
2. **Green:** add the smallest instruction or reference that directs the missing decision.
3. **Refactor:** simplify duplicated or vague rules, then rerun the same positive and boundary cases.

If the no-guidance run already succeeds consistently, the skill may be unnecessary or too generic. If a new instruction does not change the outcome, remove it or improve the example and trigger. If it fixes the positive case but causes a false trigger, narrow the description or add a boundary rule.

Choose the instruction form that matches the observed failure:

| Observed failure | Instruction form |
| --- | --- |
| The agent knows a rule but breaks it under pressure | A specific rule with the likely rationalization and a clear stop condition |
| The result has the wrong shape | A positive contract that defines the required result |
| A required element is omitted | A template or explicit required slot |
| The correct action depends on context | A branch keyed to an observable condition |

Do not answer every failure by adding another warning. First decide whether to clarify the rule, define the output, add a required field, sharpen the trigger, split a reference, add a deterministic helper, or remove the skill.

After changing the trigger, repeat both positive and boundary tests. After changing a decision rule, repeat the scenario that exposed the gap and at least one adjacent scenario. Preserve a short result log rather than relying on memory.

## Diagnose failures by layer

| Observed failure                          | Likely change                                                                          |
| ----------------------------------------- | -------------------------------------------------------------------------------------- |
| Skill not discovered                      | Improve concise trigger metadata and inventory placement                               |
| False-positive activation                 | Narrow the description; name a clear excluded neighbor                                 |
| Correct trigger, wrong workflow           | Clarify the first decision and the applicable conditional guide                        |
| Agent skips repository research           | Put the missing evidence in the entry workflow                                         |
| Too much irrelevant context loaded        | Split references and state exactly when to read each                                   |
| Outcomes vary across runs                 | Make the criteria, order, or stop condition more explicit                              |
| Guidance is ignored or hard to follow     | Remove competing rules, move detail nearer to the decision, or reduce tool assumptions |
| Result looks compliant but fails the task | Evaluate behavior and user outcome instead of the document structure                   |

Do not answer every failure by adding another paragraph. First decide whether to rewrite, narrow, split, exemplify, add a deterministic script, or remove the skill.

## Check progressive disclosure

Ask a fresh reader to find the skill from its description, determine whether it applies from the first screen, and locate the correct supporting guide without reading every file.

- Keep the entrypoint focused on trigger, critical decisions, required steps, and stop condition.
- Make reference links relative and resolve them from the installed package root.
- Use specific reference names such as “RTL layouts” or “API failure states,” not generic names such as “more details.”
- Do not split a document merely to reduce its line count. A reference needs a distinct trigger and reusable decision set.
- Keep examples close to the decision they clarify. Use one short example rather than a collection of redundant templates.

## Acceptance for a tested skill

A skill is ready for packaging when its trigger is distinct, the authorized scenario set shows the intended behavior, the boundary request remains outside, repeated runs expose no unresolved high-impact inconsistency, and the package works without the reference checkout. Report the test method and any untested variants.
