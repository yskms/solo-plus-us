import i18n, { SUPPORTED_LANGUAGES } from '../i18n';
import { weekdayHeaderLabels, monthLabel } from '../calendarGrid';
import { formatAverageIntervalDays } from '../statistics';
import { formatCalendarDate, formatLocalTime } from '../timeFormat';
import { formatMonthDay, formatRelativeLocalDate } from '../relativeDate';

const es = i18n.getFixedT('es');
const fr = i18n.getFixedT('fr');
const de = i18n.getFixedT('de');

/**
 * es, fr and de were added after en/ja/ru/hi (see `docs/i18n-notes.md`). What these tests guard is what
 * `npm run check-i18n` cannot see: that the plural categories resolve to the right word at runtime (es and
 * fr have a `many` category), and the date wording whose order and punctuation differ from en.
 *
 * What they do NOT guard is the Hermes polyfill locale data: Node has `Intl.PluralRules` natively, so the
 * guarded `require`s in `lib/i18n/index.ts` never run under Jest, and deleting one leaves these tests green
 * (it only breaks that language's plurals on a device). `i18nPolyfillLocaleData.test.ts` checks that every
 * supported language is listed there.
 */
describe('supported languages', () => {
  it('lists es, fr and de and has a resource bundle for each', () => {
    expect(SUPPORTED_LANGUAGES).toEqual(expect.arrayContaining(['es', 'fr', 'de']));
    for (const language of ['es', 'fr', 'de']) {
      expect(i18n.hasResourceBundle(language, 'translation')).toBe(true);
    }
  });
});

describe('es plurals (one / many / other)', () => {
  it('uses the singular for 1 and the plural otherwise', () => {
    expect(es('today.activities', { count: 1 })).toBe('actividad');
    expect(es('today.activities', { count: 0 })).toBe('actividades');
    expect(es('today.activities', { count: 2 })).toBe('actividades');
  });

  it('has a `many` form that reads the same as `other` (whole millions)', () => {
    expect(es('today.activities', { count: 1_000_000 })).toBe('actividades');
  });

  it('writes a restore count with the matching verb form', () => {
    expect(es('settings.data.activitiesRestored', { count: 1 })).toBe('Se restauró 1 actividad.');
    expect(es('settings.data.activitiesRestored', { count: 3 })).toBe('Se restauraron 3 actividades.');
  });

  it('uses the plural unit for every average interval, which always shows one decimal', () => {
    expect(formatAverageIntervalDays(es, 1)).toBe('1,0 días');
    expect(formatAverageIntervalDays(es, 2.5)).toBe('2,5 días');
    expect(formatAverageIntervalDays(es, 0.5)).toBe('12,0 horas');
  });

  it('formats relative days', () => {
    expect(formatRelativeLocalDate(es, '2026-12-16', '2026-12-17')).toBe('Ayer');
    expect(formatRelativeLocalDate(es, '2026-12-12', '2026-12-17')).toBe('hace 5 días');
  });
});

describe('fr plurals (one covers 0 and 1, plus many / other)', () => {
  it('uses the singular for 0 and 1 and for 1.5, the plural from 2', () => {
    expect(fr('today.activities', { count: 0 })).toBe('activité');
    expect(fr('today.activities', { count: 1 })).toBe('activité');
    expect(fr('today.activities', { count: 2 })).toBe('activités');
  });

  it('has a `many` form that reads the same as `other` (whole millions)', () => {
    expect(fr('today.activities', { count: 1_000_000 })).toBe('activités');
  });

  it('formats the average interval with the singular unit below 2', () => {
    expect(formatAverageIntervalDays(fr, 1)).toBe('1,0 jour');
    expect(formatAverageIntervalDays(fr, 1.5)).toBe('1,5 jour');
    expect(formatAverageIntervalDays(fr, 2)).toBe('2,0 jours');
    expect(formatAverageIntervalDays(fr, 0)).toBe('0,0 minute');
  });

  it('formats relative days', () => {
    expect(formatRelativeLocalDate(fr, '2026-12-15', '2026-12-17')).toBe('il y a 2 jours');
  });
});

