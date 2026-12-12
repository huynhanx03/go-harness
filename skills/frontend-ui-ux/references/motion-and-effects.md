# Motion and visual effects

Use this guide when adding animation, transitions, scroll-linked movement, animated media, canvas, or visual effects. Motion is part of the interface contract: it must preserve access to content and interaction.

## Decide whether motion helps

Use motion when it clarifies one of these relationships:

- A control changed state or expanded content.
- Content arrived, saved, or is waiting for a real operation.
- An element moved to a new place, and continuity helps users recognize it.
- A progress, timeline, or spatial relationship is easier to understand while it changes.
- A deliberate brand moment benefits from a restrained transition without delaying the task.

Keep static when the movement adds spectacle without helping task, hierarchy, status, continuity, or brand meaning. Do not add an animation requirement simply because a page feels visually sparse.

## Design each transition around its state

- Define the initial state, trigger, resulting state, and behavior when the user acts again before the motion finishes.
- Make the state clear without animation. Selection, loading, success, expansion, and error need persistent visual or textual signals.
- Reuse the project's duration, easing, and motion tokens. Keep routine control feedback brief and reserve longer transitions for a meaningful spatial change.
- Prefer `transform` and `opacity` when they can express the movement. Avoid animating layout dimensions or position in a way that triggers costly reflow.
- Make motion interruptible when users navigate, select a different item, or dismiss an overlay. Do not delay the action or confirmation while an animation completes.
- Respect `prefers-reduced-motion`. Provide a useful final state or a reduced transition, not a blank region waiting for an animation.
- Avoid infinite decorative loops. For essential ongoing animation, communicate its purpose and provide the pause or stop behavior required by the content and platform.

## Match motion to the interaction

| Interaction              | Useful treatment                                                                 | Preserve                                                    |
| ------------------------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Hover or press           | Subtle color, opacity, or elevation feedback                                     | Full functionality for keyboard and touch users             |
| Menu, popover, or dialog | Short appear/disappear transition tied to its origin                             | Focus entry, dismissal, and return behavior                 |
| Loading                  | Local progress or stable skeleton only where content shape is known              | Surrounding context and current user input                  |
| Reordering or filtering  | Small movement when it helps track item identity                                 | Stable reading order and reduced-motion fallback            |
| Route or shared element  | Continuity only when the same object persists or the destination is hierarchical | Browser history, focus, and behavior when unsupported       |
| Scroll narrative         | A clear sequence when the story depends on progression                           | Ordinary scrolling, full content access, and reduced motion |

Use fades for lateral content changes when there is no spatial relationship. Directional movement implies hierarchy or order; apply it only when that meaning is real.

## Use effects with restraint

- Give each effect a named purpose and a clear visual owner. Keep the strongest effect around the product's focal material, not in every card, badge, and background.
- Prefer CSS and existing project tools for a small treatment. Add a canvas, WebGL, animation framework, or dependency only when the visual cannot be achieved cleanly otherwise and the product benefits from it.
- Preserve the ordinary content path when a visual enhancement is unsupported, delayed, hidden, or fails to load. Provide a static or lower-cost fallback.
- Keep text and controls legible over images or effects at every supported theme and viewport. Verify crops, contrast, and loading order.
- For canvas or image processing, avoid repeating expensive pixel reads or full-scene work each frame. Pause work when it is off screen and cap device-pixel-ratio costs where appropriate.
- Check the effect on a representative lower-powered device or performance profile when it is a prominent part of the page.

## Review motion in context

Test the default and reduced-motion settings, interaction before an entrance finishes, keyboard focus around overlays, and route changes where relevant. Confirm that no movement hides content, causes layout shift, creates unexpected scrolling, or makes status hard to understand. For a review of the surrounding page, also read [Screen review](screen-review.md).
