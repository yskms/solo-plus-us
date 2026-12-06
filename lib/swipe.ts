/**
 * Horizontal swipe recognition — pure math, no React Native dependency, so
 * it's unit-testable (same split as `lib/calendarGrid.ts`).
 *
 * Used by `hooks/useHorizontalSwipe.ts` (Calendar: month grid → previous/next
 * month, day list → previous/next tab). `dx`/`dy` are the finger's total
 * displacement in dp (PanResponder's `gestureState.dx`/`dy`); `vx` is its
 * horizontal velocity in dp/ms.
 */

/** Horizontal travel needed before a drag is treated as a swipe at all. */
export const SWIPE_CLAIM_DISTANCE = 12;
/** A swipe must be this many times wider than it is tall, so vertical scrolling is never mistaken for one. */
export const SWIPE_DOMINANCE_RATIO = 1.5;
/** Travel (dp) that completes a swipe on its own. */
export const SWIPE_COMMIT_DISTANCE = 48;
/** A shorter flick still completes if it is at least this fast (dp/ms)... */
export const SWIPE_COMMIT_VELOCITY = 0.35;
/** ...and has moved at least this far (guards against a jittery tap). */
export const SWIPE_COMMIT_MIN_DISTANCE = 24;

/** Should an in-progress drag be claimed as a horizontal swipe (so a parent/child scroller stops competing for it)? */
export function isHorizontalDrag(dx: number, dy: number): boolean {
  return Math.abs(dx) >= SWIPE_CLAIM_DISTANCE && Math.abs(dx) > Math.abs(dy) * SWIPE_DOMINANCE_RATIO;
}

/**
 * Direction of a finished swipe, as the content moves: `'next'` when the
 * finger moved left (the next page comes in from the right, like turning a
 * page forward), `'previous'` when it moved right, `null` when it wasn't a
 * deliberate horizontal swipe.
 */
export function resolveSwipe(dx: number, dy: number, vx: number): 'next' | 'previous' | null {
  if (!isHorizontalDrag(dx, dy)) return null;
  const distance = Math.abs(dx);
  const committed =
    distance >= SWIPE_COMMIT_DISTANCE || (distance >= SWIPE_COMMIT_MIN_DISTANCE && Math.abs(vx) >= SWIPE_COMMIT_VELOCITY);
  if (!committed) return null;
  return dx < 0 ? 'next' : 'previous';
}
