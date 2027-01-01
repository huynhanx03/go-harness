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
| `data-dictionary` | Write down what tables, columns and status values mean, so data questions get the right number. |
| `testing` | Plan, write, run and review frontend, backend, Go and full-stack tests. |
| `software-engineering` | Design, implement and review code in any language, with Go-specific guidance. |
| `react-engineering` | Build and review React state, composition, data flow and performance. |
| `frontend-ui-ux` | Design or refine a web interface around its product and components. |
| `research-notes` | Research, verify, explain and study a subject from its sources. |
| `write-harness-skill` | Add a reusable skill or improve an existing one. |

## Install

Pick one route per host. Two routes on the same machine load every skill twice.

**Claude Code**

```bash
claude plugin install go-harness --marketplace huynhanx03/go-harness
```

**Codex**

```bash
codex plugin marketplace add huynhanx03/go-harness
codex plugin add go-harness@go-harness-local
```

**Both at once, with the Skills CLI**

```bash
npx skills add huynhanx03/go-harness --skill '*' --agent claude-code codex -g
```

`-g` installs for your user. Leave it out to install into the current project only.
