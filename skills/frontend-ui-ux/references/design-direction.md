# Design direction

Use this guide for a new page, new product identity, or redesign that changes the overall visual language. A local improvement inside a stable product can use its current system.

## Build a fact-based brief

Inspect the brief and project before asking questions. Use available routes, screenshots, source data, components, brand files, assets, typography, translations, and running product behavior.

Record the evidence that changes design choices:

- Product category, audience, familiarity, and use context.
- The user's task and the decision or action the page must support.
- Content, data, imagery, claims, and product UI that are supplied.
- Brand and accessibility requirements, existing visual patterns, and framework constraints.
- Missing facts or assets that must remain absent or use a clearly identified placeholder.

Ask only when a missing choice materially changes audience, behavior, identity, or scope. When the user wants implementation and the evidence supports a safe direction, state the assumption briefly and proceed.

## Produce a direction note

For a major new direction, decide these before coding:

```markdown
Audience and context:
Primary task:
Visual character and why it fits:
Focal element:
Page composition:
Typography roles:
Color and surface roles:
Image or product-material strategy:
Interaction and motion character:
Constraints to preserve:
```

Tie each choice to product evidence. “Modern, clean, bold” by itself is not a design direction. Describe what makes the screen recognizable, what information receives visual weight, and what stays quiet.

Review the choices against the request and product. Ask whether the same combination of palette, type, layout, imagery, and decoration would fit an unrelated product. If so, make at least one choice more specific to this product. Keep this as an internal quality check unless the user asks for design options or rationale.

## Use the right amount of exploration

- Follow a supplied brand, reference, and explicit aesthetic instruction. A user-provided reference wins over a preferred style recipe.
- For an existing product, explore improvements within its current visual grammar first. Do not reinterpret a recognizable system as a side effect of changing one page.
- Use AI-generated imagery only when it serves the requested art direction and the image tool is appropriate. Keep real screenshots, logos, data, and customer evidence authentic.
- Use temporary sample content only to test layout. Replace it before delivery or label it clearly as placeholder content.

## Compare directions before styling

For a greenfield page or an open-ended redesign, sketch a few materially different compositions before selecting colors or polishing components. A useful comparison changes the page's structure, visual material, or reading path; changing only the accent color is not a distinct direction.

Evaluate each option against the same evidence:

- Does it make the primary task obvious at the right moment?
- Does it give the product's strongest truthful material enough prominence?
- Does its hierarchy match how often users perform the task and how costly a mistake is?
- Does its visual character fit the audience, product, and brand constraints?
- Can it be built with the project's components and remain legible at supported widths?
- What recognizable detail would make this direction specific to this product?

Choose one direction and carry its idea through the whole page: type, color, composition, imagery, interaction, and section rhythm. A distinctive hero does not make the rest of a generic template distinctive. On a stable product, explore within the established visual grammar before proposing a wholesale change.

## Use references with intent

- Inspect the reference in context and identify the property that helps: information hierarchy, navigation model, type contrast, use of material, density, or motion.
- Translate that property into the target product's content and components. Do not transplant brand assets, copy, exact section sequence, or a complete visual treatment unless the user has permission and explicitly asks for it.
- Treat inspiration as a hypothesis. Check whether the pattern still supports the target user's task, data, accessibility needs, and responsive layout.
- When the brief includes a brand site or design file, inspect supplied assets and source files rather than relying on remembered brand colors, logo shapes, or typography.

## Design one visual grammar

Translate the chosen direction into roles rather than isolated values:

1. **Grid and alignment:** define the content width, edge alignment, columns, and relationships between blocks.
2. **Type roles:** page title, section title, body, metadata, control label, numeric value, and code or measurement when needed.
3. **Color roles:** background, raised surface, foreground, muted text, border, primary action, focus, selection, success, warning, and error.
4. **Shape and depth:** radius family, divider weight, elevation levels, and how each communicates grouping or layering.
5. **Visual material:** screenshots, product UI, diagrams, photography, illustration, icons, and where each belongs.
6. **Motion:** what changes, why motion helps, and what remains still.

Reuse existing tokens where they represent these roles. For a new product, define a small semantic palette and type scale before scattering values across components. Keep dark theme values as considered counterparts, not automatic color inversions.

## Protect content truth

- Place a real product image or application screen where it proves the product's value. Use enough size and contrast for it to be understood.
- Never pass stock or generated material off as a real location, customer, product, or employee.
- Do not create a chart from sample numbers and leave it in a finished interface. Use a real fixture, a neutral skeleton, or a labelled example.
- Give every headline, label, chart, icon, and image a user-facing purpose. Remove visual elements that only repeat nearby copy.
- Make the page's primary action clear and keep its name consistent through confirmation and error feedback.
