# Product Interface Craft

Use this guide when a dashboard, table, settings screen, or other in-product UI feels generic, flat, crowded, or hard to prioritize. Pair it with [Page architecture](page-architecture.md) when the screen structure or task path is changing, and with [Visual system](visual-system.md) when tokens or component styling are changing.

## Design around the user's first question

Write one sentence that names the user's situation, first question, and next useful action. For an operations overview, the sequence is often: scan current health, find the affected workload or service, investigate, then confirm recovery. A setup screen, record list, and analytics page have different sequences.

Inventory the visible content by its job:

| Content role | Place it where it helps |
| --- | --- |
| State that changes the user's decision | First and visually distinct |
| Evidence needed to investigate or act | Beside that state or action |
| Comparable workload or record data | In a shared, aligned group |
| Context such as version, scope, or time range | Near the data it qualifies |
| Secondary inventory or configuration detail | Lower in the reading path or behind deliberate disclosure |

Order sections by user consequence and frequency. Do not let an API response shape, database table, or equal-sized card grid determine the reading order.

## Establish a visual anchor

Give one element the strongest visual weight because it answers the screen's main question. That anchor might be the selected record, a real health state, a meaningful trend, a primary action, or the content being edited. Use a second tier for the evidence or options that explain it. Keep navigation, secondary metadata, and low-frequency actions quieter.

Use scale, position, contrast, grouping, and whitespace together. Do not make every card equally loud or rely on accent color alone. A status badge can be prominent when status is the user's first concern; a large number needs a comparison, unit, period, or clear metric name when the number is otherwise ambiguous.

## Compose with a small surface hierarchy

Give each surface a role and use the lightest one that explains the relationship:

1. **Canvas:** the page background and navigation frame.
2. **Open section:** related content grouped by heading, alignment, and spacing.
3. **Divider or muted well:** a comparison group, sub-panel, or change of content type.
4. **Raised or bordered surface:** a self-contained interactive unit, selected object, or panel that needs separation from its surroundings.
5. **Overlay:** a menu, popover, dialog, or toast with a real layering relationship.

Use a divider for peer values that need comparison. Use an open section when a border would only decorate the page. Give a related secondary panel a quiet surface rather than a nested card. Preserve the repository's radius, border, shadow, and color tokens.

Repeated cards are not a layout system by themselves. Combine cards, rows, open sections, tables, charts, and detail panels according to what the user compares or acts on. Vary content form and density to create rhythm: a compact summary can lead into a broader evidence panel, then a quieter inventory list.

## Match data form to the decision

- Use a metric strip when values share scope, time, and importance and users compare them at a glance.
- Use a table when stable columns help scan, compare, sort, or act on records.
- Use a chart when real values over a meaningful time or category comparison answer a question faster than text. Include units, baseline, and range as needed.
- Use a detail panel beside a list when users need to inspect one selected record without losing their place.
- Keep status, freshness, unit, and scope visible when they change the interpretation of a value.
- Reserve warning and critical colors for product-defined conditions. Ordinary nonzero counts stay neutral unless the product defines a threshold.
- Keep unknown, unavailable, loading, empty, restricted, and failed data visually distinct from a real zero or healthy state.

Do not add sparklines, progress rings, gauges, decorative diagrams, or invented trend values to fill open space. Leave whitespace when the content ends; use more explanation only when the user's next decision needs it.

## Give product screens a specific character

Distinctiveness comes from the product's subject and work: terminology, real data shape, interaction cadence, information density, and the materials users recognize. Choose a visual idea that affects grouping, scale, type, surface, or interaction across the screen. A changed accent color or a decorative icon does not establish an art direction.

Keep coherence without making every screen share the same composition. Reuse tokens, accessible controls, and patterns that teach the same behavior. Choose each page's hierarchy from its task and evidence. A metric card or summary strip earns its place only when it helps a real decision; do not repeat one before unrelated tables as decoration. If a shared component makes different tasks look interchangeable, narrow its use or vary the composition around it.

When distinctiveness is part of the brief, run a product-swap check on the rendered screen: hide the logo and product name, then ask whether its real data, relationships, or interactions still make the screen belong to this product. If only the labels or accent color would change for an unrelated product, bring one genuine product detail into the hierarchy. Do not invent metrics, diagrams, or decorative effects to pass this check.

Use the installed design system as a foundation:

- Inspect existing shadcn source, Radix behavior, CSS variables, Tailwind version, font files, and nearby routes.
- Extend semantic tokens and named variants where a shared visual role exists. Keep a one-off composition local.
- Preserve accessible primitives and native semantics. Style the component without replacing keyboard, focus, selection, or validation behavior.
- Use the product accent for primary action, selection, or focus. Keep success, warning, and danger in their semantic roles.
- Use tabular numerals for values users compare, and keep units and locale formatting attached to the number.
- Design dark mode as a related system of surfaces and semantic colors, not a mechanical inversion.

For React state ownership and reusable API architecture, use [react-engineering](../../react-engineering/SKILL.md) when it is installed. Keep visual hierarchy and component behavior in their respective guides.

## Screen patterns by user job

| Screen | Visual priority | Composition cue |
| --- | --- | --- |
| Operations overview | Overall health and the next investigation path | Group status with the evidence that explains it; put workload signals next and low-priority inventory later. |
| Analytics | The question, comparison baseline, and time scope | Pair the key metric with its reference period and a chart or table that answers the same question. |
| Record browse | Find and compare the right record | Put search and filters near a stable table or list; keep status and row actions aligned. |
| Record detail | Identity, current state, and primary action | Anchor the page with the entity and its status; group evidence and secondary details beneath it. |
| Form or settings | Complete a change and understand its effect | Group fields by the user's decision order; keep validation and save feedback close to the affected fields. |

These are starting points. Keep only the parts the actual product task needs.

## Worked example: an operations overview

The operator first needs to know whether the cluster needs attention and where to look. Give cluster health the first position, with the node breakdown in the same visual group so an alert is explainable. Keep message backlog and delivery work in the next group. Place connections, channels, exchanges, queues, and consumers in a quieter inventory row after the health and workload signals.

Use actual query status to label unknown values. A successful empty node list may show zero; a disabled or failed node query should show unavailable and preserve other successful sections. Keep message counts neutral unless an alert threshold is part of the product contract. A chart needs history; a rabbit illustration, watermark, or signal pattern needs a real purpose. On a phone, keep the health summary first and stack its supporting values before workload and inventory.

## Review the rendered hierarchy

Use the same route, role, fixture, theme, locale, and viewport before and after a change. At each affected width, check:

- Can someone answer the screen's first question without reading every card?
- Does the strongest visual point to the highest-value state or action?
- Are status and its evidence close enough to investigate together?
- Are values aligned where comparison matters and grouped where they share meaning?
- Do borders, fills, and shadows communicate distinct roles rather than repeat one card pattern?
- Is the empty area intentional, and does each visible item help a task?
- Do loading, error, empty, partial, unavailable, and permission states keep the same hierarchy?

Fix one reproducible, high-impact issue at a time and recapture the same state. Use [Screen review](screen-review.md) for the full visual and interaction pass.
