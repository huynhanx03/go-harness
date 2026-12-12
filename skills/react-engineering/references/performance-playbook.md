# React Performance Playbook

Use this guide when a page feels slow, a bundle is too large, a request chain blocks useful content, or rendering work is measurable. Performance work starts with the user's slow interaction and observed cost, not with a list of fashionable hooks.

## Diagnose in impact order

| Priority | Inspect | Evidence to collect |
| --- | --- | --- |
| 1 | Network and async waterfalls | Request start times, dependencies, route timing |
| 2 | Initial JavaScript and heavy features | Production chunk report, feature usage, load trace |
| 3 | Server/client work and serialized data | Server timing, client payload, hydration and interaction traces |
| 4 | Repeated rendering and broad subscriptions | React Profiler, state/context update source, slow interaction |
| 5 | DOM size, layout, paint, media | Browser performance trace and rendered list/image size |
| 6 | Small JavaScript work | Profiled hot function or reproducible CPU sample |

Choose the user's critical route and interaction, capture a baseline in a production-like build on a representative device/network, and record the metric being improved. Change the largest evidenced bottleneck first. Re-run the same scenario; source-level elegance alone does not prove the interface is faster.

## Remove request waterfalls

Start independent I/O together. Use `Promise.all` when the result is all-or-nothing and errors should be handled together:

```ts
const [overview, limits] = await Promise.all([
  getOverview(clusterId),
  getLimits(clusterId),
])
```

If the page should keep overview data visible when limits fail, keep those requests in separate query or streaming boundaries instead of joining them into one failure domain. For partial dependencies, start independent work before awaiting the dependent result:

```ts
const clusterPromise = getCluster(clusterId)
const settingsPromise = getSettings(clusterId)
const queuesPromise = clusterPromise.then((cluster) => getQueues(cluster.vhost))

const [cluster, settings, queues] = await Promise.all([
  clusterPromise,
  settingsPromise,
  queuesPromise,
])
```

Avoid awaiting a value before a branch that does not need it. Place the await at the point its value is required. Do not add a dependency such as `better-all` unless the project already uses it or partial dependency scheduling materially improves the request graph.

## Reduce initial bundle cost

- Inspect production output before changing import style. Use the package's supported entry points and the project's bundler/framework guidance; barrel files are not automatically harmful when the toolchain tree-shakes them.
- Lazy-load a genuinely heavy chart, editor, map, or dialog when it is not needed for the initial route. Keep a meaningful loading placeholder and test the interaction that loads it.
- Defer optional analytics or third-party widgets until after the primary content is usable, following the app's consent and telemetry rules.
- Preload a code-split route or module only when user intent makes it likely and the preload cost is acceptable. Do not preload every destination.
- Avoid duplicating libraries or importing a second component system for a small feature.

The correct API differs by framework and bundler. Use the installed Vite/Rollup, webpack, Turbopack, or Next.js conventions rather than copying `next/dynamic` into a Vite app.

## Keep React responsive

Prefer local state to a provider that rerenders a large subtree. Use composition to keep stable children outside the component whose small state changes. Split a frequently changing context only when its subscribers or profiler trace show a meaningful cost. Derive display values during render instead of using Effects that create a second render cycle.

Use memoization as an optimization, never as required state or correctness:

- `useMemo` may help a measured expensive calculation, a stable prop to a memoized child, or a value that must be stable for another Hook dependency.
- `useCallback` may help when a stable callback prevents real downstream work or is required by an API contract. It is not needed for every handler.
- `React.memo` can skip work when props are stable, but context and local state can still update the component.
- A single always-new object or function can defeat a memoized boundary. Fix state ownership and prop shape before adding custom comparators.
- If React Compiler is enabled, inspect its configuration before adding manual memoization or directives.

Use `useTransition` for a non-urgent React state transition that should not block urgent input or navigation feedback. Its pending state describes that transition; it is not a general fetch-status replacement. Keep request loading and errors in the query/router layer. Use `useDeferredValue` when an expensive rendered result can lag behind a responsive input; it does not debounce or cancel network requests.

For search, keep the input responsive and defer or schedule only the expensive result work. If server requests need debouncing, cancellation, or deduplication, use the project's data layer and query-key conventions.

## Bound rendering and DOM work

- Use pagination or virtualization only when the real row count and interaction make full rendering costly. Check keyboard navigation, screen-reader behavior, selection, copy/paste, and browser find before choosing a virtualized table.
- Avoid rendering hidden heavy subtrees when they are rarely used. Keep state across hide/show only when preserving user work is desired and the installed React version supports the needed API.
- Reserve image and media dimensions and follow the framework's image-loading guidance to reduce layout shifts.
- Avoid layout-thrashing loops that repeatedly read and write DOM geometry. Batch imperative DOM work and use animation-frame scheduling only for a measured browser interaction.
- Profile slow array work before replacing readable transformations with hand-written loops. Use a `Map` or `Set` when repeated keyed lookups are a demonstrated cost, not to optimize a small one-pass array.

## Close with evidence

Record the baseline and result for any claimed performance fix: same route, same interaction, same fixture, comparable build and device conditions, and the measured change. If the result is not repeatable or the improvement is within noise, keep the simpler implementation. Also verify correctness, loading states, error behavior, and responsive interaction after optimization.

### References

- [React `memo`](https://react.dev/reference/react/memo)
- [React `useMemo`](https://react.dev/reference/react/useMemo)
- [React `useTransition`](https://react.dev/reference/react/useTransition)
- [React `useDeferredValue`](https://react.dev/reference/react/useDeferredValue)
- Vercel Agent Skills `react-best-practices`: async, bundle, server, client-data, rerender, render, JavaScript, and advanced-pattern rule families.
