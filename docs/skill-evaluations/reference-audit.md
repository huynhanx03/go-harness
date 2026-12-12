# Reference audit

Audit date: 2026-12-12
Initial audit date: 2026-12-06

Purpose: strengthen go-harness skill authoring and verify which reusable guidance, tools, data, and rights were considered. These files are maintainer records rather than skill instructions. The public skills CLI copies only `skills/`; native repo-based plugin managers may cache the repository root, including these records.

## Expanded inventory and audit boundary

Reopened on 2026-12-12 after discovering that the earlier audit covered selected collections rather than every top-level checkout currently present under the reference root.

- Current inventory: 14 top-level checkouts, 7,616 regular files, 1,920 Markdown/MDX files, 144 `SKILL.md` paths, 331 `references/*.md` paths, 4 symlinks, 6 archives, and about 641 MB. The per-checkout index also records current revision, file count, and byte size. These are inventory figures, not evidence that the files were read.
- Book inventory: 27 PDFs in three book directories. The prior reading record covers the testing-focused book in full and relevant testing chapters or sections in selected Go, code-quality, database, API, messaging, and distributed-systems books. It does not claim that every page of all 27 books was read.
- Notes inventory: 1,385 Markdown/MDX files in the notes and editorial collections. A broad filename search returns 222 candidates, including unrelated algorithm notes; that count is not a completed content review.
- A broad full-text keyword pass returns 694 note candidates, most of which are incidental matches. The testing audit read the dedicated testing pairs and selected related sections rather than treating the candidate count as read coverage.
- The December 6 audit below records substantial reading, parsing, comparison, and exclusion work across skill-authoring, workflow, design, frontend, and browser-tooling materials. Its nine-checkout scope is not a literal audit of every file in the current 14-checkout inventory.
- Current status: `INDEXED` for the expanded inventory; `READ` only for material whose full text or duplicate comparison is evidenced by the existing audit or the current work; `PARSED` for structured data actually parsed; `EXCLUDED` for unrelated product implementations, generated assets, and historical material with a stated reason. Do not promote indexed paths to read status based on headings or search results.

## December 12 reconciled coverage

This update closes the relevant material review for the current go-harness quality plan. It does not claim a line-by-line read of all 7,616 files, all 27 PDFs, or every note and binary asset.

- **Specification and workflow material:** all 13 active workflow skill bodies and 4 internal skill bodies were read, together with their relevant references, schemas/templates, generation guidance, and tests. Fifteen historical skill snapshots were compared with current versions; relevant fixtures and generators were inspected. The distinct general workflow collection had all 15 entrypoints read, the complete 10-file skill-writing bundle, and 24 workflow-critical references. Host adapters and unrelated test/product files remain indexed or excluded by relevance.
- **React skill guidance:** all 40 unique skill entrypoint bodies in the React authoring collection were read and compared by hash where mirrored. Relevant manifests and references were inspected. Platform-specific or unrelated technical material was not treated as portable guidance.
- **Agent skill archive material:** five ZIP entrypoints were read. Six standalone skill bodies absent from the local checkout were read from official raw files pinned to commit `5a37a6329fbad3666c3207392a6a7c0110e92efb`; remote blob OIDs could not be independently recomputed in this environment. No source copies were added to go-harness.
- **Design and frontend material:** 29 unique relevant entrypoint bodies were read and seven exact mirrors were hash-checked; the unrelated API skill was indexed and excluded from UI guidance. Relevant references, catalog schemas, and scripts were inspected. All 147 CSV files (14,246 records) and 288 JSON files were handled as recorded below; 603 binary assets were indexed and only a small sample was visually inspected. Required license notices and per-item photo rights remain in the package.
- **Testing guidance:** 20 skill bodies across the assigned testing and browser collections were read. The testing notes audit read 14 dedicated English/Vietnamese note pairs and relevant sections of Go, API, database, messaging, microservice, and distributed-system books. `Learning Test-Driven Development` was read in full; relevant sections of 14 other unique books were read. The other inventory PDFs remain indexed only or excluded for the reasons recorded below. No universal test rule was added because the existing skill already covers the transferable recommendations and the local test conventions.
- **Version freshness:** the retained Three.js catalog contains 53 records. Its stale `0.185.1` pin was updated to `0.187.0` after checking the official current package version, current `CapsuleGeometry` signature, and migration entries for releases 0.186 and 0.187. The capsule height wording was corrected. This version check does not imply that every catalog heuristic was re-benchmarked on each GPU/browser.
- **Rights:** the installed skill text remains an original synthesis and contains no inspiration-repository links or names. Existing required license notices and asset-level rights metadata are preserved. Do not remove them to obscure derivation or distribution terms.
- **Targeted expressive-material check:** 105 installed frontend text files were compared with the two additional UI skill entrypoints named in the audit notes; no identical files or substantial source-specific passages were found, and no matching image, font, SVG, or binary asset was present. Generic design principles do not require copying their prose. The current package therefore needs no new notice for those two collections; the existing three package license notices remain byte-identical to their license files.

