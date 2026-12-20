# Database queries and repository APIs

Design repository methods around the queries callers actually need. Make the supported filter combinations and their order visible in the signature, query and documentation.

## Index aware queries

- Inspect the database engine, schema, migrations and existing indexes before choosing a query. Identify the filter, sort and pagination pattern and the expected data distribution.
- For a composite B-tree index, consider the leading columns. Equality predicates on leading columns followed by a range or ordered scan often fit well. A query that skips a leading column may need a different index. Behavior depends on the engine, version and plan.
- Check the actual execution plan on representative data when performance matters. Inspect rows scanned, filtering, sorting and estimated versus actual rows. A matching column order alone does not guarantee index use. A sequential scan can be appropriate for a small table or a broad result.
- Keep indexed columns comparable with values of the same type. A function, cast or collation change on a column can prevent use of a plain index. Check whether the engine supports a matching expression index when needed.
- Order SQL predicates for readability. The optimizer can usually reorder AND predicates. Index column order, equality and range conditions, sort direction and selectivity matter more than the textual order of WHERE terms.
- Add an index through the project's migration process when the workload justifies it. Consider write overhead, storage, existing overlapping indexes and deployment behavior.

## Repository method contracts

- Give each method a name that describes the supported lookup or listing operation. For a composite key or index, use the same logical column order in the method parameters, SQL placeholders, examples and documentation where practical.
- Put context first in Go. Put equality filters next in index order, then range or cursor fields, then limits and other controls. Use meaningful parameter names so callers can see which values belong where.
- Document required filters, sort order, cursor semantics, limits and missing-result behavior. Mention the relevant index and supported query shape when that helps callers select the method.
- A method supporting only the leading prefix should expose only the values that prefix needs. Give substantially different query shapes a clear method or typed filter. Avoid one method with many optional arguments that silently changes its access path.
- When adjacent arguments are easy to swap, use domain types or a small criteria struct with named fields. Keep fields in the same logical order as the query. Preserve existing public signatures unless an API change is authorized.
- Bind values as query parameters. Allowlist dynamic identifiers and sort directions. Apply tenant and authorization scope at the query boundary.
- Use stable ordering with a unique tie breaker for cursor pagination. Match the cursor comparison and sort direction to the intended index. Bound page size and document how to request the first page.

## Example

This PostgreSQL example assumes non-null created_at and id values, a unique id within each tenant, and a listing filtered by tenant and status. The index supports that query shape.

~~~sql
CREATE INDEX orders_tenant_status_created_id_idx
    ON orders (tenant_id, status, created_at, id);
~~~

A Go repository can expose the same order to callers. This interface illustrates the contract.

~~~go
type OrderRepository interface {
    // ListAfter returns orders for the tenant and status, ordered by
    // created_at and id ascending, strictly after the supplied cursor.
    ListAfter(ctx context.Context, tenantID string, status OrderStatus,
        afterCreatedAt time.Time, afterID string, limit int) ([]Order, error)
}
~~~

The query uses the same parameter order. The row comparison expresses the two cursor columns together.

~~~sql
SELECT id, tenant_id, status, created_at
FROM orders
WHERE tenant_id = $1
  AND status = $2
  AND (created_at, id) > ($3, $4)
ORDER BY created_at ASC, id ASC
LIMIT $5;
~~~

Callers pass the tenant and status, followed by the last returned timestamp and ID, then the page size. Provide a first-page query without the cursor predicate. Validate the page size and preserve the database's timestamp precision in the cursor. A listing across all statuses may need a different index and query shape.

## Review

- Can a caller identify the required filters and pass them in the documented order?
- Do placeholders match arguments, including repeated values and cursor fields?
- Does the query preserve tenant scope, deterministic ordering and the intended result contract?
- Does the database plan support the expected access pattern on representative data?
- Are missing rows, database errors and cancellation distinguishable where the API requires it?
