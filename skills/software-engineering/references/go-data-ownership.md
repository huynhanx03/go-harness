# Go data ownership and collection behavior

Use this guidance when a change passes slices, maps or pointers across boundaries, modifies collections, or changes serialization.

- A slice copy shares its backing array. Append may reuse that array. A full slice expression can limit capacity for later appends, but existing elements still alias. Use a copy when the recipient needs independent storage.
- A shallow clone of a slice or map still shares referenced objects. Decide which nested values need copying and who may mutate them. Synchronize access when shared mutable state crosses goroutines.
- A small subslice can retain a large backing array. Copy it when its lifetime is long and retention matters. Reuse buffers only after their last consumer is finished.
- A nil map can be read but cannot be written. Nil and empty slices may encode differently. Choose based on the public contract and existing encoder behavior.
- Map iteration order is unspecified. Sort keys or results when the caller needs stable output. Preserve duplicate handling and ordering when replacing loops with helpers.
- For range variables, check the module's Go language version and whether variables are declared with := or assigned with =. Taking the address of a range value refers to the iteration value, while taking the address of the slice element refers to the original element.
- When using mutating helpers such as slices.Delete or slices.DeleteFunc, keep the returned slice and account for aliases. Check the supported Go version and the helper's behavior for removed elements.
- Use strings.EqualFold for case-insensitive Unicode comparison when its semantics match the contract. Distinguish byte offsets from rune positions when slicing text.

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

For a partial JSON update, use a fresh value and preserve field presence when the API distinguishes omission from null.

~~~go
type UpdateOrder struct {
    Note json.RawMessage `json:"note"`
}
~~~

After decoding into a fresh UpdateOrder, a nil Note means the field was absent. The bytes for null mean the field was explicitly null. Decode and validate any other value against the field's contract before applying it. Reusing a previously populated struct can retain an old field when the new input omits it.
