/**
 * i18next singleton, imported once for its side effect (`app/_layout.tsx`,
 * same pattern as `import 'react-native-reanimated'` there) so it's
 * initialized before the first render.
 *
 * `contexts/Language.tsx` owns the *persisted* `preferences.language`
 * override and calls `i18n.changeLanguage()` once it has loaded that
 * setting from the DB — until then, this module's own `lng` (resolved
 * from the device locale) is what's shown, which is exactly what
 * `'system'` (the default) would resolve to anyway, so there's no
 * mismatch flash for the common case. See `contexts/Language.tsx`'s doc
 * comment for why no separate context-object file is needed here, unlike
 * `contexts/Appearance.tsx`/`constants/appearanceContext.ts`.
 *
 * **`Intl.PluralRules` polyfill is required, not optional, on this app's
 * actual Hermes runtime.** `lib/datetime.ts` already documents that
 * Hermes's `Intl` support has historically been partial — confirmed here
 * on-device (Pixel 11, 2026-09-21): `typeof Intl.PluralRules ===
 * 'undefined'`. i18next's plural key resolution (`_one`/`_other`
 * suffixes, used throughout `locales/*.json` — see the design decision
 * record) depends on `Intl.PluralRules` to pick the right suffix for the
 * active language; without it, i18next silently falls back to a
 * naive/English-shaped rule (`count === 1` selects `_one`) *regardless of
 * the active language*. Since `locales/ja.json` only defines `_other`
 * (CLDR: Japanese has no singular/plural distinction), that naive lookup
 * misses and i18next's `fallbackLng: 'en'` kicks in — the result was
 * every pluralized string showing its English `_one` text even with
 * Japanese selected, but only ever for count === 1 (other counts happened
 * to still land on `_other` in both languages, so this was easy to miss
 * casually — caught here only by checking "1 activity" specifically
 * on-device, not by `tsc`/`jest`, which don't exercise the real Hermes
 * runtime).
 *
 * Guarded behind a runtime check (and plain `require`, not a static
 * `import`) rather than always loading the polyfill:
 * - Node (Jest) already has `Intl.PluralRules`, and `@formatjs/intl-
 *   pluralrules`'s `polyfill.js` ships as unbuilt ESM — a static import
 *   of it fails Jest's default (non-node_modules-transforming) transform
 *   outright ("Cannot use import statement outside a module"). Since the
 *   `require` calls below are then simply never reached under Jest, this
 *   sidesteps that without touching `transformIgnorePatterns`.
 * - The guard is a runtime check, not a platform check, because iOS runs
 *   Hermes too (`expo.jsEngine: hermes`; this RN version has no JSC) and
 *   Hermes ships no `Intl.PluralRules` on either platform: the iOS
 *   `hermesvm` binary in `ios/Pods/hermes-engine` has Collator/NumberFormat/
 *   DateTimeFormat but no `PluralRules` string, and ru/hi plurals come out
 *   right in an iOS Release build, so the polyfill is loaded there as well.
 *   (An earlier version of this comment said iOS's JSC has it natively and
 *   that only Android needed the polyfill. That was wrong.)
 * Must run before `i18n.init()` below.
 */
if (typeof (Intl as { PluralRules?: unknown }).PluralRules === 'undefined') {
  require('@formatjs/intl-pluralrules/polyfill.js');
  require('@formatjs/intl-pluralrules/locale-data/en.js');
  require('@formatjs/intl-pluralrules/locale-data/ja.js');
  // ru has four categories (one/few/many/other) and hi treats 0 as `one`; both
  // must be listed here or the polyfill throws for that locale on Hermes.
  require('@formatjs/intl-pluralrules/locale-data/ru.js');
  require('@formatjs/intl-pluralrules/locale-data/hi.js');
  // es and fr also have a `many` category (whole millions: "1 million of ..."); de has one/other like en.
  require('@formatjs/intl-pluralrules/locale-data/es.js');
  require('@formatjs/intl-pluralrules/locale-data/fr.js');
  require('@formatjs/intl-pluralrules/locale-data/de.js');
}

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import en from '../../locales/en.json';
import ja from '../../locales/ja.json';
import ru from '../../locales/ru.json';
import hi from '../../locales/hi.json';
import es from '../../locales/es.json';
import fr from '../../locales/fr.json';
import de from '../../locales/de.json';

export const SUPPORTED_LANGUAGES = ['ja', 'en', 'ru', 'hi', 'es', 'fr', 'de'] as const;
export type SupportedLanguageTag = (typeof SUPPORTED_LANGUAGES)[number];

/**
 * Walks the device's full language preference list (`getLocales()`, ordered
 * most- to least-preferred — e.g. a device set to Chinese with Japanese as
 * its second language) rather than only checking the top entry, so someone
 * whose first-choice language isn't one of `SUPPORTED_LANGUAGES` still gets
 * their second choice when it is supported, instead of always falling
 * through to `'en'` (this app's original hardcoded language, used only when
 * *no* entry in the list is supported).
 */
export function resolveSystemLanguage(): SupportedLanguageTag {
  const supported = SUPPORTED_LANGUAGES as readonly string[];
  const match = getLocales().find((locale) => supported.includes(locale.languageCode ?? ''));
  return (match?.languageCode as SupportedLanguageTag | undefined) ?? 'en';
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ja: { translation: ja },
    ru: { translation: ru },
    hi: { translation: hi },
    es: { translation: es },
    fr: { translation: fr },
    de: { translation: de },
  },
  lng: resolveSystemLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
});

export default i18n;
