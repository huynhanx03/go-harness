# Interaction and accessibility

Use this guide when adding or changing controls, forms, navigation, feedback, data states, or custom interaction.

## Choose the right control

| User intent                                  | Prefer                                    | Check                                                                           |
| -------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------- |
| Go to another place                          | Link                                      | Destination and browser navigation behavior are clear                           |
| Change something now                         | Button                                    | Verb describes the result; disabled state explains why when needed              |
| Choose one of a few peer options             | Radio group, segmented control, or select | Selection is visible and keyboard behavior is standard                          |
| Turn a preference on or off                  | Switch or checkbox                        | Label names the effect and current value is announced                           |
| Move among peer views                        | Tabs                                      | Arrow-key behavior and selected state follow the component library              |
| Reveal secondary actions                     | Menu button                               | Expanded state, item labels, keyboard navigation, and escape behavior work      |
| Enter a value                                | Labeled input with appropriate type       | Format, requiredness, help, error, and autocomplete are clear                   |
| Confirm a destructive or irreversible action | Dialog or explicit confirmation           | Object and consequence are named; focus remains contained and returns correctly |

Avoid a clickable `div` when a native button or link expresses the intent. Avoid a tooltip as the only place for essential instructions or status.

- Use an anchor or router link for route navigation, even when clicking the row is a convenience. Preserve modifier-click, context-menu, and copy-link behavior.
- Use `role="toolbar"` only when the controls implement the toolbar keyboard pattern. Use a labeled group for controls that remain ordinary tab stops.

## Model interactive states

Define only the states the component can actually reach. Keep visual, keyboard, and assistive-technology feedback aligned.

| State               | User signal                               | Behavior to verify                                         |
| ------------------- | ----------------------------------------- | ---------------------------------------------------------- |
| Default             | Label and current value                   | Control is discoverable and understandable                 |
| Hover               | Subtle pointer feedback where applicable  | Meaning is not available to pointer users only             |
| Focus-visible       | Clear outline or equivalent               | Focus is not clipped or hidden beneath sticky UI           |
| Pressed or selected | Persistent current choice                 | Selection is distinguishable without color alone           |
| Disabled            | Disabled semantics and reason when useful | It cannot activate; its label and context remain available |
| Loading             | Progress or pending state                 | Duplicate submission is prevented and context is retained  |
| Success             | Completion or saved state                 | Confirmation follows the actual successful action          |
| Invalid or error    | Field or operation feedback               | Error identifies the problem and a recovery path           |

Do not use hover, color, animation, or icon change as the only way to reveal an important state.

## Build reliable forms

- Put fields in the order the user can answer them. Group fields by decision and label each field visibly.
- Mark required and optional fields where it helps users; do not make users infer requiredness from color or an asterisk alone.
- Choose the right input type, autocomplete token, unit, and format. Preserve typed values after server errors.
- Validate close to the field and at the point it is useful. Do not report an error before the user has a fair chance to answer.
- Keep inline error text associated with the field. Put a summary at the top only for long forms or when users need to jump to multiple errors.
- Distinguish client validation, server rejection, timeout, and successful save. Show whether unsaved changes remain.
- For long or multi-step forms, explain progress, retain prior answers, support a safe back path, and summarize before an irreversible submit.
- After submit, disable repeat submissions or make the action idempotent according to the existing application contract.

## Design feedback and recovery

- Make feedback specific: what changed, what failed, and what the user can do next.
- Keep success feedback near the completed task when context matters. A toast is appropriate for brief secondary confirmation; it should not replace visible saved state.
- Use inline errors for local issues, a page-level message for a broad failure, and a retry action when retry is valid.
- Preserve the difference between known values such as `false` or `0` and missing data. Show missing API values with an explicit unavailable or empty state; do not leave a loaded card or table cell blank. Use the destructive confirmation style consistently for irreversible actions.
- Keep live status announcements outside `aria-busy` content that may defer assistive technology updates.
- Preserve data on recoverable failures. Do not clear fields or selections when a request fails.
- Use undo for reversible actions when it is safer and faster than a confirmation. Confirm actions when they are destructive, irreversible, or have important consequences.
- For stale or partially loaded data, label the freshness or missing portion when it changes decisions. Keep current content visible when refresh can happen in the background.

## Represent data states honestly

