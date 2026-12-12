# Expert review gate

Use this gate for broad visual redesigns, shared shell or design-system changes, and explicit requests for expert approval. Skip it for a small local fix unless the user asks for review.

## Prepare the evidence

- Follow the screen and behavior scope already defined by the user or their spec and plan. Do not create a duplicate route inventory.
- Finish the implementation before requesting review. Capture every in-scope screen at a useful size, with the relevant role, data state, theme, locale, and supported viewport. A contact sheet helps show coverage; reviewers must inspect individual screens at their rendered size.
- Give all reviewers the same scope, constraints, browser evidence, and relevant states. Give the React reviewer the code diff, package manifest and lockfile, existing shared components, and project checks.

If rendered browser evidence or independent reviewers are unavailable, report the gate as **UNVERIFIED**. Do not claim a pass from source review, a contact sheet alone, or self-review.

## Independent reviewers

Use three separate reviewers when subagents are available. Do not show them one another's findings before each submits an initial verdict.

1. **UI/UX reviewer A — visual craft:** task hierarchy, product-specific character, composition, typography, spacing, and surface use across the in-scope screens.
2. **UI/UX reviewer B — interaction quality:** responsive behavior, keyboard and accessibility, navigation, loading and empty states, errors and recovery, and consequential actions.
3. **React/frontend reviewer — implementation quality:** React and TypeScript patterns, component boundaries, reuse of existing shadcn/Radix and project components, accessibility semantics, behavior, performance, and tests.

The React reviewer must inspect installed dependencies and existing component APIs before recommending replacements. Check whether the current library version already supports the needed behavior. Do not add a second library or upgrade a dependency just to use the newest version. If an upgrade is justified, verify the current official API and release guidance, and report the installed and proposed versions, concrete benefit, migration risk, and performance or test impact.

If independent reviewers cannot be spawned, perform separate self-review passes and label them **SELF-REVIEW**, not expert approval. Do not mark the gate PASS.

## Score and verdict

Score each reviewer on a 1–4 scale: **1** broken or unsafe, **2** substantial rework needed, **3** meets the requirement with limited issues, **4** strong and supported by evidence. Every score must cite a screen, state, or code location. A 3 or lower requires an actionable finding; a 4 requires evidence that the criterion is met.

Each reviewer scores five criteria, for 20 points total:

- UI/UX reviewers: task clarity and hierarchy; product-specific craft; consistency without repetitive layouts; responsive and accessible use; interaction and recovery.
- React/frontend reviewer: React/TypeScript quality; reuse and component boundaries; correct use of installed UI libraries and APIs; behavior and accessibility; performance, dependencies, and meaningful checks.

A reviewer passes only with **17/20 or higher**, no criterion below **3**, and no unresolved blocker or high-severity finding. Each of the three reviewers must pass independently; do not average scores or let one reviewer waive another's blocker.

Each review returns the role, evidence inspected, five criterion scores, actionable findings with severity and location, and a final **PASS** or **REVISE** verdict. If the reviewer lacks evidence, return **UNVERIFIED** instead of guessing.

## Fix and re-review

When any reviewer returns REVISE, fix the supported findings within the approved scope, capture the affected screens again, and send the updated evidence and diff to all three reviewers for independent re-review. Continue until all three pass. If a finding requires a product decision or scope change, stop at that decision and report it; do not silently waive it.
