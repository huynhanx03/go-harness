# Visual system

Use this guide when choosing or changing type, color, tokens, spacing, surfaces, icons or motion.

## Hierarchy first

- Decide what people should see first, second and last, then use size, weight, contrast, position and space together to say it. One signal alone, such as bold or color, is weak.
- Align what people compare. Keep items of one group close and separate groups with space.
- If two things compete for first place, make one quieter instead of making the other louder.

## Tokens

Use the token system the project already has. When you must extend it, keep two levels: raw values (palette, spacing, type, radius, duration) and semantic roles (background, surface, text, muted text, border, action, focus, selection, success, warning, danger). Add component tokens only when several instances need their own role.

- Components use semantic roles. `blue-500` in a component says nothing about its meaning and breaks theming.
- Add a role only when it will be used again. Fix a wrong shared token at its source, after checking which screens use it.
- Check hover, focus, selected and disabled states and every theme after a token change.
- Keep one source of truth. Do not mix a Tailwind theme, CSS variables and constants for the same value.

## Color

- Keep three things apart: the brand accent (main action, selection, focus), semantic status, and data colors. An accent is not a success color.
- Meet the [contrast limits](interaction-accessibility.md#limits-to-check) on every surface where the color appears. Muted text and placeholders are the usual failures.
- Dark mode is its own set of values: choose surfaces, text, borders and status colors for the dark background instead of inverting the light theme. Offer it because the product supports it, not because the product is technical.
- When users can pick a theme, test the switch, a reload and the system setting.

## Type

- Keep the project's font. For an internal tool without a brand font, the component library's default or a system stack is enough. The rules for loading a font are in the [performance playbook](../../react-engineering/references/performance-playbook.md#images-and-fonts).
- Define a few roles: page title, section title, body, label, metadata, number, code. Reuse a role before adding a size.
- Load as few families and weights as the roles need. Use a monospaced face for code and identifiers, not to look technical.
- Limit the line length of long text to what reads comfortably. Give tables compact, even rows.
- Use `tabular-nums` for numbers in columns or numbers that update in place.
- Let headings wrap naturally. Forced line breaks fail at the next width or language.

## Space, shape and depth

- Use the spacing scale. A one-off pixel offset that fixes one screenshot breaks another width.
- Keep one radius family and two or three elevation levels. More depth means "above the page", not "important".
- Do not combine border, shadow and background on the same box to say one thing. Which container to use is in [Page architecture](page-architecture.md#choose-the-container).

## Icons

Use the installed icon set, one size scale and one stroke weight. Add an icon when it is recognized faster than the word or helps scanning. Do not add one to repeat the text beside it, and do not use emoji as icons.

## Motion

Add motion only when it shows a state change, where something went, or that work is in progress. The screen must be complete and usable without it.

- Prefer a CSS transition. Add an animation library only when the task needs choreography CSS cannot do.
- Animate `transform` and `opacity`. Animating width, height, top or margin forces layout on each frame.
- Reuse the project's durations and easing. Keep feedback on frequent actions brief.
- Never make people wait for an animation before they can click, type, navigate or read a confirmation. It must survive a second click halfway through.
- Under `prefers-reduced-motion`, show the final state at once, including for smooth scrolling.
- Do not loop decoration. Do not fade in every section on scroll.
- For canvas or WebGL, pause off screen, limit the pixel ratio and provide a static fallback.

## Signs of a generic result

These are defaults that no product decision produced. Keep one only when you can name its job:

- a row of identical cards, each with an icon, a title and two lines
- gradient or glow backgrounds, glass panels, a colored edge on every card
- small uppercase labels above every heading, oversized numbers without context
- everything in pills, everything centered, the same fade-in everywhere
- purple or blue accents that come from no brand or token

Replace them with structure, real data and interactions from this product. Adding decoration does not make a screen specific.
