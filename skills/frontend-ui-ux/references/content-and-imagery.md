# Content and imagery

Use this guide when writing interface text or choosing screenshots, photos, diagrams and illustrations.

## Use facts only

Take capabilities, limits, prices, dates, numbers and customer names from the brief, the product or the repository. If a fact is missing, leave it out, ask when it changes the message, or mark the sample clearly and list it for replacement. A sample must never look like a live result.

## Interface text

| Element | Answers |
| --- | --- |
| Page title | Where am I? |
| Section heading | What will I find or do here? |
| Field label | What goes in this field? |
| Help text | What prevents the likely mistake? |
| Action | What happens when I press it? |
| Empty state | Why is this empty, and what can I do? |
| Error | What failed, what is affected, how do I recover? |
| Success | What changed? |
| Pending | What is running, and can I leave? |

- Use the words the product and its users already use, the same in menu, title, button and message. "Archive order" leads to "Order archived".
- Name the action and object: "Send invoice", not "Submit". Peer actions share one form.
- Put the important word first. Cut words that change nothing.
- Explain a technical term the first time a new user meets it. Leave daily operator screens short.
- An error names the problem and the fix without blaming the user. Internal codes go after the message, not instead of it.
- Keep humor out of errors, money, safety, permissions and irreversible actions.
- Follow the project's translation mechanism for every visible string, including `aria-label`, `alt` and validation messages. Do not build sentences from fragments; word order differs between languages.

## Choose images that show something

| Material | Good for | Check |
| --- | --- | --- |
| Real screen of the product | A workflow, a result | Matches the current version; no secrets or personal data |
| Photo | A real person, place or object | Rights, credit, crop; it shows what the text says it shows |
| Diagram | A process, system or relation | Direction, labels, a text version |
| Illustration, generated image | An idea nothing real can show | Never passed off as a customer, employee, place or product |
| Icon | A familiar action or category | From the installed set |

If an image only fills a rectangle, remove the rectangle. With no material at hand, use type, a real component with labeled sample data, or nothing.

- Keep the aspect ratio, crop around the subject, and reserve the space.
- Keep related screenshots on the same version, environment and sample records.
- Write `alt` for what the image tells the reader in that place. Use `alt=""` for decoration. Add captions or a transcript to audio and video that carry information.
- Check text over an image at every crop, against the contrast limit.

## Last pass

Read only the headings, labels, actions and messages in order. They should tell what the screen is for and what to do. Then check the longest translation, units, dates and link targets.
