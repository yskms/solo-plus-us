# 多言語対応（i18n）の理由と経緯

- 読むタイミング: `t()`・翻訳キー・複数形（`_one`/`_other`）を触るとき、`lib/` に表示文字列を返す関数を足すとき、`lib/i18n/index.ts` や `scripts/checkI18nKeys.js` を変えるとき
- 元の場所: `CLAUDE.md` の「多言語対応（i18n）」の節（見出しは、後ろに「`lib/` は `t` を引数で受け取る、`t()` のキーに厳密な型は付けていない」と続く。2026-11-03 に移動）。区切り線より下は原文のまま。ただし、見出しの `#` の数だけ `##` にそろえた（見出しの文言は変えていない）
- 注記（参照元）: `scripts/checkI18nKeys.js` と `types/i18next.d.ts` は、「多言語対応（i18n）」の節を「CLAUDE.md の i18n の節」として参照している。「`ja.json` は `_other` 付きでも接尾辞なしでも有効」という記述は、`CLAUDE.md` のスタブにも残している

---

## 多言語対応（i18n）——`lib/` は `t` を引数で受け取る、`t()` のキーに厳密な型は付けていない

日本語 + 英語対応（`i18next`/`react-i18next`）を実装済み（設計判断記録 D-53、
D-48 のスコープ外指定を撤回）。翻訳リソースは `locales/en.json`/`locales/ja.json`。
2026-12-17 にロシア語・ヒンディー語を足した（`locales/ru.json`/`hi.json`、設計判断記録 D-59。下の「ロシア語・ヒンディー語の追加」）。

- **`lib/` 配下の関数は `i18next` singleton を直接 import せず、呼び出し元
  （コンポーネントの `useTranslation()`）から `TFunction` を引数で渡す**
  （`lib/timeFormat.ts`・`lib/relativeDate.ts`・`lib/calendarGrid.ts`・
  `lib/statistics.ts`・`lib/labels.ts`・`lib/activityDetailsFields.ts` 等）。
  `lib/` を i18n/React に直接依存させない、このコードベースの「依存を明示的に
  渡す」作法（`SqlExecutor` を毎回渡す等）に合わせている。新しく `lib/` に
  表示文字列を返す関数を足すときもこのパターンを踏襲すること。
- **`t()` のキー引数に `locales/en.json` から生成した厳密な型は付けていない**
  （一度 `types/i18next.d.ts` で試みて撤回済み——react-i18next のオーバーロード
  解決が、このリソースツリーの規模（150キー超）で特定の呼び出しを誤ったオーバー
  ロードに解決し、正しいコードに対して的外れなコンパイルエラーを出すように
  なった）。**`t('...')` に typo があってもコンパイルは通る**——キーの整合性は
  型ではなく `npm run check-i18n`（`scripts/checkI18nKeys.js`）で検出すること。
  全ソースの `t('...')` 呼び出しを `locales/en.json`/`ja.json` の実キーと
  突き合わせ、未定義キー・翻訳漏れ・複数形の `_one`/`_other` 片側欠けを検出する
  （新しいキーを大量に追加した後は、このコマンドを一度走らせて確認する。
  CI には組み込んでいない——手動実行が前提）。
- 複数形は i18next の `count` + `_one`/`_other` 接尾辞（CLDR plural rules）に
  委ねている。**ru は `_one`/`_few`/`_many`/`_other` の4つ、hi は en と同じ `_one`/`_other`**
  （`npm run check-i18n` が、言語ごとに必要なカテゴリを `Intl.PluralRules` から取って検査する）。
  日本語は常に "other" カテゴリのみだが、`locales/ja.json` 側も
  **`_other` 接尾辞を省略せず付けている**（`statistics.days_other` 等。21キー
  すべてこの形）。**注：接尾辞なしのキーでも i18next は解決できる**（未接尾辞
  キーへのフォールバックが実装されている——実際に確認済み）ので、これは
  必須ではなく規約上の選択——`en.json` 側は `_one`/`_other` を書き分ける
  必要があるため、`ja.json` 側も明示的に揃えることで「このキーは複数形
  対応済み」と一目で分かるようにしている。
  `en.json` 側は `_one`/`_other` の両方が必要。どちらかの言語だけ追加して
  もう片方を書き忘れる、という抜け漏れに注意。
