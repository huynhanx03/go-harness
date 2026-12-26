# Go data ownership and collection behavior

Use this guidance when a change passes slices, maps or pointers across boundaries, modifies collections, or changes serialization.

- Assigning or reslicing a slice shares its backing array, and append may reuse that array. The copy built-in and slices.Clone create independent storage. A full slice expression can limit capacity for later appends, but existing elements still alias.
- A clone of a slice or map is shallow: it still shares referenced objects. Decide which nested values need copying and who may mutate them. Synchronize access when shared mutable state crosses goroutines.
- A small subslice can retain a large backing array. Copy it when its lifetime is long and retention matters. Reuse buffers only after their last consumer is finished.
- Append to a nil slice when nil is a valid empty result. Nil and empty slices can encode differently, so choose from the public contract and existing encoder behavior. Pass make a capacity when the final size is already known; other estimates need a measurement.
- Initialize a map before writing; reading a nil map is safe. A missing key yields the zero value, so use the comma-ok form when absence differs from a stored zero.
- Map iteration order is unspecified. Sort keys or results when the caller needs stable output. Preserve ordering when replacing loops with helpers. When indexing a list by key, decide what a duplicate key does.
- For range variables, check the module's Go language version and whether variables are declared with := or assigned with =. Taking the address of a range value refers to the iteration value, while taking the address of the slice element refers to the original element.
- When using mutating helpers such as slices.Delete or slices.DeleteFunc, keep the returned slice and account for aliases. Check the supported Go version and the helper's behavior for removed elements.
- Use strings.EqualFold for case-insensitive Unicode comparison when its semantics match the contract.

## Examples

A copy is useful when a caller may keep or modify a returned slice. This example assumes the supported Go version includes slices.Clone and the elements are strings.

~~~go
func (s *Store) Names() []string {
    s.mu.RLock()
    defer s.mu.RUnlock()

    return slices.Clone(s.names)
}
~~~

The lock covers the copy. If the elements contain mutable pointers, a shallow clone alone does not give the caller independent objects.

For a partial JSON update, use a fresh value and preserve field presence when the API distinguishes omission from null. A pointer field alone cannot: both decode to nil.

~~~go
type UpdateOrder struct {
    Note json.RawMessage `json:"note"`
}
~~~

After decoding into a fresh UpdateOrder, a nil Note means the field was absent. The bytes for null mean the field was explicitly null. Decode and validate any other value against the field's contract before applying it. Reusing a previously populated struct can retain an old field when the new input omits it.
