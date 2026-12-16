# Naming files, modules and operations

Use the repository's naming conventions and the language's tooling rules first. Names should help a reader find the owner of a behavior and understand calls in context.

## Files and directories

- Group files by responsibility or feature. Choose a noun or concise description that distinguishes the file from its neighbors. Avoid catch-all names such as helpers, common, misc and utils when they hide unrelated responsibilities.
- Keep a cohesive feature together until size or independent change makes navigation difficult. Split by behavior, such as order_validation and order_storage, when those responsibilities really differ. Avoid one file per tiny type solely for symmetry.
- Follow the language and build system's casing and extension conventions. Check case-sensitive builds and import paths. Avoid renaming existing public paths without assessing consumers and migration costs.
- Name tests after the behavior or production unit they verify. Preserve test discovery suffixes and locations. Separate integration fixtures and generated files using the repository's conventions. Keep generated outputs tied to their source and generator.
- In Go, use lowercase file names and the existing underscore convention. A file such as order.go can contain the order type and related operations. order_validation.go is useful when validation grows. order_test.go contains tests for the same package or an external test package.
- Go suffixes such as _linux.go and _amd64.go constrain builds. Check combined OS and architecture suffixes and explicit build tags. Put build constraints where the toolchain expects them. Keep generated-file notices and avoid editing generated output by hand.
- Go package names are short, lowercase and meaningful at call sites. Prefer orders.Lookup to orders.GetOrder when the package supplies the context. Avoid stutter such as orders.OrderService when orders.Service is clear. Keep import paths stable. Use internal for packages whose imports must be restricted.
- Match Python module names to local snake_case conventions. Match TypeScript and JavaScript file names to the framework and existing tooling. Preserve case-sensitive component and route conventions. Rust module paths and C++ header/source pairs follow their build conventions. Verify the actual discovery rules before renaming.

## Functions and methods

- Name an operation for what it does or returns. Include the distinguishing policy when two operations have different effects. Prefer reserve, release, parse, validate and publish over process, handle, do or execute when the specific action is known.
- Separate observation from mutation in the name. A method called Size should not resize or persist state. Use explicit verbs for expensive I/O or irreversible effects. Name units when ambiguity matters, such as timeoutMillis in a language without a duration type.
- In Go, use concise names within the package and receiver context. Use Get only where the established API convention requires it. Name setters for actual mutations, such as SetLimit, and domain transitions for rules, such as Confirm or Cancel.
- Keep receiver names short and consistent across a type's methods. Use descriptive names for long-lived variables and short conventional names in small scopes. Preserve initialisms according to local Go conventions, such as ID, URL and HTTP in exported identifiers.
- Name boolean results and predicates as questions, such as IsReady or HasAccess. A field or method named Ready can be clear when the receiver already establishes the context. Avoid double negatives.
- Avoid encoding implementation details that can change without changing the contract. LookupCustomer describes a capability more durably than QueryPostgresCustomer when callers do not depend on PostgreSQL.
- Use interface names for behavior, such as io.Reader or a local itemLookup. Avoid I prefixes, Impl suffixes and paired interface names without a meaningful distinction. Retain public names for compatibility.
- Constructors should name the value they construct, such as NewClient or New within the client package. A constructor should establish a useful invariant, acquire a resource or supply documented defaults. Use a literal for plain data.

## Examples

- orders.GetOrderByID can become orders.ByID or orders.Lookup when the surrounding API makes the argument and missing-result contract clear. Preserve an existing exported name if callers depend on it.
- processData hides whether the function validates, transforms or persists. Choose ValidateOrder or SaveOrder according to the actual effect.
- A file called utils.go containing currency rounding and HTTP retry rules obscures both owners. Put rounding with the money policy and retries with the transport policy.
- A method named Check can be sufficient on a narrowly scoped validator. Use ValidateAddress when multiple kinds of validation share the same receiver.

## Go method example

