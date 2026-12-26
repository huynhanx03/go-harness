# Research synthesis

Use this when a skill draws on several sources, a large collection, or material with different licenses. Reading a source is not a reason to use it: select what changes a decision in the target skill.

## Judge each candidate rule

Record these in the maintainers' source file, outside the installed skills:

| Question | Why it matters |
| --- | --- |
| Which failure or repeated doubt does it address, and for which user task? | A rule without a failure is decoration. |
| What does the source say it covers: language, library or service, public or internal, version from and to? | A rule copied without its scope gets applied where it is wrong. |
| Which exceptions stand in the same section? | They are the first thing lost in a summary. |
| How strong is it: must, prefer, or only an example? | An example is not a requirement. |
| Who says so: specification, maintainer, measured result, or one author's habit? | It decides who wins a conflict. |
| Which host, tool, framework or permission does it assume? | It may not work after installation. |

Then choose:

- **Keep** a rule that addresses the same failure and works in both hosts.
- **Adapt** a rule whose reason holds but whose tools, product or permissions differ.
- **Omit** a rule that is redundant, outdated, unsupported, or cannot be checked after installation. Note why, if someone is likely to add it back.

When good sources disagree, prefer the one closest to the thing described, such as the language specification over a style guide. If neither is wrong, pick one default and state when the other applies. When copies of one guide differ, find the maintained version before using either.

Mark a rule that can expire with its version, and tell the installed skill to check the project's version before applying it.

## Write an original text

- Turn the idea into a decision: when this holds, do that, and this shows it worked.
- Combine sources around the decision. Do not follow one source's headings or sentences.
- Take the general principle and leave behind the product-specific recipe.
- Do not bundle catalogs, images, build output or evaluation files unless the installed skill needs them at run time and someone maintains them.

## Respect licenses

- Check the license at the root, in the folder, and on the single file or dataset. A repository license may not cover everything in it.
- Share-alike or unlicensed text: reuse the idea only, in your own words.
- Copied text, code or data needs its license notice shipped with it. If the notice cannot be kept, do not copy.
- Keep quotations short, and only in the source file.

## Review a whole collection

Use this only when the user asks for complete coverage.

1. Fix the scope. List each checkout with its revision, file count and types. Mark items that are mentioned but absent as missing. Do not fetch replacements.
2. Read every entry file and the references it links to. Include scripts, manifests, evaluations and license files that affect behavior. Compare copies by hash, and count duplicates once.
3. Give every file or clearly bounded group one status: **read** in full, **parsed** as structured data, **indexed** by name, size or headings only, **missing**, or **excluded** with a reason.
4. Report exact counts per status, what you added, what you left out and why, and what remains unread. Never report indexed as read, or a sample as a full review.
