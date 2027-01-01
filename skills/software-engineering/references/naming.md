# Naming files, modules and operations

Use the repository's naming conventions and the language's tooling rules first. A name should help a reader find the owner of a behavior and understand a call in context. Keep an existing public name unless the change covers its callers.

## Go names at a glance

This is the standard for new Go code. An existing repository, package or type keeps its own convention; do not rename working code only to match the table.

| Name | Write | Not | Why |
| --- | --- | --- | --- |
| Call that can block or fail (database, cache, network) | orderStore.GetByID, orderStore.ListByStatus, client.FetchOffer | orderStore.ByID | The verb tells the caller that work happens and can fail. Without it the query is hidden. |
| Value already in memory | order.Owner() | order.GetOwner() | Only a field is read, so Get adds nothing. |
| Anything whose package or receiver already says the noun | orders.Get, orders.Service, orderStore.GetByID | orders.GetOrder, orders.OrderService, orderStore.GetOrderByID | The reader sees the full call, not the declaration. |
| Interface | io.Reader, a local orderFinder | IOrderStore; OrderStoreImpl for its struct | A caller needs to know what it can do, not that it is an interface. |
| Receiver | func (s *OrderStore), func (c *Client) | m, this, self | One or two letters taken from the type can be read without scrolling up. An unrelated letter cannot. |
| Local variable | i in a three-line loop, pendingOrders across a long function | p across a long function, data, temp | The further a name is used from its declaration, the more it must say. |
| Initialism | orderID, requestURL | orderId, requestUrl | One case for the whole initialism. |
| Error value and error type | ErrNotFound; ParseError | NotFound; ParseFailure | A reader sees at once that it is an error, and which kind of match it needs. |

- Use one receiver name in every method of a type. When two letters would hide an imported package, as os would for OrderStore, use one.
- Use one verb per operation across a repository. When it has no convention yet, start with these and name the filters in the order they are applied:

  | Operation | Name |
  | --- | --- |
  | Read one, or report that it is missing | GetByID, GetByEmail |
  | Read many | ListByStatus |
  | Count | CountByStatus |
  | Insert | Create |
  | Change under a condition | UpdateStatusByIDAndStatus |
  | Remove | DeleteByID |
  | Read from another service | FetchOffer |

  A repository that already uses Find or another verb keeps it. A bare Find does not say what it searches by, or whether it returns one or many.
- Use err for the current error, and closeErr or commitErr when two failures must stay visible. Do not shadow a value that later code reads.
- Name cancel functions after their lifetime when there are several, such as cancelRequest and cancelWorker.
- Name results in the signature only when that clarifies the contract or a deferred function sets them.
- Package names are short and lowercase. Use internal for packages whose imports must be restricted.
- File names are lowercase. Suffixes such as _linux.go and _amd64.go constrain the build, and _test.go marks tests.

Several of these rules are Go only: C# requires the I prefix on interfaces, and Python requires self.

## Files and packages

- Group files by responsibility or feature. Avoid catch-all names such as helpers, common, misc and utils: they hide owners. Currency rounding belongs with the money policy, HTTP retry rules with the transport policy.
- Keep a cohesive feature together until its size or independent change makes navigation hard. Then split by behavior, such as order_validation and order_storage, not one file per tiny type.
- Follow the build system's casing, extensions, test suffixes and discovery locations. Check case-sensitive builds. Keep generated files tied to their generator and do not edit them by hand.
- Follow snake_case for Python modules, the framework's route and component conventions in TypeScript and JavaScript, module paths in Rust, and header/source pairs in C++.

## Functions and methods

- Name an operation for what it does or returns: reserve, release, parse, validate or publish rather than process, handle, do or execute. processData hides whether it validates, transforms or persists; choose ValidateOrder or SaveOrder.
- Separate observation from mutation. Size must not resize, and Validate must not save. Make expensive I/O and irreversible effects visible in the verb.
- Name a state transition after its rule, such as order.Confirm() or order.Cancel(), which can check the current state. A generic SetStatus lets callers skip the check. Keep Set for plain mutations, such as SetLimit.
- Name a boolean result as a question, such as IsReady or HasAccess. Avoid double negatives.
- Name the capability, not an implementation that may change: LookupCustomer outlives QueryPostgresCustomer.
- Name an interface for its behavior, following the language's convention.
- Name a constructor after the value it builds, such as NewClient, or New inside the client package.

## Variables, parameters and fields

- Describe the role in the current scope. The longer a value lives, the more its name must say. Loop indexes, receivers and values used within a few lines can be short.
- Prefer domain terms such as requestedQuantity and orderID over data, value, temp or result.
- Name the difference between similar values: previous and next, requested and available, raw and parsed. A rawToken is not authenticated yet, and isAuthenticated is not isAuthorized.
- Use plurals for collections, ordersByID for a map, and orderCount for a count. maxAttempts should say whether the first try counts.
- Put the unit in the name when the type does not carry it: timeoutMillis for an integer, timeout for a duration type. Distinguish a duration from a deadline.
- Name boolean variables as predicates, such as isReady or canRetry. Avoid isValid when the checked condition is unclear. In a protobuf or JSON schema, match the existing fields; a new boolean field usually drops the prefix, as in disabled.
- Name a constant after its policy, such as maxResponseBytes. Leave a literal unnamed when it explains itself.
- Keep serialized names when internal names change.
