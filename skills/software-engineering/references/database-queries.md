# Database queries and repository APIs

Design repository methods around the queries callers need. Make the supported filters and their order visible in the signature, the query and the documentation.

## Index-aware queries

- Inspect the engine, schema, migrations and existing indexes first. Identify the filter, sort, pagination and expected data distribution.
- For a composite B-tree index, put equality predicates on the leading columns, then one range or an ordered scan. A query that skips a leading column may need another index; some engines can skip-scan, but only when the skipped column has few values.
- Compare an indexed column with a value of its own type. A function, cast or collation change on the column can stop index use. Check whether the engine supports an expression index if you need one.
- The textual order of AND predicates rarely matters. Index column order, equality before range, sort direction and selectivity do.
- When performance matters, read the plan on representative data: rows scanned, filters, sorts, and which columns limit the scan. A sequential scan can be right for a small table or a broad result.
- An analyzing EXPLAIN runs the statement. Do not use it on a write, or on a heavy query against production.

## Schema changes

- Add an index through the project's migration process when the workload justifies its write and storage cost. Check for an index that already covers it.
- Before changing a table that serves traffic, check for this engine and version: which lock the statement takes, whether later queries queue behind a waiting change, whether it rewrites the table, and whether schema changes can roll back. If they cannot, put one schema change in each migration. Set a short lock timeout.

## Repository method contracts

- Name the lookup or listing and its filters, in index column order: ListByTenantAndStatusAfter. Use the same order in parameters, placeholders and documentation.
- Order parameters as equality filters, then range or cursor fields, then limits. In Go, put context first.
- Document required filters, sort order, cursor meaning, limits and the missing-row result.
- By default, give each query shape its own method. One method with many optional filters can silently lose the index. Where the repository uses optional filters, keep them, reject combinations that skip the index's leading column, and check the plan of each combination that remains.
- When adjacent arguments are easy to swap, use domain types or a small criteria struct with named fields. Keep existing public signatures unless an API change was requested.
- Bind values as parameters. Allowlist dynamic identifiers and sort directions. Apply tenant and authorization scope in the query.
- For cursor pagination, sort by a stable key with a unique tie-breaker, match the comparison to the sort direction, and bound the page size.

## Example: cursor pagination

The columns are not null, and id is unique within a tenant.

~~~sql
CREATE INDEX orders_tenant_status_created_id_idx
    ON orders (tenant_id, status, created_at, id);
~~~

~~~go
type OrderRepository interface {
    // ListByTenantAndStatusAfter returns orders in ascending (created_at, id)
    // order, strictly after the cursor.
    ListByTenantAndStatusAfter(ctx context.Context, tenantID string, status OrderStatus,
        afterCreatedAt time.Time, afterID string, limit int) ([]Order, error)
}
~~~

Portable form. The plain `created_at >=` condition limits the index scan; the second condition only drops rows equal to the cursor time that were already returned.

~~~sql
SELECT id, tenant_id, status, created_at
FROM orders
WHERE tenant_id = ?
  AND status = ?
  AND created_at >= ?
  AND (created_at > ? OR id > ?)
ORDER BY created_at, id
LIMIT ?;
~~~

Here the cursor time is bound twice. On PostgreSQL, the row comparison `(created_at, id) > ($3, $4)` is a shorter equivalent. Do not carry it to another engine without reading the plan: some accept it but use only the equality columns of the index, so deep pages get slower.

Give the first page its own query without the cursor. Keep the database's timestamp precision in the cursor, or rows are skipped or repeated.

## Review

- Can a caller see the required filters and pass them in the documented order?
- Do placeholders match arguments, including values bound twice?
- Are tenant scope, ordering and the page limit in the query itself?
- Does the plan limit the scan by the cursor columns, not only by the equality columns?
- Can the caller tell a missing row, a database error and a cancellation apart?
