---
name: write-harness-skill
description: Creates, improves, shortens, reviews and evaluates reusable agent skills (SKILL.md, references, scripts, plugin metadata) that load in both Codex and Claude Code. Use when the user wants to write or edit a skill, fix a skill that does not trigger or triggers wrongly, turn research into skill rules, or change how the go-harness package is installed. Skip project-only instructions, which belong in CLAUDE.md or AGENTS.md.
---

Create a skill that improves decisions on a recurring task and still works after installation in another repository.

## 1. Define the boundary

- Name the user, the recurring job, the result, and a request that should trigger the skill. Then write one neighboring request that should not. If both need the same guidance, there is one skill, not two.
- Extend an existing skill when the job is the same. Split only when trigger and result differ.
- Choose the right home. A fact about one repository belongs in its CLAUDE.md or AGENTS.md. A rule that must hold every time belongs in a hook, a permission rule or CI, because an agent can miss any written instruction.
- Run the positive request without the skill first. If the agent already does well, do not write the skill.

## 2. Research

- Resolve paths and existing skills from the workspace before asking the user.
- Before adopting a rule, read the whole section it comes from and check its scope, exceptions, strength (must, prefer, example) and version. A true rule in the wrong place is a wrong rule. State the scope beside the rule in the skill.
- Write the skill text in your own words and keep source names and links out of it, except for notices a license requires.
- Prefer official specifications and maintainers' documentation. A popular skill is evidence of an idea, not of its truth. Leave out what you could not confirm, or word it as a check to make.

For several sources, a whole collection, or mixed licenses, read [Research synthesis](references/research-synthesis.md).

## 3. Write the package

**Name and description**

- Name the skill after its task, so that the name alone tells when to use it. Some hosts show the model nothing else at first.
- The name has 1 to 64 lowercase letters, digits and single hyphens, matches its folder, does not start or end with a hyphen, and avoids `claude` and `anthropic`.
- The description says what the skill does, then "Use when …" in the words a user would type, then the neighbor to skip. Write it in third person, put the main use first, and stay well under the limit of 1,024 characters, with no XML tags.
- If users often paste code, a diff, an error or an alert, say that the skill applies to pasted material too, even when the answer looks obvious. Otherwise the agent tends to answer directly.
- Do not list the skill's steps in the description. An agent may follow the summary and never open the skill.

**Body**

- Start with the outcome and the first decision. Then give the procedure, limits and stop condition. Hosts may keep only the start of a skill after a long session, so put rules that must last at the top.
- Keep `SKILL.md` under 500 lines and about 5,000 tokens. For each line ask whether the agent would get this wrong without it. If not, cut it.
- Give one default and name the exception, instead of a menu. Be exact where a mistake is costly and leave room where judgment works.
- Move detail that only one case needs into `references/`, linked directly from `SKILL.md` with the condition for reading it. A reference may link to the file that owns a fact, but never be reachable only through another reference: an agent may read a nested file in part. Files that are always read together are one file. Start a reference over 100 lines with a line that lists its sections.
- State each fact in one file and link to it. Add no placeholder folders, README or changelog inside a skill.
- Say once that the user's instructions and the repository's rules win over the skill's defaults.

**Behavior**

- **Unattended runs:** wherever the skill would ask a question, say what to do when nobody can answer. The usual answer is to take the safest reversible reading, state the assumption, and continue, and to stop only a step that is destructive or outside the request.
- **Authorization:** evaluating, planning or drafting does not permit other edits or outside actions.
- **Self-contained:** depend on no reference checkout, unlisted tool, or other skill without a fallback.
- **Scripts:** add one only when repeated, deterministic work becomes more reliable. Say whether to run it or read it, and state its inputs, outputs and side effects. It must never wait for a prompt.

Read [Stateful skill operations](references/stateful-skill-operations.md) when the skill saves, claims or resumes shared work. Read [Complex workflow contracts](references/complex-workflow-contracts.md) when it has several branches, uses credentials, or passes files between stages.

## 4. Test behavior

- Record the failure before editing. Use the previous version as the baseline for an existing skill, and no skill as the baseline for a new one.
- Run one request that should trigger, one near miss that should not, and one case with missing information. Use fresh contexts, and repeat each at least three times because results vary.
- Judge decisions and results, not headings or wording. Report counts, such as "triggered 2 of 3", for the skill and for the baseline.
- When a run fails, first try to replace, narrow, move or delete text. Add text last. Then repeat the same request.
- After a major model or host update, repeat the checks and remove rules that no longer change the result, one at a time.

For an important or often used skill, read [Skill evaluation](references/skill-evaluation.md).

## 5. Deliver

- Update README, manifests and links when a skill is added, renamed or removed.
- Validate frontmatter, links and manifests with the hosts' own validators.
- Publish or release only when the user asks.

For install, update or manifest work, read [Cross-host delivery](references/cross-host-delivery.md).

Stop when the skill triggers on its own request, stays out of the neighboring one, beats its baseline, and loads the same way in both hosts. Say what you did not test.
