# Sources: frontend

Files are relative to `skills/`. UI is `frontend-ui-ux/`, RE is `react-engineering/`. The format is described in [README](README.md). Versions seen on the day of the check: React 19.3, Vite 8.4, TanStack Query 5.108, TanStack Table 9.3, Next.js 16.3, Tailwind CSS 4, shadcn CLI 4. Rules without a row are design judgment or older text that was checked and kept.

## React and data

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Reuse order: installed component, then registry, then custom | RE component-composition; UI SKILL | The steps before the registry are general practice; the commands need a `components.json` | https://ui.shadcn.com/docs/skills | 2026-12-25 |
| Preview an existing component with `--diff`; no `--overwrite` without approval | RE component-composition | shadcn CLI | https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md | 2026-12-25 |
| Edit the component source for a shared look; `className` for layout | RE component-composition | shadcn/ui | https://ui.shadcn.com/docs , https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/rules/styling.md | 2026-12-25 |
| `asChild` and accordion `type` (Radix), `render` and `multiple` (Base UI) | RE component-composition | Depends on `base` in the project info | https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/rules/base-vs-radix.md | 2026-12-25 |
| Native select, `Select` or `Combobox` | RE component-composition; UI interaction-accessibility | Short plain list, rich items, long list | https://ui.shadcn.com/docs/components/radix/native-select | 2026-12-25 |
| `useReactTable` in version 8, `useTable` with a feature list in version 9 | RE component-composition | By installed TanStack Table major | https://ui.shadcn.com/docs/components/radix/data-table | 2026-12-25 |
| Extract a component for repeated utilities | RE component-composition | Loops and one-off markup do not need one | https://tailwindcss.com/docs/styling-with-utility-classes | 2026-12-25 |
| Complete class names only | RE component-composition | Tailwind | https://tailwindcss.com/docs/detecting-classes-in-source-files | 2026-12-25 |
| `gap` instead of `space-y`; `outline-hidden` instead of `outline-none` | RE component-composition | `outline-*` change: Tailwind 4. `space-*` selector change: Tailwind 4 | https://tailwindcss.com/docs/upgrade-guide | 2026-12-25 |
| Read the value from the event; uncontrolled fields are valid | RE component-composition | Forms | https://react.dev/reference/react-dom/components/input | 2026-12-25 |
| Context after props and `children` | RE react-foundations | Always | https://react.dev/learn/passing-data-deeply-with-context | 2026-12-25 |
| Shared `queryOptions` helper | RE data-and-frameworks | TanStack Query 5 | https://tanstack.com/query/latest/docs/framework/react/guides/query-options | 2026-12-25 |
| `staleTime` first, `refetchOn…` after; three retries by default | RE data-and-frameworks | TanStack Query 5. Skipping retries for 403 and 404 is own judgment | https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults | 2026-12-25 |
| Start queries in the route loader; await only critical data | RE data-and-frameworks | The router has loaders | https://tanstack.com/query/latest/docs/framework/react/guides/prefetching | 2026-12-25 |
| `queryClient.query` replaces `prefetchQuery` and `ensureQueryData` | RE data-and-frameworks | Recent 5.x; the old methods still exist there | https://tanstack.com/query/latest/docs/framework/react/guides/prefetching | 2026-12-26 |
| `useSuspenseQueries` for parallel suspense; lazy chunk plus query is a waterfall | RE data-and-frameworks, performance-playbook | TanStack Query 5 | https://tanstack.com/query/latest/docs/framework/react/guides/request-waterfalls | 2026-12-25 |
| React 19, 19.2 and 19.3 feature rows | RE version-sensitive-apis | As labeled | https://react.dev/blog/2025/10/01/react-19-2 , https://react.dev/blog/2026/09/09/react-19-3 , https://react.dev/reference/react/createContext | 2026-12-25 |
| Patched Server Components releases | RE version-sensitive-apis | Only apps with React server code | https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components | 2026-12-26 |
| Compiler on for new apps, not a side effect in existing ones; keep existing memoization | RE version-sensitive-apis, performance-playbook | React 19; 17 and 18 need configuration | https://react.dev/blog/2025/10/07/react-compiler-1 | 2026-12-25 |
| Compiler setup for Vite | RE version-sensitive-apis | `@vitejs/plugin-react` 6; inline form before 6. Not run here: the packages are not installed locally | https://react.dev/learn/react-compiler/installation | 2026-12-26 |
| `preload` replaces `priority` | RE version-sensitive-apis | Next.js 16 | https://nextjs.org/docs/app/api-reference/components/image | 2026-12-25 |
| `retry` before `reset` | RE version-sensitive-apis | Next.js 16.3 | https://nextjs.org/docs/app/api-reference/file-conventions/error | 2026-12-25 |

