# Bilingual Notes

Use this guide when writing or maintaining paired language versions of the same note. The goal is equivalent meaning and evidence, not sentence-by-sentence translation.

## Preserve semantic parity

For each version, keep aligned:

- the central question, scope, assumptions, and conclusions;
- material facts, examples, caveats, uncertainty, and negative findings;
- numbers, units, formulas, code, identifiers, version strings, and source locators;
- the strength of every claim and the distinction between evidence and interpretation;
- section relationships and links to the paired note where the repository uses them.

Do not make one language more certain, more complete, or more persuasive than the other. Do not silently omit difficult qualifications, data limitations, or failure cases from either version.

## Write naturally for each language

Draft or revise each language for its readers. Keep technical names, APIs, code symbols, standard names, and proper nouns stable unless a widely used localized term improves clarity. Define a translated term on first use when readers may otherwise confuse it with a different concept.

Maintain a short glossary for concepts that recur across notes when inconsistent translation would create confusion. Preserve distinctions in the source rather than flattening related terms into one convenient translation.

## Review meaning in both directions

After drafting:

1. Compare the claims and conclusions side by side.
2. Compare every number, unit, formula, example outcome, and citation locator.
3. Check that certainty, limitations, and causal language match.
4. Read each version on its own for natural phrasing and clear explanation.
5. Confirm paired links, metadata, filenames, and translation status against the destination repository's conventions.

If there is not enough context to translate a technical phrase confidently, keep the original term, explain the ambiguity, and mark it for review instead of inventing a false equivalent.

## Handle incomplete translations honestly

When only one language is requested or one version is unavailable, do not create an empty or falsely complete pair. Follow the repository's explicit pending-translation convention if one exists. State what remains unfinished only when it affects the handoff.
