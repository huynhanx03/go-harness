# Page and section recipe library

Use this library when the page structure or section composition is open-ended. Treat each recipe as a starting hypothesis: keep the parts that serve the audience, evidence, and action; reshape or remove the rest. Do not assemble a page by stacking every recipe.

## Choose a page structure

Make these decisions in order:

1. Name the user's first question and the next useful action.
2. Identify the page family: operational product UI, analytical product UI, workflow, public product, service, editorial, or reference content.
3. Select one primary structure that matches that job. Borrow one secondary pattern only when the page has a real second job.
4. Select sections from actual visitor or operator questions. Give each section one job and one evidence source.
5. Vary layout when the information changes. Keep one page grid, type system, interaction language, and spacing rhythm.
6. Decide how the layout changes at narrow widths before implementing the desktop version.

An attractive composition that hides the product, weakens a task, or implies an unsupported claim is the wrong recipe.

## Product screen blueprints

### Operations overview

**Use when:** people need to see whether a system needs attention and where to investigate.

**Order:** global scope and freshness; overall state with the evidence that explains it; highest-consequence workload; recent changes or activity when useful; lower-frequency inventory and shortcuts.

**Composition:** one clear health anchor, a compact group of comparable workload values, then an open table or quiet inventory strip. Keep a status and its causes together. Use a chart only when history answers a real question.

**Visual character:** precise labels, tabular numerals, clear time and scope, restrained surface changes. Let product terms and real operational data provide character; do not add generic gauges, fake trends, decorative telemetry, or domain mascots.

**Narrow layout:** keep overall health and its explanation first. Reflow a metric group into aligned rows. Give dense tables a deliberate alternative, such as a labelled list or a labelled horizontal data viewport; do not hide important columns without another way to inspect them.

**Check:** partial failure, unknown state, no permission, empty inventory, stale data, and one real alert condition.

### Analytics and comparison

**Use when:** the user needs to compare performance across time, groups, or targets.

**Order:** question and scope; key result with baseline and units; chart that answers the same question; table or drill-down that supports the interpretation; controls for changing scope.

**Composition:** bind the metric, chart, and detail rows to the same time range and filters. Put units, comparison period, data freshness, and important exclusions near the value they qualify.

**Visual character:** use a chart type that matches the comparison, a restrained grid, an explicit baseline, and consistent number formatting. Give the plotted values more contrast than decorative axes.

**Narrow layout:** preserve labels and range context; allow an accessible alternate table or horizontal scroll for data that cannot be simplified without losing meaning.

**Check:** missing values, partial intervals, negative values when valid, long labels, and a range with no data. Never draw a trend from a single current value.

### Browse and select records

**Use when:** users need to find, compare, filter, or act on a collection.

**Order:** page title and creation action; search and relevant filters; result count and active filters; stable result rows; pagination or loading more; clear empty and no-match states.

**Composition:** keep filters close to results. Align values that users compare. Keep row identity, status, and the most useful action visible. Use a detail pane when users inspect several records without losing list position.

**Visual character:** prefer open rows and clear column rhythm over a grid of unrelated cards. Use badges only for states that change a decision. Keep secondary metadata lower contrast without making it unreadable.

**Narrow layout:** keep search and primary action reachable. Convert each row to a labelled record summary when comparison still works; otherwise preserve the table in a labelled viewport and keep critical actions reachable.

**Check:** filtered-empty versus truly empty, long identifiers, missing optional values, keyboard sorting, and filter persistence when navigating back.

### Record detail and investigation

**Use when:** users need to understand one entity, its state, evidence, and next action.

**Order:** breadcrumb or parent context; identity and current state; primary action; concise summary; the evidence needed for the next decision; related records, history, and advanced fields.

**Composition:** keep the entity's status beside its identity. Put an action beside the evidence it changes. Use a timeline for events in sequence, a table for comparable peers, and a definition list for stable properties. Do not render every field as an equal card.

**Visual character:** make the entity recognizable through its real name, identifier, type, or material. Use section dividers and quiet panels to distinguish relationships, not decoration.

**Narrow layout:** place identity, state, and primary action before lower-priority details. Stack paired evidence in a meaningful reading order; let long identifiers wrap or provide a clear copy action.

**Check:** stale and unknown fields, permission boundaries, destructive actions, return path, and whether a deep link retains useful context.

### Settings and configuration

**Use when:** users need to inspect or change preferences, system options, or account behavior.

**Order:** scope or account identity; short explanation of the effect; groups by user goal; save behavior; irreversible or security-sensitive actions separated at the end.

**Composition:** use one-column forms for related values, side-by-side fields only when comparison or space warrants it, and disclosure for advanced settings. Keep dependent options together. State whether edits save immediately or require a save action.

