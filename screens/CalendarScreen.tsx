/**
 * UI/UX §13 Screen 05 — Calendar. Month grid with a per-day activity
 * indicator; tapping a day shows that day's activities below, from which
 * each one opens Activity Detail (§10). Below that list, an "add to this
 * day" link opens Add Activity (`app/record.tsx`) preset to that day plus the
 * current time of day, for back-filling a day that was missed.
 *
 * Per §13 "Multiple activities": 1-2 activities on a day show one dot per
 * activity; 3+ collapse into a single count ("● 3") rather than listing
 * dots one by one. Solo/Partnered on those individual dots is distinguished
 * by shape (filled vs. hollow), not color alone — see `DayDots` — per §24
 * A3 and §13 "色＋activity indicator で識別". An earlier version relied on
 * color plus each cell's `accessibilityLabel`, but a label only reaches
 * screen-reader users; a sighted person with a color-vision deficiency
 * would still have had to tap every day to tell them apart.
 *
 * Swiping: left/right on the month header + grid moves to the next/previous
 * month (same as the ‹ › buttons, which stay for accessibility). Swiping on
 * the day list below it still changes tab, as it did when the tabs were a
 * plain pager. Both are handled here in JS because the tab pager's own
 * swiping is turned off while this page shows (it would take the drag from
 * the month swipe) — see `app/(tabs)/_layout.tsx`. Don't move the tab swipe
 * back onto the pager, or the month swipe stops working.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { useTheme, spacing, radius, minTouchTarget } from '../constants/theme';
import type { ThemeColors } from '../constants/theme';
import { useDatabase } from '../contexts/DatabaseContext';
import { useDataRevision } from '../contexts/DataRevision';
import { findActivitiesByDateRange } from '../repositories/ActivityRepository';
import { getSetting } from '../services/SettingsRepository';
import {
  buildMonthGrid,
  weekdayHeaderLabels,
  shiftMonth,
  monthLabel,
  localDateRangeForMonth,
  type CalendarCell,
} from '../lib/calendarGrid';
import { formatLocalTime } from '../lib/timeFormat';
import { formatMonthDay } from '../lib/relativeDate';
import { contextLabel } from '../lib/labels';
import { ActivityBadge } from '../components/ActivityBadge';
import { EmptyState } from '../components/EmptyState';
import { useHorizontalSwipe, type SwipeDirection } from '../hooks/useHorizontalSwipe';
import { logError } from '../lib/log';
import type { Activity } from '../types/Activity';
import type { FirstDayOfWeek, TimeFormat } from '../types/Settings';

function todayLocalDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

/**
 * Per-day summary: up to 2 individual dots, or a single collapsed count for
 * 3+ (§13). Solo is a hollow (outlined) dot, Partnered is a filled dot —
 * shape, not just color, carries the distinction (UI/UX §24 A3, §13 "色＋
 * activity indicator で識別").
 *
 * Both dots use `colors.partneredStrong`/`colors.solo` rather than the
 * plain `colors.partnered` — `colors.partnered` (`#F4A699` light) only
 * reaches ~1.8-1.95:1 against `background`/`surface`, below WCAG 1.4.11's
 * 3:1 for graphical objects *regardless* of fill vs. outline (that ratio
 * is between the shape's own color and the background either way; an
 * earlier version of this fix swapped Solo/Partnered's shapes assuming
 * that alone would resolve it, which was wrong). `partneredStrong` is the
 * darker/more legible variant for exactly this case — see `ThemeColors`.
 *
 * The 3+ case shows the count as text with no dot at all, rather than a
 * third dot style — a plain filled dot there would look identical to a
 * single Partnered activity and misread as "Partnered" rather than "a
 * nonspecific multi-activity day". It isn't asserting any one activity's
 * context, so the shape rule for *distinguishing* Solo from Partnered
 * doesn't apply to it.
 */
