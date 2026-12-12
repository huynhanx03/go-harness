# React Foundations

Use this guide when a change depends on how React renders, retains state, runs effects, or handles user events.

## Render from a snapshot

A component receives one render's props and state and returns JSX. Keep that calculation pure: same inputs produce the same UI, and rendering does not mutate shared objects, write to storage, send requests, or perform DOM work. React may render more than once, especially in development Strict Mode. External work belongs in an event handler or an Effect that synchronizes with an external system.

State is a snapshot for the render that created an event handler. Calling a setter queues a later render; it does not change the local variable in that handler. Use an updater when the next value depends on the current value:

```tsx
function Selection({ ids }: { ids: string[] }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  function toggle(id: string) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id],
    )
  }

  return <SelectionList ids={ids} selectedIds={selectedIds} onToggle={toggle} />
}
```

Treat arrays and objects in state as immutable. Keep state minimal: store the input a person can change, then calculate summaries, filtered lists, flags, and labels from current props and state during render.

```tsx
const visibleQueues = queues.filter((queue) => queue.status === statusFilter)
const readyTotal = visibleQueues.reduce((total, queue) => total + queue.ready, 0)
```

Do not mirror a derived value into state from an Effect. That creates an extra render and allows the source and copy to disagree. State is appropriate when it represents a distinct user-editable draft, an interaction in progress, or an external value that React must subscribe to.

## Give each state one owner

Use the narrowest owner that can coordinate the required readers and writers.

| State | Usual owner |
| --- | --- |
| Hover, open menu, local draft | The component that uses it |
| State shared by siblings | Their nearest common owner |
| Deeply shared feature state | A feature provider or the project's store |
| Server response and refresh status | The established query cache or route data layer |
| Shareable filter, sort, pagination, or selected record | The URL or router state |
| Focus target or external object handle | A ref when rendering does not depend on it |

Avoid two authorities for the same value. In a controlled component, the caller owns `value` and receives `onValueChange`. In an uncontrolled component, the component owns its value and accepts an initial `defaultValue`. Do not sync one to the other in an Effect.

Keep the source state for async data with its status. A missing query result is not an empty result unless the API has succeeded with an empty collection. Prefer the query library's `isPending`, `isError`, and `data` contract over duplicate `isLoading`, `hasData`, and `hasError` booleans that can contradict one another.

## Use Effects for synchronization

An Effect connects React to something outside React: a subscription, timer, imperative widget, browser API, or manually managed network request when the project has no data layer for it. Its dependencies describe the reactive values that synchronization uses. Add cleanup to undo subscriptions, timers, or requests when dependencies change or the component unmounts.

```tsx
import { useEffect, useRef, useState } from "react"

function ResizeReadout({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLElement>(null)
  const [width, setWidth] = useState<number | null>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width))
    })
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={containerRef}>
      {children}
      <output>{width === null ? "Measuring" : `${width}px wide`}</output>
    </section>
  )
}
```

Before adding an Effect, ask whether the work is actually a consequence of a user action. Submitting a form, deleting a row, or showing a confirmation belongs in the event handler or mutation path; storing an extra `submitted` flag and reacting to it in an Effect can repeat the action when unrelated dependencies change.

For Effects that are justified:

- Include every reactive value the Effect reads. Do not silence the hooks linter or use a ref helper to conceal a missing dependency.
- Prefer moving non-reactive helper objects inside the Effect over memoizing them only to stabilize an Effect dependency.
- Make setup and cleanup safe to repeat. Strict Mode intentionally exposes Effects that leak or assume they run exactly once.
- Use `useLayoutEffect` only when a DOM measurement or update must happen before paint to prevent a visible jump. Prefer `useEffect` otherwise.
- Prefer the project's query or router data layer for server data. A hand-written fetch Effect must handle cancellation or stale responses, errors, and unmounting.

## Preserve identity intentionally

React uses component type, position, and keys to decide which state belongs to which rendered item. Use stable domain identifiers as list keys when items can be inserted, removed, filtered, or reordered. Array indexes are suitable only for fixed, non-reorderable content. A changed key can intentionally reset a form or editor when its entity changes; use that behavior deliberately.

Define reusable components at module scope. A component function declared inside another component gets a new identity on every parent render and can reset its subtree state. Extract it when it has a coherent responsibility; do not split markup into components solely to reduce line count.

Use explicit conditional branches when a numeric value can be zero. `count && <Badge />` renders the number `0` when the count is zero; use `count > 0 ? <Badge /> : null` when zero means no badge.

## Keep server rendering predictable

Effects do not run during server rendering. Do not read `window`, `document`, or `localStorage` during render unless the component is guaranteed to be client-only. Avoid using client-only preferences to produce markup that disagrees with the server's initial markup. Follow the app's established hydration strategy for theme, locale, and persisted preferences.

### React references

- [Render and Commit](https://react.dev/learn/render-and-commit)
- [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)
