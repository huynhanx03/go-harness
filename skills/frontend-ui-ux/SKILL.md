---
name: frontend-ui-ux
description: Use when designing, implementing, refining, or reviewing a product web interface, including its information architecture, visual system, interactions, accessibility, responsive behavior, and frontend performance.
---

Design for the product's real users, content, and constraints. A polished interface is clear, trustworthy, responsive, accessible, and visually specific to the product.

## Start with evidence

1. Read repository instructions. Inspect the stack, UI primitives, tokens, routes, nearby screens, product behavior, data, permissions, localization, theme, and tests where they exist.
2. Choose the work mode from the request and repository evidence:
   - **Greenfield site or product:** The user asks for a new website/product, or the repository has no established interface. Treat the brief and supplied spec/plan as the source of page and route scope; do not create a parallel inventory or add unrelated pages. If page scope is missing, use only the minimum structure needed for the explicitly requested journeys and state assumptions. Derive visual direction from the audience, real content, and primary tasks; inspect and follow the starter project's stack. Do not assume a legacy design system or invent product capabilities.
   - **Existing product:** The user asks to refine, refactor, or redesign an established interface. Inspect and capture the affected screens, preserve working product conventions and behavior, and change them only when the request or evidence supports it. Follow the scope already defined by the user or spec/plan; do not create a duplicate route inventory.
   - **New screen in an existing product:** Combine both modes: inherit the product's valid conventions while choosing the new screen's structure for its own task.
   - **Review-only:** Keep the work read-only.
3. Classify implementation scope as local refinement or broader redesign. Keep review-only work read-only.
4. Identify the audience, primary task, key decision, success state, and important failure or recovery paths. Separate observed facts from assumptions.
5. Capture the current interface when a baseline exists and visual changes are involved. Record the route, role, data state, theme, locale, and viewport so comparisons stay valid.

## Load only relevant guidance

| Work                                                                       | Read                                                                        |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| New product direction, brand, or major redesign                            | [Design direction](references/design-direction.md)                          |
| New visual identity needs concrete style directions                        | [Visual direction library](references/visual-direction-library.md)          |
| A product screen feels generic, card-heavy, or hard to prioritize          | [Product interface craft](references/product-interface-craft.md)            |
| New page, navigation, journey, or information architecture                 | [Page architecture](references/page-architecture.md)                        |
| Page composition or section order is open-ended                            | [Page and section recipe library](references/page-recipe-library.md)        |
| Marketing, landing, product, service, booking, or other public-facing page | [Public-page design](references/public-page-design.md)                      |
| UX writing, page content, product screenshots, or imagery                  | [Content and imagery](references/content-and-imagery.md)                    |
| Typography, color, tokens, surfaces, icons, or motion                      | [Visual system](references/visual-system.md)                                |
| Animation, transitions, scroll-linked motion, or visual effects            | [Motion and visual effects](references/motion-and-effects.md)               |
| shadcn/ui composition, reusable components, or component APIs              | [Component patterns](references/component-patterns.md)                      |
| Forms, controls, feedback, accessibility, or keyboard behavior             | [Interaction and accessibility](references/interaction-accessibility.md)    |
| Dashboards, metrics, tables, charts, or data density                       | [Data visualization](references/data-visualization.md)                      |
| Responsive layouts, touch, localization, or RTL                            | [Responsive design](references/responsive-performance.md)                   |
| React, Vite, Next.js boundaries, rendering, or frontend performance        | [React and Next.js implementation](references/react-next-implementation.md) |
| Any final visual or interaction review                                     | [Screen review](references/screen-review.md)                                |

Read more than one guide when the task crosses domains. Do not load unrelated references by default.

## Use the bundled design catalogs

For an open visual direction or the request to make a screen "best, beautiful, lightweight, and fast," inspect the product first, then search only the relevant catalogs. Treat results as options to evaluate against the real brand, content, user task, and performance budget. See [Asset catalogs and review tools](references/asset-catalogs.md) for search commands and limits.