- **`Intl.PluralRules` は、この Android 実機（Pixel 11）の Hermes では
  `undefined`（`lib/i18n/index.ts` で実機確認・2026-09-21）。** `lib/datetime.ts`
  が既に指摘している「Hermes の Intl サポートは部分的」の実例がもう1つ増えた形——
  これが無いと i18next の複数形解決が、言語に関わらず「`count === 1` なら
  `_one`」という素朴な規則にフォールバックし、`ja.json` に `_one` が存在しない
  ため `fallbackLng: 'en'` で英語の `_one` 文言が出てしまう（**count が 1 の
  ときだけ**発生し、2以上では両言語とも `_other` に着地するため気づきにくい
  ——実際、`tsc`/`jest` はどちらも Node の `Intl.PluralRules` を使うため通過し、
  実機でしか再現しなかった）。`@formatjs/intl-pluralrules` のポリフィルを
  `lib/i18n/index.ts` で `Intl.PluralRules` 未定義時のみ `require`
  （Jest の ESM 未対応な `polyfill.js` を静的 import すると壊れるため、
  静的 `import` ではなく実行時ガード付き `require` にしている）で読み込んで
  解決済み。**新しい複数形キー（`_one`/`_other`）を追加したときは、`tsc`/
  `jest` だけでなく実機（または実機相当）で count=1 のケースを一度目視
  確認すること**——このクラスのバグは静的解析では検出できない。
- `services/importValidation.ts` の個別フィールド検証メッセージ（約25種類）は
  意図的に未翻訳——壊れた backup JSON のスキーマ違反を説明する開発者向けの
  技術的詳細で、通常の UI 文言よりログ出力に近いと判断した（設計判断記録 D-53）。
  周囲の「このファイルはバックアップに見えません」等の文言は翻訳済み。

---

## ロシア語・ヒンディー語の追加（D-59、2026-12-17。2026-12-18 に main へマージ。Android 1.0.8 で出す）

アプリの画面を ru・hi に対応した。Play の掲載文の ru・hi の下書き（[store-listing-i18n.md](store-listing-i18n.md)）と対になる。
言語は、Console の言語別の数字を見ずに、2026-12-06 の方針（ru と hi を先に）のまま進めた（ユーザーが「数字は見ない」と決めた）。

**翻訳は Claude が書いた機械翻訳で、母語話者の確認をしていない。** 用語は掲載文の下書きと揃えた（ru は記録を「запись」、hi は活動を「गतिविधि」、記録を「रिकॉर्ड」）。
直接的な語は en・ja と同じ硬さにそろえた（ru「Эякуляция」、hi「स्खलन」「ऑर्गेज़्म」「प्रोटेक्शन」）。指摘があれば、そこから直す。

言語を足すときに触る場所（ru・hi で触った全部。**どれか1つ欠けると、その言語だけ静かに英語に戻る、または落ちる**）:

1. `locales/<言語>.json`（キーは `en.json` と同じ。`check-i18n` が欠け・余り・`{{変数}}`・配列の長さ・複数形のカテゴリを見る）
2. `lib/i18n/index.ts`: `SUPPORTED_LANGUAGES`、`resources`、**Hermes 用の複数形ポリフィルの `locale-data/<言語>.js`**（足さないと、その言語の端末で `Intl.PluralRules` のポリフィルが失敗する。`tsc`/`jest` では出ない）
3. `types/Settings.ts` の `Language`、`services/importValidation.ts` の `preferences.language`（足さないと、その言語を選んだ人の設定が、JSON の読み込みで黙って捨てられる。`importValidation.test.ts` が `SUPPORTED_LANGUAGES` から見張る）
4. `app/settings/language.tsx` の選択肢（言語名はその言語の文字で書き、`t()` に通さない）
5. `app.json` の `locales`（iOS の Face ID の説明、`locales/ios-infoplist/<言語>.json`）と `expo-localization` の `supportedLocales.ios`（`CFBundleLocalizations` を書く。iOS は、この宣言に合わせて端末の言語の並びを解決するので、宣言に無い言語のままだと、端末が ru でもアプリが en と解釈するおそれがある。宣言したうえで、端末の言語が ru・hi の iOS Simulator に新規インストールして、初回起動から ru・hi で出ることを確認した（2026-12-17）。**Android には、同じ宣言（`localeConfig`）が無い**（下の確認の記録）。言語を選ぶ画面は、どちらでも動く）。変えたら `expo prebuild --platform ios --no-clean --no-install` で `ios/` に反映する
6. `lib/__tests__/i18nRuHi.test.ts` のような、複数形と日付の単体テスト