Use the receiver and package to supply context. Name the state transition explicitly.

~~~go
func (o *Order) Confirm() error {
    if o.Status != Pending {
        return ErrInvalidState
    }
    o.Status = Confirmed
    return nil
}

func (o *Order) IsConfirmed() bool {
    return o.Status == Confirmed
}
~~~

Use Confirm for a transition that enforces the invariant. A generic SetStatus would allow callers to bypass it. Keep field access appropriate to the package's public contract.

## Variables and constants

- Name a value for its role in the current scope. Short-lived loop indices and conventional receivers can be short. Values passed across functions or retained in state need enough context to distinguish them.
- Prefer domain terms such as availableStock, requestedQuantity and orderID over data, value, temp or result when those names hide meaning. A name like result can fit a short function with one obvious outcome.
- Name the distinction between similar values. Use previous and next, source and destination, requested and available, or raw and parsed when those differences matter. Avoid numbered names that conceal a relationship.
- Use plural names for collections and singular names for elements. Use a name such as ordersByID when the lookup key matters. Distinguish a count from a collection and a maximum from the current value.
- Include units when the type does not carry them. Use timeoutMillis for an integer in milliseconds and timeout for a time.Duration. Distinguish a duration from a deadline or timestamp.
- Name booleans as predicates such as isReady, hasAccess or canRetry. Prefer a positive condition when it makes branches easier to read. Keep flag names consistent with the actual meaning of true.
- Name constants after the policy or quantity they represent, such as maxResponseBytes. Keep a constant near its owner. Avoid naming every literal when the value is self-explanatory in context.
- Preserve the distinction between raw input, validated input and stored state. A name such as rawToken should not imply it has been authenticated. Never include secret values in names or logs.
- In Go, err is conventional for the current error. Use closeErr or commitErr when two independent failures must remain visible. Avoid shadowing an error or state variable when a later operation relies on the outer value.
- Give channels names that describe what flows through them, such as results or jobs. Name cancellation functions cancel and distinguish multiple lifetimes, such as cancelRequest and cancelWorker.
- Keep receiver names consistent across methods of the same type. Avoid this or self when a short meaningful receiver fits. Check field and method names together so calls read naturally.
- Use language conventions for exported names, private names and initialisms. In Go use orderID and requestURL. In other languages follow the local casing and acronym conventions.

## Parameters, return values and fields

- Choose parameter names that explain their purpose at the call site. Two adjacent values of the same type deserve distinct names or a small structured value when argument order is easy to confuse.
- Name fields for stable domain meaning. Distinguish an identifier from a full object and a requested value from an accepted value. Preserve serialized names when changing internal names.
- Use named return values in Go when they clarify a contract or are needed for deferred error handling. Prefer unnamed results when names merely repeat the types. Watch for shadowing named results inside nested blocks.
- Avoid repeating the package or type name in every field and method. Read a call such as client.Timeout or order.Confirm in context before adding prefixes.
- Name methods for observable effects. Read, Parse and Validate imply different work. A validation method should not silently persist changes. A method that performs network I/O should make that cost clear when the surrounding API does not.

## Naming examples

- Prefer requestedQuantity and availableQuantity when comparing a reservation. A short loop can still use i for its index.
- Prefer ordersByID for a map keyed by order ID. Use orders for a list of orders. Name a count orderCount when both appear in the same scope.
- Prefer retryDelay and deadline when one is a duration and the other is an instant. Use maxAttempts when the initial attempt counts toward the limit.
- Prefer isAuthorized for a decision and isAuthenticated for identity verification. Avoid isValid when the name leaves the checked condition unclear.
- Prefer ParseOrder for decoding input, ValidateOrder for checking rules and SaveOrder for persistence when these are distinct operations. Keep the sequence visible if separation adds no clarity.
- Prefer release or Close for a resource operation according to the API contract. Preserve the difference between releasing a borrowed lease and destroying the underlying resource.
