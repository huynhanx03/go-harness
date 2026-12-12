# Complete reference audit

Use this guide when the user asks to review all collected material or when completeness across a large collection is part of the deliverable. A focused skill edit should use only the relevant branch of the collection.

## 1. Fix the audit scope

- Locate the exact reference root from the current workspace. Inventory what is present; do not guess, initialize, fetch, or clone missing repositories.
- Record each top-level checkout, current revision when available, file count, size, symlink, archive, and file type. Read repository instructions before its other content.
- Separate available content from paths only mentioned by a README or manifest. Mark missing implementations, tests, or docs as missing instead of inferring them.

## 2. Read and classify the full collection

For every relevant checkout, inspect:

- all current and alternate `SKILL.md` entrypoints, including distribution copies and historical variants;
- linked references, repository instructions, readmes, schemas, templates, examples, and license or third-party notices;
- scripts, validators, generators, tests, evaluations, manifests, and host adapters that affect the skill's workflow or package;
- machine-readable catalogs and their schemas, provenance, version, license, and runtime use;
- archive members and bundled copies, checking for generated or stale duplicates.

Use hashes or diffs to find exact copies and meaningful drift. When a compiled guide and modular source disagree, inspect the differences and record which one is authoritative. Do not count duplicate paths as new guidance, but keep their presence and version relationship in the inventory.

Parse complete structured datasets when practical. For visual or other binary assets, inventory type, size, metadata, and license; inspect the assets when their visual content affects the decision. A sample is not a full visual review. Do not copy a dataset or asset merely because it exists in the collection.

## 3. Record coverage honestly

Use a coverage record outside the installed `skills/` package. Give each file or clearly bounded group one status:

| Status | Meaning |
| --- | --- |
| `read` | Full text was read, or duplicate text was fully compared with its canonical copy. |
| `parsed` | All structured records were parsed and their schema and relevant content were reviewed. |
| `indexed` | Only path, size, type, headings, hashes, or metadata were inspected. |
| `missing` | The checkout refers to this item but it is absent. |
| `excluded` | It was reviewed or indexed and excluded with a specific reason, such as unrelated product implementation, generated output, dependency lock data, or historical example. |

Record line ranges for chunked reads and member counts for archives. Do not describe `indexed` as `read`, or a small visual sample as complete review. A complete-audit claim requires every item to have a status and rationale, all in-scope skill guidance to be read, and every remaining gap to be reported.

## 4. Synthesize only transferable value

For each candidate idea, capture the task it improves, the decision it changes, the evidence or scenario that supports it, constraints it assumes, and the right place in the skill package. Mark it `keep`, `adapt`, or `omit`:

- **Keep** when it addresses the same recurring task and remains accurate in the target hosts and projects.
- **Adapt** when the principle helps but its host, command, permission, data, or framework assumptions differ.
- **Omit** when it is redundant, unsupported, obsolete, irrelevant, unsafe to redistribute, or depends on runtime material that will not ship.

Write an independent synthesis. Keep inspiration names and links out of installed instructions. Retain required license notices and keep any additional traceability in maintainer-only records. Do not bundle evaluation prompts, work logs, development fixtures, or source checkouts as runtime skill resources.

## 5. Report the boundary

Report coverage by content type and exact counts, what was read versus parsed or indexed, the ideas added to the skill system, the material intentionally left out, and missing or unread items. Separate a complete review of useful guidance from a literal reading of every product implementation, image, dependency lock, or historical record.