## Speed

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| LCP 2.5 s, INP 200 ms, CLS 0.1 at the 75th percentile | RE performance-playbook | No project budget exists | https://web.dev/articles/vitals | 2026-12-25 |
| `useDeferredValue` does not reduce requests | RE performance-playbook | Always | https://react.dev/reference/react/useDeferredValue | 2026-12-25 |
| No internal barrel files | RE performance-playbook | Vite dev server. Production tree shaking is a separate question | https://vite.dev/guide/performance | 2026-12-25 |
| `rolldownOptions`, `codeSplitting`, `vite:preloadError`, `no-cache` HTML | RE performance-playbook | Vite 8; `rollupOptions` is an alias. The reload guard is own judgment | https://vite.dev/guide/build , https://vite.dev/config/build-options | 2026-12-25 |
| Split by route | RE performance-playbook | Client-rendered apps | https://react.dev/learn/build-a-react-app-from-scratch | 2026-12-25 |
| LCP image: no lazy loading, high priority, in the HTML | RE performance-playbook | One image per page | https://web.dev/articles/optimize-lcp | 2026-12-25 |
| Reserve space for media | RE performance-playbook | Always | https://web.dev/articles/optimize-cls | 2026-12-25 |
| Few font files, WOFF2, variable font, no CSS `@import` | RE performance-playbook | A web font is needed | https://web.dev/articles/font-best-practices | 2026-12-25 |
| Long task means over 50 ms | RE performance-playbook | Main thread work | https://w3c.github.io/longtasks/ | 2026-12-25 |
| Animate `transform` and `opacity` | UI visual-system | Repeated or large movement | https://web.dev/articles/animations-guide | 2026-12-25 |

## Accessibility and layout

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Text 4.5:1, large text 3:1, placeholders included, disabled exempt | UI SKILL, interaction-accessibility | WCAG 2.2 level AA | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum | 2026-12-25 |
| Controls, icons and focus rings 3:1 | same | WCAG 2.2 level AA | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast | 2026-12-25 |
| Targets 24 by 24 CSS pixels, or spacing | same | Level AA; inline links and other exceptions exist. Platform sizes for touch were not checked | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum | 2026-12-25 |
| Usable at 320 CSS pixels; two-dimensional content exempt | same; UI responsive-design | Level AA | https://www.w3.org/WAI/WCAG22/Understanding/reflow | 2026-12-25 |
| Pause movement over 5 seconds and automatic updates | UI interaction-accessibility, data-visualization | Level A | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide | 2026-12-25 |
| Messages people must act on do not time out | UI interaction-accessibility | The same information is not available elsewhere | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable | 2026-12-25 |
| Focus not covered by sticky parts | UI interaction-accessibility | Level AA | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum | 2026-12-25 |
| No positive `tabIndex` | UI interaction-accessibility | HTML | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex | 2026-12-25 |
| Keys and focus per pattern; focus on the safe choice in a destructive dialog | UI interaction-accessibility | Custom widgets; installed primitives usually do this | https://www.w3.org/WAI/ARIA/apg/patterns/ | 2026-12-25 |
| A button alternative to dragging | UI responsive-design | Level AA | https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements | 2026-12-25 |
| Smooth scrolling off under reduced motion | UI visual-system | Always | https://web.dev/articles/prefers-reduced-motion | 2026-12-25 |
| Container queries | UI responsive-design | Supported by the project's browsers | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries | 2026-12-26 |
| `<bdi>` for mixed direction | UI responsive-design | User content in another direction | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi | 2026-12-26 |
| axe scan per state; a clean scan is not proof | UI interaction-accessibility, screen-review | Playwright or axe already installed | https://playwright.dev/docs/accessibility-testing | 2026-12-25 |
| Wait for a landmark, not for a quiet network | UI screen-review | Browser checks | https://playwright.dev/docs/api/class-page | 2026-12-26 |
| Long tasks reach observers only | UI scripts/capture-review.mjs | Chromium. Local run: observer saw one 180 ms task, the old call returned 0 | https://w3c.github.io/timing-entrytypes-registry/ | 2026-12-26 |
| CLS as the worst burst of shifts | UI scripts/capture-review.mjs | Lab value during page load only | https://web.dev/articles/cls | 2026-12-25 |

## Changed on judgment

- The expert review gate no longer uses points. The former pass mark of 17 out of 20 had no source, and a score that met the requirement still asked for a finding.
- The visual direction guide keeps short principles instead of a style catalog. The model for this is https://github.com/anthropics/skills/tree/main/skills/frontend-design (checked 2026-12-25).

## Check for copied text

On 2026-12-26 the hand-written guides were compared with Nutlope/hallmark `04977e1`, Leonxlnx/taste-skill `033b4aa`, nextlevelbuilder/ui-ux-pro-max-skill `90e9891` and the deleted catalogs, by shared sequences of eight words. Before this change the only matches were documentation URLs. The rewritten guides share no such sequence with these projects.
