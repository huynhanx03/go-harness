# Research synthesis

Use this guide when a skill draws on multiple references, long guides, generated catalogs, or material with different licenses and intended users. For an explicitly exhaustive review, first follow [Complete reference audit](reference-audit.md).

## Scope the research

Start with the recurring user task the new skill should improve. In a focused update, inspect the candidate entrypoint, linked guidance, relevant data or tools, repository rules, and applicable license. For a complete collection review, use the audit procedure and coverage statuses in `reference-audit.md`.

Do not treat collection size as proof that every file applies. Select material that can change a decision or step in the target skill, but honor an explicit request for exhaustive coverage. Inspect relevant entrypoints and follow their links to decisions, constraints, evaluation methods, and edge cases.

Useful source layers include:

1. **Entry guidance:** when it triggers, the job it owns, and the expected result.
2. **Supporting references:** detailed decisions, failure cases, examples, and review criteria.
3. **Repository instructions:** legal notices, runtime, and distribution constraints.
4. **Data and tooling:** catalogs, templates, scripts, or evaluators that may carry hidden dependencies.

Do not claim to have read files or datasets that were only inventoried. Keep coverage and any required legal traceability outside the installed skill package.

## Compare sources by decision

For each candidate technique, record:

| Question                                              | Decision                                                    |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| What failure or repeated uncertainty does it address? | Name the observed problem                                   |
| Which user task needs it?                             | Identify the trigger and applicable project context         |
| What does the source recommend?                       | Summarize the decision in your own words                    |
| What evidence supports keeping it?                    | Cite the workflow, behavior, or evaluation result           |
| What constraints does it assume?                      | Host, tool, framework, license, data, or permission         |
| Where should it appear?                               | Entrypoint, conditional guide, script, template, or nowhere |

Use more than one reference when a decision is consequential or guidance conflicts. Separate a broadly useful principle from a host-specific or product-specific recipe. Keep an idea only when it applies to the same user task and remains portable.

## Keep, adapt, or omit

- **Keep** a principle when it addresses the same recurring failure and fits both supported hosts.
- **Adapt** it when the underlying decision helps but the source assumes another product, framework, permission model, or workflow.
- **Omit** it when it is redundant, over-prescriptive, unsupported in the target environment, unrelated to the trigger, or impossible to verify after installation.
- **Use a script or dataset** only when deterministic retrieval or generation is part of the skill's promised result and its dependencies can be installed and maintained.
- **Use a reference file** when detail is needed only for a recognizable task branch. Link it from the entrypoint with a clear load condition.

Do not copy an entire reference skill to make the new skill appear comprehensive. Do not bundle large catalogs, images, build artifacts, local absolute paths, or generated indexes unless they directly support the installed workflow and have a maintainable delivery plan.

## Write an original synthesis

Translate useful ideas into the target skill's actual decisions and workflow. A useful synthesis can be expressed as:

```text
Reusable idea → target decision → when to apply → evidence of success
```

Avoid paraphrase that preserves every sentence and heading from one source. Combine independent sources around a shared decision, resolve conflicts explicitly, and remove duplicated rules. Keep the language direct, specific to the target trigger, and self-contained after installation.

For a long reference skill, lead with the answer, use scan-friendly headings, and keep each fact in one canonical place. For a large set of independent rules, use a small index and focused entries with rationale and examples. Treat compiled copies as generated output only when their canonical input and parity check are maintained.

Preserve the user's instructions and established repository conventions. A source cannot authorize a broader action than the user's request or override product-specific access, safety, or test rules.

## Preserve rights and limits

- Check root and nested licenses plus item-level asset or dataset terms before redistributing adapted text, scripts, data, or assets. A repository-level license may not cover every bundled skill or asset.
- For guidance that can change, record its authoritative basis, version, and review date in maintainer notes, then tell the installed workflow when it must recheck current project or host documentation.
- Keep direct quotations short and necessary. Prefer an independent explanation of the idea.
- Keep inspiration names and links out of installed skill instructions. Preserve license notices and legally required attribution; any other provenance belongs in maintainer-only records.
- Record why a useful-looking technique was left out when future maintainers might otherwise add it back.
- Make no claim that the installed package contains every reviewed capability or dataset when it contains only a selected synthesis.

## Review the synthesis

Before implementing the skill, verify that:

- Each kept idea maps to a real decision in the target task.
- The new instructions are portable across Codex and Claude Code or name a conditional host-specific step.
- The skill works without the research checkout and unlisted tools.
- Required notices and licensing needs are preserved outside workflow prose.
- Examples and data cannot be mistaken for real customer or product evidence.
- The added guidance addresses a gap demonstrated by the source review or forward test.
