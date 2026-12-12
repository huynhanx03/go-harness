# Complex workflow contracts

Use this guide when a skill has multiple behavior branches, handles credentials, or passes artifacts through ordered stages. Do not add these contracts to a simple stateless task.

## Make branches explicit

- Derive branches from the user's requested operation, repository state, supported platform behavior, and failure conditions.
- For a complex workflow, create a compact matrix of observable condition, applicable action, expected result, recovery or stop condition, and evidence. Mark unsupported or inapplicable branches with a reason.
- Distinguish a required sequence from a set of alternatives. A selected route should not accidentally require unrelated branches to run.
- Verify each material branch and one adjacent case where the condition changes. Do not claim full branch coverage from reading a list alone.

## Handle credentials safely

- Inspect approved host or project credential state before asking the user to repeat setup details.
- Use the existing secure credential mechanism. Do not ask the user to paste secrets into chat, and do not put secret values in command arguments, logs, reports, or generated artifacts.
- Treat tool output that may contain credentials as sensitive; redact it before retaining or reporting diagnostics.
- If access is missing, identify the needed credential source or permission without requesting disclosure of the secret itself. Stop before dependent actions until access is available.

## Validate staged artifacts

- Define each stage's required inputs, produced artifact, stable identifiers, schema, and consumer. Keep diagnostic fields separate from the user-facing result.
- When a manifest defines stage order or artifact identity, validate its schema, IDs, ordering, and declared inputs against the actual artifacts before running dependent stages.
- Before advancing, validate that required artifacts exist, match the expected schema and identifiers, and represent a completed stage. Do not silently substitute partial output or invent fallback values.
- When an artifact is missing, invalid, or incomplete, stop or return to the owning stage with the specific failure. Continue downstream only after the prerequisite is repaired or the user explicitly accepts a documented limitation.
- Keep one authoritative artifact for each stage. Summaries and handoffs should point to it rather than becoming competing state.
