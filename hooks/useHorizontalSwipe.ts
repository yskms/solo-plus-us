/**
 * Horizontal swipe on a View, via React Native's own `PanResponder` (no
 * gesture library). Returns `panHandlers` to spread onto the View; calls
 * `onSwipe('next')` when the finger moves left and `'previous'` when it
 * moves right (thresholds: `lib/swipe.ts`).
 *
 * It only claims a drag once the drag is clearly horizontal, so taps on
 * children (Pressable) and vertical scrolling of a child ScrollView are left
 * alone; a child that already holds the touch (a Pressable the finger went
 * down on) is asked to let go and does.
 *
 * This does NOT work while a horizontal `PagerView` is also listening for the
 * same drag: the native pager recognises the drag itself and takes it away
 * (Android ViewPager2 intercepts, iOS's UIScrollView cancels the JS touch),
 * so the swipe never completes. The Calendar tab therefore turns the
 * pager's own swiping off while it is showing (`app/(tabs)/_layout.tsx`).
 */
import { useEffect, useMemo, useRef } from 'react';
import { PanResponder } from 'react-native';
import { isHorizontalDrag, resolveSwipe } from '../lib/swipe';

export type SwipeDirection = 'next' | 'previous';

export interface SwipeFollowHandlers {
  /** While a claimed drag is in progress: the finger's horizontal travel (dp) since it went down. */
  onDrag?: (dx: number) => void;
  /** The drag ended without completing a swipe (too short, or taken away): undo whatever `onDrag` moved. */
  onCancel?: () => void;
}

export function useHorizontalSwipe(onSwipe: (direction: SwipeDirection) => void, follow?: SwipeFollowHandlers) {
  // The PanResponder is created once; it reads the latest callbacks from here
  // so changing identities don't rebuild it mid-gesture.
  const onSwipeRef = useRef(onSwipe);
  const followRef = useRef(follow);
  useEffect(() => {
    onSwipeRef.current = onSwipe;
    followRef.current = follow;
  }, [onSwipe, follow]);

  return useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_event, gesture) => isHorizontalDrag(gesture.dx, gesture.dy),
        onPanResponderTerminationRequest: () => true,
        onPanResponderMove: (_event, gesture) => followRef.current?.onDrag?.(gesture.dx),
        onPanResponderRelease: (_event, gesture) => {
          const direction = resolveSwipe(gesture.dx, gesture.dy, gesture.vx);
          if (direction) onSwipeRef.current(direction);
          else followRef.current?.onCancel?.();
        },
        onPanResponderTerminate: () => followRef.current?.onCancel?.(),
      }).panHandlers,
    [],
  );
}