**Visual character:** calm, low decoration, clear labels, concise help, and visible current values. Use native control semantics and shadcn primitives where present; style them with the product's semantic tokens.

**Narrow layout:** use one column. Keep labels and descriptions readable and ensure sticky actions do not cover the final field or validation message.

**Check:** unsaved changes, invalid values, reset, permission limits, saved feedback, and the effect of browser back.

### Multi-step task or onboarding

**Use when:** a task has dependent decisions that cannot be made well on one screen.

**Order:** outcome and prerequisites; one meaningful decision per step; clear progress; retained answers; review of consequential choices; confirmation and next step.

**Composition:** a step boundary should match a real change in decision or responsibility. Keep navigation back available when safe. Summarize prior answers when they affect the current choice.

**Visual character:** focus the current decision and quiet the rest. Use progress only when the user can understand the total journey. Avoid promotional filler in a task flow.

**Narrow layout:** keep step title, current choice, and continue action visible without trapping the keyboard. Preserve entered values across orientation and validation changes.

**Check:** back and forward behavior, interrupted sessions, validation recovery, skipped optional steps, and duplicate submission.

## Public page blueprints

### Product workbench

**Use when:** the product's interface or workflow is the strongest evidence for its value, especially developer tools and SaaS.

**Order:** direct product promise; real interface or command; guided workflow; capabilities tied to the visible workflow; fit, security, and deployment details; one clear try or install action.

**Composition:** let authentic product material carry the page. Use a large work surface, then short captions that explain what to inspect. A staged walkthrough can follow the user's real path from signal to decision to action.

**Visual character:** use interface details as the visual material: charts, query results, topology, code, or configuration. Avoid ornamental browser chrome, fabricated data, floating widget collages, and abstract gradient glows when a real screen is available.

**Narrow layout:** show a deliberate crop or a small, legible task-specific view. Stack caption and evidence; do not scale a dense desktop screenshot until its labels become unreadable.

**Check:** the screen matches the shipped product; labels and values are truthful; image crops preserve the point being demonstrated; the call to action leads to a usable next step.

### Capability showcase

**Use when:** several capabilities matter, but visitors first need to understand the product's organizing idea.

**Order:** one main capability and its outcome; supporting capabilities grouped by the visitor's mental model; deeper details only when they affect fit; action.

**Composition:** use one lead feature with one or more smaller supporting features, a sequence of distinct demonstrations, or a feature index. Choose a two-column split when text and evidence belong together. Choose an asymmetric bento only when one capability is materially more important than the others.

**Visual character:** vary content form between groups: real UI, a comparison, a short process, a table, or a diagram. Keep title placement and visual rules consistent while allowing panels to have different sizes and densities.

**Narrow layout:** preserve the main capability first, then supporting features in user priority order. Collapse asymmetric grids into a sequence; never make a tiny panel carry a critical label.

**Check:** each capability has a concrete job, each image demonstrates the named claim, and no repeated section simply restates the hero.

### Proof-led story

**Use when:** supplied data, outcomes, or independently verifiable evidence is central to the decision.

**Order:** the claim and its scope; source and method; result with baseline and period; what produced it; qualification or limitation; next action.

**Composition:** a large figure can lead only when the figure is real, interpretable, and accompanied by what it means. Use a case narrative when method and context matter more than a single metric.

**Visual character:** keep the measurement, unit, baseline, date, and source close together. Use charts and comparisons for evidence, not as background decoration.

**Narrow layout:** keep figure, qualifier, and source together. Stack the method and result before secondary context; do not shrink the figure's explanatory label into footnote text.

**Check:** evidence is attributable, comparison is fair, and the conclusion does not claim more than the source establishes. If the evidence is missing, select a different page structure.

### Service or appointment page

**Use when:** the visitor is choosing a place, service, professional, event, or available time.

**Order:** what and where; real image or practitioner evidence; services and fit; price, duration, availability, and terms; booking or contact action; practical details such as access or hours.

**Composition:** connect each service choice to its duration, price, provider, or next step. Put availability and consequential terms before the final commitment. Use a map only when location changes the choice.

**Visual character:** real people, work, and place carry more trust than decorative stock art. Use a warm or editorial treatment only if it fits the identity and actual material.

**Narrow layout:** keep the primary booking action easy to reach without covering content. Make phone, location, and time links usable. Ensure forms fit the keyboard viewport.

**Check:** total price and conditions, timezone, unavailable slots, validation, confirmation, privacy context, and cancellation or rescheduling terms.

### Editorial, portfolio, or documentation

**Use when:** the work itself, long-form explanation, or reference information is the main product.

**Order:** identify the topic or body of work; establish the reading or browsing path; present complete material with useful context; offer related items or the next action.

**Composition:** use an editorial column and purposeful side notes for reading; a project index and differentiated project features for a portfolio; a stable contents rail and deep links for documentation. Choose one primary reading measure and a secondary measure for metadata.

