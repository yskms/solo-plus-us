/**
 * UI/UX §5 Navigation: three tabs (Today / Calendar / Insights), swipeable
 * between as well as tap-to-switch. Icons use @expo/vector-icons (Ionicons),
 * matching this team's other Expo Router apps (filto-app).
 *
 * Built on `react-native-pager-view` instead of Expo Router's `Tabs` (React
 * Navigation bottom-tabs under the hood): that navigator only switches tabs
 * on tap, with no swipe gesture. Calendar and Insights are rendered
 * directly as pager pages here (from `screens/`, not `app/(tabs)/`) rather
 * than as separate `Tabs.Screen` routes, so `/calendar` and `/insights`
 * don't exist as their own routes any more — a deep link or `router.push`
 * to either would have silently rendered this same Today-first layout
 * regardless of the path, which is worse than the route not existing.
 * Today stays as `app/(tabs)/index.tsx` since `(tabs)` still needs an index
 * route for `router.replace('/(tabs)')` (onboarding/privacy.tsx) and
 * `unstable_settings.initialRouteName` (app/_layout.tsx) to resolve.
 *
 * Each screen takes an `isActive` prop in place of the `useFocusEffect` it
 * used to get from being its own React Navigation screen — see
 * app/(tabs)/index.tsx. `isActive` alone only tracks which pager page is
 * showing, though: it stays `true` while this whole `(tabs)` group loses
 * focus to a pushed screen (record, activity/[id], settings/*) and regains
 * it, so a save/edit/delete there wouldn't otherwise trigger a reload on
 * return. `routeFocused` (via `useFocusEffect` on this layout itself, the
 * screen actually registered in the root Stack) covers that — screens
 * reload when `isActive && routeFocused`.
 *
 * Calendar swipes by itself (left/right on the month grid = previous/next
 * month, `screens/CalendarScreen.tsx`). A native pager and a JS
 * `PanResponder` can't both own the same horizontal drag (the pager takes it
 * away), so while Calendar is showing and the pager is at rest, the pager's
 * own swiping is switched off (`scrollEnabled`), and Calendar asks for a tab
 * change through `onSwipeTab` when the swipe lands outside the grid. Don't
 * "simplify" this back to a plain always-swipeable pager: month swiping stops
 * working. `idle` is part of the condition because turning swiping off in
 * the middle of the settle animation could stop it short on iOS.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import type { ComponentProps } from 'react';
import { useTheme, minTouchTarget } from '../../constants/theme';
import { useTabBarHeight } from '../../contexts/TabBarHeight';
import TodayScreen from './index';
import CalendarScreen from '../../screens/CalendarScreen';
import InsightsScreen from '../../screens/InsightsScreen';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const CALENDAR_INDEX = 1;

export default function TabLayout() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { setHeight: setTabBarHeight } = useTabBarHeight();

  const TABS: { id: string; title: string; icon: IoniconName; iconOutline: IoniconName }[] = [
    { id: 'today', title: t('navigation.tabs.today'), icon: 'today', iconOutline: 'today-outline' },
    { id: 'calendar', title: t('navigation.tabs.calendar'), icon: 'calendar', iconOutline: 'calendar-outline' },
    { id: 'insights', title: t('navigation.tabs.insights'), icon: 'stats-chart', iconOutline: 'stats-chart-outline' },
  ];
  const pagerRef = useRef<PagerView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pagerIdle, setPagerIdle] = useState(true);
  const [routeFocused, setRouteFocused] = useState(true);

  const goToPage = useCallback((index: number) => {
    pagerRef.current?.setPage(index);
  }, []);

  // Calendar page, swipe landed outside the month grid: behave like the
  // pager's own swipe would (left = next tab, right = previous tab).
  const onCalendarSwipeTab = useCallback(
    (direction: 'next' | 'previous') => {
      goToPage(direction === 'next' ? CALENDAR_INDEX + 1 : CALENDAR_INDEX - 1);
    },
    [goToPage],
  );

  useFocusEffect(
    useCallback(() => {
      setRouteFocused(true);
      return () => setRouteFocused(false);
    }, []),
  );

  // Android hardware/gesture back: Expo Router's `Tabs` defaults to
  // `backBehavior: 'firstRoute'`, so pressing back from Calendar or
  // Insights returns to Today instead of exiting the app. `PagerView` has
  // no equivalent, so this reproduces it — only while `(tabs)` itself is
  // focused (not when a pushed screen like record/activity is on top,
  // which should get its own default back behavior).
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        if (activeIndex !== 0) {
          goToPage(0);
          return true;
        }
        return false;
      });
      return () => subscription.remove();
    }, [activeIndex, goToPage]),
  );

  const isActive = routeFocused && activeIndex === 0;
  const isCalendarActive = routeFocused && activeIndex === CALENDAR_INDEX;
  const isInsightsActive = routeFocused && activeIndex === 2;

  return (
    <View style={styles.container}>
      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        scrollEnabled={!(activeIndex === CALENDAR_INDEX && pagerIdle)}
        onPageSelected={(event) => setActiveIndex(event.nativeEvent.position)}
        onPageScrollStateChanged={(event) => setPagerIdle(event.nativeEvent.pageScrollState === 'idle')}
      >
        <View key="today" style={styles.page}>
          <TodayScreen isActive={isActive} />
        </View>
        <View key="calendar" style={styles.page}>
          <CalendarScreen isActive={isCalendarActive} onSwipeTab={onCalendarSwipeTab} />
        </View>
        <View key="insights" style={styles.page}>
          <InsightsScreen isActive={isInsightsActive} />
        </View>
      </PagerView>

      <View
        style={[
          styles.tabBar,
          { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: insets.bottom },
        ]}
        accessibilityRole="tablist"
        onLayout={(event) => setTabBarHeight(event.nativeEvent.layout.height)}
      >
        {TABS.map((tab, index) => {
          const focused = activeIndex === index;
          const color = focused ? colors.solo : colors.textTertiary;
          return (
            <Pressable
              key={tab.id}
              onPress={() => goToPage(index)}
              style={styles.tabButton}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={tab.title}
            >
              <Ionicons name={focused ? tab.icon : tab.iconOutline} size={24} color={color} />
              <Text style={[styles.tabLabel, { color }]}>{tab.title}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pager: { flex: 1 },
  page: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  tabButton: {
    flex: 1,
    minHeight: minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    gap: 2,
  },
  tabLabel: { fontSize: 11, fontWeight: '600' },
});
