# Version-Sensitive React and Next.js APIs

Read this guide when code depends on an API that changes by version, or when setting up React Compiler. Check the installed version in the lockfile; do not infer it from a remembered example. If an API is missing, use the established equivalent. Upgrading is a separate change.

| Feature | Available | Decision |
| --- | --- | --- |
| `ref` as a normal prop | React 19 | On React 18, expose refs with `forwardRef`. |
| `<ThemeContext value={...}>` | React 19 | Older versions use `<ThemeContext.Provider value={...}>`. |
| `use(context)`, `use(promise)` | React 19 | `useContext` stays valid. Choose `use` when it must be called conditionally or must read a cached Promise. |
| `useEffectEvent` | React 19.2 | Only for event logic that an Effect calls and that must not re-run it. Do not hide a real dependency, call it during render or pass it to a child. |
| `<Activity>` | React 19.2 | Hides a subtree and keeps its state. Not a default replacement for conditional rendering. |
| `<ViewTransition>` | React 19.3 | For real continuity between two views. Older versions: CSS or no transition. |
| React Compiler | React 17 or later, best on 19 | See below. |
| React Server Components | Patched releases only | Packages before 19.0.4, 19.1.5 and 19.2.4 have known security holes; use the latest patch of the installed line. An app without React server code is not affected. |
| `next/image` `preload` | Next.js 16 | Replaces the deprecated `priority` prop. |
| `error.tsx` `retry` | Next.js 16.3 | Preferred over `reset` when the failed content must be fetched again. |
| Next.js caching, server actions, route APIs | Varies | Follow the installed version, router mode and configuration. |

## React Compiler

**New app:** turn it on from the start. **Existing app:** use it only when it is already configured, or when the task is to adopt it. Never add it as a side effect of a feature. Leave existing `useMemo` and `useCallback` calls alone unless you test their removal.

Vite with `@vitejs/plugin-react` 6 or later needs the dev dependencies `babel-plugin-react-compiler` and `@rolldown/plugin-babel`:

```js
// vite.config.js
import { defineConfig } from "vite"
import react, { reactCompilerPreset } from "@vitejs/plugin-react"
import babel from "@rolldown/plugin-babel"

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
})
```

Earlier plugin versions take it inline: `react({ babel: { plugins: ["babel-plugin-react-compiler"] } })`. The compiler must be the first Babel plugin. React 17 and 18 need extra configuration; check the compiler docs.

Turn on the `recommended` preset of `eslint-plugin-react-hooks` as well. It reports code the compiler has to skip, and it helps even without the compiler. Fix the code instead of silencing the rule.

## React 18 and 19 examples

React 19 passes `ref` like any other prop:

```tsx
type SearchInputProps = React.ComponentProps<"input">

function SearchInput({ ref, ...props }: SearchInputProps) {
  return <input ref={ref} {...props} />
}
```

Before changing a shared library component this way, check its peer dependency range and its consumers.

`use(promise)` needs a stable, cached Promise. A Promise created during a client render suspends again and again; let the framework or query library own it.

## Keep framework patterns apart

Do not copy a Server Component pattern into a Vite SPA, or a query hook into a Server Component. Cache defaults, dynamic import APIs, resource hints and route conventions do not carry over between frameworks or major versions. Check the installed version's docs and test the production build.
