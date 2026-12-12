# Frontend Craft Skill Evaluation

## Baseline Without Go-Harness Guidance

**Scenario:** Make the RabbitLens operations dashboard feel more considered and distinctive while keeping it easy to scan.

**Evidence:** `/private/tmp/rabbitlens-overview-final-desktop.png` at 1440 × 900 and `self/RabbitLens/website/src/features/overview/overview-page.tsx`.

**Observed findings:**

1. Actionable health detail followed inventory counts. Cluster status and node counts appeared in separate parts of the page, making the health summary harder to investigate.
2. The cluster header, object-total strip, workload panel, and node panel used different surface treatments without a clear priority rule. The screen was readable but resembled a generic card dashboard.
3. Content ended above a large empty area. The review correctly treated that as potentially intentional and rejected filler.
4. The review rejected rabbit motifs, decorative charts without trend data, broad gradients, and extra status colors.

**Skill targets:** order content by operator decision value; group overall status with its explanation; establish surfaces according to hierarchy; use domain-specific material instead of decoration; keep purposeful whitespace.

The same request and screenshot are reviewed with the craft guidance loaded before deciding whether to change the route.

## Forward Evaluation With Go-Harness Guidance

**Scenario:** Re-review the same overview screenshot and route using `frontend-ui-ux`, `product-interface-craft.md`, and `screen-review.md`.

**Result:** The reviewer independently selected the same priority: put cluster health and node evidence first, message workload next, and inventory totals last in a quieter strip. It also identified the competing card treatments as a secondary issue and kept the blank area free of decorative filler.

The two reviews agreed on the same first change. The forward evaluation made no edits and ran no tests.

## RabbitLens Product Trial

The overview now groups node health with cluster status, places message totals before inventory, and gives ready-message backlog the first position in its comparison group. The object totals use a compact, quieter strip. Unknown and failed node data continue to use the existing query states and status semantics.

**Visual review:** captured and inspected the same fixture at 1440 × 960, 390 × 844, and 320 × 844, plus a 390 × 844 dark Vietnamese view. The mobile captures showed a temporary horizontal overflow when the viewport was resized from desktop during the button's 200 ms width transition; the browser test now waits for the resize transition to settle before asserting that document width fits the viewport.

**Verification:** the overview section-order test failed before reordering and passed after it. The final overview component test passes 7/7 cases. The browser review checks accessibility and stable 390px/320px widths.

## Full RabbitLens dark-mode trial

Date: 2026-12-12. The current RabbitLens checkout was compared with `origin/main` at `cd0880d9e298b11eb0089a47b87e740cbdc29fa2`, using the same dark theme, test data, locale, routes, and desktop capture setup. The coverage sweep follows the existing 43-route parity manifest and includes detail states, dialogs, login, federation error recovery, and mobile queue interactions.

- Baseline contact sheet: `/private/tmp/go-harness-eval/rabbitlens/screens-main-dark-contact.png` (54 screens).
- Updated contact sheet: `/private/tmp/go-harness-eval/rabbitlens/screens-redesign-dark-contact.png` (55 screens; includes one federation error-detail state).
- Full-size route captures are in `/private/tmp/go-harness-eval/rabbitlens/screens-main-dark/` and `/private/tmp/go-harness-eval/rabbitlens/screens-redesign-dark/`.
- The overview leads with cluster and node health, then actionable message workload, then quieter inventory totals. The queue detail groups identity/actions, configuration, incoming bindings, live state, and advanced diagnostics. Navigation and forms retain broker terminology and truthful unavailable data states.
- Channel detail originally repeated the three message rates in both the top metric row and a dedicated section. Its six narrow cards also clipped an icon. The update keeps three status cards in the top row, gives them three columns, keeps rates in their dedicated section, and preserves the icon's 40px size. Queue Node metadata now receives two grid columns so `rabbit@localhost` stays readable.
- A Playwright assertion for rate uniqueness and icon bounds failed before the change (two Publish rate regions; icon width 16px instead of 40px) and passed after. A 360×800 detail check now confirms each of the three channel status icons remains 40px and inside its card without page-level horizontal overflow.

## Independent review gate

Three separate reviewers used the same route scope and evidence. Each inspected all 55 current screens at full size in the initial review; final reviews checked the updated channel/queue captures, matching baseline screens, and relevant code/tests. After the interaction reviewer identified a low-priority shell retry coverage gap, an E2E scenario was added and the reviewer confirmed it closes that gap.

| Reviewer | Initial score | Initial findings | Final score and verdict |
| --- | ---: | --- | ---: |
| Visual craft | 19/20 | Node value wrapping; clipped channel metric icon. | 20/20 — PASS after both visual fixes. |
| Interaction and accessibility | 18/20 | Add responsive coverage for mobile detail cards and retryable page-load recovery. | 20/20 — PASS after the 360×800 metric checks and the new shell retry E2E. |
| React/frontend implementation | 17/20 | Suggested further overview component extraction and noted a possible future scroll-listener optimization. | 20/20 — PASS for the reviewed channel/queue changes; no dependency changes. The optional overview extraction and future optimization were outside this patch and remain deferred. |

All three final reviews passed independently with no blocker or high-severity finding. The interaction reviewer confirmed that the new scenario forces extension-request failures, observes a manual retry request, then verifies the alert clears and the shell and Overview load. The React review's final score covers the channel/queue implementation changes and does not imply the deferred overview suggestions were implemented. Review scores are evidence from this trial, not a guarantee for every future screen or project.

## Verification and limits

The evaluation ran the production build, lint, typecheck, formatting, all frontend unit/component tests, focused Chromium detail tests, the full route parity capture, and the complete 38-test Chromium E2E suite (including all eight shell cases). Full results are recorded in `testing.md`. Local review did not include a live RabbitMQ broker; screenshots use deterministic API fixtures. Firefox and WebKit executables are not installed, so browser checks establish Chromium behavior, not cross-browser compatibility. The comparison is dark-theme only; the light-theme sidebar behavior was verified in the earlier targeted shell work, not recaptured as part of this sweep.
