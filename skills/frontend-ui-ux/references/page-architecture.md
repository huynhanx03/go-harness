# Page architecture

Use this guide when creating a page, reshaping information architecture, or changing the primary task path. Choose a pattern from the user's job and the data's relationships, then adapt it to the product.

## Start from the user's journey

Map the shortest useful flow:

1. **Arrive:** where the user enters and what context they carry.
2. **Understand:** the state, content, or options needed for a decision.
3. **Act:** the primary operation and any required confirmation.
4. **Recover:** what happens when data is missing, the action fails, or access is limited.
5. **Continue or exit:** where success leads, how to return, or how to investigate further.

Keep a screen focused on one primary job. Secondary jobs may share the page when they are related and do not compete with the main action. Put essential context next to the action that uses it.

## Select a screen structure

| Archetype                   | User's job                                 | Useful structure                                                                            | Common failure                                                   |
| --------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Marketing or landing        | Understand value and decide whether to act | Clear proposition, product evidence, focused proof, one primary action, relevant details    | Generic hero, invented proof, repeated feature-card rows         |
| Product or service page     | Assess a specific offer                    | Product or service material, differentiating details, price or terms, action                | Hiding the offer below decorative storytelling                   |
| Operations dashboard        | Spot risk and choose where to investigate  | Current status, high-signal workload, recent trend when meaningful, direct drill-down       | Dashboard-as-card-wall with no next action                       |
| Analytics page              | Answer a question about performance        | Comparison context, time range, metric definition, visualization, underlying records        | Chart without units, baseline, or meaningful comparison          |
| Browse or table             | Find, compare, filter, or act on records   | Search and filters near results, stable columns, visible status, row actions                | Overloading columns, hidden controls, no empty or filtered state |
| Detail page                 | Understand one entity and act on it        | Identity and current status, primary action, summary, evidence, secondary sections          | Making the user assemble context from raw fields                 |
| Create or edit form         | Provide valid information and save it      | Task-ordered fields, clear requiredness, helpful defaults, inline errors, save feedback     | Long undifferentiated form, validation only after losing work    |
| Multi-step flow             | Complete a task with dependent decisions   | Named steps, progress, retained values, review, back and recovery paths                     | Steps that do not correspond to real decisions                   |
| Settings                    | Change a preference or configuration       | Group by user goal, show current value, indicate save behavior, isolate destructive actions | Ambiguous toggles or hidden save state                           |
| Search or command interface | Find an item or invoke an action quickly   | Search field, meaningful suggestions, keyboard navigation, clear no-result state            | Suggestions that cannot be distinguished or reached by keyboard  |
| Onboarding                  | Reach first useful result                  | Minimal setup, progress, skip or defer where valid, contextual explanation                  | Asking every possible preference up front                        |
| Commerce or booking         | Choose and commit to an offer or time      | Product/place evidence, options, availability, terms, total cost, action                    | Hiding fees, availability, or selected options until late        |
| Editorial or documentation  | Read, learn, or reference content          | Title, metadata, reading hierarchy, contents when useful, related material                  | Overdesigned typography that reduces reading comfort             |

If two archetypes fit, select the one that matches the most important user decision. Do not combine full templates by default.

## Order information by decision value

- Lead with the answer or state needed first. Put context before a number when the number is otherwise ambiguous.
- Give each section one purpose. Avoid repeating the same fact in a hero, card, chart, and callout unless the repetition improves a critical task.
- Group related information by the user's mental model, not by backend resource or response shape.
- Put actions beside the content they affect. Keep one primary action visually dominant; give secondary and destructive actions distinct weight.
- Keep navigation names stable across screens. Use tabs for peer views inside one task; use links or navigation for a change of destination.
- Use progressive disclosure for optional detail, advanced configuration, or raw data. Keep information needed for the current decision visible.

## Compose common operational screens

### Overview and dashboard

