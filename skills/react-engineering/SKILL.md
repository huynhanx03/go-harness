---
name: react-engineering
description: Builds, refactors and reviews React code in Vite or Next.js, covering components, hooks, state, data fetching, forms, bundle size and speed. Use when the user works on .tsx or .jsx files, pastes a React error, warning or diff, or reports a slow page, extra re-renders, repeated requests or a large bundle. For layout, visual style, accessibility and charts, use frontend-ui-ux.
---

# React Engineering

Build React features with one owner per piece of state, reused components, honest async states and measured performance. Follow the project's React, router, data, form and component conventions before adding a new one. Repository instructions win over every default here.

## Workflow

1. Read the repository instructions, `package.json`, the lockfile, `components.json` when present, and one neighboring feature. Note the installed major versions of React, the framework, the query library and Tailwind; examples below depend on them.
2. Look for the component, hook, query or helper that already does the job. Follow the [reuse order](references/component-composition.md#reuse-before-building) before writing a new one.
3. Trace each value to its source of truth. Keep server data, URL state, form drafts and temporary interaction state apart.
4. Read only the reference the task needs:

   | Task | Read |
   | --- | --- |
   | Rendering, hooks, state ownership, Effects, keys | [React foundations](references/react-foundations.md) |
   | Reuse order, shadcn/ui, Tailwind repetition, component APIs | [Component composition](references/component-composition.md) |
   | Queries, mutations, route loaders, Vite SPA, Next.js boundaries | [Data and frameworks](references/data-and-frameworks.md) |
   | Speed limits, waterfalls, bundles, images, fonts, re-renders | [Performance playbook](references/performance-playbook.md) |
   | APIs that differ by version, React Compiler setup | [Version-sensitive APIs](references/version-sensitive-apis.md) |

5. Make the smallest change that fits the feature. Extract a component or hook at its second real use, not before.
6. Verify at the layer that owns the behavior. Exercise the pending, empty, error and permission paths the change touches, look at the rendered route when the UI changed, and claim a speed-up only with a before-and-after measurement.

When a choice is unclear and nobody can answer, copy the nearest existing feature, state the assumption and continue. Stop only for a destructive step, or for a dependency or framework upgrade the request did not ask for.

## Review

Report defects before refactor ideas. For each one give the location, what the user or runtime experiences, and the smallest correction that keeps the current architecture. "No findings" is a valid result.

Before calling an optional field a runtime gap, check the API contract and a representative fixture. Label unmeasured performance ideas as experiments. Do not ask for memoization, context, compound components or a migration without a reason visible in the code or in a measurement.
