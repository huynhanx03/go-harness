# Go dependencies and resource lifecycle

Use the project's existing dependency and construction conventions. Apply the following checks when changing modules, wiring services or adding a cache.

## Module changes

- Inspect the selected module versions and supported Go version before using an API. Review go.mod and go.sum changes, including transitive upgrades and major version import paths. go.sum can list versions the build does not select.
- Prefer the standard library when it meets the contract. Evaluate a new dependency against the actual need, maintenance, compatibility and security. Preserve pinned tool versions and the project's update process.
- A replace directive applies only when its module is the one being built. It works in a service's own go.mod, but a library's users never see it. Keep replacements that point to a local path out of release builds.
- Check a workspace module on its own, for example with GOWORK=off, when it is published independently.
- For a dependency change or a requested vulnerability assessment, consider govulncheck under the applicable build configuration. Review whether the vulnerable code is reachable before prioritizing. It can miss calls made through reflection, and a clean result does not prove the absence of vulnerabilities.

## Construction and shutdown

- Construct dependencies at the application boundary in dependency order. Pass the needed dependency to the consumer. Keep service containers out of business methods.
- Reuse clients and connection pools for the service lifetime and name the owner that closes them. Keep transaction-scoped handles within the transaction.
- When a constructor acquires resources, release earlier acquisitions in reverse order on partial failure. Start long-running work through a lifecycle owner and stop it before closing its dependencies.
- With a code generation tool, change the source providers and regenerate through the pinned workflow. With lifecycle frameworks, respect hook deadlines and ensure stop waits for owned workers.

## Caches

- Define key scope, freshness, capacity and eviction from the caller's requirements. Include tenant or authorization scope where needed. Avoid retaining sensitive values beyond their useful lifetime.
- Decide how concurrent misses, loader errors and missing values behave. Bound concurrent loads and avoid caching transient failures without an explicit policy.
- Decide whether returned values are immutable or copied. Stop background cleanup on shutdown. Observe hit rate, load failures and evictions with bounded labels when the cache is operationally significant.
