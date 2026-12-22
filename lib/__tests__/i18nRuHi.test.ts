import i18n, { SUPPORTED_LANGUAGES } from '../i18n';
import { weekdayHeaderLabels, monthLabel } from '../calendarGrid';
import { formatAverageIntervalDays } from '../statistics';
import { formatCalendarDate, formatLocalTime } from '../timeFormat';
import { formatRelativeLocalDate } from '../relativeDate';

const ru = i18n.getFixedT('ru');
const hi = i18n.getFixedT('hi');

/**
 * ru and hi were added after en/ja (see `docs/i18n-notes.md`). What these tests
 * guard is what `npm run check-i18n` cannot see: that the plural categories
 * actually resolve to the right word at runtime (Russian has four forms), and the
 * date wording that differs structurally from en/ja. The Hermes polyfill's locale
 * data is NOT guarded here (Node has `Intl.PluralRules` natively, so that `require`
 * never runs under Jest); `i18nPolyfillLocaleData.test.ts` covers it.
 */
describe('supported languages', () => {
  it('has a loaded resource bundle for every supported language', () => {
    for (const language of SUPPORTED_LANGUAGES) {
      expect(i18n.hasResourceBundle(language, 'translation')).toBe(true);
    }
  });
});

describe('ru plurals (one / few / many / other)', () => {
  const activities = (count: number) => ru('today.activities', { count });

  it('picks the singular for 1, 21, 101 but not 11', () => {
    expect(activities(1)).toBe('запись');
    expect(activities(21)).toBe('запись');
    expect(activities(101)).toBe('запись');
    expect(activities(11)).toBe('записей');
  });

  it('picks the paucal form for 2-4, 22-24', () => {
    expect(activities(2)).toBe('записи');
    expect(activities(4)).toBe('записи');
    expect(activities(22)).toBe('записи');
  });

  it('picks the genitive plural for 0, 5-20, 25', () => {
    expect(activities(0)).toBe('записей');
    expect(activities(5)).toBe('записей');
    expect(activities(12)).toBe('записей');
    expect(activities(20)).toBe('записей');
    expect(activities(25)).toBe('записей');
  });

  it('formats the average interval with the genitive singular for every value', () => {
    // The value is always shown with one decimal ("5.0"), and a decimal number takes the genitive
    // singular in Russian ("5,0 дня"), whatever the integer part is. All four categories carry that form.
    expect(formatAverageIntervalDays(ru, 1)).toBe('1,0 дня');
    expect(formatAverageIntervalDays(ru, 2)).toBe('2,0 дня');
    expect(formatAverageIntervalDays(ru, 5)).toBe('5,0 дня');
    expect(formatAverageIntervalDays(ru, 2.5)).toBe('2,5 дня');
    expect(formatAverageIntervalDays(ru, 0.5)).toBe('12,0 часа');
    expect(formatAverageIntervalDays(ru, 0)).toBe('0,0 минуты');
  });

  it('keeps the {{count}} number in a message that reads with each form', () => {
    expect(ru('settings.data.activitiesRestored', { count: 1 })).toBe('Восстановлена 1 запись.');
    expect(ru('settings.data.activitiesRestored', { count: 3 })).toBe('Восстановлено 3 записи.');
    expect(ru('settings.data.activitiesRestored', { count: 7 })).toBe('Восстановлено 7 записей.');
  });

  it('formats relative days with the right form', () => {
    expect(formatRelativeLocalDate(ru, '2026-12-16', '2026-12-17')).toBe('Вчера');
    expect(formatRelativeLocalDate(ru, '2026-12-15', '2026-12-17')).toBe('2 дня назад');
    expect(formatRelativeLocalDate(ru, '2026-12-12', '2026-12-17')).toBe('5 дней назад');
  });
});

describe('hi plurals (one / other, 0 counts as one)', () => {
  it('uses the singular for 0 and 1 and the plural from 2', () => {
    expect(hi('today.activities', { count: 0 })).toBe('गतिविधि');
    expect(hi('today.activities', { count: 1 })).toBe('गतिविधि');
    expect(hi('today.activities', { count: 2 })).toBe('गतिविधियाँ');
    expect(hi('today.activities', { count: 25 })).toBe('गतिविधियाँ');
  });
});

describe('ru / hi dates and times', () => {
  it('writes a ru calendar date with the genitive abbreviated month and "г."', () => {
    expect(formatCalendarDate(ru, 2026, 11, 17)).toBe('17 дек. 2026 г.');
  });

  it('writes an hi calendar date as day, month, year', () => {
    expect(formatCalendarDate(hi, 2026, 11, 17)).toBe('17 दिस॰ 2026');
  });

  it('uses the standalone month name in the calendar title and a two-letter weekday header in ru', () => {
    expect(monthLabel(ru, 2026, 12)).toBe('Декабрь 2026');
    expect(weekdayHeaderLabels(ru, 'monday')).toEqual(['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']);
  });

  it('has the genitive full month names that the Today header uses ("17 декабря")', () => {
    const genitive = ru('common.monthsFullGenitive', { returnObjects: true }) as unknown as string[];
    expect(genitive).toHaveLength(12);
    expect(genitive[11]).toBe('декабря');
    expect(ru('today.dateHeader', { weekdayFull: 'Четверг', month: genitive[11], day: 17 })).toBe('Четверг, 17 декабря');
  });

  it('formats 12h and 24h time', () => {
    expect(formatLocalTime(ru, '13:30', '24h')).toBe('13:30');
    expect(formatLocalTime(ru, '13:30', '12h')).toBe('1:30 PM');
    expect(formatLocalTime(hi, '13:30', '12h')).toBe('1:30 PM');
  });
});