ru・hi で決めたこと（コードを読んでも分からないもの）:

- **`common.monthsFullGenitive`（月の名前の属格）を足した。** ru は、日付の中では月が属格になる（「17 декабря」）が、カレンダーの見出しでは主格（「Декабрь 2026」）。同じ配列では書けないので、Today の見出し（`app/(tabs)/index.tsx` の `weekdayHeader`）だけ属格の配列を使う。**en・ja・hi は `monthsFull` と同じ中身。`monthsFull` に統合しない**（ru の日付が「17 декабрь」になる）。`common.months`（略称）は、ru は属格の略称（「дек.」）で、日付専用（`monthDay`・`calendarDate`）
- **ru の `common.weekdayInitials` は、頭文字1字でなく2字（Пн、Вт、…）。** 1字だと、В（вторник と воскресенье）・П・С が重なって区別できない。キー名は `weekdayInitials` のまま（en・ja・hi は1字）
- **ru の `common.weekdaysFull` は、先頭を大文字にした**（Today の見出し「Четверг, 17 декабря」の文頭）
- am/pm は、ru・hi とも「AM」「PM」（ru・hi は24時間表示が普通で、12時間表示を選んだ人だけに出る）
- 文字列の中に、長い横棒（emダッシュ）は使わない（プロジェクトの文面の規則）。ru・hi は、コロンや読点、文の分割で言い換えた
- **`statistics.*`（平均間隔）は、ru では4つのカテゴリすべて属格の単数形（「5.0 дня」「12.0 часа」「0.0 минуты」）。** 値は常に小数1桁で表示され、ロシア語では小数は整数部に関わらず属格の単数になる。`_many` を「дней」にすると「5.0 дней」「0.0 минут」と出て不自然。小数点は ru でも `.`（コードが `toFixed(1)` で作る。慣習は `,` だが、en・ja と同じ形のまま）。**整数を数える複数形（`today.activities`、`settings.data.*` など）は、4つの形を使い分ける**
- **Health Connect の許可画面の説明文（`plugins/withHealthConnectPermissionsRationale.js`）は、ru・hi に広げていない。** Play Console に登録するプライバシーポリシー（en・ja のみ）と同一でなければならず、ポリシーに無い言語の文面を足すと食い違う。端末が ru・hi のときは、既定（英語）の文面が出る。ポリシーを ru・hi にする判断を先にしないと、足せない
- Export の JSON は、`preferences.language` に `ru`・`hi` が入りうる。**この版より前のアプリで、この JSON を読み込むと、その1項目は捨てられる**（`sanitizeImportedSettings` は不正な値を捨てるだけで、読み込み自体は失敗しない）

ロシア語・ヒンディー語を出すときに直すもの:

- **Android 1.0.8 の送信（2026-12-18、ru・hi の掲載と同時）:** Play の掲載文の末尾「Available in English and Japanese.」、ja は「日本語と英語に対応しています。」（`docs/store-listing.md` は変更済み。Console への反映と提出は、済み。2026-12-19 のユーザーの報告）。ru・hi の掲載（文面は `store-listing.md` の 4・5、訳の判断は `store-listing-i18n.md`）を Console に入れる。リリースノートは4言語
- **iOS に ru・hi を載せるとき（iOS の次の更新。1.0.7 は審査中で、ru・hi は入っていない）:** `docs/app-store-listing.md` と `public/ios/index.html` の「Available in English and Japanese.」。App Store の ru・hi のローカライズを足すかは未判断
- `docs/store-listing.md` の v1.0.0 のリリースノートにある「English and Japanese」は、当時の記録なので直さない

