# React Data and Frameworks

Use this guide when a React feature loads, caches, mutates or streams data.

Sections: data owner, TanStack Query, route loading, Next.js App Router, failures and mutations.

## Find the existing data owner first

Look at neighboring routes and hooks. The project may use a router loader, TanStack Query, SWR, Server Components or its own API client. Use the same path. Do not create a second cache or request convention for one screen.

| Value | Keep it in |
| --- | --- |
| Server response, freshness, retry, invalidation | The query cache or route data layer |
| Search, filters, sort, page, selected tab or record | URL search params, so reload, share and back work |
| Unsaved input, an open popover | Local component state |
| State read across routes | The established store or provider |
| Authorization decision | The server; the UI only presents it |

Do not copy query data into `useState` to render it; the copy goes stale after polling, navigation or a mutation. To edit server data, model an explicit draft with save and cancel.

## TanStack Query in a client-rendered app

**Define each query once.** Put key, function and freshness in one shared options helper, and use it from components, loaders and cache updates. Two components with hand-written keys drift apart.

```tsx
import { queryOptions, useQuery } from "@tanstack/react-query"

export function getQueueHealthQuery(api: QueueApi, clusterId: string) {
  return queryOptions({
    queryKey: ["clusters", clusterId, "queue-health"],
    queryFn: ({ signal }) => api.getQueueHealth(clusterId, { signal }),
    staleTime: 30_000,
  })
}

function QueueHealth({ api, clusterId }: Props) {
  const query = useQuery(getQueueHealthQuery(api, clusterId))

  if (query.data === undefined) {
    if (query.isPending) return <QueueHealthSkeleton />
    return <QueueHealthError onRetry={() => void query.refetch()} />
  }

  return (
    <>
      {query.isRefetchError ? <InlineRefreshWarning onRetry={() => void query.refetch()} /> : null}
      {query.data.queues.length === 0 ? <EmptyQueueHealth /> : <QueueHealthTable queues={query.data.queues} />}
    </>
  )
}
```

- **Key:** include every value that changes the result: account, tenant, entity, filter, page.
- **`staleTime`:** the default is 0, so data refetches on each new mount, on window focus and on reconnect. Set a project default from how fast the data really changes, and override it per query. Reach for the `refetchOn…` switches only after that.
- **Retries:** a failed query retries three times before it shows an error. Turn that off for errors a retry cannot fix, such as 403 or 404.
- **Mutations:** invalidate or update the affected keys, following the project's convention.
- **Search as you type:** debounce the value that goes into the key.

## Load data with the route

A component that fetches after it renders, inside a chunk that loads on demand, costs two round trips in a row. Where the router has loaders:

- Start the route's queries in its loader through the same options helper. Await the data the page cannot render without; start the rest without awaiting.
- Split code by route, and let the router load the chunk and the data together.
- Keep reading through `useQuery` in the component, so caching, refetching and errors stay in one place.
- Check the installed version for the client method that fills the cache. Recent TanStack Query 5 releases replace `prefetchQuery` and `ensureQueryData` with `queryClient.query`.
- Several suspending queries in one component run one after another. Use `useSuspenseQueries` to start them together.

Let independent queries fail independently when the rest of the page is still useful. Keep query status next to the data each section owns.

Fetch in an Effect only when the app has no router or query layer. Then ignore stale responses, cancel where possible, and expose pending and error states. Never create a request or a new Promise during render.

## Next.js App Router

Read the installed version and route conventions first. Pages and layouts are Server Components by default. Keep static work, data access and authorization on the server, and put a client boundary around the smallest region that needs state, handlers, Effects or browser APIs.

```tsx
// app/clusters/[clusterId]/page.tsx
export default async function ClusterPage({ params }: { params: Promise<{ clusterId: string }> }) {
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

- Pass client components the smallest serializable props. Keep credentials, service clients and large records on the server.
- A hidden button is not authorization: server actions and route handlers authenticate, authorize and validate for themselves.
- Start independent reads before awaiting any of them. Put Suspense around the slow region, with a fallback of the same size.
- Caching rules change between versions, route modes and configurations. Check the installed version's docs before choosing fetch cache options, `use cache`, tags or revalidation, and never assume a cached value is safe to share between users.
- Keep no request-specific mutable state at module scope.

## Keep failures and mutations honest

- Decide whether a failed section makes the whole page unusable, and place the error boundary to match.
- `data ?? []` and `data ?? 0` turn "unknown" into a real empty or zero. Use them only after success is known.
- Keep retry next to the region that failed.
- Update optimistically only when the UI can restore the old value and explain the failure.
- An optional schema field does not prove the endpoint omits it. Check the contract: keep an unknown state when omission is valid, otherwise validate at the parsing boundary.
- Add Suspense, a Promise cache or server actions only when the framework and the interaction gain from them.
