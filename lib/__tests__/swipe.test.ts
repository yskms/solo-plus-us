import { isHorizontalDrag, resolveSwipe } from '../swipe';

describe('isHorizontalDrag', () => {
  it('ignores tiny movements', () => {
    expect(isHorizontalDrag(5, 0)).toBe(false);
    expect(isHorizontalDrag(-11, 1)).toBe(false);
  });

  it('claims a clearly horizontal drag in either direction', () => {
    expect(isHorizontalDrag(20, 3)).toBe(true);
    expect(isHorizontalDrag(-20, -3)).toBe(true);
  });

  it('does not claim a diagonal or vertical drag (vertical scrolling must keep working)', () => {
    expect(isHorizontalDrag(20, 20)).toBe(false);
    expect(isHorizontalDrag(20, 15)).toBe(false);
    expect(isHorizontalDrag(2, 40)).toBe(false);
  });
});

describe('resolveSwipe', () => {
  it('finger moving left means next, moving right means previous', () => {
    expect(resolveSwipe(-80, 5, -0.1)).toBe('next');
    expect(resolveSwipe(80, -5, 0.1)).toBe('previous');
  });

  it('a long slow drag completes on distance alone', () => {
    expect(resolveSwipe(-48, 0, 0)).toBe('next');
    expect(resolveSwipe(-47, 0, 0)).toBeNull();
  });

  it('a short fast flick completes, a short slow drag does not', () => {
    expect(resolveSwipe(-30, 0, -0.5)).toBe('next');
    expect(resolveSwipe(30, 0, 0.1)).toBeNull();
  });

  it('a very short fast jitter does not complete', () => {
    expect(resolveSwipe(-15, 0, -1)).toBeNull();
  });

  it('a mostly-vertical drag never completes, however far or fast', () => {
    expect(resolveSwipe(-60, 60, -1)).toBeNull();
    expect(resolveSwipe(-60, 50, -1)).toBeNull();
  });

  it('a tap (no movement) is not a swipe', () => {
    expect(resolveSwipe(0, 0, 0)).toBeNull();
  });
});