describe('de plurals (one / other)', () => {
  it('uses the singular for 1 and the plural otherwise', () => {
    expect(de('today.activities', { count: 1 })).toBe('Aktivität');
    expect(de('today.activities', { count: 0 })).toBe('Aktivitäten');
    expect(de('today.activities', { count: 2 })).toBe('Aktivitäten');
  });

  it('uses the plural unit for every average interval, which always shows one decimal', () => {
    expect(formatAverageIntervalDays(de, 1)).toBe('1,0 Tage');
    expect(formatAverageIntervalDays(de, 2.5)).toBe('2,5 Tage');
  });

  it('formats relative days', () => {
    expect(formatRelativeLocalDate(de, '2026-12-16', '2026-12-17')).toBe('Gestern');
    expect(formatRelativeLocalDate(de, '2026-12-15', '2026-12-17')).toBe('vor 2 Tagen');
  });
});

describe('es / fr / de dates and times', () => {
  it('writes a calendar date as day, month, year', () => {
    expect(formatCalendarDate(es, 2026, 11, 17)).toBe('17 dic 2026');
    expect(formatCalendarDate(fr, 2026, 11, 17)).toBe('17 déc. 2026');
    expect(formatCalendarDate(de, 2026, 11, 17)).toBe('17. Dez 2026');
  });

  it('writes a month and day', () => {
    expect(formatMonthDay(es, '2026-09-04')).toBe('4 sep');
    expect(formatMonthDay(fr, '2026-09-04')).toBe('4 sept.');
    expect(formatMonthDay(de, '2026-03-04')).toBe('4. Mär');
  });

  it('uses the capitalised month in the calendar title and a two-letter weekday header', () => {
    expect(monthLabel(es, 2026, 12)).toBe('Diciembre 2026');
    expect(monthLabel(fr, 2026, 12)).toBe('Décembre 2026');
    expect(monthLabel(de, 2026, 12)).toBe('Dezember 2026');
    expect(weekdayHeaderLabels(es, 'monday')).toEqual(['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']);
    expect(weekdayHeaderLabels(fr, 'monday')).toEqual(['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di']);
    expect(weekdayHeaderLabels(de, 'sunday')).toEqual(['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']);
  });

  it('builds the Today header from the lowercase (es, fr) or capitalised (de) month names', () => {
    const month = (t: typeof es, index: number) => (t('common.monthsFullGenitive', { returnObjects: true }) as unknown as string[])[index];
    expect(es('today.dateHeader', { weekdayFull: 'Jueves', month: month(es, 11), day: 17 })).toBe('Jueves, 17 de diciembre');
    expect(fr('today.dateHeader', { weekdayFull: 'Jeudi', month: month(fr, 11), day: 17 })).toBe('Jeudi 17 décembre');
    expect(de('today.dateHeader', { weekdayFull: 'Donnerstag', month: month(de, 11), day: 17 })).toBe('Donnerstag, 17. Dezember');
  });

  it('formats 12h and 24h time', () => {
    expect(formatLocalTime(es, '13:30', '24h')).toBe('13:30');
    expect(formatLocalTime(es, '13:30', '12h')).toBe('1:30 p. m.');
    expect(formatLocalTime(fr, '13:30', '12h')).toBe('1:30 PM');
    expect(formatLocalTime(de, '09:05', '12h')).toBe('9:05 AM');
  });
});

describe('fr typography', () => {
  it('puts a non-breaking space before a colon, a question mark and an exclamation mark', () => {
    expect(fr('settings.data.lastExport', { date: 'x' })).toBe('Dernier export JSON\u00a0: x');
    expect(fr('settings.deleteData.confirmTitle')).toBe('Supprimer toutes les données\u202f?');
  });
});
