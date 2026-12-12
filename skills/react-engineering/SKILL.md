---
name: react-engineering
description: Use when building, refactoring, or reviewing React components, hooks, state ownership, data flow, Next.js boundaries, or frontend performance. For visual direction and UI polish, use frontend-ui-ux.
---

# React Engineering

Build React features around clear state ownership, stable component contracts, truthful async states, and measured performance. Follow the project's React, router, data, form, and component-library conventions before introducing a new pattern.

## Workflow

1. Inspect the applicable `AGENTS.md` or `CLAUDE.md`, `package.json`, lockfile, route structure, nearby feature code, and existing query, form, and UI libraries. Confirm the installed React and framework versions before using version-specific APIs.
2. Classify the work: component behavior, reusable API, state flow, data loading, Next.js rendering boundary, or measured performance issue.
3. Trace each value to its source of truth. Keep server data, URL state, form drafts, and temporary interaction state distinct. Preserve loading, partial, empty, denied, and error states instead of coercing missing data into valid-looking defaults.
4. Read only the references that match the task:

   | Task | Read |
   | --- | --- |
   | Render behavior, hooks, state, effects, identity | [React foundations](references/react-foundations.md) |
   | Reusable components, props, composition, state ownership | [Component composition](references/component-composition.md) |
   | Queries, mutations, Vite, Next.js server/client boundaries | [Data and frameworks](references/data-and-frameworks.md) |
   | Waterfalls, bundles, rerenders, responsiveness, profiling | [Performance playbook](references/performance-playbook.md) |
   | React or Next.js APIs that differ by version | [Version-sensitive APIs](references/version-sensitive-apis.md) |

5. Implement the smallest change that fits the existing feature boundary. Reuse installed primitives and libraries. Add an abstraction when a second real use or a meaningful state boundary justifies it.
6. Verify the behavior at the layer that owns it. Follow repository test rules, exercise affected pending/error/empty/permission paths, and inspect the rendered route when UI behavior changes. Claim a performance improvement only with a before-and-after measurement.

For visual hierarchy, art direction, responsive styling, accessibility, shadcn styling, or screenshot critique, use `frontend-ui-ux`. When both visual design and React implementation change, use both skills and keep each concern in its owning guide.

## Review contract

Report concrete defects before refactor ideas. For each finding, include the source location, the user-visible or runtime consequence, and the smallest correction that preserves the current architecture. Confirm API contracts and representative fixtures before treating an optional schema field as a supported runtime omission. Label speculative performance ideas as experiments, not defects. Do not prescribe memoization, context, compound components, or a framework migration without a reason visible in the code or measurements.
