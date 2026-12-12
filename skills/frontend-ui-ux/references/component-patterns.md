# Component patterns

Use this guide when building reusable UI, extending shadcn/ui, composing complex controls, or deciding whether a pattern belongs in a shared component.

## Inspect before composing

1. Find the project's installed shadcn components, primitive library, theme variables, aliases, form and table packages, and existing feature-level patterns.
2. Read the local implementation and its variants. shadcn components are project-owned source; upstream examples may not match the installed version.
3. Prefer the existing primitive when it already provides the required keyboard, focus, portal, and state behavior. Add a dependency only when the interaction cannot be implemented safely with the current stack.
4. Keep the user's requested visual and product behavior. A component library supplies interaction foundations, not a finished art direction.

## Choose a pattern by behavior

| Need                           | Pattern                                | Design checks                                                                               |
| ------------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| Navigate                       | Link or route link                     | Destination is clear; browser history and open-in-new-tab work                              |
| Perform an operation           | Button                                 | Label names the action; pending, disabled, and result states are clear                      |
| Change a known value           | Native control or matching primitive   | Current value, allowed options, and selection are announced                                 |
| Move among peer views          | Tabs                                   | Use only for peer content; maintain expected keyboard behavior and deep-linking when useful |
| Reveal secondary actions       | Menu or disclosure                     | Trigger communicates expanded state; items are reachable and escape closes it               |
| Choose from many options       | Searchable combobox or command pattern | Search, no-match, selected value, and keyboard navigation work                              |
| Inspect one important decision | Dialog or alert dialog                 | Use only when interruption or confirmation is warranted; focus is contained and restored    |
| Show supplemental details      | Tooltip or popover                     | Essential information remains available without hover                                       |
| Compare many records           | Table or data table                    | See [Data visualization](data-visualization.md) for column and small-screen choices         |

Use semantic HTML first. Do not make a `div` or an entire card interactive when a link, button, or smaller action target expresses the behavior more clearly.

## Compose components around a stable concept

- Extract a shared component when multiple callers need the same behavior, meaning, and stable presentation contract. Similar markup alone is not enough.
- Keep feature-specific content and domain decisions in the feature layer. Shared primitives should not know product permissions, billing rules, status thresholds, or data fetching.
- Use composition for parts that form a real unit, such as a labeled field with help and error, a menu trigger with menu items, or a metric with value and freshness.
- Prefer a small set of named variants when the same concept has repeatable visual or behavioral differences. Avoid boolean combinations that produce unclear or invalid states.
- When callers need substantially different structure, provide composable children or explicit subcomponents instead of accumulating conditionals in one universal component.
- Keep one-off layout in the page or feature. Do not create a general component to save a few lines or to hide a single local decision.
- Pass only data a component needs. Keep transient interaction state near its owner unless multiple parts coordinate around it.

## Define the state contract

For each reusable interactive component, identify the states it can actually reach and its observable behavior:

| Concern      | Questions                                                                              |
| ------------ | -------------------------------------------------------------------------------------- |
| Value        | Is the component controlled, uncontrolled, or read-only? Who owns the source of truth? |
| Availability | What does disabled mean, and can the user understand why?                              |
| Pending      | What is blocked, can duplicate actions occur, and is user input retained?              |
| Selection    | How is the selected or expanded value communicated beyond color?                       |
| Validation   | Where does the error appear, and how is it associated with the control?                |
| Completion   | What proves the real operation succeeded or failed?                                    |
| Keyboard     | Which keys move, open, commit, dismiss, or restore focus?                              |

Do not add states with no valid path in the product contract. Do not let styling imply success, access, or completion before the underlying action confirms it.

## Keep component APIs legible

- Give props names that describe user-facing intent or stable data, not implementation mechanics.
- Represent mutually exclusive modes as a discriminated union or separate component when that prevents impossible combinations.
- Keep layout props bounded to real composition needs. Prefer page-level layout primitives over many `size`, `align`, `spacing`, and `position` knobs on every component.
- Use slots or `asChild` only when the project primitive supports it and the resulting element preserves native semantics and event handling.
- Keep visual variants expressed through semantic tokens and the project's variant utility. Avoid one-off hex values and repeated class overrides across callers.
- Use typed icon slots or the existing icon convention. Decorative icons are hidden from assistive technology; icon-only actions receive a localized, action-specific name.

## Common composition decisions

- A card is useful when its content forms a meaningful group or unit of navigation. Use a row, section, or open layout when a bordered surface adds no relationship.
- A badge should describe a real status, category, or count. Do not use status color for decoration or repeat the same state in several badges.
- A dialog should protect a consequential choice or focus a contained task. Use inline feedback for routine outcomes that do not need interruption.
- A tooltip can clarify a short label or unfamiliar icon, but must not carry a field requirement, error, permission, or critical value by itself.
- Skeletons should reflect a known content shape and preserve layout. Use a spinner for indeterminate work that has no stable shape; do not animate a whole page when only one panel refreshes.
- A repeated row or card should be consistent in alignment and action placement. If items need comparison, provide a stable shared column or label structure.

## Validate reuse

Before shipping a shared component, inspect at least two real uses if they exist. Confirm that the abstraction supports their content, density, responsive layout, states, theme, and accessibility without caller-specific CSS patches. If only one real use exists, keep the component local until a second use demonstrates a stable API.
