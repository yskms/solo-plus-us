#!/usr/bin/env node
/**
 * `npm run check-i18n` — the safety net `CLAUDE.md`/設計判断記録 D-53
 * reference in place of compile-time key checking. `types/i18next.d.ts`
 * deliberately does NOT type `t()`'s key argument against
 * `locales/en.json` (tried once, reverted — see that file's doc comment:
 * react-i18next's overload resolution broke down at this resource tree's
 * size, ~150+ keys and growing, misrouting valid calls to the wrong
 * overload). Without that, a typo'd or removed `t('...')` key compiles
 * fine and only fails at runtime (rendering the raw key, or i18next's own
 * missing-key warning) — this script is what actually catches that,
 * meant to be run after adding/renaming translation keys, not on every
 * commit.
 *
 * Every `locales/*.json` is checked against `locales/en.json` (the reference).
 * Source scanned: app/ components/ contexts/ screens/ services/ lib/
 * (excluding __tests__ and lib/i18n itself):
 *   1. Every `t('some.key')` / `t("some.key")` literal used in source
 *      exists in every locale — a plural base (e.g. `today.activities`)
 *      counts as present if any CLDR-suffixed variant exists.
 *   2. Every leaf key actually defined in locales/en.json is referenced
 *      by at least one `t(...)` call somewhere (its plural base, for a
 *      suffixed key) — catches translations that were added but never
 *      wired up, or whose call site was since deleted. Informational.
 *   3. Plural bases carry every CLDR category the locale needs, taken from
 *      `Intl.PluralRules(locale)` (en/hi: one + other; ru: one + few +
 *      many + other; ja: other only, written either bare or as `_other` —
 *      both are valid there, see CLAUDE.md). Catches "added `_other`,
 *      forgot `_few`", which check 1 can't see (any single suffix counts
 *      as "the base key exists").
 *   4. For every leaf key, the set of `{{placeholder}}` interpolation
 *      variables matches the English one (a plural variant is compared
 *      against en's `_other`, so ru's `_few`/`_many` are covered too) —
 *      catches a translation that dropped or renamed a variable, which
 *      i18next won't error on — it just leaves the literal
 *      `{{placeholder}}` text in the rendered string.
 *   5. Array-valued leaves (e.g. `common.months`) have the same length in
 *      every locale — a length mismatch means an index that's valid in
 *      one language reads `undefined` in the other.
 *   6. A locale defines no key that en.json lacks, and lacks none that
 *      en.json has (compared on plural bases) — catches drift when a key
 *      is added to or removed from only some of the files.
 *
 * Only catches literal string keys — `t(someVariable)` (no dynamic keys
 * exist in this codebase today) isn't inspected.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SOURCE_DIRS = ['app', 'components', 'contexts', 'screens', 'services', 'lib'];
const EXCLUDE_DIR_NAMES = ['node_modules', '__tests__', 'i18n'];
const SOURCE_EXTENSIONS = ['.ts', '.tsx'];
const PLURAL_SUFFIXES = ['_zero', '_one', '_two', '_few', '_many', '_other'];
const PLURAL_SUFFIX_PATTERN = new RegExp(`(${PLURAL_SUFFIXES.join('|')})$`);

/**
 * Keys deliberately exempted from check 4 ({{variable}} parity). A locale
 * whose date/time *format itself* differs structurally (not just its
 * words) legitimately uses a different
 * subset of a shared interpolation payload per language, e.g.
 * `today.dateHeader`: the caller (`app/(tabs)/index.tsx`'s
 * `weekdayHeader()`) always passes both `weekdayFull` and `weekdayShort`,
 * and each language's template picks whichever one its natural date
 * format needs — en uses the full weekday name, ja the single-kanji
 * short form in a "(日)"-style suffix. Add a key here only with the same
 * kind of reasoning, not to silence a real mismatch.
 */
