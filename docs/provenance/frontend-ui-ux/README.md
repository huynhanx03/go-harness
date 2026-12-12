# Frontend catalog maintenance records

This folder is for maintainers. It is outside the installable `skills/` package and is not linked from skill instructions.

- `catalog-summary.json` records the catalog inventory snapshot. Its totals describe that snapshot, not the smaller set of files bundled here.
- `data-provenance.json` retains dataset review notes, identifiers, freshness, and licensing context. Apply only records that match files in the bundled package.
- Runtime catalogs, search tools, review tools, and required license notices remain under `skills/frontend-ui-ux/`.

Keep these records when pruning or updating catalogs. Recheck the applicable license notice and refresh this audit metadata when replacing data. The installed workflow must continue to work without this folder.
