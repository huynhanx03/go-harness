# React Performance Playbook

Use this guide when a page feels slow, a bundle grows, a request chain blocks useful content, or a feature adds a heavy dependency.

Sections: limits, diagnosis order, request waterfalls, initial bundle, images and fonts, responsiveness, rendering and DOM work, evidence.

## Limits to meet

Use the project's own budget when it has one. Otherwise aim for these at the 75th percentile of real visits, phones and desktops counted separately:

| Metric | Limit | Usual cause when it fails |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | 2.5 s | Late data or image request, large initial JavaScript, blocking fonts |
| Interaction to Next Paint (INP) | 200 ms | Long tasks in handlers or rendering |
| Cumulative Layout Shift (CLS) | 0.1 | Media without dimensions, late banners, fallbacks of another size |

A lab run cannot measure INP by loading the page; perform the interaction. When you add a dependency, compare the production bundle before and after, and report the difference.

## Diagnose in impact order

| Order | Inspect | Evidence |
| --- | --- | --- |
| 1 | Request waterfalls | Start times and dependencies in the network trace |
| 2 | Initial JavaScript | Production chunk sizes, unused code |
| 3 | Server time and serialized data | Server timing, payload size, hydration |
| 4 | Repeated rendering | React Profiler, source of the state change |
| 5 | DOM size, layout, media | Browser performance trace |
| 6 | Small JavaScript work | A hot function in a CPU profile |

Choose the critical route and interaction, record a baseline on a production build, change the largest proven cost, then repeat the same scenario. If the gain is within noise, keep the simpler code.

## Remove request waterfalls

Start independent requests together:

```ts
const [overview, limits] = await Promise.all([
  getOverview(clusterId),
  getLimits(clusterId),
])
```

`Promise.all` fails as a whole. When the page should keep the overview although limits failed, use separate queries or streaming boundaries. With a partial dependency, start everything that can start:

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

Await a value where it is needed, not before a branch that ignores it. For client-rendered pages, move the first queries into the [route loader](data-and-frameworks.md#load-data-with-the-route).

## Reduce the initial bundle

- Split by route first. Then lazy-load a heavy chart, editor, map or rarely opened dialog, with a placeholder of the same size.
- Give a chunk that also fetches data its request early; otherwise the split adds a round trip.
- Read the production output before changing import style. Named imports from a tree-shakable package are fine in production.
- Do not add barrel files (`index.ts` that re-exports a folder) inside the app: the dev server has to load every file behind them. Import the file you need.
- Prefer CSS, a browser API or an installed library over a new package. Do not ship two libraries for the same job.
- Load analytics and other third-party scripts after the main content works, within the app's consent rules.
- Preload another route only on likely intent, such as hover or focus on its link.

### Vite

- In Vite 8 the bundler is Rolldown. Configure it under `build.rolldownOptions`; `build.rollupOptions` remains only as an alias. In Vite 7 and earlier use `build.rollupOptions`.
- Leave chunking to the defaults until the build output shows a problem. Then use `build.rolldownOptions.output.codeSplitting` in Vite 8.
- After a deploy, an open tab may ask for a chunk that no longer exists. Listen for `vite:preloadError`, reload once (guard against a loop), and serve the HTML with `Cache-Control: no-cache`.
- Measure with `vite build` and `vite preview`. The dev server says nothing about production size.
- `next/dynamic`, `next/image` and other Next.js APIs do not exist in a Vite app; use `React.lazy` or the router's lazy routes.

## Images and fonts

- Never lazy-load the LCP image. Put it in the initial HTML when you can and set `fetchpriority="high"` on that one image. Lazy-load images below the fold.
- Reserve the space of each image, embed and placeholder: give it its dimensions or an aspect ratio.
- Keep the project's font or a system stack. If a brand font is required, load as few files as possible, preferably one variable WOFF2, with a fallback and `font-display`. Do not load fonts through a CSS `@import`.

## Keep React responsive

Fix ownership before adding memoization:

1. Keep state next to the component that uses it.
2. Pass stable content as `children` to the component whose state changes.
3. Derive values during render instead of setting state in an Effect.
4. Split a context when its fast-changing part re-renders many readers. Memoize an object passed as a context value only for a measured cost, and list its real dependencies; an empty list freezes the value.

With React Compiler enabled, write plain code and add `useMemo` or `useCallback` only where you need exact control. Without it, memoize a measured expensive calculation, a stable prop for a memoized child, or a value another Hook depends on. Memoization is never required for correctness, and one always-new object defeats it.

- `useTransition` marks a state update as non-urgent. Its pending flag describes that update, not a request.
- `useDeferredValue` lets an expensive result lag behind the input. It does not reduce network requests; debounce the query value for that.
- Break up work that blocks the main thread for more than 50 ms.

## Bound rendering and DOM work

- Paginate or virtualize only when real row counts make rendering slow. Check keyboard use, screen readers, copy and browser find before virtualizing a table.
- Do not render heavy hidden subtrees that users rarely open.
- Do not alternate DOM reads and writes in a loop.
- Replace readable array code only when it shows up in a profile. Use a `Map` or `Set` for repeated lookups in large lists.

## Close with evidence

For any claimed improvement, report the route, interaction, data, build and device, and the numbers before and after. Then check that loading, error and empty states still behave.
