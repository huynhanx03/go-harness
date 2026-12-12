# Screen review

Use this guide when polishing an implemented interface or preparing a review report. A screenshot can reveal layout and hierarchy, but it cannot prove data correctness, keyboard access, or behavior; inspect the running flow as well.

## Set up a repeatable review

1. Find the primary user journey and a representative fixture or stable data state.
2. Record the route, user role, viewport, theme, locale, and state being reviewed. Match fixtures to the intended data variant and wait for a page-specific landmark plus its loaded, empty, or error state before capture; a URL change, visible shell, or transient skeleton alone does not establish route readiness.
3. Capture the current UI before changing code when a baseline exists.
4. Reuse those conditions for each comparison. If data or app state cannot be held stable, note the difference.
5. Inspect a desktop width and a phone width. Include intermediate or minimum supported widths when the layout has dense data, complex navigation, or long labels.

If no representative fixture exists, use a supported state that makes the important relationships visible. Record any assumptions about data or permissions. Do not compare two captures as a design improvement if their route, content, theme, or viewport changed at the same time.

## Review in impact order

| Priority                 | Inspect                                                     | Ask                                                                  |
| ------------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------- |
| 1. Correctness           | Data, state, permissions, links, actions, confirmations     | Could the screen mislead a user or let them take the wrong action?   |
| 2. Task clarity          | First viewport, primary action, reading order               | Can the user tell where they are and what to do next?                |
| 3. Information hierarchy | Scale, grouping, spacing, alignment, density                | Does visual weight match the task's real importance?                 |
| 4. Legibility            | Type size, line length, wrapping, contrast, locale          | Can users scan and understand values, labels, and messages?          |
| 5. Interaction           | Focus, keyboard path, hover, pressed, disabled, loading     | Does every interactive control communicate its state and result?     |
| 6. Responsive fit        | Reflow, touch reach, overflow, sticky UI                    | Can the task still be completed without losing important context?    |
| 7. Finish                | Token consistency, icon alignment, borders, shadows, motion | Is any remaining detail distracting or inconsistent with the system? |

Fix misleading data, broken actions, and inaccessible controls before visual polish. Then resolve the highest-impact issue in the user's task path. Avoid making several unrelated style changes in one pass because it becomes difficult to tell which change helped.

## Inspect the rendered screen in passes

### Product and content

- Confirm that the screen's purpose, entity, status, data scope, and next action are understandable without guessing.
- Check that claims, labels, metric definitions, units, timestamps, permissions, and sample content are truthful and consistent with the source.
- Read only the headings, actions, status labels, and messages. They should still convey the page's purpose and the user's likely path.

### Composition and hierarchy

- Identify the focal point and scan path. Is the primary task or most consequential information visually prominent at the moment the user needs it?
- Check grouping, alignment, density, measure, spacing, and repeated patterns. Similar controls should behave and align consistently; distinct tasks should not be flattened into identical cards.
- For a multi-screen change, keep shared controls and tokens consistent while checking that each in-scope screen still reflects its own task. Reusing a component does not prove that all its rendered uses have the right hierarchy.
- When distinctiveness is requested, compare the screen's real data and interaction with its visual hierarchy. If the same composition would fit an unrelated product after changing only its name and accent, revise one meaningful choice using actual product material.
- Check whether surfaces, borders, shadows, icons, and color communicate grouping or state. Remove treatments that compete with content without helping recognition.
- Check real content for clipping, wrapping, truncation, overlap, and layout shift. A short placeholder cannot validate a dense screen.

### Behavior and feedback

- Activate the primary action and representative secondary actions. Confirm the destination or result, pending feedback, success, and recovery behavior.
- Check menus, dialogs, tabs, forms, filters, sort, pagination, and selection when the change touches them. Preserve user input after recoverable errors.
- Confirm that zero, empty, unavailable, partial, stale, restricted, and failed values are distinguished when those states exist.
- Inspect the browser console and network failures when they can explain a visual or interaction defect.

