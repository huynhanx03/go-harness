# Responsive design and localization

Use this guide when the screen changes across viewports, adds a dense layout, or supports longer translations, touch input, or RTL. For React and Next.js performance, read [React and Next.js implementation](react-next-implementation.md).

## Let the content set breakpoints

- Read the project's breakpoints and layout conventions first. Change a breakpoint when the content stops fitting, not because a device catalog says so.
- Reflow related content intentionally: stack, wrap, collapse, scroll, or change navigation. A smaller desktop grid is not automatically a mobile design.
- Use fluid widths and constraints for normal text and sections; use discrete breakpoints for changes to hierarchy or interaction.
- Prefer layout primitives (`grid`, `flex`, `minmax`, `min-width: 0`, and existing container utilities) over viewport-specific pixel nudges.
- Check the narrowest supported viewport, a common phone width, a tablet or compact desktop width, and a wide desktop. Use the project's existing responsive test sizes.
- Check the width at which each component stops being useful, not just the width where the page's columns collapse. Long labels, validation messages, and permission text often need room before the main grid changes.
- Prefer content-driven constraints such as `minmax(0, 1fr)`, `min-width: 0`, intrinsic sizing, and bounded containers over fixed widths that only fit one screenshot.
- Avoid fixed heights for content that can change with data, locale, zoom, or validation. Let text grow without overlapping adjacent controls.

## Adapt common layouts

### Navigation

- Keep global destinations recognizable when a sidebar becomes a drawer or a compact navigation bar.
- Make the menu opener visible, labeled, keyboard-operable, and associated with the open state.
- Close overlays predictably and return focus to the opener. Do not hide the only route to a primary task.

### Tables and dense data

- Preserve fields needed to compare or identify records. Options include a deliberate horizontal scroll container, fewer low-priority columns, expandable row details, or a mobile record layout.
- If columns are hidden, provide a way to reach the information and keep its semantics. Do not reduce font size until it is unreadable.
- Keep sort and filter controls operable on touch and keyboard. Prevent a wide table from creating page-level horizontal scroll.
- Wrap long names and URLs safely. For truncation, reveal the full value through a clear accessible path.

### Cards, forms, and actions

- Keep related labels, values, and actions together as groups reflow.
- Let buttons wrap, stack, or stretch when needed; keep touch targets practical and spacing sufficient to prevent accidental activation.
- Put sticky actions where they do not cover fields, keyboard focus, validation errors, or device safe areas.
- Re-evaluate modal size and content order on mobile. Prefer a full-screen or bottom-sheet pattern only when the product's components support it.
- Keep field labels visible when a form reflows. Do not rely on placeholders, hover, or an adjacent desktop-only column to explain an input.
- Keep primary and secondary actions ordered consistently when they wrap or stack. Destructive actions should not become the easiest thumb target by accident.
- Avoid hiding important status, units, comparison context, or row actions solely to fit a narrow screen. Choose a compact alternate representation only if users can still recover the omitted information.

### Images, charts, and media

- Reconsider crop, aspect ratio, and text placement as the viewport narrows. Keep the subject and important product detail in view.
- Give charts enough room for labels and interaction. If they cannot reflow legibly, provide a horizontal plot area with a visible scroll path and an adjacent summary or table.
- Avoid making a small-screen view a scaled-down desktop. Preserve the primary task first, then expose supporting detail through responsive groups or progressive disclosure.

## Support localization and writing direction

- Test the longest relevant translation, not just English. Let labels wrap or use flexible widths instead of clipping them.
- Use locale-aware date, number, currency, and unit formatting.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline-start`) where the project supports RTL.
- Set text direction for user-generated or mixed-direction content. Do not mirror logos, media controls, charts, or directional icons mechanically.
- Keep keyboard order and reading order useful in both LTR and RTL layouts.
- Test the longest supplied or likely translation in navigation, buttons, filters, errors, dialogs, and table headers. Use flexible widths and natural wrapping before reducing type size.
- Use CSS logical properties for inline and block relationships where supported. Mirror directional icons such as back and next; do not mirror object icons, logos, media controls, or icons with letterforms.
- Isolate mixed-direction user content such as URLs, email addresses, code, identifiers, and signed numbers so punctuation and signs remain in the right order. Keep code or known LTR values in their intended direction inside an RTL screen.
- Use locale-aware date, number, currency, and unit formatting. Keep digit style and separators consistent within the view.
- Check that changes in writing direction do not silently reverse chart meaning, chronological order, sorting, or keyboard traversal.

## Test the actual layout range

- Inspect the narrowest supported phone, one common phone, a tablet or compact laptop, and a wide desktop. Add a width around each important layout transition.
- Use content that can break the layout: the longest labels, a long identifier, a multi-line error, an empty list, a large count, and enough rows to test scrolling.
- Check portrait and landscape when orientation changes the task or controls. Test fixed elements against the on-screen keyboard and device safe areas when forms or sticky actions are involved.
- Check touch operation on a touch-capable device or browser mode. Hover and mouse accuracy should not be prerequisites for revealing a critical action.
- Confirm that resizing or changing locale preserves filters, form state, selected values, reading order, and the primary action.
