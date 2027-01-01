---
name: frontend-ui-ux
description: Designs, builds and reviews web interfaces, covering page structure, visual style, components, forms, accessibility, responsive layout and charts. Use when the user asks for a page, screen, dashboard, form or landing page, shares a screenshot or mockup, or says a UI looks plain, crowded, inconsistent, broken on mobile or hard to use. For React state, data loading, bundle size and speed, use react-engineering.
---

# Frontend UI/UX

Build interfaces that are clear, light, accessible and specific to the product. Reuse what the project has, use real content, and check the result in a browser. Repository instructions win over every default here.

## 1. Decide the kind of work

| Situation | What to do |
| --- | --- |
| **Existing product**: refine, fix or redesign | Keep its tokens, components, navigation, wording and behavior. Change only what the request or evidence supports. |
| **New screen in an existing product** | Keep the same language. Choose the structure for this screen's own task. |
| **New product or page** | The brief is the page list; without one, build only the pages the requested journey needs. Start from the starter's component theme. Take structure and character from the real content. |
| **Review only** | Edit nothing. Report findings by impact. |

Then name the audience, their main task, the decision the screen supports, what success looks like, and the failure that matters most. Keep facts apart from assumptions.

Read the repository instructions, the installed components and tokens, one or two neighboring screens, the data and permissions behind the screen, and its themes and languages. For a visual change, capture the current screen first.

If an important choice is open and nobody can answer, follow the nearest existing screen, state the assumption and continue. Never fill a gap with invented features, numbers, prices, quotes, customers or logos.

## 2. Read only what the task needs

| Task | Read |
| --- | --- |
| Choose or restructure a product screen, navigation or flow | [Page architecture](references/page-architecture.md) |
| Type, color, tokens, spacing, surfaces, icons, motion | [Visual system](references/visual-system.md) |
| Controls, forms, feedback, data states, keyboard, accessibility | [Interaction and accessibility](references/interaction-accessibility.md) |
| Metrics, charts, dense tables | [Data visualization](references/data-visualization.md) |
| Small screens, touch, long translations, right-to-left | [Responsive design](references/responsive-design.md) |
| Interface text, screenshots, photos, diagrams | [Content and imagery](references/content-and-imagery.md) |
| A new visual identity or broad redesign | [Design direction](references/design-direction.md) |
| Marketing, landing, pricing, booking or portfolio pages only | [Public pages](references/public-pages.md) |
| Checking a finished screen, or a review | [Screen review](references/screen-review.md) |
| Component choice, reuse order, component APIs | [react-engineering: component composition](../react-engineering/references/component-composition.md) |
| Data loading, bundle, speed | [react-engineering](../react-engineering/SKILL.md) |

## 3. Reuse before building

Stop at the first match: a component in the repository, a variant or component of the installed library, the library's registry, native HTML with existing tokens, then a custom component. Do not add a second component library, icon set or font for one screen.

When the same markup and classes appear a second time, extract a component. A one-off layout stays in its page.

## 4. Keep every screen honest and light

- Give the strongest visual weight to the state, evidence or action the user came for. Each card, chart, icon and animation needs a job; remove it otherwise.
- Keep unknown, unavailable, empty, partial, stale and failed data visibly different from zero or healthy. Take thresholds and permissions from the product, never from the look of a value.
- Use semantic tokens and existing variants instead of new raw colors, sizes or one-off overrides.
- Use no new font, image set, chart library or animation library unless the task needs it. When you add one, compare the production bundle before and after.
- Meet these limits: text contrast 4.5:1 (3:1 for large text, control boundaries and focus rings), pointer targets of at least 24 by 24 CSS pixels, no page-level horizontal scroll at 320 CSS pixels, every action reachable by keyboard. Loading speed limits are in the [performance playbook](../react-engineering/references/performance-playbook.md#limits-to-meet).

## 5. Build, look, finish

1. Build the main journey with real or clearly labeled content.
2. Add the loading, empty, error, partial and permission states the data can actually produce.
3. Open the screen at a narrow width, at the width where the layout changes, and at desktop width. Include other themes and languages the change touches. With Playwright installed, use the [capture script](references/screen-review.md#capture-script).
4. Walk the main task with the keyboard only.
5. Fix the worst reproducible problem, look again, and stop when no blocker or high-impact problem remains.
6. Run the project's format, type, test and build checks. Name every check you could not run. Reading the source is not visual verification.

For a broad redesign, a change to the shared shell or design system, or when the user asks for an expert review, also use the [expert review gate](references/expert-review-gate.md).
