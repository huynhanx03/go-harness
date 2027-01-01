# Page architecture

Use this guide when creating a product screen, changing its structure, or changing the path through a task. For marketing and other public pages, use [Public pages](public-pages.md).

## Start from the first question

Write one sentence: who is here, what they ask first, and what they do next. "The on-call engineer asks whether the cluster is healthy, then opens the node that is not." Order the screen by that sentence, not by the API response or the database table.

Then place content by its job:

| Content | Place |
| --- | --- |
| State that changes the decision | First, and visually strongest |
| Evidence that explains the state, or is needed to act | Right beside it |
| Values people compare | One aligned group with a shared scale |
| Scope, time range, version, freshness | Next to the data they qualify |
| Rarely used detail and inventory | Lower, or behind disclosure |

Give the screen one main job and one visually dominant action. Group by the user's task, not by service or table. Say each fact once.

## Choose the structure

| Screen | Order | Common failure |
| --- | --- | --- |
| **Overview** | Scope and freshness, overall state with its cause, the workload most at risk, recent changes, inventory | A wall of equal cards with no next step |
| **Analytics** | Question and time range, key result with unit and baseline, a chart for the same question, the rows behind it | Chart, number and table use different ranges |
| **Browse and select** | Search and filters, result count and active filters, rows, paging | Filters far from the results; "no data" and "no match" look the same |
| **Record detail** | Identity and current state, main action, short summary, evidence, history and related records | Every field shown as an equal card |
| **Settings** | What this affects, groups by user goal, how saving works, destructive zone last | Unclear whether a change is already saved |
| **Create or edit** | Fields in the order people can answer, defaults, inline errors, save feedback | One long form with no groups |
| **Multi-step** | What is needed, one real decision per step, review, result and next step | Steps that match the database, not the decisions |
| **Search or command** | Input, distinguishable suggestions, keyboard choice, no-result state | Suggestions that look the same |
| **Onboarding** | The least setup needed for a first useful result, then optional steps | Asking for every preference up front |

If two fit, take the one that serves the most important decision. Do not stack both.

Details that are easy to miss:

- **Overview:** keep the top metrics few. A number is worth a link only when the destination answers the next question. A nonzero count is not bad unless the product defines a threshold.
- **Browse:** put identity first, then status, then the values people compare. Keep row actions visible and say which record they affect. Use a side panel when people inspect many records in a row.
- **Detail:** use a timeline for events, a table for comparable items and a description list for fixed properties.
- **Settings:** use one column. Explain consequential options where they are chosen.
- **Multi-step:** show progress only when the total is known. Keep answers when the user goes back.

## Choose the container

Use the lightest container that explains the relationship:

1. Open section: heading, alignment and space.
2. Divider: peers in a list or a comparison.
3. Quiet background: a sub-panel or another type of content.
4. Card: one distinct object, or a unit that is clicked or moved as a whole.
5. Overlay: a menu, popover or dialog that really sits above the page.

Avoid cards inside cards. A row of identical cards says that everything matters equally; use it only when that is true. Leave empty space empty instead of filling it with charts, badges or totals.

## Match density to use

Screens used all day need compact aligned rows, stable positions and few clicks. First-time and occasional screens need more explanation and space. Choose by audience and frequency, not by taste.

## Navigation and state

- Use tabs for views of the same thing and links for a new place. Do not hide a frequent destination behind a menu to look tidy.
- Keep filters, sort, page, selected tab and selected record in the URL when people reload, share or go back to them. Keep hover, open menus and drafts out of it.
- Going back from a detail view returns to the same filters, position and selection.
- Breadcrumbs show hierarchy. They do not replace a working parent page.
- Keep a name identical in the menu, the title and the messages.

## Follow the whole path

For a new screen, check the steps around it:

- **Entry:** which search, filter or record does the user bring?
- **Orientation:** are the object, scope, status and permissions visible before a consequential action?
- **Recovery:** what happens to input and context when the request fails, access is missing, or the item was changed or deleted?
- **Next:** where does the user land, what changed, how do they continue?

For a large page, fill in this table before styling. It exposes repeated sections and missing recovery:

| Order | User question | Content | Action | When it fails or is empty |
| --- | --- | --- | --- | --- |

## Narrow screens

Decide the narrow order before building the wide one: identity, state and main action first; paired evidence stacked together; tables handled as in [Responsive design](responsive-design.md#tables).
