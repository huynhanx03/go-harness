# Sources: workflow, skill writing and packaging

Files are relative to `skills/` unless they start with `README` or a dot. The format is described in [README](README.md).

## Planning and execution

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Ask independent open questions in one numbered round, each with a recommended answer; hold back dependent ones | `brainstorm/SKILL.md` | A person can answer. One community source; another popular skill asks one question at a time. | https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md | 2026-12-26 |
| When nobody can answer, take the reversible reading, state it, finish the rest, stop only at destructive or out-of-scope steps | `brainstorm`, `change-planning`, `execute-plan`, `write-harness-skill` | Headless, scheduled or delegated runs. With `--permission-prompts none`, Claude Code removes the tools that ask a person. | https://code.claude.com/docs/en/headless.md ; https://developers.openai.com/api/docs/guides/latest-model.md ; https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md | 2026-12-25 |
| Finish the work that does not depend on an answer while the question is open | `execute-plan/SKILL.md` | Written for GPT-6 Astra, which asks more often than earlier models | https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md | 2026-12-25 |
| Keep plans at the level of outcomes; fix exact names only at interfaces between tasks | `change-planning/references/implementation-planning.md` | Reported for a planner agent in front of a builder agent. Another community skill prefers exact steps. | https://www.anthropic.com/engineering/harness-design-long-running-apps | 2026-12-25 |
| Wide mechanical change: add the new form, migrate in batches, remove the old form | `change-planning/references/implementation-planning.md` | One change breaks callers across the codebase. Not for ordinary features, which use thin slices. | https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md | 2026-12-26 |
| List up to five implied but unchecked inputs and give each to a task | `change-planning/references/implementation-planning.md` | Plans with several tasks | https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md | 2026-12-26 |
| Unattended goal: end state, proving command, limit, no weakening of checks | `change-planning/references/implementation-planning.md` | A plan that runs without a person. Share-alike source: idea only. | https://github.com/trailofbits/skills/blob/main/plugins/goal-prompt/skills/goal-prompt/SKILL.md | 2026-12-26 |
| Do not overwrite a plan with unfinished tasks | `change-planning/SKILL.md` | Always | https://github.com/addyosmani/agent-skills/blob/main/skills/planning-and-task-breakdown/SKILL.md | 2026-12-26 |
| Run a baseline check before new work; a feature is not done until it is tested | `execute-plan/SKILL.md` | Work that spans sessions. The source also commits after each step; that part is left out because commits need authorization. | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | 2026-12-25 |
| The plan limits what is built, not what is verified | `execute-plan/SKILL.md` | Always, unless the user excludes a check | Own judgment. It removes a conflict with `software-engineering/references/delivery-quality.md`. | 2026-12-26 |
| On resume, trust the repository over notes; do not assume an unrecorded approval | `execute-plan/SKILL.md` | A new or compacted session | https://github.com/addyosmani/agent-skills/blob/main/skills/context-engineering/SKILL.md | 2026-12-26 |
| Record decisions with their cost if wrong; diff a delegate's work from a recorded base commit; never resend an unchanged brief | `execute-plan/SKILL.md` | Multi-task or delegated work | https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md | 2026-12-26 |
| No git command that discards or hides uncommitted work you did not make | `execute-plan/SKILL.md` | Shared working tree. Share-alike source: idea only. | https://github.com/trailofbits/skills/blob/main/plugins/code-improver/agents/fixer.md | 2026-12-26 |

## Skill writing

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Name format; description up to 1,024 characters; `SKILL.md` under 500 lines and about 5,000 tokens | `write-harness-skill/SKILL.md` | Every Agent Skills host | https://agentskills.io/specification | 2026-12-26 |
| No `claude` or `anthropic` in the name, no XML tags, third person | `write-harness-skill/SKILL.md` | Anthropic hosts; harmless elsewhere | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | 2026-12-26 |
| Description says what the skill does and when to use it | `write-harness-skill/SKILL.md` | Every host. One community skill recommends triggers only. | https://agentskills.io/specification ; https://learn.chatgpt.com/guides/best-practices.md | 2026-12-26 |
| No list of steps in the description | `write-harness-skill/SKILL.md` | Observed by one community project, not in the official guides | https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md | 2026-12-26 |
| Say that the skill applies to pasted material that looks easy | `write-harness-skill/SKILL.md` | Measured on Claude Code 2.1.283 to 2.1.332. The effect changed between versions, so measure again. | https://github.com/addyosmani/agent-skills/blob/main/evals/README.md | 2026-12-26 |
| The name alone must describe the task | `write-harness-skill/SKILL.md` | Codex CLI 0.176.0 and later, default settings | https://learn.chatgpt.com/docs/build-skills.md | 2026-12-26 |
| References linked directly from `SKILL.md`; contents list over 100 lines | `write-harness-skill/SKILL.md` | Every host | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | 2026-12-26 |
| Put lasting rules at the top | `write-harness-skill/SKILL.md` | Claude Code keeps the first 5,000 tokens of a skill after compaction | https://code.claude.com/docs/en/skills | 2026-12-26 |
| Cut what the agent would get right anyway; one default, not a menu; split only for a distinct job | `write-harness-skill/SKILL.md` | Every host | https://agentskills.io/skill-creation/best-practices | 2026-12-26 |
| A rule that must always hold belongs in a hook or check | `write-harness-skill/SKILL.md` | Any written instruction to a model | https://code.claude.com/docs/en/best-practices | 2026-12-26 |
| User instructions win over the skill | `write-harness-skill/SKILL.md` | Every host | https://developers.openai.com/plugins/build/skills.md | 2026-12-25 |
| Scripts never wait for a prompt | `write-harness-skill/SKILL.md` | Every host | https://agentskills.io/skill-creation/using-scripts | 2026-12-26 |
| Record scope, exceptions and strength before adopting a rule | `write-harness-skill/SKILL.md`, `references/research-synthesis.md` | Every rule taken from a source | Own judgment. A rule had been copied without the exception in its own section. | 2026-12-26 |
| Replace, narrow, move or delete before adding text; keep a list of rejected changes | `write-harness-skill/SKILL.md`, `references/skill-evaluation.md` | Editing an existing skill | https://github.com/getsentry/skills/blob/main/skills/skill-writer/SKILL.md ; https://github.com/addyosmani/agent-skills/blob/main/evals/skill-impact.md | 2026-12-26 |
| Remove old rules one at a time after a model update | `write-harness-skill/SKILL.md` | A major model or host update | https://www.anthropic.com/engineering/harness-design-long-running-apps | 2026-12-25 |

