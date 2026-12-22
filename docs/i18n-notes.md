# 多言語対応（i18n）の理由と経緯

- 読むタイミング: `t()`・翻訳キー・複数形（`_one`/`_other`）を触るとき、`lib/` に表示文字列を返す関数を足すとき、`lib/i18n/index.ts` や `scripts/checkI18nKeys.js` を変えるとき
- 元の場所: `CLAUDE.md` の「多言語対応（i18n）」の節（見出しは、後ろに「`lib/` は `t` を引数で受け取る、`t()` のキーに厳密な型は付けていない」と続く。2026-11-03 に移動）。区切り線より下は原文のまま。ただし、見出しの `#` の数だけ `##` にそろえた（見出しの文言は変えていない）
- 注記（参照元）: `scripts/checkI18nKeys.js` と `types/i18next.d.ts` は、「多言語対応（i18n）」の節を「CLAUDE.md の i18n の節」として参照している。「`ja.json` は `_other` 付きでも接尾辞なしでも有効」という記述は、`CLAUDE.md` のスタブにも残している

---

## 多言語対応（i18n）——`lib/` は `t` を引数で受け取る、`t()` のキーに厳密な型は付けていない

日本語 + 英語対応（`i18next`/`react-i18next`）を実装済み（設計判断記録 D-53、
D-48 のスコープ外指定を撤回）。翻訳リソースは `locales/en.json`/`locales/ja.json`。
2026-12-17 にロシア語・ヒンディー語を足した（`locales/ru.json`/`hi.json`、設計判断記録 D-59。下の「ロシア語・ヒンディー語の追加」）。
2026-12-22 にスペイン語・フランス語・ドイツ語を足した（`locales/es.json`/`fr.json`/`de.json`、D-60。下の「スペイン語・フランス語・ドイツ語の追加」）。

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
  委ねている。**ru は `_one`/`_few`/`_many`/`_other` の4つ、hi・de は en と同じ `_one`/`_other`、es・fr は `_one`/`_many`/`_other`**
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
2. `lib/i18n/index.ts`: `SUPPORTED_LANGUAGES`、`resources`、**Hermes 用の複数形ポリフィルの `locale-data/<言語>.js`**（足さないと、その言語の端末で `Intl.PluralRules` のポリフィルが失敗する。`tsc`/`jest` では出ないが、`lib/__tests__/i18nPolyfillLocaleData.test.ts` が、`SUPPORTED_LANGUAGES` の全言語の `require` がソースにあることを見張る。2026-12-22 に足した。それまでは、`i18nRuHi`・`i18nEsFrDe` のテストが見張っているように読めるコメントがあったが、Jest（Node）には `Intl.PluralRules` が最初からあり、ガードの中の `require` は走らないので、消してもテストは通っていた）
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
- **`statistics.*`（平均間隔）は、ru では4つのカテゴリすべて属格の単数形（「5,0 дня」「12,0 часа」「0,0 минуты」）。** 値は常に小数1桁で表示され、ロシア語では小数は整数部に関わらず属格の単数になる。`_many` を「дней」にすると「5,0 дней」「0,0 минут」と出て不自然。**小数点は「,」**（2026-12-22 に、`common.decimalSeparator` で直した。下の「小数点」の項）。**整数を数える複数形（`today.activities`、`settings.data.*` など）は、4つの形を使い分ける**
- **Health Connect の許可画面の説明文（`plugins/withHealthConnectPermissionsRationale.js`）は、ru・hi に広げていない。** Play Console に登録するプライバシーポリシー（en・ja のみ）と同一でなければならず、ポリシーに無い言語の文面を足すと食い違う。端末が ru・hi のときは、既定（英語）の文面が出る。ポリシーを ru・hi にする判断を先にしないと、足せない
- Export の JSON は、`preferences.language` に `ru`・`hi` が入りうる。**この版より前のアプリで、この JSON を読み込むと、その1項目は捨てられる**（`sanitizeImportedSettings` は不正な値を捨てるだけで、読み込み自体は失敗しない）

ロシア語・ヒンディー語を出すときに直すもの:

