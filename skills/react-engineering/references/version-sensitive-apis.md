# Version-Sensitive React and Next.js APIs

Read this guide only when code depends on an API whose availability or behavior changes by React or Next.js version. Check the installed dependency and current project configuration; do not infer the version from a remembered example.

## Compatibility check

Inspect `react`, `react-dom`, `next`, their lockfile versions, the router mode, compiler settings, and relevant lint rules. Keep new code compatible with the deployed version and the project's supported browsers. When an API is not available or configured, use the established equivalent instead of upgrading dependencies as an incidental refactor.

| Feature | Compatibility decision |
| --- | --- |
| `ref` passed as a normal prop | React 19+. React 18 function components that expose refs use `forwardRef`. |
| `<Context value={...}>` provider shorthand | React 19+. Older versions use `<Context.Provider value={...}>`. |
| `useContext(Context)` | Supported; remains a valid standard API. |
| `use(Context)` | React 19 API for reading a context or a cached Promise during render. It has different Suspense behavior and is not a replacement instruction for every `useContext` call. |
| `useEffectEvent` | Confirm support in the installed React and hooks linter. Use only for non-reactive logic called locally from an Effect; never to hide a dependency or pass it as a component callback. |
| `<Activity>` | Confirm the installed React includes it and that preserving hidden subtree state is desired. It is not a default replacement for conditional rendering. |
| React Compiler or compiler directives | Use only when configured and supported by the build. Do not add directives to a project that does not compile them. |
| Next.js caching, server actions, and route APIs | Follow the installed Next.js version, router mode, and project configuration. Older examples may have different defaults. |

## React 18 and 19 examples

React 19 allows a function component to accept `ref` as a prop:

```tsx
type SearchInputProps = React.ComponentProps<"input">

function SearchInput({ ref, ...props }: SearchInputProps) {
  return <input ref={ref} {...props} />
}
```

In a React 18 project, expose the ref through `forwardRef` as its existing components do. Do not modernize a shared library API without checking its peer dependency range and consumers.

React 19 also permits the context object itself as a provider. The hook remains familiar:

```tsx
function ThemeLabel() {
  const theme = useContext(ThemeContext)
  return <span data-theme={theme}>Current theme</span>
}
```

`use(Context)` is useful for patterns that need its conditional-call capability, and `use(promise)` integrates with Suspense when passed a stable, cached Promise. Creating a new Promise in a client component's render can repeatedly suspend. Prefer a framework or query library that owns data caching for ordinary application requests.

`useEffectEvent` has a narrow purpose: an Effect may need to read the latest value for event logic without resubscribing. Keep actual synchronization inputs in the dependency list. The API is not a general stable callback and cannot be called from rendering or passed to a child component.

## Keep framework migration out of feature work

Do not copy a Next.js Server Component pattern into a Vite SPA, or a Vite query hook into a server component without a client boundary. Do not copy cache defaults, dynamic import APIs, resource hints, or route conventions across versions. Verify a version-sensitive decision against the installed project's official docs and test its production build.

### Official references

- [React `useContext`](https://react.dev/reference/react/useContext)
- [React `use`](https://react.dev/reference/react/use)
- [React `useEffectEvent`](https://react.dev/reference/react/useEffectEvent)
- [React `Activity`](https://react.dev/reference/react/Activity)
- [Next.js App Router](https://nextjs.org/docs/app)