- Start from the operator's first question: “Is anything wrong?”, “What changed?”, or “Where should I go next?”
- Separate identity and overall health from workload volume, trend, and node/service health when they answer different questions.
- Keep the number of top-level metrics small. Group related totals; give risk, freshness, and meaningful changes their own visual channel.
- Treat thresholds as product logic. Do not infer that every nonzero value is bad. If no threshold exists, show the value and describe its meaning neutrally.
- Make a metric actionable only when there is a useful destination or filter behind it.

### Tables and record lists

- Choose columns around comparison decisions. Order them from identity, status, and primary differentiators to supporting values.
- Put search, filter, sort, pagination, and bulk actions near the data they control. Preserve applied filters and sorting in the URL when the app convention supports deep links.
- Give status a label and meaning. Use consistent alignment and `tabular-nums` for comparable values.
- Keep row actions discoverable without making every row a button. Ensure keyboard users can reach each action and know which record it affects.
- Show whether the user is seeing no data, no matches, or a restricted result. Keep counts and pagination consistent with the filtered data.

### Detail and configuration screens

- Put entity identity, state, and primary action at the top. Follow with the information used to explain or change that state.
- Use tabs only when views are peers and users need to switch among them. Use sections or disclosure for progressive detail within one view.
- Label values in the user's language. Format dates, units, identifiers, and long values deliberately.
- Keep destructive actions away from routine actions and provide a confirmation or undo appropriate to their consequences.

## Compose public-facing pages

Use [Public-page design](public-page-design.md) to select sections from the visitor's questions, available proof, and intended action.

## Match visual density to context

- High-frequency operator tasks benefit from consistent alignment, compact but readable rows, stable status placement, and low-friction navigation.
- First-use and public-facing tasks need stronger explanation and contextual evidence, with enough spacing to build confidence.
- Dense screens can still feel calm when grouping, alignment, and type are consistent. Generous whitespace is useful when it separates different ideas; empty space around incomplete content is not a substitute for hierarchy.
- Do not add charts, steps, totals, testimonials, or badges because a layout appears sparse. Add a visual only when real content supports it and it helps the task.

## Design the path around the page

For any new screen or substantial reshaping, trace the journey through the interface rather than stopping at the page boundary:

- **Entry:** What brought the user here? Preserve a useful search, filter, selected record, origin, or campaign context.
- **Orientation:** Make the current object, scope, status, and permission visible before presenting a consequential action.
- **Decision:** Place the relevant evidence beside the choice. Distinguish required information from optional detail.
- **Action:** Keep the primary operation explicit and provide an appropriate confirmation, optimistic state, or pending state.
- **Recovery:** Preserve input and context when a request fails, the user lacks permission, the data changes, or an item no longer exists.
- **Next step:** Show where the user landed, what changed, and how to continue or return.

The same content can need different architecture for different users. A first-time visitor may need explanation and proof; a returning operator may need a compact current state and a direct action. Choose for the intended audience and frequency.

## Keep navigation and page state coherent

- Group navigation by user destination or task, not by the application's internal service or database structure.
- Use tabs for sibling views within the same task context. Use route navigation for a new destination, resource, or major task.
- Provide a visible way back from a deep detail view. Preserve the list's useful selection, search, and scroll context when the product architecture allows it.
- Keep breadcrumbs for hierarchical orientation, not as a substitute for a usable parent route.
- Put state in the URL when it is useful to reload, share, bookmark, or traverse with browser history. Keep temporary interaction state out of the URL unless the product convention says otherwise.
- Do not hide a primary destination behind a menu just to reduce navigation chrome when users need it often.

## Map content before implementation

For a page with several sections or states, write a compact structure before styling:

| Order | User question or action | Evidence/content | Interaction | Failure or alternate state |
| ----- | ----------------------- | ---------------- | ----------- | -------------------------- |

Use the map to spot missing proof, repeated sections, unsupported interactions, and missing recovery paths. It is a working aid for substantial changes, not a required document for a small component refinement.
