# Component Composition

Use this guide when choosing, reusing, extracting or designing a component.

Sections: reuse order, shadcn/ui as project code, repeated Tailwind markup, boundaries, API design, compound controls, forms.

## Reuse before building

Work down this list and stop at the first match:

1. **The repository.** Search for the behavior, not only the name: shared components, neighboring features, hooks and query helpers.
2. **The installed library.** Check its source folder and exports for the component, variant or prop.
3. **The library's registry or docs**, when the library is already in use. Read the current docs for that component before adding it.
4. **Native HTML** plus existing tokens, when a small element covers the need.
5. **A custom component**, only when the steps above leave a real gap. Say which gap.

Do not add a second component library to get one component.

For shadcn/ui (a `components.json` file exists), use the project's package runner:

```bash
npx shadcn@latest info --json          # base, aliases, Tailwind version, installed components
npx shadcn@latest search @shadcn -q "date"
npx shadcn@latest docs combobox        # links to the docs for this project's setup
npx shadcn@latest add combobox --dry-run
```

`add` writes source files and may add packages. Preview with `--dry-run`, and use `--diff` when the component already exists so local edits survive. Never pass `--overwrite` on your own. Then read the added files. If a shadcn skill is installed, let it lead on commands and markup rules.

## Work with shadcn/ui as project code

- **Shared look:** edit the component's variants in the project's `ui` folder. **One place only:** pass `className` for layout such as width or margin, not for new colors or type.
- **Check `base` in the project info.** Component APIs differ by primitive library. Radix composes with `asChild` and its accordion takes `type`; Base UI composes with `render` and its accordion takes `multiple`.
- **Selection:** a native select for a short plain list, `Select` for styled or rich items, `Combobox` when users need to search.
- **Overlays:** `AlertDialog` to confirm a destructive action, `Dialog` for a contained task. Give each one a title.
- **Tables:** check the installed TanStack Table major. Version 8 uses `useReactTable`; version 9 uses `useTable` with an explicit feature list, which keeps unused features out of the bundle.
- Do not wrap every primitive in a second in-house layer unless several features need the same extra contract.

## Keep Tailwind markup from repeating

- When the same markup and classes appear at a second real use, extract a component. Within one list, map over data instead of copying the markup.
- Prefer a component over an `@apply` class: it also carries structure, states and accessibility.
- Write complete class names. Tailwind cannot see names assembled from strings, so map each variant to a full class.
- Space siblings with `flex` or `grid` plus `gap-*` rather than `space-y-*`.
- Use semantic tokens such as `bg-background` and `text-muted-foreground`, not a raw color plus a manual `dark:` pair.
- Replace a removed outline with a `focus-visible` ring. In Tailwind 4 use `outline-hidden`: `outline-none` now also removes the outline that forced-colors mode relies on.
- List transitioned properties (`transition-colors`, `transition-opacity`) instead of `transition-all`.

## Choose a useful boundary

Split where responsibility changes: a visual or behavioral unit, a state owner, or a data-loading region. A page owns route data and arranges sections, a section presents one part of that data, a control owns its local interaction. File length alone is not a reason to split.

Before extracting, answer: what does it own, what must the caller control, is the variation real, and will the call site read better?

- Keep feature decisions (permissions, thresholds, fetching) out of shared primitives.
- With one real use, keep the component local. With two, check that both fit without caller-specific CSS patches.

## Design the smallest clear API

Use required, well-named props for required data. Extend native element props only when the component has the same meaning as that element, and do not forward props the component consumes. When modes exclude each other, use a discriminated union so impossible combinations cannot be written:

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

Independent booleans such as `disabled` or `compact` are fine. Several flags that encode one mode are not; replace them with variants or separate components.

Use `children` or named slots when callers arrange static content. Use a render prop when the component must hand data back:

```tsx
<QueueList
  queues={queues}
  renderItem={(queue) => <QueueRow key={queue.id} queue={queue} />}
/>
```

For a reusable control, settle these before writing it: who owns the value (caller or component), what is blocked while pending, how selection and errors are exposed beyond color, and which keys work. Leave out states no caller can reach.

Name callbacks after what they deliver: `onOpenChange`, `onQueueSelect`, `onSubmit`. Pass the domain value unless the caller needs the browser event.

## Compose complex controls selectively

Compound components fit when parts share state and callers choose the arrangement, such as tabs or a command menu. One component with a few props is simpler for everything else. When you do use them:

- Put the provider at the smallest boundary that contains every reader, and fail clearly when it is missing.
- Keep the context contract narrow and typed. Split fast-changing values from stable actions only when profiling shows broad re-renders.
- Leave keyboard behavior, focus, IDs and ARIA inside the primitive that owns the interaction.

Do not lift state to global context because one sibling needs a value; try a common owner first.

## Keep forms coherent

- Use the project's form and schema library. Read the text from the event: `onChange={(event) => setName(event.target.value)}`.
- A controlled input pays off when something reads the value while the user types. Otherwise an uncontrolled field read on submit is fine.
- Keep the draft separate from the last saved server value when users can edit and cancel.
- Tie each field to its label and error, keep values after a recoverable failure, and block duplicate submits while pending.