- **Android 1.0.8 の送信（2026-12-18、ru・hi の掲載と同時）:** Play の掲載文の末尾「Available in English and Japanese.」、ja は「日本語と英語に対応しています。」（`docs/store-listing.md` は変更済み。Console への反映と提出は、済み。2026-12-19 のユーザーの報告）。ru・hi の掲載（文面は `store-listing.md` の 7（ru）・5（hi）、訳の判断は `store-listing-i18n.md`）を Console に入れる。リリースノートは4言語
- **iOS に ru・hi を載せるとき（iOS の次の更新。1.0.7 は審査中で、ru・hi は入っていない）:** App Store の掲載文の末尾の「Available in English and Japanese.」は、2026-12-22 に削除すると決めた（`docs/app-store-listing.md` は反映済み）。`public/ios/index.html` のページ本文の同じ文も、同日に削除した（18歳以上の注記は残している）。App Store の ru・hi のローカライズを足すかも、未判断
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

---

## スペイン語・フランス語・ドイツ語の追加（D-60、2026-12-22。同日に main へマージし、Android 1.0.9 で同日に公開。iOS は未搭載）

アプリの画面を es・fr・de に対応した。言語を足すときに触る場所は、上の ru・hi の手順（1〜6）と同じ。
`common.monthsFullGenitive` は、es・fr では小文字の月名（Today の見出しなど、日付の中）、`monthsFull` は大文字始まり（カレンダーの見出し）。ru の属格とは理由が違い、大文字と小文字だけの違い。**2つの配列を1つにまとめない**。de は月名が常に大文字始まりで、2つは同じ中身。

**翻訳は Claude が書いた機械翻訳で、母語話者の確認をしていない**（ru・hi と同じ）。

決めたこと（コードを読んでも分からないもの）:

