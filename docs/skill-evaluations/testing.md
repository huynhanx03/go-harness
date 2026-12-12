# Testing skill pilot

RabbitLens uses a React frontend with an external broker management API. Its delete dialog test replaces the mutation hook. It verifies selected options but cannot observe the actual DELETE URL. Three new client contract cases exercise the real request builder and capture its outgoing method, encoded resource identity and selected safety conditions at the transport boundary.

The dialog, management client and queue API suites passed 28 tests together. In a disposable source copy, removing the empty-queue query parameter failed both cases requesting that condition. The unused-only case stayed green. This was a controlled fault, not a confirmed product bug.

The first run on Node 26 stopped during suite setup because localStorage was unavailable. Disabling experimental Node web storage let the project's DOM environment supply storage. CI specifies Node 22. No live RabbitMQ container was running in the inspected Docker environment. Browser execution and broker enforcement remain outside this pilot's evidence.

In a separate scenario walkthrough, the reviewer distinguished browser retry behavior from durable deduplication after a lost acknowledgement. The skill now explicitly continues independent checks when an integration dependency is missing.

## RabbitLens full frontend verification

Date: 2026-12-12. The existing React/Vite app was checked after the cross-screen redesign. The production code was not changed to make tests pass.

| Check | Result | Evidence and limits |
| --- | --- | --- |
| Vitest | Pass — 227 test files, 712 tests | `vitest run --reporter=dot`; final run used the test-only `localStorage` fallback in `src/test/setup.ts` when Node 26 exposes no usable DOM storage. Node emitted non-failing experimental-storage and existing React warning output. |
| Test ownership | Pass | `npm run check:test-ownership`; 79 indirect production-test owners are documented. |
| Lint and TypeScript | Pass | `npm run lint` and `npm run typecheck`. |
| Formatting | Pass | `npm run format:check`; generated `.impeccable/live/` runtime state is ignored so it is not formatted as source. |
| Production build | Pass | `npm run build`; Vite emitted a non-fatal native-loader `__dirname` warning in the existing Vite config. |
| Browser parity | Pass | Playwright dark-theme parity passed against baseline `origin/main` commit `cd0880d9e298b11eb0089a47b87e740cbdc29fa2` and the current checkout. The baseline has 54 captures; current has 55 because it adds an extension-query recovery state. |
| Full browser E2E | Pass — 38 Chromium tests | Includes responsive, accessibility, permissions, performance budgets, 43-route parity, detail redesign, and all 8 shell tests. The shell set includes the new retry case, which exhausts extension-request retries, observes a manual retry, then confirms the alert clears and navigation plus Cluster health load. |

The screenshot sweep covers 43 routes plus detail, dialog, login, and mobile interaction states. Baseline and current contact sheets are at `/private/tmp/go-harness-eval/rabbitlens/screens-main-dark-contact.png` and `/private/tmp/go-harness-eval/rabbitlens/screens-redesign-dark-contact.png`. No confirmed application regression was found. Some existing warnings remain non-fatal; there was no live broker available to verify real broker enforcement or delivery semantics.

## Go backend integration evaluation

Date: 2026-12-12. A disposable copy of the Go BFF was used to check a real `httptest.Server` transport boundary for sibling-request cancellation after an upstream HTTP failure. The assertion waited on a cancellation channel and used a bounded timeout watchdog; it did not use a fixed sleep.

- The focused integration case passed.
- `GOCACHE=/private/tmp/go-harness-eval/gocache go test -race -count=1 .` passed.
- The original Go repository remained unchanged.

This demonstrates local HTTP cancellation behavior only. It does not prove remote DNS, TLS, proxy, deployment, or database behavior.