function DayDots({ dayActivities, colors }: { dayActivities: Activity[]; colors: ThemeColors }) {
  if (dayActivities.length === 0) return <View style={styles.dotRow} />;

  if (dayActivities.length <= 2) {
    return (
      <View style={styles.dotRow}>
        {dayActivities.map((activity) =>
          activity.context === 'solo' ? (
            <View
              key={activity.id}
              style={[styles.dot, styles.dotHollow, { borderColor: colors.solo, backgroundColor: colors.background }]}
            />
          ) : (
            <View key={activity.id} style={[styles.dot, { backgroundColor: colors.partneredStrong }]} />
          ),
        )}
      </View>
    );
  }

  return (
    <View style={styles.dotRow}>
      <Text style={[styles.dotCount, { color: colors.textSecondary }]}>{dayActivities.length}</Text>
    </View>
  );
}

function dayCellAccessibilityLabel(t: TFunction, cell: CalendarCell, dayActivities: Activity[]): string {
  const dateLabel = formatMonthDay(t, cell.localDate);
  if (dayActivities.length === 0) return t('calendar.dayCellA11y.noActivities', { date: dateLabel });
  const solo = dayActivities.filter((a) => a.context === 'solo').length;
  const partnered = dayActivities.length - solo;
  const parts: string[] = [];
  if (solo > 0) parts.push(t('calendar.dayCellA11y.countPart', { count: solo, label: contextLabel(t, 'solo') }));
  if (partnered > 0) parts.push(t('calendar.dayCellA11y.countPart', { count: partnered, label: contextLabel(t, 'partnered') }));
  return t('calendar.dayCellA11y.withActivities', { date: dateLabel, parts: parts.join(t('common.listSeparator')) });
}