## Evaluation

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| At least three runs per prompt; report a trigger rate; about twenty prompts, half near misses, some held back | `write-harness-skill/references/skill-evaluation.md` | Three is a starting point, not proof | https://agentskills.io/skill-creation/optimizing-descriptions | 2026-12-26 |
| Baseline is the previous version, or no skill; drop checks that pass in both arms | same | Every comparison | https://agentskills.io/skill-creation/evaluating-skills | 2026-12-26 |
| A baseline run that read the skill is void | same | The skill's files are reachable during the run. Share-alike source: idea only. | https://github.com/trailofbits/skills/blob/main/plugins/goal-prompt/evals/README.md | 2026-12-26 |
| Crashed or denied runs give no score; record model and host version | same | Automated runs | https://github.com/addyosmani/agent-skills/blob/main/evals/README.md | 2026-12-26 |
| Grade the result, not the path; prefer checks by code; read transcripts | same | Agent evaluations | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | 2026-12-26 |
| Investigation skills: facts that cannot be guessed, neutral names | same | Diagnosis tasks | https://github.com/HolmesGPT/holmesgpt/blob/master/.claude/skills/create-eval/SKILL.md | 2026-12-26 |
| Investigation skills: closed cases with a fixed time window | same | Data that changes over time | https://github.com/anthropics/skills/blob/main/skills/mcp-builder/reference/evaluation.md | 2026-12-26 |

## Packaging

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| No `version` in the Claude manifest | `.claude-plugin/plugin.json`, `write-harness-skill/references/cross-host-delivery.md` | Installed from Git, and no `version` in the marketplace entry either | https://code.claude.com/docs/en/plugins/loading.md ; https://code.claude.com/docs/en/plugins/host-marketplace.md | 2026-12-26 |
| `version`, `description` and `author.name` in the Codex manifest | `.codex-plugin/plugin.json` | Codex compatibility manifest | https://developers.openai.com/plugins/deploy/submission.md | 2026-12-26 |
| Raise the Codex version in each release | `write-harness-skill/references/cross-host-delivery.md` | The background refresh compares versions; an explicit marketplace upgrade reinstalls anyway. Read in source at 0.176.0, not run. | https://github.com/openai/codex/blob/rust-v0.176.0/codex-rs/core-plugins/src/loader.rs | 2026-12-26 |
| Two install routes load every skill twice | `README.md` | A plugin together with a personal or project copy | https://code.claude.com/docs/en/skills ; https://learn.chatgpt.com/docs/build-skills.md | 2026-12-26 |
| `--bare` needs `--plugin-dir` and a leading `/plugin:skill`; check `plugin_errors` | `README.md`, `write-harness-skill/references/cross-host-delivery.md` | Claude Code headless runs. Read in the documentation, not run. | https://code.claude.com/docs/en/headless.md ; https://code.claude.com/docs/en/skills | 2026-12-26 |
| `claude plugin eval` runs cases with and without the plugin | `write-harness-skill/references/cross-host-delivery.md` | Claude Code 2.1.269 and later | https://code.claude.com/docs/en/plugin-evals | 2026-12-26 |

## Removed on purpose

- `change-workflow`: it only routed to other skills. Its routing table and authorization rules are now in `brainstorm/SKILL.md`.
- `change-lifecycle` and the native-workflow rules in `change-planning`: they repeated the instructions of one specification tool, which ships its own skills and changes on its own schedule. One line in `change-planning/SKILL.md` now says to follow a tool the repository already uses.
- "At least five runs" and "numeric scores only when asked": the first had no source, and the second prevented reporting a trigger rate.