- **呼びかけ:** es は「tú」、fr は「vous」、de は「du」。fr だけ丁寧形にしたのは、親密な内容を扱うアプリで、フランス語の「tu」は距離が近すぎると受け取られうるため。de は、ヘルス系アプリで一般的な「du」
- **Solo / Partnered のラベル:** es は「A solas」「En pareja」（「Solo」は男性形になるので避けた）、fr は「Solo」「À deux」、de は「Solo」「Zu zweit」。掲載文でボタン名を引用するときは、ここの表記に合わせる
- **タブ「Insights」:** es「Resumen」、fr「Résumé」、de「Übersicht」（ja「サマリー」、ru「Сводка」、hi「सारांश」と同じ「まとめ」の意味）
- **「Settings」:** es「Ajustes」、fr「Paramètres」、de「Einstellungen」。「Settings › Health Connect」の道案内の文は、この語に揃えてある。**設定のスイッチ名「Health Connect」は英語表記のまま**（多言語は英語を基本にする方針。上の ru・hi と同じ）
- **曜日の見出しは2字**（es「Do Lu Ma Mi Ju Vi Sá」、fr「Di Lu Ma Me Je Ve Sa」、de「So Mo Di Mi Do Fr Sa」）。1字だと M（es：martes と miércoles）、fr の M（mardi と mercredi）、de の S・D・M が重なる。キー名は `weekdayInitials` のまま
- **月の略称:** es「ene … dic」、fr「janv. févr. mars … déc.」、de「Jan … Dez」（ドット無し。`calendarDate` が「17. Dez 2026」で、ドットが2つ並ばないように）
- **日付の形:** es「17 dic 2026」・Today の見出し「Jueves, 17 de diciembre」、fr「17 déc. 2026」・「Jeudi 17 décembre」（コンマ無し）、de「17. Dez 2026」・「Donnerstag, 17. Dezember」
- **am/pm:** es「a. m.」「p. m.」、fr・de は「AM」「PM」（fr・de は24時間表示が普通で、12時間表示を選んだ人だけに出る）
- **文中で設定のスイッチ名やボタン名を引用するときは、es は «…»、fr は « … »（内側は no-break space）、de は „…“ で囲む**（2026-12-22 のレビューで、es・fr だけ囲んでいなかったのを直した。対象: `settings.healthConnect.retryBlocked.notConnected`・`resyncNeedsSyncOn`・`settings.hideAppPreview.androidExplanation`・`iosExplanation`。en・hi は囲まない。ru は、名前でなく「ブロック」「同期」と言い換えている）。新しい文で画面のラベルを引用するときも揃える
- **`statistics.*`（平均間隔）:** 値は常に小数1桁（「1,0」。小数点は下の項）で出る。**es・de は `_one` も複数形の単位**（「1,0 días」「1,0 Tage」。小数は複数形）。**fr は、0〜1.99 を単数にする言語の規則のまま**（「1,5 jour」「0,0 minute」「2,0 jours」）。ru の `statistics.*` の判断と同じ考え方
- **es の `statistics.*` の `_one` を複数形の単位にしたもう1つの理由:** Hermes 用のポリフィル（`@formatjs/intl-pluralrules` の es の locale-data）は、小数の 1.5 を `one` と判定する（ネイティブの `Intl.PluralRules` は `other`）。`_one` が `_other` と同じ文なら、どちらに判定されても表示は同じになる。整数の count（relativeDate など）は、ポリフィルとネイティブで一致する（Node でポリフィルを強制して、0・1・2・5・21・100万を es・fr・de で比べた）
- **小数点（`common.decimalSeparator`、2026-12-22、`fix/decimal-separator`）:** 平均間隔の小数点は、ru・es・fr・de で「,」、en・ja・hi で「.」。`formatAverageIntervalDays`（`lib/statistics.ts`）は、`toFixed(1)` の結果の「.」を、言語ファイルの `common.decimalSeparator` に置き換える。**`toFixed` の結果をそのまま表示しない。** 日付の形と同じく、区切り文字は言語ファイルに置く（`lib/` は `t` だけを受け取り、言語コードも `Intl.NumberFormat` も使わない）。**複数形の選択に使う `count` は、「.」の素の数値のまま**（「1,5 jour」が単数のまま）。レビュー（2026-12-22）で、全言語が「.」のままだと指摘され、ru も含めて直した（公開済みの ru の表示も変わる。ru の 03-insights のスクリーンショットも撮り直した。Play Console の ru-RU には 12-18 の画像が入っているので、次の送信で差し替える）。**es は CLDR の `es`（スペインの慣習）に合わせて「,」。メキシコなど中南米の一部は「.」が普通で、es-419 の掲載は中南米向けでもある**が、アプリは `es` の1つだけなので、分けていない
- **複数形の `_many`:** es・fr は CLDR で `one`/`many`/`other`。`many` は100万単位の形（`1000000`）で、通常の使い方では出ないが、`check-i18n` と、Hermes のポリフィルの locale-data が要求する。**`_many` は `_other` と同じ文を置いてある**
- **fr の組版:** `?`・`!`・`;` の前は U+202F（幅の狭い no-break space）、`:` と « » の内側は U+00A0。**エディタや整形で普通のスペースに直さない**（折り返しで記号だけが次の行の頭に落ちる）。`lib/__tests__/i18nEsFrDe.test.ts` が、2か所を見張る
- 文字列の中に、長い横棒（emダッシュ）は使わない（プロジェクトの文面の規則）。コロンや読点、文の分割で言い換えた
- **Health Connect の許可画面の説明文（`plugins/withHealthConnectPermissionsRationale.js`）は、es・fr・de に広げていない**（ru・hi と同じ理由）
- Export の JSON は `preferences.language` に `es`・`fr`・`de` が入りうる。**この版より前のアプリで読み込むと、その1項目は捨てられる**（読み込み自体は失敗しない）

出すときに直すもの:

