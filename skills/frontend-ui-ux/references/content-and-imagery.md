# Content and imagery

Use this guide when writing page copy, interface text, product examples, or selecting visual material. For field errors and async feedback, also read [Interaction and accessibility](interaction-accessibility.md).

## Build from known material

Before drafting, list the evidence available in the brief and repository:

- Product, audience, use context, user vocabulary, and the action the page should support.
- Verified capabilities, limits, prices, dates, metrics, permissions, sources, and freshness.
- Approved brand voice, terminology, screenshots, photographs, diagrams, logos, and proof.
- Missing material that must remain absent, be requested, or appear as a clearly identified sample.

Use product behavior, real copy, route names, documentation, support language, and existing data to resolve gaps. Mark assumptions explicitly. A placeholder must not look like a customer fact or a live product result.

For a substantial public page, keep a small claim ledger while drafting:

| Claim or fact | Evidence | Safe wording | Unknown or excluded |
| ------------- | -------- | ------------ | ------------------- |

Every number, promise, comparison, customer reference, outcome, date, availability statement, and compatibility claim should trace to supplied evidence. Ask for a missing fact only when it changes the page's message or the visitor's decision. Otherwise omit it or mark a sample clearly.

## Give content an order

- Start with what the reader needs to decide or do. Explain unfamiliar terms before relying on them.
- For a public page, answer what the product is, who it helps, what evidence supports its value, and what the next step means.
- For an in-product screen, orient the user to the current object or state, then present the information and action needed for the task.
- Put the strongest truthful proof near the claim it supports. Prefer a real workflow, interface, result, policy, or example over generic praise.
- Use headings to communicate the section's subject or outcome. Read the headings alone to check whether the page's argument still makes sense.
- Vary the amount and shape of copy with the content. Do not add a section, testimonial, metric, or feature list just to fill space.
- Read the page's headings and actions in sequence. They should tell a coherent story without requiring a visitor to infer how each section connects.

For a public-facing page, read [Public-page design](public-page-design.md) for a question-led section sequence and conversion path.

## Derive a usable voice

Before writing a large set of page copy, derive a small voice card from approved brand and product evidence:

```text
Audience:
Voice traits:
Vocabulary to use:
Jargon to explain or avoid:
Proof the page can claim:
Tone under stress or uncertainty:
```

- Use two or three observable traits, such as “direct, calm, and technically precise.” Explain them through sentence choices; do not stop at adjectives.
- Learn words from the product UI, documentation, support questions, and customer language. Preserve established terminology unless evidence shows it confuses users.
- Separate brand voice from interaction tone. An error, price, permission request, or destructive confirmation must stay clear even when the brand is playful.
- Keep humor, metaphor, and wordplay away from required instructions, financial terms, safety information, error recovery, and high-stakes decisions.
- Avoid unearned superlatives, empty promises, vague value phrases, adjective stacks, and generic AI-sounding filler. Replace a broad claim with a verified capability, a concrete example, or no claim.
- Do not make every section follow the same headline-plus-three-bullets rhythm. Match sentence length and structure to the information being explained.

For a review, remove navigation and graphics temporarily and read the copy alone. It should still tell the visitor what the offer is, why it may fit, what supports its claims, and what happens after the primary action.

## Write useful interface copy

| Element            | Write it to answer                                    |
| ------------------ | ----------------------------------------------------- |
| Page title         | Where am I, or what product or task is this?          |
| Section heading    | What will I understand or do here?                    |
| Field label        | What information belongs in this field?               |
| Helper text        | What detail prevents a likely mistake?                |
| Action             | What will happen when I activate this?                |
| Empty state        | Why is this empty, and what can I do next?            |
| Error              | What failed, what is affected, and how can I recover? |
| Success            | What changed, and did the intended action finish?     |
| Loading or pending | What is in progress, and can I continue elsewhere?    |

