# Screen review

Use this guide to check a finished screen or to write a review. A screenshot shows appearance. It does not prove data, keyboard access or behavior, so use the running screen as well.

## Set up

1. Pick the main journey and one stable data state with real or representative content.
2. Write down route, role, data state, theme, language and width. Use the same ones for before and after; otherwise you are comparing two different things.
3. Wait for a landmark that proves the page is ready: the loaded table, the empty message or the error. A changed URL, a page shell or a skeleton is not readiness, and quiet network traffic is not either.
4. Look at a narrow width, a desktop width, and the width where the layout changes. View captures at full size, not as thumbnails.

## Review in this order

| Order | Look at | Ask |
| --- | --- | --- |
| 1. Correctness | Data, states, permissions, links, confirmations | Could this mislead someone or let them do the wrong thing? |
| 2. Task | First view, main action, reading order | Do people know where they are and what to do next? |
| 3. Hierarchy | Size, grouping, alignment, density | Does visual weight match importance? |
| 4. Legibility | Text size, wrapping, contrast, numbers, language | Can people scan and compare? |
| 5. Interaction | Focus, keyboard, pending, disabled, errors | Does each control show its state and result? |
| 6. Fit | Reflow, touch, overflow, sticky parts | Can the task be finished on this width? |
| 7. Finish | Tokens, icons, borders, motion | Does anything distract or break the system? |

Fix wrong data, broken actions and blocked access before any polish.

Useful passes:

- Read only headings, labels, actions and messages. Do they tell the story?
- Name the first thing you see. Is it the most important thing?
- Do the main action, then make it fail once.
- Open every overlay and leave it with the keyboard.
- Check each state the product can really produce, using the [data states](interaction-accessibility.md#data-states).
- Compare numbers with the [limits](interaction-accessibility.md#limits-to-check).
- Read the console and the failed requests when something looks wrong.

When the project has Playwright, an axe scan of the changed screen catches missing names, roles and contrast. Run it once per important state.

## Rank findings

| Severity | Meaning | Example |
| --- | --- | --- |
| Blocker | Misleads people or stops the main task | Missing data shown as a healthy zero; a submit fails silently |
| High | A common task is blocked for some people, or likely goes wrong | Focus is lost in the main dialog; a metric without a unit |
| Medium | Possible, with avoidable effort | Key filters missing on a phone |
| Low | Cosmetic | One icon out of line |

For each finding give the place, route, state and width, what you saw, the effect on the user, and the smallest fix. Keep proven defects apart from optional taste. "No findings" is a valid result.

## Fix and stop

Fix one finding, then repeat the same view and state, or the same keyboard path. Stop when the task reads clearly, the relevant states are right, the supported widths work, and no blocker or high finding is left. Do not polish areas outside the request.

In a review, edit nothing. If a check could not run, say which one and what you looked at instead.

## Capture script

When the project already has Playwright, take screenshots at several widths without changing the project. Run it from the skill's folder:

```bash
node scripts/capture-review.mjs --url http://localhost:5173/orders --project-root /path/to/project --widths 320,768,1440 --wait-for "table"
```

- `--wait-for` takes a selector that proves the page is ready. If it never appears, the result has a `readyError` and the script exits with code 1. Without it, the script waits a fixed 300 ms (`--settle`), which can capture a skeleton.
- Repeat `--url` for more routes. Other options: `--full-page`, `--color-scheme dark`, `--output-dir`, `--storage-state` for an existing signed-in state, `--channel chrome` or `msedge` to use an installed browser.

Screenshots and `review.json` go to a temporary folder. The report lists horizontal overflow, console and request errors, images without `alt`, controls without a name, targets under 24 px, transfer sizes, long tasks, and lab values for LCP and CLS.

These are leads, not verdicts. The name check is simpler than a browser's own, small targets can be allowed by spacing, sizes from other origins may read as zero, and a development server says nothing about production speed. Use a production build for speed numbers.
