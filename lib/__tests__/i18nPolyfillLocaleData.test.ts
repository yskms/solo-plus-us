/**
 * `lib/i18n/index.ts` loads `@formatjs/intl-pluralrules` locale data for every supported language, because
 * Hermes has no `Intl.PluralRules`: a language that is missing there throws (ru, hi) or resolves the wrong
 * plural form on a device. The failure is silent here: Node has `Intl.PluralRules` natively, so the guarded
 * `require`s never run under Jest, and `tsc`/`jest` stay green when one is deleted. So this test reads the
 * source and checks that every language in `SUPPORTED_LANGUAGES` has its own `require` line, and that the
 * file it names exists. Adding a language to `SUPPORTED_LANGUAGES` without adding its `require` fails here.
 */
import fs from 'fs';
import path from 'path';
import { SUPPORTED_LANGUAGES } from '../i18n';

const root = path.join(__dirname, '..', '..');
const source = fs.readFileSync(path.join(root, 'lib', 'i18n', 'index.ts'), 'utf8');

describe('Hermes plural polyfill locale data', () => {
  it('covers at least the languages that exist today (guards against an emptied list making the checks below vacuous)', () => {
    expect(SUPPORTED_LANGUAGES).toEqual(expect.arrayContaining(['ja', 'en', 'ru', 'hi', 'es', 'fr', 'de']));
  });

  it.each([...SUPPORTED_LANGUAGES])('%s: lib/i18n/index.ts requires its locale data', (language) => {
    // Anchored to the start of a line, so a commented-out `// require(...)` does not count.
    const line = new RegExp(
      `^\\s*require\\('@formatjs/intl-pluralrules/locale-data/${language}\\.js'\\);`,
      'm',
    );
    expect(source).toMatch(line);
  });

  it.each([...SUPPORTED_LANGUAGES])('%s: the locale data file exists in the installed package', (language) => {
    const file = path.join(root, 'node_modules', '@formatjs', 'intl-pluralrules', 'locale-data', `${language}.js`);
    expect(fs.existsSync(file)).toBe(true);
  });

  it('loads the polyfill itself before the locale data', () => {
    const polyfill = source.indexOf("require('@formatjs/intl-pluralrules/polyfill.js');");
    const firstLocale = source.indexOf("require('@formatjs/intl-pluralrules/locale-data/");
    expect(polyfill).toBeGreaterThan(-1);
    expect(firstLocale).toBeGreaterThan(polyfill);
  });
});