export default function CalendarScreen({
  isActive,
  onSwipeTab,
}: {
  isActive: boolean;
  /** A horizontal swipe on the day list (below the month grid): go to the neighbouring tab. */
  onSwipeTab: (direction: SwipeDirection) => void;
}) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const db = useDatabase();
  const { revision } = useDataRevision();
  const { width } = useWindowDimensions();

  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setReduceMotion)
      .catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  const today = todayLocalDate();
  const [todayYear, todayMonth] = today.split('-').map(Number);
  const [visible, setVisible] = useState({ year: todayYear, month: todayMonth });
  const [selectedLocalDate, setSelectedLocalDate] = useState<string | null>(today);
  const [byDate, setByDate] = useState<Map<string, Activity[]>>(new Map());
  // `null` (not yet known) rather than a guessed 'monday' default — `grid`/
  // `headerLabels` below wait on this instead of rendering once with a
  // possibly-wrong week order and then re-flowing.
  const [firstDayOfWeek, setFirstDayOfWeek] = useState<FirstDayOfWeek | null>(null);
  const [timeFormat, setTimeFormat] = useState<TimeFormat>('24h');
  // Distinct from `firstDayOfWeek === null`: that alone can't tell "still
  // loading" from "loading failed", so a failed first load would leave the
  // grid silently blank forever with no indication anything went wrong —
  // and, separately, `byDate` starts out genuinely empty, which without
  // this would show the day panel's "no activities" EmptyState for a
  // moment before the real (possibly non-empty) data arrives.
  const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  // Guards against two reloads racing: switching months quickly fires a
  // new `reload` before the previous month's query has resolved, and
  // nothing guarantees they resolve in the order they were started. Each
  // call claims the next id; a result is only applied if no newer call has
  // started since — otherwise an in-flight request for a month the user
  // has already navigated away from could win the race and overwrite the
  // correct, newer data with stale results for the wrong month.
  const requestSeqRef = useRef(0);

  const reload = useCallback(async () => {
    const requestId = ++requestSeqRef.current;
    try {
      const [fdow, tf] = await Promise.all([
        getSetting(db, 'preferences.firstDayOfWeek'),
        getSetting(db, 'preferences.timeFormat'),
      ]);

      const { fromLocalDate, toLocalDate } = localDateRangeForMonth(visible.year, visible.month);
      const activities = await findActivitiesByDateRange(db, { fromLocalDate, toLocalDate });
      if (requestSeqRef.current !== requestId) return; // superseded by a newer reload — discard

      const grouped = new Map<string, Activity[]>();
      for (const activity of activities) {
        const list = grouped.get(activity.occurredLocalDate) ?? [];
        list.push(activity);
        grouped.set(activity.occurredLocalDate, list);
      }
      setFirstDayOfWeek(fdow);
      setTimeFormat(tf);
      setByDate(grouped);
      setLoadStatus('ready');
    } catch (error) {
      if (requestSeqRef.current !== requestId) return;
      logError('Calendar reload failed', error);
      setLoadStatus('error');
    }
  }, [db, visible]);

  // A single effect for every reason to reload (becoming the active pager
  // page, month change, Undo's revision bump — contexts/DataRevision.tsx)
  // rather than a separate plain `useEffect` alongside this: `reload`'s
  // identity already changes with `visible`, so a second, independently
  // triggered effect here would fire its own extra reload on every month
  // change — exactly the duplicate-request pattern that made the race above
  // easy to hit in practice. `isActive` replaces the `useFocusEffect` this
  // screen used to get from being its own React Navigation screen — see
  // app/(tabs)/index.tsx (Today) for why.
  useEffect(() => {
    if (isActive) reload();
  }, [isActive, reload, revision]);

  // Until the real setting loads, don't guess: building the grid with an
  // assumed 'monday' and re-flowing it once 'sunday' arrives would flash a
  // visibly different layout for Sunday-first users on every open.
  const grid = firstDayOfWeek ? buildMonthGrid(visible.year, visible.month, firstDayOfWeek) : null;
  const headerLabels = firstDayOfWeek ? weekdayHeaderLabels(t, firstDayOfWeek) : null;
  const selectedActivities = (selectedLocalDate ? byDate.get(selectedLocalDate) : undefined) ?? [];
  const sortedSelectedActivities = [...selectedActivities].sort((a, b) =>
    a.occurredLocalTime.localeCompare(b.occurredLocalTime),
  );

  const goToMonth = (delta: number) => {
    setVisible((prev) => shiftMonth(prev.year, prev.month, delta));
    // A day selected in a different month has no meaning once the grid moves.
    setSelectedLocalDate(null);
  };

  // Month change motion: the grid follows the finger while dragging, then
  // slides out and the new month slides in from the other side (or springs
  // back if the swipe didn't complete). Each step is ONE Animated run started
  // by a user action; nothing re-adjusts a position after a scroll (CLAUDE.md:
  // no snap/correction loops). Skipped entirely with Reduce Motion on.
  const slideX = useRef(new Animated.Value(0)).current;
  const animatingRef = useRef(false);
  // Set when the slide-out has finished and the new month was requested; the
  // slide-in starts only after React has committed the new month (effect on
  // `visible` below), so the old month never slides back in.
  const pendingSlideInRef = useRef(false);

  const changeMonth = (delta: 1 | -1) => {
    if (animatingRef.current) return; // a slide is already running; ignore until it lands
    if (reduceMotion) {
      goToMonth(delta);
      return;
    }
    animatingRef.current = true;
    const outTo = delta === 1 ? -width : width;
    Animated.timing(slideX, {
      toValue: outTo,
      duration: 140,
      easing: Easing.in(Easing.quad),
      useNativeDriver: true,
    }).start(() => {
      slideX.setValue(-outTo);
      pendingSlideInRef.current = true;
      goToMonth(delta);
    });
  };

  useEffect(() => {
    if (!pendingSlideInRef.current) return;
    pendingSlideInRef.current = false;
    Animated.timing(slideX, {
      toValue: 0,
      duration: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      animatingRef.current = false;
    });
  }, [visible, slideX]);

  const gridOpacity = slideX.interpolate({
    inputRange: [-width, 0, width],
    outputRange: [0, 1, 0],
    extrapolate: 'clamp',
  });

  const monthSwipeHandlers = useHorizontalSwipe((direction) => changeMonth(direction === 'next' ? 1 : -1), {
    onDrag: (dx) => {
      if (!animatingRef.current && !reduceMotion) slideX.setValue(dx);
    },
    onCancel: () => {
      if (animatingRef.current) return;
      Animated.spring(slideX, { toValue: 0, bounciness: 0, speed: 20, useNativeDriver: true }).start();
    },
  });
  const tabSwipeHandlers = useHorizontalSwipe(onSwipeTab);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>{t('navigation.tabs.calendar')}</Text>

      {/* Month swipe area: header + weekday row + grid (see the file doc comment). */}
      {/* overflow hidden: the grid slides out past the screen edge; keep it from drawing over the neighbouring pager page. */}
      <View collapsable={false} style={styles.monthArea} {...monthSwipeHandlers}>
        <View style={styles.monthHeader}>
          <Pressable
            onPress={() => changeMonth(-1)}
            hitSlop={8}
            style={styles.navButton}
            accessibilityRole="button"
            accessibilityLabel={t('calendar.previousMonth')}
          >
            <Text style={[styles.navArrow, { color: colors.textPrimary }]}>‹</Text>
          </Pressable>
          <Text style={[styles.monthTitle, { color: colors.textPrimary }]}>{monthLabel(t, visible.year, visible.month)}</Text>
          <Pressable
            onPress={() => changeMonth(1)}
            hitSlop={8}
            style={styles.navButton}
            accessibilityRole="button"
            accessibilityLabel={t('calendar.nextMonth')}
          >
            <Text style={[styles.navArrow, { color: colors.textPrimary }]}>›</Text>
          </Pressable>
        </View>

        {loadStatus === 'loading' && (
          <View style={styles.statusBlock}>
            <Text style={[styles.statusText, { color: colors.textSecondary }]}>{t('common.loading')}</Text>
          </View>
        )}

        {loadStatus === 'error' && (
          <View style={styles.statusBlock}>
            <Text style={[styles.statusText, { color: colors.textSecondary }]}>{t('calendar.loadError')}</Text>
          </View>
        )}

        {loadStatus === 'ready' && headerLabels && grid && (
          <>
            <View style={styles.weekdayRow}>
              {headerLabels.map((label, i) => (
                <Text key={i} style={[styles.weekdayLabel, { color: colors.textTertiary }]}>
                  {label}
                </Text>
              ))}
            </View>

            <Animated.View style={[styles.grid, { opacity: gridOpacity, transform: [{ translateX: slideX }] }]}>
              {grid.map((cell, i) => {
                if (!cell) return <View key={i} style={styles.dayCell} />;
                const dayActivities = byDate.get(cell.localDate) ?? [];
                const isSelected = cell.localDate === selectedLocalDate;
                const isToday = cell.localDate === today;
                return (
                  <Pressable
                    key={i}
                    onPress={() => setSelectedLocalDate(cell.localDate)}
                    style={[styles.dayCell, isSelected && { borderColor: colors.solo }]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={dayCellAccessibilityLabel(t, cell, dayActivities)}
                  >
                    <View style={styles.dayNumberArea}>
                      <Text
                        style={[
                          styles.dayNumber,
                          { color: isToday ? colors.solo : colors.textPrimary, fontWeight: isToday ? '800' : '500' },
                        ]}
                      >
                        {cell.dayOfMonth}
                      </Text>
                    </View>
                    <View style={styles.dayDotArea}>
                      <DayDots dayActivities={dayActivities} colors={colors} />
                    </View>
                  </Pressable>
                );
              })}
            </Animated.View>
          </>
        )}
      </View>

      {/* Tab swipe area: everything below the grid. */}
      <View collapsable={false} style={styles.dayPanel} {...tabSwipeHandlers}>
        <ScrollView style={styles.dayPanelScroll} contentContainerStyle={styles.dayPanelContent}>
          {loadStatus === 'ready' && selectedLocalDate && (
            <>
              <Text style={[styles.selectedDateLabel, { color: colors.textSecondary }]}>
                {formatMonthDay(t, selectedLocalDate)}
              </Text>
              {sortedSelectedActivities.length === 0 ? (
                <EmptyState />
              ) : (
                sortedSelectedActivities.map((activity) => (
                  <Pressable
                    key={activity.id}
                    onPress={() => router.push(`/activity/${activity.id}`)}
                    style={({ pressed }) => [styles.activityRow, { opacity: pressed ? 0.6 : 1 }]}
                    accessibilityRole="button"
                    accessibilityLabel={t('calendar.activityRowA11y', {
                      context: contextLabel(t, activity.context),
                      time: formatLocalTime(t, activity.occurredLocalTime, timeFormat),
                    })}
                  >
                    <ActivityBadge context={activity.context} />
                    <Text style={[styles.activityTime, { color: colors.textSecondary }]}>
                      {formatLocalTime(t, activity.occurredLocalTime, timeFormat)}
                    </Text>
                  </Pressable>
                ))
              )}
              {/* Quiet on purpose — the Today tab's record button is the primary
                  way in; this is for back-filling a day. Not offered for a future
                  day (a future time can be picked on the Add Activity wheels, with
                  a confirmation, but this shortcut is only for the past, D-56). */}
              {selectedLocalDate <= today && (
                <Pressable
                  onPress={() => router.push({ pathname: '/record', params: { date: selectedLocalDate } })}
                  hitSlop={{ top: 5, bottom: 5 }}
                  style={({ pressed }) => [styles.addRow, { borderColor: colors.border, opacity: pressed ? 0.6 : 1 }]}
                  accessibilityRole="button"
                  accessibilityLabel={t('calendar.addForDayA11y', { date: formatMonthDay(t, selectedLocalDate) })}
                >
                  <Ionicons name="add" size={16} color={colors.solo} />
                  <Text style={[styles.addText, { color: colors.solo }]}>{t('calendar.addForDay')}</Text>
                </Pressable>
              )}
            </>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  screenTitle: { fontSize: 22, fontWeight: '700', paddingHorizontal: spacing.md, paddingTop: spacing.md },
  monthArea: { overflow: 'hidden' },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.sm,
  },
  navButton: { minWidth: minTouchTarget, minHeight: minTouchTarget, alignItems: 'center', justifyContent: 'center' },
  navArrow: { fontSize: 22, fontWeight: '600' },
  monthTitle: { fontSize: 17, fontWeight: '700', minWidth: 180, textAlign: 'center' },
  statusBlock: { paddingHorizontal: spacing.md, paddingVertical: spacing.lg, alignItems: 'center' },
  statusText: { fontSize: 14, textAlign: 'center' },
  weekdayRow: { flexDirection: 'row', paddingHorizontal: spacing.md },
  weekdayLabel: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    borderWidth: 1.5,
    borderColor: 'transparent',
    borderRadius: radius.sm,
  },
  // Split into two fixed areas (rather than centering `dayNumber` and
  // `DayDots` together as one group) so the number sits in the visual
  // center of the cell — not shifted up by whatever the dot row below it
  // happens to take up — while guaranteeing the two can never overlap.
  dayNumberArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  // The dot area's height has to clear the 3+ count's *line box*, not just
  // the dots: a 10px font needs ~13px of line height, so the earlier 10/8
  // heights clipped the digits' descender-side edge (found on Pixel 3,
  // 2026-09-23 — the dots themselves fit fine, which is why it only showed
  // up on days with 3+ activities). `lineHeight` is set explicitly so this
  // stays true regardless of the platform's default line spacing.
  dayDotArea: { height: 14, marginBottom: 4, alignItems: 'center', justifyContent: 'center' },
  dayNumber: { fontSize: 14, fontWeight: '500' },
  dotRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3, height: 14 },
  dot: { width: 7, height: 7, borderRadius: 3.5 },
  dotHollow: { borderWidth: 1.5 },
  dotCount: { fontSize: 10, lineHeight: 13, fontWeight: '600' },
  dayPanel: { flex: 1, marginTop: spacing.md },
  dayPanelScroll: { flex: 1 },
  dayPanelContent: { paddingHorizontal: spacing.md, paddingBottom: 32, gap: spacing.xs },
  selectedDateLabel: { fontSize: 13, fontWeight: '700', letterSpacing: 0.5, marginBottom: spacing.xs },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    minHeight: minTouchTarget,
  },
  activityTime: { fontSize: 13 },
  addRow: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.pill,
  },
  addText: { fontSize: 13, fontWeight: '600' },
});
