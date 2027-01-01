# Responsive design and localization

Use this guide when a screen must work across widths, by touch, with longer translations or right-to-left. Speed is covered in the [performance playbook](../../react-engineering/references/performance-playbook.md).

## Let the content set the breakpoints

- Use the project's breakpoints first. Add one where the content stops fitting, not for a device model.
- A component that appears in columns of different widths should respond to its container, with container queries where the project supports them.
- Prefer `flex`, `grid`, `minmax(0, 1fr)` and `min-width: 0` to fixed widths and pixel nudges.
- Do not fix the height of anything that holds text. Data, translation, zoom and error messages make it grow.
- When something causes page-level horizontal scroll, find the wide element and fix it. `overflow-x: hidden` on the page only hides content.

## Adapt the parts

### Navigation

Keep the main destinations recognizable when a sidebar becomes a drawer. The opener is visible, labeled and reports its open state; the drawer has a close button, closes on Escape and returns focus to the opener.

### Tables

Choose by what people do with the rows:

1. **Compare across columns:** keep the table and scroll it inside its own labeled, focusable box. Keep the identifying column in view.
2. **Read one record at a time:** turn each row into a labeled summary.
3. **Low-value columns:** drop them only when the value is reachable elsewhere, such as an expandable row or the detail page.

Never shrink the text to make a table fit. Do not let scroll controls cover the values. Wrap long names; when you truncate, give a way to read the full value.

### Forms, actions and dialogs

- One column, visible labels, buttons that wrap or stretch in a stable order. The destructive action must not become the easiest one to hit.
- A sticky action bar must not cover the last field, an error, the focused control or the safe area. Check it with the on-screen keyboard open.
- Use a full-screen dialog or bottom sheet only if the installed components provide one.

### Media and charts

Crop around the subject at each width. When a chart becomes unreadable, scroll the plot inside its box and add a summary or a table.

## Touch

Nothing important depends on hover. See the [target size limit](interaction-accessibility.md#limits-to-check), and leave space around destructive actions. Offer a button for anything done by dragging.

## Localization and right-to-left

- Test the longest real translation in navigation, buttons, filters, table headers, errors and dialogs. Let text wrap before making it smaller.
- Check that the font has the glyphs and weights every supported language needs, including stacked diacritics.
- Format dates, numbers, currency and units with the locale API, the same way across a view.
- Use logical properties (`margin-inline`, `inset-inline-start`) when the product supports right-to-left. Mirror arrows such as back and next; do not mirror logos, media controls, clocks or charts.
- Isolate mixed-direction content such as URLs, codes, phone numbers and signed numbers with `dir` or `<bdi>`.

## Check

- Widths: 320, one common phone, the width around each layout change, a laptop, a wide desktop.
- Content that breaks layouts: the longest label, a long identifier, a multi-line error, an empty list, a very large number, enough rows to scroll.
- Resize and switch language with a filter set and a form half filled; both must survive.
- If a breakpoint swaps one element for another, check that focus, scroll and open state follow the visible one.