確認の記録（2026-12-17）:

確認したこと:

- `npm run check-i18n`（4言語、欠け・余り・`{{変数}}`・配列の長さ・複数形のカテゴリ）、`tsc --noEmit`、`jest` 全体（37スイート、532件）が通る
- **iOS Simulator（iPhone 18 Pro、Release ビルド）** で、設定画面から ru・hi に切り替え、Settings、Data、記録項目の設定、About、データ削除、Add Activity、Today、Calendar、Insights を見た。ru も hi も、はみ出し・欠け（結合文字を含む）は無かった。この確認で、ru の Insights が「0.0 минут」と出る問題が見つかり、`statistics.*` を属格の単数形にそろえた（上の「決めたこと」）
- **iOS Simulator（iPhone SE 第3世代、375 x 667 pt。iPhone 8 と同じ画面の大きさ）** に新規インストールし、端末の言語を ru、次に hi にして、「システムに従う」のまま確認した。初回起動から、その言語で出た。見た画面は、ru が オンボーディング、Today、Calendar、Insights、Settings、記録項目の設定、アプリのロック、プレビューを隠す、データ削除、Add Activity、hi が Today、Calendar、Insights、Settings、記録項目の設定、プレビューを隠す、Add Activity（12時間表示）。小さい画面でも、タブのラベル・日時の5列の見出しと数字・Solo/Partnered のボタン・設定の行に、はみ出し・欠けは無かった。hi のタブのラベルは、下端に近いが欠けていない（拡大して確認）
- **Android エミュレータ（`Filto_API_36`、debug ビルド、411 dp 幅）** で、hi は Settings、記録項目の設定、About、Data、Add Activity、Today、Calendar、ru は Settings、記録項目の設定、Today、Calendar、Insights を見た。デーヴァナーガリーもキリル文字も、固定の `lineHeight` や `letterSpacing` による欠けは無かった
- iOS のビルドに `ru.lproj`・`hi.lproj` が入り、`CFBundleLocalizations` に en・ja・ru・hi が入る
- 複数形: iOS の Release ビルドで ru（1「запись」、2「записи」）と hi（1「गतिविधि」）、Android の debug ビルドで ru（1「запись」）が正しく出る

確認していないこと（公開前に判断する）:

- **ru・hi の訳は機械翻訳で、母語話者の確認をしていない**
- 実機（Pixel 11・Pixel 3・iPhone 8）での確認、R8 入りの release ビルドでの確認。Pixel 3 は約 393 dp 幅で、確認した Android エミュレータ（411 dp）より少し狭いだけ。iOS で 375 pt を確認したので、はみ出しの懸念は小さい
- **Android で、端末の言語が ru・hi のとき、「システムに従う」で正しく解決されるか**（iOS は上のとおり確認済み）
- Android の複数形で、hi の count=1 と、R8 入りの release ビルドでの複数形

Android の「アプリごとの言語」（Android 13 以降の設定）に、このアプリは出ない（en・ja のときから）。`app.json` の `expo-localization` が `supportedLocales.ios` だけで、`supportedLocales.android`（`localeConfig` を生成する）が無いため。アプリ自身の「言語」の設定（Settings › Language）で選べるので、機能の欠落ではない。足すなら、en・ja・ru・hi を `android` にも書く。Manifest の変更になるので、足すかどうかは別に決める（この版では足していない）。

`Intl.PluralRules` は、iOS の Hermes にも無い（`ios/Pods/hermes-engine` の `hermesvm` に `PluralRules` の文字列が無い。Collator・NumberFormat・DateTimeFormat はある）。`lib/i18n/index.ts` に以前あった「iOS は JSC で、標準で対応している」というコメントは誤りだったので直した。ポリフィルは、実行時の判定で iOS でも読み込まれる（iOS の Release で ru の複数形が正しく出ることとも合う）。
