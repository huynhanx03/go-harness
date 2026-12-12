# Visual system

Use this guide when choosing, extending, or reviewing typography, color, layout, surfaces, imagery, iconography, charts, or motion.

## Build a hierarchy before decorating

- Establish the primary focal element, the secondary reading path, and the low-priority chrome.
- Use size, weight, contrast, position, spacing, and grouping as a coordinated system. Do not use color or bold weight as the only hierarchy cue.
- Keep adjacent items aligned when users compare them. Let related groups share a baseline or edge; separate unrelated groups with space or a meaningful divider.
- Give each surface a job: page canvas, grouped content, elevated overlay, selected item, or interactive control. A shared background and radius across every region removes hierarchy.
- Use whitespace to reveal relationships and pace. Large empty areas should make a deliberate composition; tight layouts should still preserve scan order.

## Typography

- Inspect loaded fonts and existing type tokens first. Keep a brand typeface when it is part of the product's identity.
- Define roles for display, page and section headings, body, controls, metadata, numeric data, and code. Use a consistent scale and limit concurrent type families and weights.
- Choose type for the product's character and reading task. A display face can add voice to a public page; operational controls benefit from stable, familiar forms.
- Set line length and line height for the content. Long-form copy needs comfortable measures and breathing room; table cells need compact, repeatable baselines.
- Use `tabular-nums` when users compare values in a column or metric row. Preserve units, signs, and locale formatting.
- Check headings and labels at narrow widths. Wrap at meaningful phrase boundaries; do not solve every line break with fixed widths or forced breaks.
- Choose typefaces for the script, reading task, and product character. Confirm that loaded font files contain the glyphs and weights needed by every supported locale.
- Use a deliberate type scale with distinguishable roles. Avoid creating new sizes for one isolated heading when an existing role can adapt through a fluid or responsive token.
- Give display text enough line height and width to avoid collisions, widows, clipped ascenders, or a lone short word on its own line. Check real content, not only placeholder copy.
- Keep long-form measures comfortable and set UI labels and dense records so adjacent values remain easy to compare. Use weight, size, spacing, and alignment together rather than making every label uppercase or bold.

## Color and contrast

- Start from the existing brand palette and semantic tokens. Use semantic roles for text, surfaces, borders, actions, focus, selection, and status.
- Choose an accent that distinguishes primary action or focus without overwhelming all content. Use secondary accents only when the product system or data needs them.
- Treat success, warning, error, and neutral states consistently across the product. Pair color with status text, shape, or an accessible label; never rely on color alone.
- Check contrast for text, borders that convey structure, disabled states, controls, and focus indicators. Muted text still needs to be readable.
- Design dark theme tokens intentionally. Adjust foreground, surface depth, border, and status colors for dark backgrounds; do not invert every light value mechanically.
- Check the entire screen in each affected theme. A token that looks clear alone may disappear next to a neighboring surface.
- Keep brand color, interactive emphasis, and semantic status distinct. A product accent is not automatically the correct warning or success color.
- Do not use pale or translucent text for secondary information unless it remains readable against every surface where it appears. Check focus rings and component boundaries against adjacent colors too.
- If the app follows system theme or allows a user preference, verify the actual theme switch and persistence behavior rather than adding only a CSS dark variant.

## Token architecture

Use the token system the project already owns. When creating or extending one, keep the levels understandable:

1. **Primitive values** name raw palette, spacing, type, radius, elevation, and motion values.
2. **Semantic tokens** name their purpose in the interface, such as canvas, surface, text, border, action, focus, selection, success, warning, and danger.
3. **Component tokens** are optional. Add them when repeated component instances need a stable role or theming boundary that semantic tokens alone cannot express.

- Keep component styles bound to semantic tokens so theme changes propagate through the system.
- Do not use raw palette names such as `blue-500` as the meaning of an application control. Do not introduce a token for a one-off value without a reuse or semantic reason.
- Check inheritance, dark values, hover and focus states, disabled states, and contrast when changing a shared token. One token may affect many routes.
- Prefer the repository's token format, whether CSS custom properties, Tailwind theme variables, or another established mechanism. Avoid maintaining competing sources of truth.

## Spacing, shape, and depth

