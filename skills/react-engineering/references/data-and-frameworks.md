# React Data and Frameworks

Use this guide when a React feature loads, caches, mutates, or streams data. Keep the framework and installed data layer in charge of their supported behavior.

## Find the existing data owner first

Inspect neighboring routes and hooks before fetching. A project may use a router loader, TanStack Query, SWR, server components, or an application-specific API client. Use the same path unless the task identifies a concrete gap. Do not create a second cache or request convention for one screen.

Keep one source of truth for each value:

| Value | Keep it in |
| --- | --- |
| Server response, freshness, retry, invalidation | The query cache or route data layer |
| Search filters users should share or revisit | URL/router search params |
| Unsaved input or an open popover | Local component state |
| Product-wide state read across routes | The established application store or provider |
| Authorization decision | Server or trusted service layer, with UI gating as presentation |

Do not copy query data into `useState` just to render it. A second copy can go stale after polling, route changes, or mutations. If the user is editing server data, model an explicit draft and its save/cancel behavior.

## Vite and client-rendered React

In Vite, follow the router's loaders, search state, and query hooks. For TanStack Query, keep query keys complete and stable: include every account, tenant, entity, filter, or page value that changes the result. Pass the supplied abort signal through to the API client when supported. Invalidate or update the right cache after a mutation using existing project conventions.

```tsx
function QueueHealth({ api, clusterId }: Props) {
  const query = useQuery({
    queryKey: ["clusters", clusterId, "queue-health"],
    queryFn: ({ signal }) => api.getQueueHealth(clusterId, { signal }),
  })

  if (query.data === undefined) {
    if (query.isPending) return <QueueHealthSkeleton />
    return <QueueHealthError onRetry={() => void query.refetch()} />
  }

  return (
    <>
      {query.isRefetchError ? <InlineRefreshWarning onRetry={() => void query.refetch()} /> : null}
      {query.data.queues.length === 0 ? (
        <EmptyQueueHealth />
      ) : (
        <QueueHealthTable queues={query.data.queues} />
      )}
    </>
  )
}
```

Independent queries should be allowed to report independent outcomes when a page can still help with partial data. Do not make a healthy overview disappear because an optional panel failed. Keep query status next to the data each section owns. A successful empty result, an unrequested result, pending data, and an error are different states.

Use an Effect for a manually managed request only when the app has no suitable router or query layer and the request truly synchronizes with the mounted component. In that case, prevent stale responses from overwriting newer input, cancel work where possible, and expose pending and error states. Do not fetch in render or create a new Promise on every render.

## Next.js App Router

Read the installed Next.js version and route conventions first. In App Router, pages and layouts are server components by default. Keep static, data-access, and authorization work on the server when possible. Add a client boundary for state, event handlers, Effects, browser APIs, or a client-only dependency, and keep that boundary around the smallest interactive region.

```tsx
// app/clusters/[clusterId]/page.tsx
export default async function ClusterPage({ params }: PageProps) {
  const { clusterId } = await params
  const cluster = await getCluster(clusterId)

  return (
    <main>
      <ClusterHeading cluster={cluster} />
      <QueueControls clusterId={cluster.id} initialQueues={cluster.queues} />
    </main>
  )
}
```

In a client component, accept the smallest serializable props needed for interaction. Do not send server credentials, service clients, or large records to the browser. A client-side hidden button is not authorization: server actions and route handlers must authenticate, authorize, and validate their inputs themselves.

Start independent server reads before awaiting them sequentially. If one value depends on another, start independent work as early as possible and await only at the dependency point. Use Suspense where the product can show a useful stable shell while a specific region loads; place the boundary around that region and provide a fallback with matching geometry. Keep SEO-critical or layout-defining content available as needed.

Caching and invalidation rules vary by Next.js version, route mode, and configuration. Inspect the current project configuration and official docs for the installed version before choosing `fetch` cache options, `use cache`, tag invalidation, or route revalidation. Never assume a fetch is shared safely across users. Avoid request-specific mutable state at module scope.

## Keep failures and mutations honest

- Decide whether each section fails independently or whether the page is unusable when its data fails. Reflect that choice in the boundary.
- Do not use `data ?? []` or `data ?? 0` until success is known when that fallback would turn unknown into a real empty or zero state.
- Keep retry and refresh attached to the failed or stale region when other content remains useful.
- For writes, preserve authorization and validation at the trusted layer. Reuse the application's form/mutation APIs and invalidate the data they affect.
- Use optimistic updates only when the product can explain failure and restore the previous value. Preserve pending, success, and rollback behavior.
- Do not introduce Suspense, a custom Promise cache, or server actions just to appear modern. Use them when the installed framework and product interaction benefit from them.
- An optional schema field does not prove that the endpoint normally omits it. Check the API contract and representative fixtures. If omission is valid, preserve an unknown state; if the endpoint requires the field, validate that contract at the parsing boundary.

### Official references

- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js Data Fetching](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Next.js Caching](https://nextjs.org/docs/app/getting-started/caching)
- [React `use` API](https://react.dev/reference/react/use)