const VARIABLE_PARITY_EXEMPT_KEYS = new Set(['today.dateHeader']);

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDE_DIR_NAMES.includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full));
    } else if (SOURCE_EXTENSIONS.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function collectUsedKeys() {
  const usedKeys = new Set();
  const keyRegex = /\bt\(\s*['"]([a-zA-Z0-9_.]+)['"]/g;
  for (const dirName of SOURCE_DIRS) {
    const dir = path.join(ROOT, dirName);
    if (!fs.existsSync(dir)) continue;
    for (const file of walk(dir)) {
      const content = fs.readFileSync(file, 'utf8');
      let match;
      while ((match = keyRegex.exec(content))) {
        usedKeys.add(match[1]);
      }
    }
  }
  return usedKeys;
}

/** Leaf key -> raw value (string or array), not just a Set of key names, so callers can inspect the value itself. */
function flattenLeaves(obj, prefix = '') {
  const leaves = new Map();
  for (const k of Object.keys(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    const value = obj[k];
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      for (const [nestedKey, nestedValue] of flattenLeaves(value, full)) leaves.set(nestedKey, nestedValue);
    } else {
      leaves.set(full, value);
    }
  }
  return leaves;
}

function resourceHasKey(leaves, key) {
  if (leaves.has(key)) return true;
  return PLURAL_SUFFIXES.some((suffix) => leaves.has(key + suffix));
}

/** Every distinct plural base with at least one CLDR-suffixed sibling in `leaves` (e.g. "today.activities" from "today.activities_one"). */
function pluralBases(leaves) {
  const bases = new Set();
  for (const key of leaves.keys()) {
    if (PLURAL_SUFFIX_PATTERN.test(key)) bases.add(key.replace(PLURAL_SUFFIX_PATTERN, ''));
  }
  return bases;
}

function interpolationVars(value) {
  if (typeof value !== 'string') return null;
  const vars = new Set();
  const re = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;
  let m;
  while ((m = re.exec(value))) vars.add(m[1]);
  return vars;
}

function setsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const v of a) if (!b.has(v)) return false;
  return true;
}

function localeNames() {
  return fs
    .readdirSync(path.join(ROOT, 'locales'), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name.replace(/\.json$/, ''))
    .sort();
}

function stripPlural(key) {
  return key.replace(PLURAL_SUFFIX_PATTERN, '');
}

/** The en leaf a locale leaf should be compared against: the same key, or en's `_other` for a plural variant en doesn't have (ru `_few`, ja bare). */
function referenceLeaf(enLeaves, key) {
  if (enLeaves.has(key)) return enLeaves.get(key);
  const base = stripPlural(key);
  if (enLeaves.has(`${base}_other`)) return enLeaves.get(`${base}_other`);
  return undefined;
}

function main() {
  const locales = localeNames();
  if (!locales.includes('en')) throw new Error('locales/en.json (the reference) is missing');
  const leavesByLocale = new Map(
    locales.map((name) => [name, flattenLeaves(JSON.parse(fs.readFileSync(path.join(ROOT, `locales/${name}.json`), 'utf8')))]),
  );
  const enLeaves = leavesByLocale.get('en');
  const others = locales.filter((name) => name !== 'en');
  const usedKeys = collectUsedKeys();

  let problems = 0;
  const report = (title, items, render) => {
    if (items.length === 0) return;
    problems += items.length;
    console.log(`\n❌ ${title} (${items.length}):`);
    for (const item of items) console.log(`   ${render(item)}`);
  };

  const enBases = new Set([...enLeaves.keys()].map(stripPlural));

  for (const name of locales) {
    const leaves = leavesByLocale.get(name);
    const file = `locales/${name}.json`;

    report(
      `t('...') keys used in source but missing from ${file}`,
      [...usedKeys].filter((k) => !resourceHasKey(leaves, k)).sort(),
      (k) => k,
    );

    // Check 3: plural categories this locale needs (CLDR, via the runtime's own Intl data).
    const needed = new Intl.PluralRules(name).resolvedOptions().pluralCategories;
    const onlyOther = needed.length === 1 && needed[0] === 'other';
    report(
      `plural bases in ${file} missing a category (${name} needs: ${needed.join(', ')})`,
      [...pluralBases(leaves)]
        .filter((base) =>
          onlyOther
            ? !(leaves.has(base) || leaves.has(`${base}_other`))
            : !needed.every((category) => leaves.has(`${base}_${category}`)),
        )
        .sort(),
      (base) => `${base} (has: ${PLURAL_SUFFIXES.filter((s) => leaves.has(base + s)).join(', ') || 'bare key only'})`,
    );

    if (name === 'en') continue;

    // Check 6: same set of keys as en (on plural bases).
    const localeBases = new Set([...leaves.keys()].map(stripPlural));
    report(`keys in ${file} that en.json does not have`, [...localeBases].filter((b) => !enBases.has(b)).sort(), (k) => k);
    report(`keys in en.json missing from ${file}`, [...enBases].filter((b) => !localeBases.has(b)).sort(), (k) => k);

    // Check 4: interpolation variable parity against en.
    const varMismatches = [];
    for (const [key, value] of leaves) {
      if (VARIABLE_PARITY_EXEMPT_KEYS.has(key) || typeof value !== 'string') continue;
      const reference = referenceLeaf(enLeaves, key);
      if (typeof reference !== 'string') continue;
      const refVars = interpolationVars(reference);
      const vars = interpolationVars(value);
      if (!setsEqual(refVars, vars)) {
        varMismatches.push(`${key} — en: {${[...refVars].join(', ')}} vs ${name}: {${[...vars].join(', ')}}`);
      }
    }
    report(`{{variable}} mismatches between en.json and ${file} for the same key`, varMismatches.sort(), (m) => m);

    // Check 5: array length parity.
    const arrayLengthMismatches = [...leaves.keys()]
      .filter((k) => Array.isArray(leaves.get(k)) && Array.isArray(enLeaves.get(k)))
      .filter((k) => enLeaves.get(k).length !== leaves.get(k).length)
      .map((k) => `${k} — en: ${enLeaves.get(k).length} item(s) vs ${name}: ${leaves.get(k).length} item(s)`);
    report(`array-valued keys with mismatched lengths between en.json and ${file}`, arrayLengthMismatches.sort(), (m) => m);
  }

  const unusedEn = [...enLeaves.keys()]
    .filter((k) => !usedKeys.has(k) && !usedKeys.has(stripPlural(k)))
    .sort();
  if (unusedEn.length > 0) {
    // Informational, not a failure: some resource entries (e.g. `common.months`,
    // read via `t(key, { returnObjects: true })`) are legitimately not matched
    // by the plain `t('literal.key')` scan above — reviewed manually, not auto-failed.
    console.log(`\n⚠️  locales/en.json leaf keys with no matching t('...') call found (${unusedEn.length}, review manually):`);
    for (const k of unusedEn) console.log(`   ${k}`);
  }

  console.log(
    `\nChecked ${usedKeys.size} used key(s) against ${locales.map((n) => `${n}.json (${leavesByLocale.get(n).size})`).join(' / ')} leaf keys.`,
  );

  if (problems > 0) {
    console.log(`\n${problems} problem(s) found.`);
    process.exit(1);
  }
  console.log(`\nOK — no missing keys (${others.length + 1} locales).`);
}

main();