- Reuse the project's spacing scale and layout containers. Use a consistent grid and align repeated page edges.
- Let content set layout constraints: readable text width, minimum control width, table density, card grouping, and navigation fit.
- Keep radius and shadow families small. Use a larger radius or stronger elevation only when it communicates a distinct role or layer.
- Prefer a divider or open spacing when a full bordered card adds no information. Keep interactive elevation and hover states consistent.
- Avoid arbitrary pixel offsets that patch one screenshot while breaking another viewport.
- Use spacing to show relationships: items within a group sit closer than separate groups; repeated rows share alignment and rhythm.
- Use a surface only when it communicates grouping, selection, interaction, or elevation. Repeated cards for every block flatten hierarchy; a simple divider or open space may be clearer.
- Treat shadows and borders as structural signals. Avoid layering both heavily or nesting bordered cards without a real grouping relationship.
- Check container width, grid columns, and minimum content width with long text and real data. Prevent a decorative width choice from making the primary content cramped.

## Components and shadcn

- Inspect the local shadcn component and its current variants before using it. shadcn components are local source code; adapt the existing implementation instead of reinstalling a duplicate.
- Keep Radix keyboard, focus, and state behavior when customizing primitives. Prefer native controls when they satisfy the interaction.
- Express visual variants through semantic tokens and named component variants. Avoid styling each instance with unrelated values.
- Use compound or composed components when the parts have a real relationship and shared state. Keep simple one-off UI local; avoid large generic component APIs.
- Make component states explicit: default, hover, focus-visible, pressed, selected, disabled, loading, invalid, and success as applicable.
- Use consistent icon sources and stroke or fill weight. Label icon-only actions accessibly; avoid icons that merely repeat nearby text.
- Follow the project's installed shadcn version and token convention. Avoid mixing API or class examples from an uninstalled version.
- Check the installed Tailwind version before using configuration, `@theme`, arbitrary values, container variants, or shadcn class patterns. Keep the existing token source authoritative.
- Use complete known class names for Tailwind variants. Do not build utility names dynamically from arbitrary data; map supported variants to explicit classes or use the project's CSS pattern.
- Maintain a limited set of visual weights for primary, secondary, subtle, and destructive actions. Use the strongest treatment sparingly so it keeps meaning.

## Images, product UI, and diagrams

- Choose an image for its role: demonstrate the product, establish a place, show a result, explain a relationship, or provide necessary context.
- Preserve source quality and attribution. Use the crop and aspect ratio that favor the subject. Do not stretch images or rely on blank placeholder rectangles in a finished screen.
- A product mock should show a recognizable task with plausible, internally consistent data. Do not fabricate customer results or operational numbers.
- Keep diagrams sparse enough to trace. Label nodes and units, show direction only when it exists, and provide a text equivalent for important meaning.
- Maintain an icon family and a clear size scale. Use a known icon set already installed where it fits; avoid mixing emoji, custom line icons, and filled icons without a reason.

## Data visualization

Read [Data visualization](data-visualization.md) when choosing a chart, metric hierarchy, dashboard composition, or table behavior. Choose the representation from the user's question and make data definitions, ranges, and unavailable states clear.

## Motion and polish

- Animate only when motion clarifies a state change, spatial relationship, progress, or user action.
- Use short, restrained transitions for menus, dialogs, selected items, and feedback. Avoid making every card float or every section animate on entry.
- Preserve the final state when animation is disabled. Respect reduced-motion preferences and avoid blocking interaction during transitions.
- Use a coherent easing and duration family. Reserve more expressive motion for an intentional brand moment, not routine navigation.
- Prefer animation that explains where content moved, what changed, or what is waiting. A transition with no useful explanation adds delay without improving comprehension.
- Keep motion interruptible where possible. Do not delay keyboard focus, confirmation, navigation, or access to a newly available control for visual effect.

For a new animation system, route transition, scroll-linked effect, or canvas treatment, read [Motion and visual effects](motion-and-effects.md).

## Check for generic visual output

Treat patterns such as identical cards, gradient backdrops, glow borders, eyebrow labels, huge decorative metrics, excessive rounded pills, all-caps metadata, and repeated fade-ins as choices to justify. They can fit a brief; they should not appear by default. Replace them with structure, material, and interaction specific to the product.

## Compose the visual language

The screen should read as one system even when it contains varied content. Keep a coherent relationship between typography, spacing, color, imagery, icon weight, surfaces, and motion. Introduce contrast where it helps the user distinguish a task, state, or product moment; keep secondary chrome quiet enough that content can lead.

For a new system, choose a small, balanced set of values that covers real needs, then apply it across more than one component before adding another. For an existing system, fix inconsistencies at their source when safe, rather than patching one page with isolated overrides.