**Visual character:** use typography, image treatment, captions, diagrams, or code as relevant to the material. Hairlines and open space can separate sections more effectively than repeated boxes.

**Narrow layout:** move contents to a compact disclosure only when it remains easy to reach, preserve code and data access, and maintain comfortable line length and image context.

**Check:** heading hierarchy, anchor behavior, code overflow, caption truth, reading progress without forced animation, and sensible print or copy behavior where useful.

## Public section recipes

Select a section only when it answers a visitor question or advances the page's story. The page needs a consistent grid and type system, but sections should not all have the same visual shape.

### Navigation

**Job:** orient the visitor and provide a stable path to the primary action.

**Recipe:** brand mark; a small set of audience-language destinations; account or repository link when relevant; one primary action. Use a disclosure menu for genuinely grouped destinations, not for a handful of ordinary links.

**Mobile:** use a keyboard-accessible menu with a visible expanded state; keep the primary action in a predictable place. Do not make hover the only way to open or use navigation.

**Avoid:** vague menu names, duplicated calls to action, sticky bars that consume a large share of the phone viewport, and hidden destinations needed to understand the product.

### Type-led hero

**Job:** establish a specific proposition before the visitor sees supporting evidence.

**Recipe:** an audience- or task-specific headline; one short explanation; a primary action; an optional secondary path; a distinctive typographic composition such as a split phrase, aligned side note, index, or oversized word fragment. Let one typographic move carry the visual identity.

**Mobile:** keep the proposition together, preserve natural reading order, and remove line breaks that only work at the desktop width.

**Avoid:** headline-only slogans, fake labels, several floating badges, huge text with no offer, or a second competing centerpiece.

### Product-window hero

**Job:** show how a software product works when the interface is the best proof.

**Recipe:** promise and action beside one authentic product screen, or above a screen that spans the content grid. Add only a few annotations that explain a real feature. Use a frame only when it clarifies scale or product context.

**Mobile:** show one task-focused crop, a real mobile view, or a simplified labelled product state. The essential claim must remain in text when media is hidden.

**Avoid:** synthetic controls that look functional, illegible desktop screenshots, multiple overlapping windows, fake notifications, and inaccessible text embedded only in the image.

### Photo-led hero

**Job:** let a real person, place, object, or finished work establish immediate context.

**Recipe:** pair a specific heading and action with one image that proves or evokes the offer. Choose crop, scale, and text placement from the image's actual composition. Add a caption when identity, location, date, or authorship changes the interpretation.

**Mobile:** check the crop at a narrow aspect ratio and keep faces, products, and text overlays from colliding.

**Avoid:** generic stock imagery, wallpaper with unreadable text over it, a photo that contradicts the claim, or several unrelated focal images.

### Stat or benchmark

**Job:** make a verified result easy to understand and inspect.

**Recipe:** figure; unit; scope and period; baseline or comparator; source; concise meaning. Add a chart only when a trend or distribution contributes information.

**Mobile:** place the figure and its explanation together and avoid relying on a wide chart alone.

**Avoid:** unsupported numbers, unlabeled percentages, counter animation, selective baselines, and standalone digits without meaning.

### Evidence or customer proof

**Job:** reduce a specific trust concern.

**Recipe:** use an approved customer, attributable quote, real case study, verifiable credential, working demo, or transparent method. State who or what is represented and why the evidence applies.

**Mobile:** keep attribution next to the quote or mark. Use a scrollable row only when users can discover and navigate its overflow.

**Avoid:** invented testimonials, logo marquees, generic trust badges, anonymous outcome claims, and repeated logos that add no new evidence.

### Guided product workbench

**Job:** explain a workflow through real product material.

**Recipe:** use two to four stages, each with a real screen or artifact, a concise caption, and one clear annotation. Let the walkthrough follow the actual user sequence. Keep a single product action nearby.

**Mobile:** stack stages vertically and use task-specific crops. Provide text that explains any action or result only visible in the screenshot.

**Avoid:** showing every route, mixing product versions, or decorating captures with browser/device frames that hide the work.

### Feature split

**Job:** explain one capability and its direct outcome.

**Recipe:** one claim, two to four lines of explanation, one real visual, and optionally one link to details. Align the content and visual by a shared top edge or a deliberate overlap.

**Mobile:** put the claim before its evidence and preserve the relationship in order.

**Avoid:** repeating the same split orientation for every feature, stacking unsupported icons, or using an image unrelated to the named capability.

### Capability grid or bento

**Job:** compare a small set of capabilities with unequal or grouped importance.

**Recipe:** start with one anchor capability and give supporting capabilities clear secondary weight. Use a regular grid for peers and an asymmetric composition only when the content itself is unequal. Make the inner content different where its job differs.

