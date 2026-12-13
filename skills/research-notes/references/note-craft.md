# Note Craft

Use this guide to turn verified material into an explanation that helps a reader build and reuse a mental model. A note is not a sequence of source summaries. Its order should follow the learner's question and the logic of the subject.

## Start from the learner's question

Before drafting, be able to state:

- what the reader is trying to understand or do;
- what they likely already know, based on the request and nearby notes;
- what prerequisite concepts are necessary;
- what a reader should be able to explain or apply afterward.

Use the available context to infer depth and vocabulary. Do not make the user answer a long intake form. If an assumption materially affects the explanation, state it briefly or ask one focused question.

## Build an explanation path

Choose only the parts that help answer the question. A useful progression often moves through:

1. the motivating problem or question;
2. a compact mental model and the terms needed to use it;
3. how the mechanism or process works, in causal or sequential order where justified;
4. a concrete worked example or trace;
5. meaningful variations, trade-offs, edge cases, or failure modes;
6. limits and conditions where the model does not apply;
7. a transfer question or concise recap that helps retrieval later.

This is a reasoning sequence, not a mandatory template. Combine, reorder, or omit parts when the subject calls for it. Avoid headings that merely restate generic sections without helping navigation.

## Explain mechanisms, not just labels

When a reader needs to understand how something works:

- name the actors, inputs, state, and relevant constraints;
- explain what changes, in what order, and why;
- connect each step to the invariant, result, or observable behavior it produces;
- distinguish necessary conditions from common choices and examples;
- show where retries, concurrency, time, versions, or missing data change the result.

Prefer a small worked trace over several abstract paragraphs when order matters. For a decision, compare real alternatives on the criteria that change the outcome. Do not present one familiar pattern as universal.

For concurrency, distributed workflows, transactions, or retries, show the actors and relevant read, write, commit, and failure order. Distinguish durable state from what a caller or observer knows, including an outcome that is genuinely unknown after a timeout or crash. Change one important condition at a time when comparing traces.

## Make examples verifiable

Use realistic, minimal examples whose details serve the concept. Label invented or synthetic data as illustrative. Do not copy a source's example and imply it is independent evidence.

For code, commands, queries, or configuration:

- name the relevant language, library, service, dialect, or version when behavior depends on it;
- show required setup, inputs, assumptions, sequence, and the meaningful output;
- distinguish an observed result from an expected result that was not run;
- keep examples complete enough to understand, but omit unrelated scaffolding;
- preserve security boundaries and avoid embedding secrets or private data.

When the note describes an existing repository, inspect its code and conventions before claiming how that project behaves. Mark examples that are simplified or pseudocode. Do not invent product, protocol, or API guarantees.

## Be precise without becoming hard to read

- Introduce specialized terms when they become necessary, then use them consistently.
- Prefer concrete nouns and verbs. Explain the reason behind a rule or choice.
- Keep one main point per paragraph and use transitions that show cause, contrast, or sequence.
- Use a table for a true comparison or compact reference, not as a substitute for explanation.
- Expand acronyms on first use when they are not obvious to the intended reader.
- Avoid filler, repeated conclusions, unsupported absolutes, and claims broader than the evidence.
- Use headings to expose the logic of the note, not to create a rigid outline.

## Separate facts from interpretation

Make it clear whether a statement is:

- a source-backed fact or specification;
- an explanation inferred from those facts;
- an example or simplification;
- a recommendation based on stated goals;
- an unresolved question.

Keep citations beside supported facts. If a source supports a narrower statement than the draft, narrow the draft. If the explanation goes beyond the source, show the reasoning and qualify it.

## Choose depth from complexity and reuse

A quick answer may be a few paragraphs. A durable note may need definitions, state traces, alternatives, evidence, and practice prompts. Let the question's complexity, risk, reader, and future reuse determine length.

Add detail when it prevents a predictable misunderstanding, captures a meaningful edge case, enables independent verification, or supports transfer. Remove detail that is unrelated, duplicated, or unlikely to change understanding. Never use a target word count or section count as a proxy for quality.

## Preserve learning value

When helpful, finish with one or more questions that prompt retrieval or application. Questions should derive from the material and reveal a specific understanding, not merely repeat headings. Do not reveal every answer immediately unless the user asks for a complete study sheet.

Keep the note useful without the original chat. Define context, assumptions, notation, and terms that a future reader needs. Preserve important source links and revision context when the note is expected to be maintained.
