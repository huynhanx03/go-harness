# Design direction

Use this guide only for a new visual identity or a redesign that changes the overall look. For work inside an existing product, use its current system.

An internal tool rarely needs one. Start from the installed component theme in its shipped light and dark modes, spend the effort on structure and data, and change a token only for a reason you can state.

## Collect what decides the look

- The audience, how familiar they are, and where they use the product.
- The task, and whether people scan, compare, read, browse or commit.
- The real material: interface, data, photos, people, objects, writing.
- Brand files, fonts, colors, supported languages, accessibility needs and the stack.

A reference or brand rule from the user wins over every suggestion here. From a reference, take the property that helps (hierarchy, density, type contrast, navigation), not its assets, copy or section order.

## Compare before styling

Sketch two or three compositions that differ in structure, main material or reading path. Another accent color is not another direction. Judge them by the same questions:

- Is the main task obvious at the right moment?
- Does the strongest real material get enough room?
- Does it work with the installed components, at narrow widths and in every language?
- What would people recognize as this product?

Let the material lead:

| Product | What carries the look | Avoid |
| --- | --- | --- |
| Monitoring, logistics, finance | Real status and data, aligned columns, a quiet palette | Neon, gauges, invented telemetry |
| Developer tools | Commands, code, results in sequence; the shipped interface theme | Fake terminals, monospace everywhere, dark by default |
| Administration, billing, settings | Clear labels, groups, explicit save state | Illustrations, card around every field |
| Reports, documentation, research | Typography, reading width, captions, diagrams | Boxes around paragraphs, faint body text |
| Physical goods, portfolio, craft | Large accurate images of the real work | Filters that change color, identical thumbnails |
| Health, education, local services | Real people and places, practical details | Stock portraits, hidden price or terms |
| Campaign, event, launch | One strong statement in type or image | The same intensity on working screens |

## Write the direction down

Record it in a few lines before coding, so every screen can follow it:

```markdown
Audience and main task:
Character, and the product fact it comes from:
Main material and focal point:
Structure and density:
Type roles:
Color and surface roles, light and dark:
Motion:
Must not change:
```

Turn the roles into tokens as described in [Visual system](visual-system.md#tokens), then apply them to two different screens before building the rest. A direction that works only on the first screen is not finished.

## Check the result

Hide the logo and the name. If the screen would fit an unrelated product after changing the accent color, bring one real thing forward: its data, its objects, its vocabulary or its main interaction. Do not invent metrics or add effects to pass this check.

Then look at the longest text, every supported language and theme, reduced motion, and the narrowest width.
