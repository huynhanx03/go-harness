# Asset catalogs and review tools

Use these tools to make concrete choices, not to replace product discovery. Run searches after inspecting the audience, route, content, existing tokens, installed dependencies, and performance constraints. A catalog match is a candidate, not a product requirement.

## Direction and implementation research

The bundled design search uses a local, dependency-free Python engine and focused CSV catalogs for styles, color systems, typography, icons, landing patterns, product types, UX guidance, charts, motion, React performance, and framework stacks. Search a few relevant domains instead of dumping the full catalog:

For version-sensitive stack guidance, inspect the target project's installed versions and current APIs before using a catalog example. Treat catalog version labels and verification dates as context, not as an upgrade request or a guarantee that the target version matches. When versions differ, check current official documentation and migration notes, adapt the relevant behavior, and do not upgrade a dependency just to match the catalog.

```bash
python3 scripts/search.py "RabbitMQ operations observability dashboard" --domain style --max-results 4
python3 scripts/search.py "RabbitMQ operations observability dashboard" --domain color --max-results 4
python3 scripts/search.py "operator dashboard readable compact" --domain typography --max-results 3
python3 scripts/search.py "dense operational tables keyboard focus" --domain ux --max-results 5
python3 scripts/search.py "React Vite shadcn accessible components" --stack shadcn --max-results 5
```

For a new product, `--design-system --format markdown` can produce a starting proposal from a specific product query. Inspect and adapt each choice before implementation. Do not persist generated files by default. Do not use generic blue palettes, type pairings, or landing patterns when project evidence points elsewhere; brand and accessibly named product tokens take precedence.

## Visual references and assets

`search-visual-assets.mjs` searches local theme recipes, photo metadata, and effect, diagram, and background metadata:

```bash
node scripts/search-visual-assets.mjs --domain theme --query "technical observability console" --n 3
node scripts/search-visual-assets.mjs --domain photo --query "industrial monitoring equipment" --ratio landscape --n 3
node scripts/search-visual-assets.mjs --domain effect --query "static fine grid" --n 3
node scripts/search-visual-assets.mjs --domain diagram --query "telemetry collection flow" --n 3
node scripts/search-visual-assets.mjs --domain background --query "quiet technical grid" --n 2
```

Theme recipes are starting points for color, type, material, and composition; combine only what suits the product. Photo results include the source page, author, license, and dimensions, but the image files are not bundled or downloaded. Verify the source and attribution requirements, then use the project's image pipeline to crop, size, and encode the asset. Never use a photo only because its tags match.

Effect and diagram results are metadata only; their runtime and asset files are not bundled. Effect search defaults to low catalog cost and filters out motion when the query asks for a static or still result. Prefer CSS or existing project tools for a justified effect, honor reduced motion, and check bundle and rendering cost. A diagram is a structural reference: replace all example labels, values, and icons with verified product facts. Background recipes are static descriptions, not installed classes.

## Browser capture and visual critique

When the project already has Playwright, capture a URL at a few widths without adding dependencies or writing screenshots into the project:

```bash
node scripts/capture-review.mjs --url http://localhost:5173 --project-root /path/to/project --widths 320,390,768,1440
```

The script writes screenshots and `review.json` under a temporary directory and reports horizontal overflow, browser errors, failed requests, missing image alt attributes, unnamed common controls, basic timing entries, resource count and bytes, JavaScript and CSS bytes, and long tasks. Cross-origin resources can hide byte counts; browser-only checks can miss accessible names and product behavior. A development server includes transforms and HMR, so its transfer sizes and timings do not represent production. Use a built preview and the project's own performance budgets for performance decisions. For pages that need an in-memory sign-in or mocked API routes, reuse the project's Playwright test fixture and capture from that page directly; the helper does not inject application-specific login or mocks. Inspect the screenshots and DOM before treating a finding as a defect. Add `--output-dir` to choose another location, `--storage-state` for an existing Playwright auth state, `--color-scheme dark` for a dark capture, or `--full-page` for a full-page image. Repeated `--url` values capture multiple routes.

Run the bundled visual-style lint on changed frontend files as a second opinion:

```bash
node scripts/sloplint.mjs path/to/page.tsx --scope page --stage page --json
```

Its static heuristics can miss rendered problems and flag intentional choices. Read the surrounding source and inspect the screen before changing anything. Do not optimize for a zero-finding score.
