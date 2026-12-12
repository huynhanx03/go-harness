# React and Next.js implementation

Use this guide for React, Vite, and Next.js UI work, especially data loading, client/server boundaries, expensive components, state, and performance. Follow the repository's installed framework and version.

## Preserve the application architecture

- Inspect the route structure, feature boundaries, query and form libraries, server/client conventions, package versions, and existing loading and error handling before adding a new pattern.
- Keep route data, product rules, permissions, and mutations in the layer the application already assigns them to. UI components should receive state they can present and actions they can invoke.
- Reuse the established router, design system, and data-fetching mechanism. Avoid a second way to do the same thing on one screen.
- Keep URL state for navigation, search, filters, sort order, tabs, or pagination when users should be able to reload, share, bookmark, or navigate back to that state. Keep ephemeral hover, open-menu, and draft state local.

## Vite and client-rendered React

- Follow the current router and feature-module boundaries. Keep global shell, route data, and local view presentation in the layers used by neighboring screens.
- Start independent requests together where the existing data layer permits it. Preserve cancellation, cache, and error conventions; do not replace them with ad hoc effects.
- Derive values from props or state during render when they are pure. Use effects for synchronization with external systems, not for duplicating derived React state.
- Keep event-driven changes in event handlers. Use the existing form and validation libraries where present, and preserve field values and errors after recoverable failures.
- Split a heavy route or optional feature only when it improves the initial experience. Keep loading feedback stable and retain page context while the chunk loads.

## Next.js App Router

- Keep components server-rendered by default. Add a client boundary only for browser APIs, local interaction, or a client-only library that the task needs.
- Place the client boundary around the smallest interactive region. Pass only the data it needs; avoid serializing large objects or server-only values into client props.
- Start independent data reads before awaiting them sequentially. Use streaming, Suspense, and route-level loading or error boundaries where they improve useful feedback without creating unstable layout.
- Keep mutations in the framework's existing server action or route-handler conventions. Preserve authentication, authorization, validation, cache invalidation, and error behavior already established by the application.
- Use framework-supported image, font, metadata, and navigation features consistently with neighboring routes. Check both the development route and production build when changing rendering boundaries.
- Avoid mutable request-specific state in module scope. Confirm that cached or shared data is safe to reuse across users and requests.

## Prioritize performance work

Investigate in this order because these issues usually have greater user impact than small render micro-optimizations:

1. **Network waterfalls:** parallelize independent fetches and avoid awaiting a value before starting work that does not depend on it.
2. **Initial bundle:** remove unnecessary imports; defer a chart, editor, map, or other large feature until the route or user action needs it.
3. **Server and client work:** keep server-rendered content useful, reduce client-side JavaScript and serialization, and avoid blocking the first useful view on optional work.
4. **Repeated rendering:** inspect state subscriptions and expensive subtrees. Keep state close to where it is used and avoid broad context updates for local changes.
5. **Small JavaScript costs:** optimize loops, property access, and memoization only when profiling or a clear hot path shows that they matter.

- Avoid memoization, custom caches, virtualization, or manual DOM scheduling by default. Measure first or identify a concrete interaction that is slow.
- For long lists, use pagination, windowing, or browser rendering strategies only when item count and interaction needs justify them. Keep keyboard, find-in-page, and accessibility behavior in view.
- Reserve image and media dimensions to limit layout shift. Prioritize the main visual when needed and load below-the-fold media according to the project's image strategy.
- Keep fonts and third-party scripts from delaying the primary content. Respect existing performance budgets and telemetry.
- Preserve keyboard response and typing latency when filtering, searching, or rendering results. Defer expensive non-urgent updates only when it improves that measured interaction.

## React composition and state

- Keep component definitions stable and outside render functions unless a nested component is intentionally local and does not reset state unexpectedly.
- Split components around coherent behavior or a meaningful state boundary, not merely file length. Prefer composition when callers need different content structures.
- Keep controlled inputs responsive. Avoid expensive work on each keystroke; use deferred rendering or asynchronous search only when the result set or computation warrants it.
- Use transitions for non-urgent navigation or result updates when they preserve responsiveness and the UI communicates pending work. Never hide the current useful content without a reason.
- For reusable UI APIs, read [Component patterns](component-patterns.md). For URL-backed state and responsive data layouts, read [Page architecture](page-architecture.md) and [Responsive design](responsive-performance.md).

## Motion and route changes

- Prefer CSS transitions for simple state feedback. Use a framework or browser transition API only when it supports a real continuity relationship, such as a selected record becoming its detail view.
- Keep navigation and user input usable if a transition is unsupported or interrupted. Do not animate unrelated tabs as if they imply hierarchy.
- Animate compositor-friendly properties where practical, respect reduced motion, and avoid holding focus or confirmation until an animation finishes.
- Check route changes, browser back/forward, loading, errors, and focus restoration when the change affects navigation or overlays.

## Verify changes in context

Run the relevant formatter, type checker, focused behavior test, and production build according to repository conventions. Inspect the rendered route at the affected widths and with representative data. When work claims a performance improvement, report the measurement or benchmark used; source-level assumptions are not proof of faster behavior.