- Use the product's established terms consistently across navigation, headings, controls, confirmation, and errors.
- Name actions with a concrete verb and object when context alone is not enough. Keep the same action name through its result message.
- Write for the user's familiarity and urgency. Explain technical terms at their first useful occurrence; keep frequent operator screens scannable.
- Prefer specific, verifiable language to broad claims, adjective stacks, slogans, or a clever line that obscures the task.
- Keep each message focused. A short sentence is better than removing context a user needs to choose, recover, or trust a result.
- Check spelling, locale, units, punctuation, placeholders, and truncation in the target language. Do not use a translated string as evidence that the interface fits that locale.
- Prefer a useful instruction over a placeholder as the only label. Placeholders can show an example format but should not carry the field name or requiredness.
- Keep action labels parallel when actions are peers. Avoid generic labels such as “Submit” or “Learn more” when the object or destination can be named accurately.
- Preserve the distinction between a user-visible error, validation guidance, progress, and completion. Do not say an action was saved, sent, or applied until the product confirms it.
- Use confirmation text to resolve the user's next question. Do not echo a button label as a toast when the saved or changed result can be stated.

## Choose visual material that proves something

| Material                           | Use it when it helps the user                                        | Verify                                                           |
| ---------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Real product screenshot or live UI | See a workflow, result, or capability                                | It matches the current product and uses truthful data            |
| Photography                        | Understand a place, person, object, or real-world context            | Rights, relevance, crop, quality, and any needed credit          |
| Diagram                            | Trace a process, system, dependency, or relationship                 | Direction, labels, units, and text alternative are clear         |
| Illustration or generated image    | Establish an intentional visual idea that other material cannot show | It is not passed off as a real person, client, product, or event |
| Icon                               | Recognize an action or familiar category                             | It comes from the project's icon set and is not the only label   |

- Select material from the content and job: a developer tool can demonstrate a real command or workflow; a booking page can show genuine availability; a portfolio can show finished work; a monitoring screen can show a real, named status.
- Prefer a small number of legible, well-composed assets over repeated decorative visuals. Avoid using an image as a substitute for missing product evidence.
- Preserve source aspect ratio and reserve intrinsic dimensions. Choose a crop around the subject rather than forcing every image into the same frame.
- Give informative images concise alternative text. Use empty alt text for decoration; add captions or transcripts when meaningful audio or video needs them.
- Keep screenshots, diagrams, and sample records internally consistent. Label illustrative data and replace it before release when the interface is meant to show real outcomes.
- Use the project's asset pipeline and attribution rules. Check file size, responsive resolution, loading priority, and layout shift when an image affects the first viewport.

### Choose images with a job

Before adding an asset, state the job it performs: show a real product state, explain a process, establish a real place or object, identify a person, demonstrate a result, or set an intentional art direction. If its only job is to fill a rectangle, redesign the composition or use the product's actual material.

- Inspect image provenance and usage rights. Treat user-supplied and repository assets as evidence only for what they depict; do not infer customer approval or product capability from an image alone.
- Match crop, focal point, contrast, and aspect ratio to the layout and mobile framing. Check the asset where text overlays or adjacent controls must remain legible.
- Use the same device, product version, environment, and sample records across related screenshots. Redact credentials and sensitive information before display.
- When no asset exists, prefer a real interface assembled from truthful project data, a labeled wireframe, or a deliberate typographic composition over a fabricated product screenshot.
- Avoid repeating stock motifs, generated pseudo-interfaces, or decorative illustration across unrelated sections. A visual system can be coherent without every section using the same asset treatment.

## Final content pass

Review the page with images hidden, then with copy hidden. The text should still explain the task; the composition should still show a deliberate hierarchy. Remove duplicate claims, ornamental labels, repetitive card copy, misleading samples, and visuals with no clear role.

Read every visible string in context, including navigation, validation, tooltips, button states, dialogs, image captions, consent text, and footers. Check translation length, number and date formats, line breaks, and action destinations. Confirm that proof near each claim supports that specific claim rather than merely making the page feel credible.
