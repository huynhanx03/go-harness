# Greenfield Site Evaluation

Date: 2026-12-12.

## Request and workflow

The temporary site was built from the go-harness README as the only source of product facts. The visitor needs to understand the shared Codex/Claude Code skill set, choose an install path, and know what to do after installing.

Before implementation, the evaluation produced:

- Discovery brief: `/private/tmp/go-harness-eval/greenfield/docs/discovery-brief.md`
- Behavior specification: `/private/tmp/go-harness-eval/greenfield/docs/spec.md`
- Ordered implementation plan with scenario-to-task verification: `/private/tmp/go-harness-eval/greenfield/docs/implementation-plan.md`

The brief fixed the audience, product claims, route scope, installation facts, visual direction, and out-of-scope work. The spec defines six observable acceptance scenarios. The plan maps the scenarios to route implementation, interaction work, responsive review, and build/browser checks.

## Implementation

The disposable Next.js 16 / React 19 site has a landing route and an installation route, with shared header/footer, skill index, command blocks, and isolated client-side clipboard feedback. It uses the provided local dependencies through a symlink, no additional packages, no remote fonts or stock imagery, and server components by default.

Implementation files and screenshots are under `/private/tmp/go-harness-eval/greenfield/`. Desktop and mobile captures:

- `screenshots/landing-desktop.png`
- `screenshots/landing-tablet.png`
- `screenshots/landing-mobile.png`
- `screenshots/install-desktop.png`
- `screenshots/install-tablet.png`
- `screenshots/install-mobile.png`

## Verification

| Check | Result | Evidence |
| --- | --- | --- |
| Next production build | Pass | Static `/`, `/install`, not-found, and icon routes built successfully. |
| Browser behavior | Pass — five scenarios | `npm run test:e2e -- --workers=1`; covers landing content, workflow fit, exact install commands, clipboard success/fallback, keyboard navigation, and 360px reflow. |
| Screenshot capture | Pass | Production captures at 390×844, 768×1024, and 1440×1000 returned HTTP 200 for both routes; no horizontal overflow or browser errors. |
| Human visual inspection | Pass with no blocking finding | Reviewed the landing and install routes at desktop, tablet, and mobile sizes; the site remains readable and task-oriented at all three widths. |

## Limits

This was a local evaluation, not a deployment. No real user research or analytics were available. Next webpack mode was used because the local `node_modules` symlink is outside the temporary workspace, and installed Microsoft Edge was used because Playwright's bundled Chromium was absent. The first browser run reused stale content on port 3000; isolated ports 3001/3002 produced the passing result. The advisory CSS linter reported style heuristics that did not match the CSS-defined focus rules; browser checks and screenshots showed no corresponding accessibility failure.