- Play・App Store の掲載文の末尾の対応言語の1文（「Available in English, Japanese, Russian and Hindi.」など）は、**2026-12-22 に、全言語で削除すると決めた**（ユーザーの判断）。`docs/store-listing.md`・`docs/app-store-listing.md` の文面は削除済みで、Console と App Store Connect への反映は、次の送信で行う。`public/ios/index.html` のページ本文の同じ文（「Available in English and Japanese.」「日本語と英語に対応しています。」）も、同日に削除した（18歳以上の注記は残している。ページは、main へのマージと公開で反映される）
- es・fr・de の掲載の文面（名前・簡単な説明・詳しい説明）は、`docs/store-listing.md` の 3（es）・6（fr）・4（de）にある（判断は `docs/store-listing-i18n.md`）。スクリーンショット（各4枚）とフィーチャーグラフィックは、2026-12-22 に作った（作り方: `docs/store-listing-i18n.md`）。掲載の追加（Console）は、Android 1.0.9 の送信でした（2026-12-22 のユーザーの報告。同日 16:33 に公開、送信 ID 17）

確認の記録（2026-12-22）:

確認したこと:

- `npm run check-i18n`（7言語、欠け・余り・`{{変数}}`・配列の長さ・複数形のカテゴリ）、`tsc --noEmit`、`jest` 全体（38スイート、551件）が通る
- **iOS Simulator（iPhone 18 Pro、Release ビルド）** で、設定画面から es・fr・de に切り替え、Settings、Data、About、Today、Calendar、Insights、Add Activity を見た。3言語とも、はみ出し・欠けは無かった。es の12時間表示（「a. m.」「p. m.」）の、時の一覧も見た
- **iOS Simulator（iPhone SE 第3世代、375 x 667 pt。iPhone 8 と同じ画面の大きさ）** に新規インストールし、端末の言語を de にして、「システムに従う」のまま確認した。初回起動から、オンボーディング・確認ダイアログ・Today がドイツ語で出た。de・es・fr の Add Activity（12時間表示）で、日時の5列と見出しに、はみ出し・欠けは無い。**es の「12 a. m.」は、時のセルに収めるために文字がわずかに縮む**（折り返しや欠けは無い）
- iOS のビルドの `CFBundleLocalizations` に es・fr・de が入る
- 小数点（2026-12-22、`fix/decimal-separator`）: R8 入りの release APK（Android エミュレータ）で、Insights の平均間隔が ru「1,6 дня」、es「1,6 días」、fr「1,6 jour」、de「1,6 Tage」と出る。iOS は未確認（コードは言語共通の `t()` だけで、プラットフォーム差は無い）
- 複数形: iOS の Release ビルド（Hermes）で、es「hace 5 días」、de「vor 5 Tagen」が正しく出る（ポリフィルが es・fr・de の locale-data で動いている）
- **Android エミュレータ（`Filto_API_36`、R8 入りの release APK、arm64、`EXPO_PUBLIC_HEALTH_CONNECT_ENABLED=1`）に新規インストール**して確認した（2026-12-22）。起動直後の logcat に `FATAL EXCEPTION`・`has been rejected` は無い
  - Settings、Health Connect（切断状態）、Activity Details、Delete Data、About、Today、Calendar、Insights、Add Activity を、es・fr・de で見た。長い文の画面も含めて、はみ出し・欠けは無い。es の12時間表示（「12:46 a. m.」「12 a. m.」）も収まる
  - **`count=1` の複数形が、3言語とも単数形で出る**（Today の「1 actividad」「1 activité」「1 Aktivität」。Android の Hermes + ポリフィル）
  - **端末の言語を de にして（Settings › System › Languages）、アプリの言語が「システム」のまま、コールドスタートでドイツ語で出る。** 確認後、端末の言語は英語（US）だけに戻した。**es・fr で同じことはしていない**（解決は言語に依らない同じコード）。優先言語の先頭が en のとき、2番目に de があっても en になる（`resolveSystemLanguage` の仕様どおり）

確認していないこと（出す前に判断する）:

- **es・fr・de の訳は機械翻訳で、母語話者の確認をしていない**
- iOS の実機（iPhone 8）、Android の実機（Pixel 11・Pixel 3）での確認。**Android は、エミュレータだけ**
- Android で、端末の言語が es・fr のときの「システムに従う」（de だけ確認した）
- Activity Detail（編集）、App Lock の各画面、Health Connect に接続した状態の画面（エミュレータでは切断状態だけ見た）。文面は、`{{変数}}` の一致までは `check-i18n` で見ている
- iOS Simulator の `count=1`（Android の Hermes では確認した）
