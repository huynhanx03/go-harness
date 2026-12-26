# Interaction and accessibility

Use this guide when adding or changing controls, forms, navigation, feedback or data states.

## Choose the control

| User wants to | Use | Check |
| --- | --- | --- |
| Go somewhere | Link | Open in new tab, copy link and back work, even when the whole row is clickable |
| Do something now | Button | The label names the action |
| Pick one of a few options | Radio group or segmented control | All options visible at once |
| Pick one from a short plain list | Native select | Works with the phone's own picker |
| Pick from a long list | Combobox with search | Typed text, active option, no-match state |
| Turn a setting on or off | Switch (applies at once) or checkbox (applies on save) | The label names the effect |
| Move between views of the same thing | Tabs | The selected tab is in the URL when people share it |
| Reach secondary actions | Menu button | Escape closes it and focus returns |
| Confirm something destructive | Alert dialog | Names the object and the consequence; focus starts on the safe choice |
| Do a short contained task | Dialog | Has a title; focus stays inside and returns to the trigger |
| Learn one extra detail | Tooltip or popover | Nothing essential lives only here |

Start from native elements, then the installed primitive. A clickable `div` has no role, no focus and no keyboard behavior. When a primitive already handles keys, focus and ARIA, do not add your own handlers on top.

Prefer undo to a confirmation for actions that can be reversed.

## Limits to check

| What | Limit |
| --- | --- |
| Normal text, placeholders, text over images | 4.5:1 contrast |
| Large text (24 px, or about 18.5 px bold) | 3:1 |
| Control boundaries, icons that carry meaning, focus rings | 3:1 against what is next to them |
| Pointer targets | 24 by 24 CSS pixels, or enough space around a smaller one. Go larger on touch-first screens; check the platform's guidance. |
| Zoom and narrow width | Works at 320 CSS pixels wide without scrolling in two directions; tables, maps and code may scroll inside their own box |
| Text zoom | Nothing lost at 200% |
| Movement that starts by itself and lasts over 5 seconds | Can be paused, stopped or hidden |

Disabled controls are exempt from the contrast limit, but people still need to read why something is unavailable. Say it in nearby text.

## Keyboard and names

- Every action works without a pointer. The focus ring is always visible and is not hidden under a sticky header, drawer or toast.
- Focus follows reading order. Fix the DOM order instead of using a positive `tabIndex`; `0` and `-1` are the only values to use.
- Style `:focus-visible`. Never remove an outline without a replacement, and keep focus and selection visible in forced-colors mode.
- Give every control an accessible name. Icon-only buttons name the action and the object ("Delete order 1042"). Hide decorative icons from assistive technology.
- Use headings in order, landmarks, real lists, and tables with header cells.
- After a route change, move focus or announce the new view, and keep scroll sensible.
- Use `role="toolbar"` and similar composite roles only when the arrow-key behavior is implemented.

| Pattern | Keys and state to verify |
| --- | --- |
| Tabs | Arrow keys move between tabs; the panel belongs to its tab |
| Menu, listbox | Arrow keys move, Enter or Space chooses, Escape closes, focus returns |
| Dialog | Focus enters, stays inside and returns; the page behind is inert; there is a visible close button |
| Combobox | Name, expanded state, active option and "no results" are announced |
| Accordion, disclosure | The trigger is a button with an expanded state |

## Forms

- Order fields the way people can answer them and group them by decision. Keep a visible label on every field; a placeholder is only an example.
- Mark required or optional fields in words. Use the right input type, `autocomplete`, unit and format.
- Do not report an error before the user has had a chance to finish the field. Put the error next to the field and link it with `aria-describedby` and `aria-invalid`. Add a summary on top for long forms.
- Keep everything the user typed after any failure. Tell apart a validation problem, a server rejection, a timeout and a success.
- Block a second submit while the first is pending. Say whether edits save at once or need a save action, and show unsaved changes.
- In a multi-step form, keep earlier answers, allow going back, and review before an irreversible step.

## Feedback

- Say what changed, what failed and what to do next, close to where it happened. Use a page-level message only for a page-level failure.
- A toast suits a short, minor confirmation. Errors, undo and anything the user must act on stay until dismissed, or also appear in a place that stays.
- Announce results that appear without moving focus through a live region. Keep that region outside content marked `aria-busy`.
- Show success only after the operation has succeeded.
- Do not signal state with color, hover, icon or motion alone; add text or shape.

## Data states

| State | Meaning | Show |
| --- | --- | --- |
| Loading | No answer yet | Page context, and a placeholder only where the final shape is known |
| Empty | Success, nothing there | Why, and the next useful step |
| No match | Filters hide everything | Active filters and a way to clear them |
| Zero | A real zero | `0`, never a dash |
| Unavailable or restricted | No value or no access | Say which one |
| Partial | Some values missing | The good values, with the gaps marked |
| Stale | Older than expected | Its age, when that changes the decision |
| Failed | The request failed | What failed, a retry when it can help, and the last good data |

## Verify

Walk the changed flow with Tab, Shift+Tab, Enter, Space, Escape and the arrow keys. Repeat it by touch, at 200% zoom, with reduced motion, and with one failing request. When the project has an axe-based check or Playwright, scan the changed screen in each important state, such as an open dialog or a form with errors. A clean scan does not prove the task can be done; the keyboard walk does.
