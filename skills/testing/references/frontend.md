# Frontend testing

Read this guide for React components, forms, client state, browser behavior, accessibility, responsive layout, or frontend-to-backend flows. First inspect the repository's installed stack, component conventions, route setup, test utilities, browser support, and scripts. Use existing libraries; do not install a new framework unless requested.

## Test what the user can observe

Render the real component or route with the smallest realistic providers, router, state, and fixtures needed. Drive it through accessible roles, labels, text, and user events. Assert visible results, focus, navigation, submitted requests, or meaningful state changes rather than private component state, hook calls, CSS classes, or implementation-specific DOM structure.

Use the available test level that owns the behavior:

| Level | Best for | Typical evidence |
| --- | --- | --- |
| Pure unit | Complex formatting, parsing, calculations, selectors, or state transitions that are hard to express through the component | Independent outputs and invariants for meaningful cases |
| Component integration | Form validation, rendered states, interactions, keyboard behavior, local state, and request handling | DOM state, accessible relationships, focus, request contract, and user-visible recovery |
| Browser end-to-end | Critical journeys that depend on routing, real browser behavior, authentication, or FE–BE wiring | A few complete user tasks through the supported application stack |
| Visual regression | Stable visual contracts that are difficult to express structurally | Reviewed screenshots for selected states and viewports |

Do not duplicate a large component case matrix in E2E tests. Keep fast behavior cases at component level and use a small E2E set for wiring and critical user promises.

## Build the frontend case set

For each changed journey, consider only applicable states and interactions:

| Area | Cases to consider |
| --- | --- |
| Form input | Required and optional fields; valid and invalid classes; exact boundaries and neighbors; blank, whitespace, malformed, long, or normalized values; locale or decimal behavior when contractual |
| Submission | Valid save; disabled or pending controls; duplicate submission; keyboard submission; accessible validation and field-error association |
| Server response | Success; validation error; permission denial; conflict; timeout; unavailable service; unknown commit outcome; preserved draft and explicit recovery |
| Data display | Initial, loading, empty, real zero, partial, stale, success, and failure states when distinct |
| Navigation | Route change, back/forward, deep link, reload, unsaved changes, stale response after navigation, and identity changes |
| Security | Signed-out, wrong role, revoked permission, and cross-tenant views when the frontend exposes protected data or actions; backend enforcement needs separate evidence |
| Accessibility | Accessible names, labels, error announcements, keyboard path, focus order/return, modal semantics, contrast or reduced-motion behavior when changed |
| Responsive/browser | The target task at supported breakpoints and browsers; overflow, hidden actions, touch targets, and layout changes only where affected |

Use meaningful, named test groups such as `Alert rule form: threshold validation`, `Alert rule form: save conflict`, and `Project list: empty state`. Keep distinct product states separate when their expectations or recovery differ.

### Forms and validation

Derive input cases from the actual contract. For a range, test representative valid and invalid partitions and values around each meaningful boundary. Check normalization rules, numeric precision, empty string versus missing value, Unicode length semantics, and duplicate identifiers only if the product defines them.

For rejected input, assert the user can identify and correct the problem and that no invalid save request or side effect occurs. For a valid input, assert the submitted payload represents the intended value and the UI reaches the expected result. Do not assert exact error copy unless the wording is part of the contract.

### Pending, error, and recovery states

Model asynchronous outcomes at the request boundary. Check which controls remain available while saving, whether double submit is prevented, whether the user's draft survives a failure, and whether retry is safe. A network timeout can happen after a server commit; verify idempotency or reconciliation when that is part of the contract instead of assuming the server did nothing.

## Make async behavior deterministic

Wait for a state the user or system can observe: an accessible status, a rendered result, a route change, or an explicitly controlled response. Use the framework's retrying assertions and event synchronization. Do not use fixed sleeps, `networkidle` as a universal readiness signal, or retries that convert a flaky failure into a pass.

To test response ordering, hold requests with deferred promises or a route handler, release them in the chosen order, and assert the visible result. For example, request record A, navigate to B, resolve B, then resolve A; verify B stays on screen and any later action targets B. Avoid testing only that an abort signal was sent when the promise is that stale data cannot replace current data.

## Keep the API boundary honest

- Use a controlled API response in component tests to exercise pending, success, error, and retry behavior without mocking the component's state logic.
- Test request method, URL, payload, serialization, and response mapping at the client or contract boundary when those are part of the change.
- Verify authorization and durable effects in backend or integration tests. Hiding a button does not prove the endpoint denies access.
- Use a real backend for a few high-value E2E flows when the task requires FE–BE wiring evidence. Do not call a page with both sides stubbed an end-to-end test.
- If the backend is unavailable, continue independent component tests and report integration evidence as blocked.

For Playwright, drive actions with role, label, and text locators that describe what a user can find. Prefer Playwright's retrying locator assertions for asynchronous state; avoid fixed waits and positional selectors whose only rationale is the current DOM order. Use test IDs when the interface has no stable semantic locator and the ID represents a deliberate test seam.

Use route interception to control a component's API outcomes, deferred responses, and failure paths. Keep each intercepted response faithful to the API schema. Check that the route was actually reached and assert the visible result and important request contract. For high-value end-to-end journeys, use the local application artifact and real backend/database when practical; an app with both the frontend and backend behavior stubbed proves neither their contract nor their wiring.

Give each browser test a fresh context and deterministic user/data state unless persistence across navigation is the behavior being tested. Keep authentication state files private and out of source control when they contain real credentials or reusable tokens. Capture a trace, screenshot, console output, or network log when it helps explain a failure; use those artifacts to diagnose the test, not as an unreviewed replacement for assertions.

## Accessibility and responsive behavior

Test keyboard behavior and accessible names through the same controls users rely on. For forms, ensure errors are associated with their inputs; for dialogs, check the initial focus, keyboard containment where required, close behavior, and focus return. A static scan can find some accessibility issues but does not prove task completion or keyboard usability.

Select viewports around breakpoints that can change the affected layout and one representative narrow viewport when mobile support is required. Verify the action remains reachable, important content is not clipped, and the task remains possible. Do not run a broad viewport/browser matrix when the change cannot affect it.

For cross-browser checks, use the project's declared support matrix and target behaviors likely to vary by engine: focus, native input behavior, file handling, date/time controls, storage, rendering, or navigation. A passing Chromium run does not establish Firefox or WebKit compatibility. Run only the requested or risk-relevant browsers and state which were exercised.

## Visual tests and snapshots

Use visual comparison only where pixels are an intentional part of the contract. Choose a small set of stable, informative states. Control fonts, viewport, theme, animation, time, data, and other sources of noise. Review every baseline diff before accepting it; never update snapshots blindly. Pair screenshots with assertions for content, state, accessibility, and behavior. A whole-page snapshot is not proof that the feature works.

## Review frontend test readability

- Test names identify a user action and the outcome or condition that matters.
- The rendered component and behavior-driving inputs are visible in the test body or one easy-to-find fixture.
- Selectors reflect accessible user interfaces; use test IDs only when semantic locators cannot identify a stable target.
- One test usually covers one scenario, with all related visible and request-side effects asserted together.
- Avoid broad snapshots, deeply nested helper chains, tests that assert implementation callbacks, and conditional branches that turn one test into many unrelated tests.
- A failure should identify the field, state, route, or request that disagreed with the expectation.