**Mobile:** linearize by importance; do not keep arbitrary desktop grid order.

**Avoid:** treating every capability as a separate card, repeating icon plus title plus two lines in every cell, or using bento as a substitute for information architecture.

### Process or workflow

**Job:** clarify sequence, effort, responsibility, or what happens after an action.

**Recipe:** number or name meaningful steps; explain who acts and what changes; show dependencies; describe the output or handoff. Use a timeline for order, a flow diagram for branching, and plain text when the process is short.

**Mobile:** turn horizontal steps into an ordered vertical flow with visible connectors or simple sequence labels.

**Avoid:** fake progress, steps that only repeat benefits, decorative arrows, or claiming integrations and automation that do not exist.

### Comparison or pricing

**Job:** help users distinguish options or understand cost and commitment.

**Recipe:** compare the same attributes using the same units; surface the recommended option only when there is a real reason; state limits, billing period, inclusions, and extra costs at the decision point. Keep price, term, and action together.

**Mobile:** convert plan comparisons into labelled feature groups or a focused plan selector. Keep all material differences available.

**Avoid:** hidden fees, inconsistent units, arbitrary crossed-out prices, false scarcity, and disabling text that creates inaccessible color-only distinctions.

### FAQ

**Job:** resolve recurring questions that block a decision.

**Recipe:** group a small number of verified questions by theme. Answer directly, then link to deeper policy or documentation. Use disclosure when hiding answers improves scanning; keep all answers reachable by keyboard.

**Mobile:** preserve readable tap targets, focus visibility, and a clear expanded state.

**Avoid:** using FAQ to hide important price, security, eligibility, or setup facts; speculative answers; questions written only for search keywords.

### Catalogue or collection

**Job:** let visitors browse many products, works, people, locations, or resources.

**Recipe:** establish the collection's organizing principle; group by category, chronology, or user need; use consistent metadata; let users filter only when it reduces meaningful search work. Use distinct feature placement for one truly special item.

**Mobile:** make the filter state visible and reversible; keep labels with their items; avoid tiny multi-column cards.

**Avoid:** uniform cards for content with different evidence needs, filters without results feedback, and decorative category labels that have no navigation value.

### Booking, signup, or contact

**Job:** collect the minimum information needed for a real next step.

**Recipe:** say what happens after submission; ask only for required information; explain privacy or commitment where relevant; validate inline without discarding user input; confirm only after success.

**Mobile:** use appropriate input modes, persistent labels, and a safe-area-aware action that does not cover fields or errors.

**Avoid:** dead buttons, unclear submission ownership, unnecessary required fields, and success messages shown before the operation completes.

### Closing action and footer

**Job:** offer the next step after the page has answered the visitor's questions.

**Recipe:** repeat the same action and destination, add only context that helps the final decision, then provide a useful footer grouped by product, resources, organization, and legal needs.

**Mobile:** keep link groups readable and support direct contact links where applicable.

**Avoid:** introducing a new promise at the end, competing calls to action, fabricated trust marks, and an oversized footer that repeats the full navigation.

## Compose variation and rhythm

- Change section composition when the information job changes: a short proof row can lead to a wide product demonstration, then a comparison, then a compact close.
- Repeat alignment, type roles, and semantic colors to make sections belong together. Vary width, density, media, and grouping to keep the reading path alive.
- Use a full-width band only when the material needs it. Use an open section when no surface is required. Reserve raised panels for objects that are interactive or need clear separation.
- Keep one major focal element per viewport. Supporting elements should point to it or answer a question it raises.
- Let content determine section height. Empty space can establish pause; do not fill it with a decorative chart, logo, metric, or extra cards.
- For long pages, vary reading and scan patterns. Alternate prose, evidence, structured lists, and images only when each form suits its content.
- Before building, sketch the first viewport and section sequence at desktop and phone widths. Check whether the sequence still tells the same story when cards, screenshots, or sidebars collapse.

## Apply recipes with shadcn and React

- Inspect the installed shadcn source, Radix primitives, Tailwind version, theme variables, and existing variants before choosing components.
- Use `Card` only when the content is a distinct object or interactive unit. A `section`, `div`, `dl`, table, or list may express the relationship better.
- Prefer existing primitives for Dialog, DropdownMenu, Tabs, Tooltip, Select, Accordion, and form fields when their interaction semantics fit. Do not rebuild keyboard behavior with styled `div` elements.
- Keep style differences in semantic tokens or named variants when they recur. Keep one-off page composition local. Do not add a broad component API just to match one recipe.
- In React, keep data and interaction ownership at the smallest stable boundary. In Next.js App Router, keep static composition on the server and add client boundaries only where interaction requires them.
- Use real assets and data. A visual placeholder may test composition but must be labelled and replaced before the page is presented as complete.