The applicable skill guidance, notes, and book sections for this quality plan have been reconciled against the installed workflows. The greenfield, RabbitLens refactor, testing, and Codex/Claude package evaluations pass. This completion statement is limited by the read boundaries recorded above; it is not a claim that every file or page in the raw collection was read. Installed skill instructions contain no research-repository names or links. Required license notices and asset-level rights are preserved.

| Checkout | Revision | Files | Markdown | Symlinks | Archives | Bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| OpenSpec | `7413e414` | 1464 | 800 | 0 | 0 | 28119085 |
| agent-browser | `d4dff9d` | 53 | 4 | 1 | 0 | 1018182 |
| agent-skills | `5a37a63` | 53 | 3 | 1 | 5 | 492153 |
| anthropics | `c82f95b` | 497 | 158 | 0 | 1 | 19709791 |
| hallmark | `04977e1` | 888 | 109 | 0 | 0 | 305501624 |
| mattpocock | `1fffdf0` | 253 | 164 | 1 | 0 | 3891087 |
| microsoft-playwright | `783ef86` | 64 | 18 | 0 | 0 | 1561235 |
| skills | `6e83444` | 45 | 3 | 0 | 0 | 207722 |
| superpowers | `22f0b46` | 264 | 112 | 0 | 0 | 10596287 |
| taste-skill | `952435f` | 1693 | 31 | 0 | 0 | 149077392 |
| testing-best-practices | `bd48fe3` | 692 | 259 | 0 | 0 | 27791454 |
| ui-ux-pro-max-skill | `0cc7527` | 811 | 156 | 0 | 0 | 33457334 |
| unslop | `620163e` | 57 | 8 | 0 | 0 | 4003075 |
| vercel-agent-browser | `d91dd468` | 782 | 97 | 1 | 0 | 67733152 |

## Inventory and coverage

- Reviewed 9 local checkouts: 5,038 regular files and 2 symlinks, excluding Git metadata.
- Found 65 filesystem `SKILL.md` paths, including active skills, internal skills, distribution copies, and historical variants. Compared generated copies and historical versions rather than counting them as new guidance.
- Read all 13 active workflow entrypoints, 4 internal workflow/documentation entrypoints, 15 general workflow entrypoints, and all 15 historical workflow snapshots against their current counterparts.
- Read the full skill-authoring bundle and its relevant support material, including the complete 1,150-line best-practices guide. Read 24 additional workflow-critical references; indexed or excluded platform-specific helpers and unrelated tests by category.
- Read all unique skill entrypoints and linked references across four design collections. Their Markdown inventories were 109/101, 31/23, 156/92, and 8/7 paths/unique documents. Eleven localized README variants were structurally compared and differing sections were read; their full translated prose was not independently verified.
- Audited 5 ZIP archives and all 87 members (85 Markdown and 2 JSON). Read their text content and recorded generated or duplicated material.
- Parsed 147 CSV files containing 14,246 records and 288 JSON files. One development-container file uses JSON-with-comments and did not parse as strict JSON; it was classified as configuration rather than catalog data.
- Indexed 603 design/media assets by file type, size, dimensions, metadata, and license; visually sampled three images. Binary assets and font glyphs were not all visually reviewed.
- Read the Codex skill-authoring guide, metadata guide, initializer, metadata generator, validator, and license. The guide and helpers total 1,151 lines. No helper code or artwork was copied into go-harness.
- The installed frontend package remains about 2.7 MB with 23 CSV files, 55 visual catalog files, 9 scripts, and 3 license notices. Its 755-row photo catalog matches the reviewed catalog and retains per-item rights metadata.

## Guidance incorporated

- Give each skill a distinct trigger, task, result, and neighboring non-trigger.
- Use a focused review for a narrow skill change and an explicit file-coverage audit when the user asks for a complete collection review.
- Separate reusable principles from host-specific metadata, commands, state shapes, permissions, and runtime assumptions.
- Keep the entrypoint concise without imposing a target length. Load deep guidance only on the relevant branch and avoid placeholders, duplicate mirrors, and unnecessary support files.
- Choose tests by skill type and the demonstrated failure. Use positive, negative, missing-context, and edge scenarios; keep numeric scores opt-in.
- Match guidance form to failure: a specific rule for a discipline failure, a positive contract for wrong-shaped output, a template slot for omissions, and an observable predicate for conditional behavior.
- For tool-using skills, state the authoritative runtime state, preconditions, resolved paths, safe write boundary, verification, and stop conditions.
- Keep script contracts explicit: execute or inspect, invocation, arguments, dependencies, outputs, and side effects.
- Compare modular and compiled copies for drift. Preserve one canonical skill source and check parity only when generated copies are actually maintained.
- Preserve root, nested, and per-asset license terms. Keep inspiration names and links out of installed skill instructions; preserve required legal notices and keep any necessary provenance in separate maintainer records rather than skill prose.
- Use dated evidence for volatile guidance and make freshness or recheck requirements visible to maintainers.