### Accessibility and input methods

- Follow the primary journey with keyboard only. Check focus order, focus visibility, activation, dismissal, and focus return.
- Verify semantic headings, labels, control names, status announcements, image alternatives, and table relationships when relevant.
- Check zoom/reflow, non-color cues, reduced motion, and touch reach for the changed interaction. Use an automated scanner as a supplement, not as the only evidence.

### Responsive and visual finish

- Test the width where the layout changes, not just two endpoint screenshots. Check for hidden actions, page-level horizontal overflow, clipped focus, awkward image crops, and sticky overlap.
- Check every affected theme and locale. The palette and text direction can change contrast, wrapping, chart meaning, and icon orientation.
- Verify the actual rendered fonts, icons, images, chart labels, and loading placeholders. A missing asset can make intended design details look broken.
- Review motion with reduced motion enabled and with animations finished. The stable state must remain complete and usable.

## Rank findings by impact

| Severity | Use when                                                                                    | Example                                                                      |
| -------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Blocker  | The interface misleads users, exposes an action they cannot take, or prevents the core task | Missing data shown as healthy zero; submit silently fails                    |
| High     | A common task is inaccessible, blocked, or likely to produce an incorrect decision          | Keyboard focus is lost in the primary dialog; a metric has no unit or period |
| Medium   | The task remains possible but requires avoidable effort or repeated interpretation          | Key filters are hidden on mobile; a dense table loses comparison context     |
| Low      | A cosmetic inconsistency has limited effect on comprehension or task completion             | One icon is slightly misaligned with its peer                                |

Report a reproducible defect before proposing a stylistic preference. Give each finding a location, the route/state/viewport where it occurs, the evidence, the user effect, and a practical correction. Mark assumptions and optional direction separately.

## Check the states that matter

For the changed flow, verify relevant states rather than assuming the happy path represents the whole interface:

- Loading: the page preserves context and communicates progress without shifting unpredictably.
- Empty: the reason is clear and a useful next action is available when possible.
- Zero: a real zero remains visible as zero and is not confused with missing data.
- Unavailable or partial: missing values are identified; healthy status is not inferred from absent data.
- Error or stale data: the user can see what failed, whether current values can be trusted, and how to recover.
- Permission-limited: restricted controls and data match the actual role; the screen does not imply access the user lacks.
- Long content: names, numbers, translations, and table values wrap or truncate without hiding the information needed for a decision.

Do not add every state to a screen when the product contract cannot produce it. Confirm relevant states in the route, data model, or test fixture.

## Iterate and report

- State one concrete issue, where it appears, the effect on the user, and the smallest correction that addresses it.
- Fix that issue and recapture the same state and viewport. Continue only while the next reproducible issue affects task completion, comprehension, accessibility, or visual coherence.
- Review screenshots at the size users see them. A contact sheet can show consistency across screens, but cannot establish hierarchy, type quality, or spacing at full size.
- For ordinary implementation or polish, stop when the task reads clearly, relevant states are trustworthy, supported widths work, and no high-impact issue remains. When distinctiveness or removal of generic UI is part of the request, also resolve unmotivated template patterns and confirm that the rendered composition expresses the chosen product direction.
- For review-only work, do not edit. Order findings by impact and include location, evidence, user impact, and a practical fix. Separate proven defects from suggestions that need product confirmation.
- Use the scored [Expert review gate](expert-review-gate.md) for broad redesigns or explicit expert-review requests. Do not score ordinary local fixes unless the user asks.
- After each visual fix, recapture the same viewport and state. After an interaction fix, repeat the keyboard or pointer path that exposed the issue and check its adjacent recovery state.
- Do not polish an unrelated area while a higher-impact issue remains. Preserve a strong established system unless the review evidence points to a real system-level defect.
- If a check cannot run, state exactly what was unavailable and which narrower evidence was inspected. A screenshot is evidence of appearance, not proof of behavior, data correctness, or accessibility.