| State       | Meaning                                              | UI treatment                                                                     |
| ----------- | ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| Loading     | The request has not returned                         | Preserve page context; use stable placeholders only where content shape is known |
| Empty       | The request succeeded and there are no items         | Explain the empty condition and provide a relevant next step                     |
| Zero        | A real numeric value is zero                         | Render `0`, not a dash or empty cell                                             |
| Unavailable | The value cannot be obtained or access is restricted | Say unavailable or restricted; do not infer zero or success                      |
| Partial     | Some but not all values are present                  | Mark what is missing and keep valid values usable                                |
| Stale       | Data is older than the user expects                  | Show its age or status when freshness affects decisions                          |
| Error       | The request or action failed                         | Explain what failed and whether retry or correction is possible                  |

Keep business thresholds in the domain or service contract. Do not treat every nonzero count as a warning unless the product defines that rule.

## Use semantic and accessible structure

- Prefer native landmarks, buttons, links, headings, lists, tables, and form controls.
- Keep headings in a logical outline. Use a table with header associations for genuinely tabular information; use a description list for name/value facts.
- Give every control an accessible name. Give icon-only buttons a specific action label and hide decorative icons from the accessibility tree.
- Associate help and error text with inputs. Announce async result changes when users need to know them without moving focus.
- Keep focus order aligned with reading order. Manage focus for dialogs, popovers, menus, and route transitions using the installed primitive's established behavior.
- Use ARIA only when native HTML and the component primitive do not provide the required meaning. Do not add roles that conflict with native semantics.
- Check contrast, non-color status cues, focus visibility, and zoom/reflow with the project's accessible components and automated tools.

## Check composite controls

Use the installed primitive's established interaction pattern rather than adding custom key handlers by guesswork:

| Pattern                  | Verify                                                                                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tabs                     | Focus moves with the expected arrow keys; selection, panel relationship, and manual or automatic activation match the product behavior                |
| Menu or listbox          | Trigger state is announced; arrow keys move through options; Enter or Space selects where expected; Escape closes; focus returns predictably          |
| Dialog                   | A meaningful title is announced; focus enters the dialog, stays within it, and returns to the trigger; background content is not operable while modal |
| Combobox or autocomplete | Input name, expanded state, active option, selected value, no results, and keyboard selection are communicated                                        |
| Disclosure or accordion  | Expanded state is exposed; the trigger remains operable; expanded content follows the reading and focus order                                         |
| Route or page update     | The new view is discoverable; focus and scroll are managed without trapping the user or losing context                                                |

Avoid adding ARIA roles and event handlers to an existing primitive unless the required behavior is missing. Test the rendered result, since a correct component name does not prove its final DOM or focus behavior.

## Check access beyond the default view

- Test keyboard navigation without a pointer. Focus must be visible, follow a useful order, and remain unobstructed by sticky headers, drawers, toasts, or validation summaries.
- Confirm controls remain usable at browser zoom and narrow reflow. Text must not disappear behind fixed elements or require page-wide horizontal scrolling for ordinary content.
- Keep horizontal table-scroll controls in a footer or reserved gutter so they never cover cell values. Make the scroll affordance visible on touch devices and verify it updates at both ends.
- For responsive drawers and dialogs, provide a visible close action in addition to Escape or backdrop dismissal. Verify focus returns to the trigger.
- When a breakpoint swaps DOM branches, verify that focus and scroll behavior attach to the currently mounted branch and still work after opening, closing, or resizing.
- Check status, selected, warning, success, error, and disabled states in grayscale or with a color-vision simulation when color carries meaning.
- Verify that touch users can activate controls without hover-only instructions or tightly packed targets. Keep related hit areas large enough for the product's supported device and platform guidance.
- Respect reduced-motion preferences. Preserve state changes and status feedback when animation is removed; do not make motion the only indication of progress or selection.
- Check high-contrast or forced-colors behavior if the product supports it, particularly custom borders, focus rings, icon-only controls, and selected states.
- For localization or RTL, read [Responsive design](responsive-performance.md) for mixed-direction values, logical layout, and directional icons.

## Use automated checks well

Run the project's accessibility linter, axe-based scan, or browser audit on the changed route when available. Resolve errors that affect names, roles, values, relationships, contrast, or keyboard behavior. Treat automated results as leads: manually verify custom widgets, meaningful announcements, focus movement, and the actual user task. A clean scan does not establish usable content or interaction.

## Test the real interaction

Follow the flow with a keyboard: Tab and Shift+Tab, Enter and Space, Escape, arrow keys, and focus return where relevant. Check touch behavior on small screens and test a failed or permission-limited path when it is part of the change. Automated accessibility checks supplement this pass; they do not prove the interaction is usable.
