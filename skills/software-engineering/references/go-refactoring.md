# Go refactoring

Use this guidance to change structure while keeping behavior: rename, move, extract, inline, split a package or change a signature.

## Decide how far to go

Check whether tests execute the lines you will touch. Measure those functions, not the package average. By default go test counts only the package under test, so add -coverpkg when a caller's tests cover the code:

~~~sh
go test -coverpkg=./... -coverprofile=cover.out ./...
go tool cover -func=cover.out
~~~

- Touched lines covered: refactor in small steps and run those tests after each step.
- Partly covered: first add behavior tests at the layer that owns the behavior, in their own change.
- Not covered: first record current behavior in tests. If that is out of scope, stay with transformations gopls can check, such as rename, and say the behavior is untested.

A covered line can still lack an assertion. Read the test before trusting it.

## Keep each step reviewable

- Separate structure from behavior. A change either moves code or alters what it does. Put a wide rename in its own change. A small local cleanup can travel with the feature.
- Change one policy at a time. Preserve side-effect order, error identity, cleanup timing and wire shape. Compare success, error and partial-failure paths.
- When a step breaks the build or tests, return to the last working state and take a smaller step.
- Keep independent rules separate when a shared helper would need unrelated mode flags.

## Rename

- Rename through gopls, not text replacement. A refusal usually means a real conflict, such as shadowing or a broken interface. Resolve it instead of working around it with sed.
- To rename a method together with its interface and implementations, start from the interface method.
- Then search for the old name as text. Types do not cover struct tags, raw SQL, templates, reflection, configuration keys, cache keys, metric names, or job and event names derived from a function or type name.
- An exported field without a json tag uses its Go name on the wire. Add a tag with the old key before renaming it.
- Repeat the query for other build tags and platforms. gopls answers for one build configuration.

## Move or change a signature

- When every caller is in the repository, update the definition and all callers in one change. Add no compatibility layer.
- When callers live elsewhere or the change is too large for one step, add the new form, migrate callers, then delete the old one. Bridge a type with an alias, a function with a forwarding function, a constant with a constant. Generic aliases need Go 1.24.
- A forwarded variable is a copy taken at initialization. That works for a sentinel error, not for a value that is reassigned later.
- In a published module, adding any parameter, even a variadic one, or adding a method to an interface can break users. Add a new function or a second interface instead.
- Extract and inline tools can drop comments. Check the diff.
- Build and vet all packages for each supported build tag. One successful package build covers one configuration.
