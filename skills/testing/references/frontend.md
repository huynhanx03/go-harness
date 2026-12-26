# Frontend testing

Use this guide for components, forms, client state, browser behavior, accessibility and frontend-to-backend journeys. Use the test libraries the repository already has.

## Test what the user can observe

Render the real component or route with the smallest realistic set of providers and data. Find elements the way a user would (role and accessible name, then label, then text). Drive them with real interactions: with Testing Library prefer `user-event`, because `fireEvent` dispatches one event where a browser fires several. Assert visible results, focus, navigation and saved data, not component state, hook calls, CSS classes or DOM shape.

| Level | Use it for |
| --- | --- |
| Function | Formatting, parsing and calculations that are hard to reach through the interface |
| Component | Form rules, states, keyboard behavior, request handling, recovery |
| Browser journey | A few critical tasks that need real routing, login or a real backend |
| Visual comparison | Appearance that is itself the contract |

Keep the case matrix at component level. Browser journeys prove the wiring.

## Cases to consider

| Area | Cases |
| --- | --- |
| Input | Required and optional; the limit and its neighbors; blank, malformed, long; locale and decimals when promised |
| Submit | Valid save; double submit; keyboard submit; controls while pending |
| Response | Success, validation error, denial, conflict, timeout. Does the draft survive, and is retry safe? |
| Data | Loading, empty, real zero, partial, stale, failed, when the interface tells them apart |
| Navigation | Back and forward, deep link, reload, unsaved changes, a late response after leaving, a change of user |
| Accessibility | Names, error announcements, keyboard path, focus on open and on close |
| Layout | The task still works at the supported widths and browsers this change can affect |

- For rejected input, assert that the user can see what to fix and that nothing was saved.
- A timeout can arrive after the server has committed. Test the promised recovery rather than assuming nothing happened.
- Hiding a button does not prove that the backend denies the action.

## Requests

- For a request that changes something (save, submit, delete), assert the payload the user's input should produce, once, at the component or client boundary.
- For a read, assert what the user sees. Checking that a particular request was sent ties the test to the implementation. Let the mock handler reject a wrong request instead.
- Keep mocked responses faithful to the real schema.
- A journey with both frontend and backend stubbed is not an end-to-end test.
- If the backend is unavailable, finish the component tests and report the journey as unproven.

## Asynchronous behavior

- Wait with the framework's retrying assertion on something the user sees. In Playwright write `await expect(locator).toBeVisible()`; `expect(await locator.isVisible()).toBe(true)` checks once and does not wait.
- Do not wait for `networkidle` in tests. Polling, streaming and analytics make it unrelated to readiness, and Playwright (1.33 and later) discourages it for tests.
- To test response order, hold the responses and release them in the order you choose. Example: open A, go to B, answer B, then answer A; B must stay on screen. An abort signal alone does not prove that.
- Give each browser test a fresh context and its own data. Keep saved login state out of source control.
- Use a test ID when no stable role, label or text exists. Avoid selectors based on position or styling.
- Record a trace or screenshot to explain a failure, never in place of an assertion.

## Accessibility, layout and pixels

- Tab through the changed flow: order, visible focus, dialog focus and its return, errors tied to their fields.
- A scanner finds only part of the barriers. A clean scan is not proof that the page is accessible. Use a screen reader for critical flows whose announcements matter.
- Choose widths around the breakpoints that this change affects, plus one narrow width.
- A pass in one browser engine says nothing about the others. Name the ones you ran.
- For visual comparison, fix the viewport, fonts, theme, data, time and animation. Capture a few named states, review each diff, and keep separate assertions for behavior.