- For a new product direction, compare a small set of style, palette, typography, UX, and stack results. For an existing product, preserve its tokens and search for targeted alternatives only when the current system leaves a real gap.
- Use theme recipes to explore material and composition, never as a complete design to paste in. Use photo results as licensed-source leads that still need attribution and image optimization.
- Keep effects static or low-cost by default. Diagram and effect results are metadata; implement project-native versions only when they improve comprehension and pass the product's performance checks.
- Before adding fonts, images, animation, charts, or dependencies, inspect the project's bundle budgets and chunking. Prefer existing local assets and verify weight-sensitive changes with a production build.
- Capture responsive browser evidence when visual changes are involved. Use the bundled review script when the project already has Playwright installed; when authentication or API mocks require a test fixture, use the project's Playwright harness directly. Treat diagnostics as leads to inspect, not automatic accessibility or performance verdicts.
- Run the bundled visual-style lint as an advisory critique. It cannot judge the rendered interface or replace product-specific review.

## Make product-specific choices

- In an existing product, preserve working brand, navigation, components, data meaning, and interaction conventions. Change them only when the request or evidence supports the change.
- For a new direction, derive composition, typography, color, imagery, and interaction from the product's audience and material. Avoid a generic template or a fixed style recipe.
- For an open-ended design, compare materially different page structures and consult the relevant recipe library before choosing a familiar template. Treat style and section recipes as conditional options, not mandatory defaults.
- Choose page structure from the user's journey and decision. Keep essential context beside the action that uses it.
- Never invent product capabilities, statistics, prices, testimonials, customer logos, or assets. Mark illustrative content clearly and replace it before delivery.
- Give visual weight to the most important task or evidence. Every card, chart, icon, animation, and decorative element needs a product or usability purpose.

## Implement within the project

- Reuse installed shadcn/Radix or other project primitives, semantic tokens, routing, form, data-fetching, and test conventions. Inspect local component APIs before adding or replacing them.
- Compose components around behavior and real reuse. Keep one-off presentation local; avoid oversized generic APIs and duplicate component libraries.
- In Vite, follow the existing router and feature boundaries. In Next.js App Router, preserve server rendering by default and keep interactive client state at the smallest useful boundary.
- Keep product rules, permissions, and data meaning in the existing application layers; presentation must not infer status from missing values or invent thresholds.

## Build, inspect, and finish

1. Implement the primary journey using representative, truthful content and the existing system.
2. Verify the changed behavior, relevant loading/empty/error/partial/permission states, keyboard path, and accessible names.
3. For a multi-screen request, follow the scope already defined by the user or their spec and plan. Use representative screens to validate the visual direction, not to replace work or review on the other in-scope screens.
4. Inspect the same route and data at affected desktop, narrow, and intermediate widths; include theme or locale variants when the change touches them. When Playwright is already installed, `scripts/capture-review.mjs` can capture screenshots and surface basic browser diagnostics into a temporary directory.
5. Compare the rendered result to the baseline. Fix the highest-impact reproducible issue, then recapture and repeat.
6. Run the repository's relevant formatting, type, behavior, accessibility, build, or browser checks. Report unavailable checks plainly.

For requests to make a UI feel distinctive, exceptional, or less generic, also apply the craft review. Do not stop at functional correctness if the rendered result still relies on an unmotivated default pattern.

For a broad multi-screen redesign, shared design-system or shell change, or an explicit request for expert approval, use the [Expert review gate](references/expert-review-gate.md) before completion. Small local UI fixes do not need scored expert reviews unless requested.

Stop when the intended task is complete, the user's existing scope is covered, affected states and supported layouts remain trustworthy, and the rendered screens express the chosen product direction without unresolved generic patterns. Do not claim visual verification from source inspection alone. For reviews, report findings by impact with location, evidence, user effect, and a practical correction; distinguish defects from optional direction.
