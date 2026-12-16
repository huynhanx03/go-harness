# go-harness

One shared workflow skill set for Codex and Claude Code. Both plugins load the same `skills/` directory.

| Skill | Use it to |
| --- | --- |
| `change-workflow` | Route a substantial change through only the stages it needs. |
| `brainstorm` | Clarify an early idea through grounded discovery and decisions. |
| `write-spec` | Define behavior, scope, and observable acceptance. |
| `write-design` | Record technical choices that affect multiple implementation tasks. |
| `write-plan` | Map requirements to repository-specific tasks and checks. |
| `execute-plan` | Implement an authorized plan while tracking task progress. |
| `systematic-debugging` | Find the cause of bugs and unexpected behavior before fixing them. |
| `verify-work` | Review a change against its contract and report evidence. |
| `testing` | Plan, write, run, review and assess frontend, backend, Go and full-stack tests. |
| `research-notes` | Research, verify, explain and study material across subjects and repositories. |
| `sync-specs` | Merge a change's selected spec deltas while leaving it active. |
| `archive-change` | Close one or more active changes through their repository's native workflow. |
| `software-engineering` | Design, implement and review code across languages, with Go-specific guidance. |
| `react-engineering` | Build and review React state, composition, data flow, and performance. |
| `frontend-ui-ux` | Design or refine a web interface around its product and components. |
| `write-harness-skill` | Add a reusable skill or sharpen an existing one. |

## Quick install

```bash
npx skills add huynhanx03/go-harness --skill '*' --agent claude-code codex
```

## Native plugin installation

For users who prefer their agent's plugin manager, choose one of these routes.

**Claude Code**

```bash
claude plugin install go-harness --marketplace huynhanx03/go-harness
```

**Codex**

```bash
codex plugin marketplace add huynhanx03/go-harness
codex plugin add go-harness@go-harness-local
```
