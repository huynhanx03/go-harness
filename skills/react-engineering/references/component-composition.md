# Component Composition

Use this guide when component props, reuse, context, or shared state are making a feature difficult to extend.

## Choose a useful boundary

Split components around a coherent visual or behavioral responsibility, a state owner, or a meaningful data-loading boundary. A page may own route data and arrange sections; a section presents one domain of that data; a control owns its local interaction. Keep one-off presentation local until it has a second real use or a separate behavior worth naming.

Before extracting a component, answer:

1. What does it own: data, state, behavior, markup, or styling?
2. Which values does the caller need to control?
3. Is the variation real, or is it an implementation detail?
4. Will extraction make the call site easier to read without hiding an important decision?

Do not build a generic component library to solve one screen. Do not keep a page monolithic when unrelated sections need different data, loading, permission, or interaction states.

## Design the smallest clear API

Use required, well-named props for required data and behavior. Extend native element props when the component really has the same semantics as that element. Prefer a discriminated union for mutually exclusive modes so impossible combinations cannot be expressed:

```tsx
type QueueActionProps =
  | { mode: "pause"; queueId: string; onPause: (queueId: string) => void }
  | { mode: "resume"; queueId: string; onResume: (queueId: string) => void }

function QueueAction(props: QueueActionProps) {
  if (props.mode === "pause") {
    return <Button onClick={() => props.onPause(props.queueId)}>Pause</Button>
  }

  return <Button onClick={() => props.onResume(props.queueId)}>Resume</Button>
}
```

Boolean props are useful for independent options such as `disabled` or `compact`. They become a design problem when several flags encode mutually exclusive product modes, create impossible states, or force nested branches across a large component. Replace that cluster with explicit variants or composition; do not remove harmless booleans merely to follow a rule.

Prefer `children` or named slots when callers arrange static content. Use a render prop when the component must give the caller changing data such as an item, index, or selection state:

```tsx
<QueueList
  queues={queues}
  renderItem={(queue) => <QueueRow key={queue.id} queue={queue} />}
/>
```

For an API with a small number of clear fixed variants, export explicit components such as `CreateQueueDialog` and `DeleteQueueDialog`. A shared implementation can still live underneath them.

## Compose complex controls selectively

Compound components fit when a control has multiple related parts, shared state, and consumers need to choose their arrangement, such as a tab system or a command menu. They are unnecessary when one component with a few clear props already expresses the feature.

When using a compound API:

- Put shared state in a provider at the smallest common boundary that includes every reader and action.
- Give context a typed, narrow contract. Split high-frequency values from stable actions only when updates or profiling show broad rerenders.
- Make invalid provider usage fail clearly rather than silently presenting an empty value.
- Keep keyboard behavior, focus management, IDs, and ARIA relationships inside the primitive that owns that interaction.
- Let children compose layout; do not make visual nesting the only way related actions can access shared state.

Do not add a generic `{ state, actions, meta }` context to every component. Use it only when multiple implementations genuinely need to provide the same UI contract. Do not lift state into global context merely because a sibling currently needs one value; first consider a common owner or a focused callback.

## Treat shadcn/ui as project code

Inspect the installed component source, `components.json`, aliases, Tailwind version, and local variants before copying or replacing a primitive. Keep the existing Radix or other accessible behavior. Extend a component through the project's variant helper and class-merging conventions; keep product-specific composition near the feature. Avoid a second design-system abstraction around shadcn components unless the product has a real cross-feature contract to enforce.

Choose native semantics first: a button performs an action, a link navigates, a form submits, a heading names a section, and a dialog manages focus. A styled `div` does not inherit the keyboard and accessibility behavior of those elements. Do not forward every prop to a DOM node if the component consumes it; filter implementation-only props.

## Keep forms and async actions coherent

For a controlled field, update the value directly from its event. Keep the field draft separate from the last saved server value when users need to edit or cancel. Put validation in the form or schema layer already used by the project. Associate each field with its label and error, preserve values after recoverable failures, and disable or announce pending actions according to existing product conventions.

Avoid disconnected callback props whose names do not reveal whether they receive a value, event, or entity ID. Use names such as `onOpenChange`, `onQueueSelect`, and `onSubmit`. Keep the event type explicit when the caller needs the browser event; otherwise pass the domain value.

### React references

- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
- [Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