## Material intentionally not packaged

- Host-specific commands, adapters, plugin hooks, and permission syntax that do not work in both supported hosts.
- Product implementation code, unrelated integration tests, historical change prose, old generated distributions, dependency locks, and binary galleries that do not improve the installed skill's decisions.
- Large runtime asset libraries when searchable metadata or a lighter project-native implementation is enough.
- Full catalogs for unrelated frameworks and products. The installed frontend skill retains its selected stack data, 50 theme recipes, photo metadata, review tools, and license notices.

## Limits

The user-facing skill entrypoints, linked workflow guidance, relevant templates/schemas, design catalogs, and authoring/evaluation material were read or parsed. This is not a line-by-line review of every product implementation, unrelated test, translated README sentence, lockfile, historical prose file, or binary asset. Those items were inventoried and assigned a reason for not being part of the reusable skill guidance. A complete review of applicable guidance is supported; a claim that every byte in the collection was read is not.

No inspiration-repository names or links are included in installed skill instructions. Official API documentation links remain in the technology catalog where they help check version-sensitive implementation details. Reference repositories' own test suites or builds were not run during this audit.

## Detailed dispositions

### Workflow material

- One change-workflow collection contains 1,436 files and 800 Markdown files. Read 13 active skill entrypoints, 4 internal entrypoints, 2 linked public references, 5 schemas/templates, the skill generator and its 3 relevant implementation sources, and the skill-generation guidance. Compared all 15 historical skill snapshots with current counterparts. Read the adapter index and indexed/excluded 34 host-specific adapters. Of 306 tests, read 6, partially read 2, and indexed/excluded 298 by host, workflow, distribution, or product relevance. Of 37 released-output fixtures, compared 15 skill snapshots and indexed/excluded 22 historical outputs. Indexed/excluded 505 archived change files and unrelated current product documentation by category.
- One general agent-workflow collection contains 236 files and 112 Markdown files. Read all 15 skill entrypoints, the full 10-file skill-authoring bundle, 24 workflow-critical references, repository guidance, and package metadata. Read 3 relevant test checks; indexed/excluded the other 76 of 79 tests by workflow or integration scope. Indexed/excluded host adapters, scripts, examples, and specialty references that do not improve portable skill authoring. The behavioral evaluation checkout was absent and is recorded as missing.

### Design and frontend material

- Four design/front-end collections contain 3,337 files: 2,734 text and 603 binary assets. Their Markdown inventories are 109/101, 31/23, 156/92, and 8/7 paths/unique documents. Read every unique skill entrypoint and linked skill reference, the main English design guide, and four dated journals. Compared all 11 localized guide files structurally and read changed sections; full translated prose was not independently verified.
- Read workflow contracts and entrypoints for the design scripts. Indexed bulk implementation files and fixtures rather than treating them as reusable guidance; no scripts were executed. The canonical script set has 45 files, and both shipped mirrors match those files by path and content hash. Other reviewed script collections contain 33, 12, and 3 paths.
- Parsed all 147 CSV files and their 14,246 records. Parsed 287 of 288 JSON files strictly; the remaining development-container file is JSON-with-comments. Indexed all 603 visual/media assets by type, size, dimensions, metadata, and license; visually sampled 3 images. Font glyphs and the remaining images were not fully inspected.
- Reviewed root, nested, and per-item rights data. Preserved required notices and per-photo license metadata in the installed frontend package. Current packaged photo data has 755 rows and matches its reviewed catalog exactly.

### Browser/tooling material

- Three browser/tooling collections contain 29 regular files outside archives and 2 symlinks. Read 23 of 24 text files; indexed/excluded one dependency lockfile. Enumerated all 87 members of 5 ZIP archives and read all text members. Read the full 1,820-line changelog, all 54 top-level schema properties and nested constraints, 405-line third-party notices, and relevant skill/template content. No source test or helper suite was available to run. Referenced but absent implementation, documentation, and test directories are marked missing.
- Compared compiled and modular skill copies for drift. The compiled React guide covers all 69 active rule titles but is not exact; the modular sources contain rules omitted or changed in the compiled copy. Treat bundled compiled output as noncanonical when current modular source is present.

### Codex skill-authoring guidance

- Separately read the local Codex skill-authoring guide, metadata guide, initializer, metadata generator, validator, metadata file, and license: 1,151 lines total. Applied the useful structural and portability guidance without copying helper code or artwork. The bundled quick validator could not run because PyYAML is not installed; YAML and package structure were checked with available validators instead.
