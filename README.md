# go-harness

One shared set of engineering skills for Codex and Claude Code. Both hosts load the same `skills/` folder.

| Skill | Use it to |
| --- | --- |
| `brainstorm` | Turn a rough idea into a clear goal, scope and list of open decisions. |
| `change-planning` | Write a behavior spec, a technical design or an ordered implementation plan. |
| `execute-plan` | Implement an agreed plan task by task and keep its progress. |
| `verify-work` | Review a change against its contract and report evidence. |
| `root-cause-debugging` | Find and fix the cause of a bug, failing check or unexpected behavior in code. |
| `incident-investigation` | Diagnose an alert, an entity or a production symptom without changing anything. |
| `testing` | Plan, write, run and review frontend, backend, Go and full-stack tests. |
| `software-engineering` | Design, implement and review code in any language, with Go-specific guidance. |
| `react-engineering` | Build and review React state, composition, data flow and performance. |
| `frontend-ui-ux` | Design or refine a web interface around its product and components. |
| `research-notes` | Research, verify, explain and study a subject from its sources. |
| `write-harness-skill` | Add a reusable skill or improve an existing one. |

## Install

Pick one route. Two routes on the same machine load every skill twice.

**Skills CLI, for both hosts**

```bash
npx skills add huynhanx03/go-harness --skill '*' --agent claude-code codex -g
```

`-g` installs for your user. Leave it out to install into the current project only.

**Claude Code plugin**

```bash
claude plugin install go-harness --marketplace huynhanx03/go-harness
```

**Codex plugin**

```bash
codex plugin marketplace add huynhanx03/go-harness
codex plugin add go-harness@go-harness-local
```

Codex CLI 0.176.0 and later shows the model only skill names. To restore the descriptions, set `omit_skill_descriptions = false` under `[features]` in `~/.codex/config.toml`.

## Update

| Route | Command |
| --- | --- |
| Skills CLI | `npx skills update -g` |
| Claude Code | `claude plugin update go-harness@go-harness-local`, then restart |
| Codex | `codex plugin marketplace upgrade go-harness-local`, then restart |

## Run without a person

`claude -p` finds an installed plugin on its own. With `--bare` it does not, so name the folder and start the prompt with the skill:

```bash
claude --bare -p "/go-harness:incident-investigation <request>" --plugin-dir /path/to/go-harness
```

Bare mode needs `ANTHROPIC_API_KEY` or another API credential, because it ignores the claude.ai login. When nobody can answer a question, the skills continue on a stated assumption and report what they could not decide.

## Maintain

[docs/sources](docs/sources/README.md) records where each rule comes from and where it applies. Update it together with the skill.
