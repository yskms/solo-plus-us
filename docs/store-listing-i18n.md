# Google Play ストア掲載情報の多言語化（ロシア語・ヒンディー語）

2026-12-06 に、配信国を広げる決定（[store-listing.md](store-listing.md)「配信国の方針」）に合わせて、
掲載情報を **言語の追加（翻訳）** で増やす方針にした。**貼り付け用の文面は、[store-listing.md](store-listing.md) の 7（ru-RU）と 5（hi-IN）にある。** このファイルには、方針・訳の判断・確認・画像の作り方だけを置く。**状態: Android 1.0.8 の審査送信と同時に Console へ入れる計画で（2026-12-18、ユーザーの判断）、提出済み（2026-12-19 のユーザーの報告。審査の結果は未確認）。**
2026-12-17 に、アプリの画面も ru・hi に対応した（[i18n-notes.md](i18n-notes.md)「ロシア語・ヒンディー語の追加」）ので、説明が引用する画面の名前は、アプリの ru・hi の表記に合わせてある。
英語の文面（[store-listing.md](store-listing.md) の 2（en-US）。2026-12-06 に Play の公開ページと全文一致を確認済み）を正本にして訳した。

## 方針と、守ること

- **カスタム掲載情報ではなく、言語の追加で対応する。** 検索語「sex」向けのカスタム掲載情報は使わない（申告したレーティング
  「詳しい記述を伴わない性行為への言及」を超える表現になりうる）。フィーチャーグラフィックも言語ごとに差し替える
- 先に作る言語は **ロシア語（ru-RU）とヒンディー語（hi-IN）**。**2026-12-22 に、スペイン語・フランス語・ドイツ語を足すと決めた**（設計判断記録 D-60。下の「es / fr / de」）。アラビア語は、右から左へ書く言語（RTL）の対応が要り、配信を広げた国の数字が出てから決める。
  言語別の数字（Console の「統計情報」でディメンションを「言語」にしたもの）は見ないと決め（2026-12-17、ユーザーの判断）、ru・hi で進める
- **アプリの画面は、2026-12-17 に ru・hi にも対応した（2026-12-18 に main へマージ。Android 1.0.8 で出す）。** 翻訳した説明の末尾の1文は「英語、日本語、ロシア語、ヒンディー語に対応」にした（**2026-12-22 に、この1文は全言語で削除した**。ユーザーの判断。以下の記述に、この1文が出てきても、いまは書かない）。
  説明の中のボタン名・タブ名・設定の項目名は、**アプリの ru・hi の表記のまま引用する**（ru は «…»、hi は “…”。出どころは `locales/ru.json`・`hi.json` の
  `activityContext.*.label`・`navigation.tabs.*`・`settings.healthConnect.syncToggleLabel`・`settings.index.*`）。**アプリの文言を変えたら、ここも直す。**
  ja の説明が「ソロ」「パートナーと」を鉤括弧で引用するのと同じ考え方。**ru・hi の掲載は、ru・hi の画面を入れた 1.0.8 と同じ送信で Console に入れる**（2026-12-18、ユーザーの判断。説明は ru・hi の画面を前提にしているので、画面が日英のままの 1.0.7 だけが配信されている間に、掲載だけが先に出ると食い違うため。**同じ送信に入れれば、掲載とアプリは同時に審査・公開されるので、「公開の管理」までは要らない**（2026-12-18、ユーザーの指摘。段階的な公開にした場合だけ、公開の割合のあいだ、掲載が全員に出て、新しい画面は一部にしか届かない）
- **Health Connect とプライバシーの段落は、意味を変えない**（2026-10-01 の差し戻しの教訓。Health Connect の同意の説明、データセーフティの「ヘルス情報を共有」との整合）。
  「Everything stays on your device」に当たる文は、en と同じく入れない
- **直接的な語の置き方は、en・ja と同じ順序にする。** 名前・簡単な説明・フィーチャーグラフィックは、en の「Sex Tracker」「sex and self-pleasure」に対応する語（ru は「секс」「самоудовлетворение」、hi は「सेक्स」と、ja の「自慰行為」と同じ硬さの「हस्तमैथुन」）。
  「masturbation」に当たる直接的な語（ru「мастурбация」）は、詳しい説明の冒頭1段落目だけ。申告したレーティングを超える描写は書かない
- **母語話者の確認ができない。** 公開前に、逆翻訳（下の「逆翻訳の確認」）と、可能なら機械翻訳以外の目での確認をする。Play の審査で指摘が出たら、直接的な語から戻す
- ダッシュ（長い横棒）は、日本語の文面と同じく使わない（ru は、コロンや読点で言い換えた）。ヒンディー語の句点「।」はダッシュではない

## 共通の注意

- **英語の詳しい説明は、タブ名を「Summary」と書いているが、アプリの英語の画面は「Insights」**（`locales/en.json` の `tabs.insights`。ja は「サマリー」）。
  ru・hi の下書きは、ru・hi の画面の表記（ru「Сводка」、hi「सारांश」）で書いた。**en の説明の「Summary」を直すかは未判断**（既存の公開文面で、「1回の更新で変えるのは1つまで」の方針があるので、直すなら別の更新にする）
- ru と hi は、1.0.8 と同じ1回の送信にまとめる（2026-12-18）。審査で指摘が出たら、指摘された言語の直接的な語から戻す
- スクリーンショットは、言語を追加しただけでは、既定の言語（en-US）のものが使われる。**アプリの画面が ru・hi になったので、英語の画面のスクリーンショットは ru・hi の掲載と食い違う**（ja 用の画像は使わない）。**ru・hi 用のスクリーンショットは、2026-12-18 に用意した**（`assets/store-screenshots/ru/`・`hi/` の各4枚。撮り方は下の「スクリーンショットの作り方」）。**1.0.8 の送信で、ru-RU・hi-IN の「携帯電話」へ登録する**（ユーザーの指示）
- ロシア語圏の法令（性的な内容を含む情報の扱いや年齢表示）の確認はしていない。すでにロシアは配信国で、インプレッションも出ているので、掲載言語を足すことで新しく生じる要件があるかは、分かっていない

---

## 訳の判断

文面そのものは、[store-listing.md](store-listing.md) の 7（ru-RU）と 5（hi-IN）。ここには、訳すときに決めたことだけを残す。es・fr・de は、3（es）・6（fr）・4（de）。

### ru-RU（ロシア語）

- アプリ名: en の「Solo + Us: Sex Tracker」に対応する。ブランド名「Solo + Us」は訳さない
- 簡単な説明（71文字）: en の「no account」は、80文字に収まらないので外した。「приватный」（private）を残した。アカウント不要は、詳しい説明の冒頭に書いてある
- フィーチャーグラフィックの文面: 1行目（太め）「Учёт секса и самоудовлетворения」、2行目（細め）「Health Connect по желанию」（en「Track sex and self-pleasure / Optional Health Connect sync」に対応。文末の句読点なし）。最初は「Журнал секса и самоудовлетворения」にしたが、右端の余白が 29px しか残らないので、短い「Учёт …」に変えた

### hi-IN（ヒンディー語）

- アプリ名: en の「Solo + Us: Sex Tracker」に対応する（「सेक्स」「ट्रैकर」は、ヒンディー語でも使われる外来語）。ブランド名は訳さない
- 簡単な説明（78文字）
- フィーチャーグラフィックの文面: 1行目（太め）「सेक्स और हस्तमैथुन का रिकॉर्ड」、2行目（細め）「वैकल्पिक Health Connect सिंक」（en の対応する2行。文末の句読点なし）
- ヒンディー語には、en の「self-pleasure」のようなやわらかい言い換えで広く通じる語が見つからなかったので、ja の「自慰行為」と同じ硬さの「हस्तमैथुन」（医学・公的な文脈で使う語）にした。**ここは、母語話者の確認が最も欲しい箇所。** 通じにくい、または硬すぎるなら、「मास्टरबेशन」（外来語）への差し替えを検討する

### es / fr / de（下書き、2026-12-22）

文面は [store-listing.md](store-listing.md) の 3（es）・6（fr）・4（de）。**Console へは、2026-12-22 に入れた（ユーザーの報告。提出は 1.0.9）。** es・fr・de の画面を入れたアプリ（2026-12-22 に main へマージ済み）と同じ送信で出した（ru・hi と同じ考え方。説明が引用する画面の名前を、アプリの es・fr・de の表記に合わせてあるため）。

- **直接的な語の置き方は、ru・hi と同じ順序。** 名前・簡単な説明に「sex」に当たる語（es「sexual」、fr「sexuel」「sexe」、de「Sex」）と、en の「self-pleasure」に当たる語（es「autoplacer」、fr「plaisir solo」、de「Selbstbefriedigung」）。「masturbation」に当たる語（es「masturbación」、fr「masturbation」、de「Masturbation」）は、詳しい説明の冒頭1段落目だけ。申告したレーティングを超える描写は書かない
- **アプリ名:** es「Solo + Us: Registro sexual」（26/30）、fr「Solo + Us : Journal sexuel」（26/30、コロンの前に半角スペース）、de「Solo + Us: Sex-Tracker」（22/30）。en の「Sex Tracker」に対応する語は、es は「registro」（アプリ内の語）、fr は「journal」、de は借用語の「Tracker」
- **簡単な説明:** es 75/80、fr 80/80（上限ちょうど。Console のカウンターで確認する。超えるなら「sans compte」を外す）、de 75/80。de は「ohne Konto」が入らなかった（アカウント不要は、詳しい説明の冒頭に書いてある。ru と同じ）。価格・宣伝を示す語は入れていない
- **ボタン名・タブ名・設定の項目名は、アプリの es・fr・de の表記のまま引用する**（es は «…»、fr は « … »、de は „…“）。出どころは `locales/es.json`・`fr.json`・`de.json` の `activityContext.*.label`（es「A solas」「En pareja」、fr「Solo」「À deux」、de「Solo」「Zu zweit」）、`navigation.tabs.*`、`settings.healthConnect.syncToggleLabel`、`navigation.settings`。**アプリの文言を変えたら、ここも直す**
- **呼びかけは、アプリと同じ**（es「tú」、fr「vous」、de「du」）
- fr の文面は、通常のスペースで書いてある（アプリ内の文字列は、`?`・`!`・`;`・`:` の前を no-break space にしている。掲載文は、Console に貼るので、通常のスペースのまま）
- Health Connect とプライバシーの段落は、意味を変えていない（ru・hi と同じ。「Everything stays on your device」に当たる文は入れない）
- 末尾の対応言語の1文は、**書かない**（2026-12-22 にユーザーが、全言語で削除すると決めた。es・fr・de の文面にも、en・hi・ru・ja の文面にも無い）。**Console の削除は、1.0.9 の送信で入れた（2026-12-22、ユーザーの報告）**
- 画像（フィーチャーグラフィック、スクリーンショット）は、**2026-12-22 に作った**（`assets/images/feature-graphic-1024x500-{es,fr,de}.png`、`assets/store-screenshots/{es,fr,de}/` の各4枚）。作り方は、下の「フィーチャーグラフィックの作り方」「スクリーンショットの作り方」
- 母語話者の確認、逆翻訳は、できていない（下の「逆翻訳の確認」の表にも、es・fr・de は載せていない）

---

## 逆翻訳の確認（意味が変わっていないことの確認）

訳した本人（Claude）による直訳で、**独立した確認ではない**。意味が変わりやすい Health Connect とプライバシーの段落と、名前・簡単な説明だけを載せる（全文の逆翻訳は、公開前に別の目で行う）。

| 箇所 | 元の英語 | ru の直訳 | hi の直訳 |
|---|---|---|---|
| 簡単な説明 | Private sex and self-pleasure log. Optional Health Connect sync, no account. | 性と自己満足（婉曲に自慰）の私的な記録。Health Connect は任意。（アカウントなしは入らなかった） | 性と自慰の私的な記録。任意の Health Connect 同期、アカウントなし。 |
| 暗号化・アカウント・広告 | stored on your device in an encrypted database / no account / no server to sync with / no advertising | 端末内の暗号化データベースに保存 / アカウント不要 / 同期用のサーバーなし / 広告なし | 同左（端末上の暗号化データベース / アカウント不要 / 同期するサーバーなし / 広告なし） |
| HC の既定 | Sync is off by default. Turn on Sync to Health Connect in Settings to use it. | 既定では同期は無効。使うには「Настройки」の「Синхронизация с Health Connect」を有効にする。 | 既定では同期は無効。使うには「सेटिंग्स」の「Health Connect से सिंक करें」を有効にする。 |
| HC に書く内容 | Only the date, time and whether protection was used are saved. Solo and partnered records are not distinguished. | 保存されるのは日付・時刻・避妊具等の使用の有無だけ。「Соло」と「С партнёром」は区別されない。 | 同左 |
| 他のアプリが読める | Other apps can read these entries if you allow them to in Health Connect. | Health Connect で許可すれば、他のアプリがこの記録を読める。 | Health Connect で許可すれば、他のアプリがこの記録を読める。 |
| 読み戻さない | Solo + Us never reads anything back from Health Connect. | Solo + Us は Health Connect から何も読み取らない。 | Solo + Us は Health Connect から何も読み戻さない。 |
| 残り方 | Turning sync off, or uninstalling, does not delete entries already in Health Connect. You can delete them there. | 同期を切る・アンインストールしても、保存済みの記録は消えない。そこで消せる。 | 同左 |
| 機種変更 | Your records do not carry over to a new phone automatically, because the encryption key never leaves your device. | 暗号化の鍵が端末から出ないので、記録は新しい端末へ自動では引き継がれない。 | 同左 |

**ru の「самоудовлетворение」は、直訳すると「自己満足（自分を満たすこと）」で、婉曲表現として自慰を指す一般的な言い方**（en の「self-pleasure」に当たる）。ru の簡単な説明の直訳で「自己満足」と読めてしまう点は、母語話者に確認したい。

## 公開前のチェックリスト

1. 簡単な説明に、価格・宣伝を示す語を入れていない（en の「no ads」で警告が出た経緯: [store-listing.md](store-listing.md)「書くときに守ったこと」）
2. 文字数は、[store-listing.md](store-listing.md) の見出しのとおり（上限は、名前30・簡単な説明80・詳しい説明4000）。Play の数え方は、Console の文字数カウンターで最終確認する
3. 母語話者、または独立した逆翻訳での確認（特に hi の「हस्तमैथुन」、ru の「самоудовлетворение」）。**2026-12-18 時点で、この確認はできていない。確認の機会が無いまま、1.0.8 と同時に送信する方針**（ユーザーの判断。Play の審査で指摘が出たら、5 のとおり直接的な語から戻す）
4. **Console への入力（1.0.8 の送信と同時。2026-12-18）:** 「ストアの掲載情報」の「翻訳を管理」で ru-RU・hi-IN を追加し、名前・簡単な説明・詳しい説明と、フィーチャーグラフィック（`assets/images/feature-graphic-1024x500-ru.png`・`-hi.png`）を入れる。スクリーンショットは、ru-RU・hi-IN それぞれの「携帯電話」へ `assets/store-screenshots/ru/`・`hi/` の4枚（01 今日、02 カレンダー、03 サマリー、04 設定の順）を入れる。en-US・ja-JP の詳しい説明は、末尾の1文だけを変える。リリースノートは4言語。文面は、すべて [store-listing.md](store-listing.md)
5. 提出済み（2026-12-19）。審査の結果を、ここに記録する。指摘が出たら、直接的な語から戻す（ru は「секс」「мастурбация」、hi は「सेक्स」「हस्तमैथुन」）
6. ウェブサイト（`public/index.html`・`public/ja/index.html`）は英語と日本語のままにする（ページを言語ごとに足す判断は別。CLAUDE.md の「ルートは英語、`/ja/` は日本語の、別々の静的ページ」に従う）

## フィーチャーグラフィックの作り方

PIL（Pillow）には、このMacの環境で文字のシェーピング（raqm・harfbuzz）が無く、Devanagari の合字が崩れる。**ヒンディー語は、PIL で文字を描かない。**
CoreText（Swift）で文字を描き、PIL で重ねる。

1. 既存の en 版（`feature-graphic-1024x500.png`）のタグライン部分（x 420〜1024、y 250〜350）を、背景（縦方向のグラデーションだけなので、右端 x=1015 の列を横へ複製）で塗り直す
2. CoreText（`swiftc` でビルドした小さなコマンド）で、1024×500 の透明 PNG に、左端 x=437、色 `#6B7280` で2行を描く
3. 1 の画像に 2 を重ねて保存する

フォントと位置（en 版の既存の画像と、1行目の幅・位置が合うように測った）：

| 言語 | 1行目（太め） | 2行目（細め） | 基準線（上端から） |
|---|---|---|---|
| ru | HelveticaNeue-Bold 29.5px（キリル文字に対応） | HelveticaNeue 24px | 1行目 285、2行目 327 |
| hi | KohinoorDevanagari-Semibold 29px | KohinoorDevanagari-Regular 24px | 1行目 285、2行目 327 |
| es・fr・de | ru と同じ（HelveticaNeue-Bold 29.5px、HelveticaNeue 24px） | | 1行目 285、2行目 327 |

**es・fr・de は Latin 文字なので、PIL で描いた**（上の「ヒンディー語は PIL で描かない」の対象外）。`ImageFont.truetype('/System/Library/Fonts/HelveticaNeue.ttc', 大きさ×8, index=1)`（Bold。細めは `index=0`）で、8倍の大きさの透明レイヤーに `anchor='ls'`（左端・基準線）で描き、LANCZOS で縮小して重ねる。文面（2026-12-22）：es「Registro de sexo y autoplacer」/「Health Connect opcional」、fr「Journal du sexe et du plaisir solo」/「Health Connect en option」、de「Sex und Selbstbefriedigung erfassen」/「Optionale Health-Connect-Synchronisierung」。1行目の右端は、いちばん長い de でも x=953（画像の幅 1024 の内側）。

en 版の再現（HelveticaNeue-Bold 29.5px）は、元の画像と、行の範囲が x 437〜821・y 264〜290（元は 437〜822・264〜289）まで合った。文字の太さは、元の画像のほうがわずかに濃い。
ja 版（ヒラギノ角ゴ）は、この手順では作り直していない。スクリプトは、作業用の一時フォルダにあって消えるので、作り直すときは上の手順どおりに書く（CoreText の `CTLineDraw` で、`ctx.textPosition = (437, 500 - 基準線)`）。

## スクリーンショットの作り方（ru・hi・es・fr・de）

`assets/store-screenshots/ru/`・`hi/` に、各 4 枚（`01-today`・`02-calendar`・`03-insights`・`04-settings`、1080×2424、ライトテーマ。2026-12-18 撮影）。
構成は en・ja と同じ。ただし en・ja の画像（2026-09-23 撮影）は Health Connect の無い版で、設定に「Health Connect」の行が無い。ru・hi は 1.0.8（HC 版）の画面なので、設定に HEALTH の行と、バージョン 1.0.8 が写る。

1. **ビルド:** `EXPO_PUBLIC_HEALTH_CONNECT_ENABLED=1 npx expo prebuild -p android --no-clean` のあと、`cd android && EXPO_PUBLIC_HEALTH_CONNECT_ENABLED=1 nice -n 10 ./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a`（約 5 分）。release ビルドなので、開発用のバナーやメニューが写らない。**デバッグビルド（Metro）で撮らない**
2. **端末:** Android エミュレータ `Filto_API_36`（`pixel_9` スキン、1080×2424）。**表示密度を 400（`adb shell wm density 400`）、文字サイズを 0.85（`adb shell settings put system font_scale 0.85`）にして撮った。** 既定（420dpi・1.0）だと、ヒンディー語の設定画面は最下行（バージョン）が途中で切れ、「今日」の最近の 5 行目が追加ボタンに重なる。共有のエミュレータなので、撮影後は `wm density reset` と `font_scale 1.0` で戻す
3. **データ:** `node scripts/makeDemoExport.js 2026 12 > demo.json` で、ダミーの Export を作る（11 件、Solo 7・Partnered 4。**撮影日は、その月の 18 日以降**）。`adb push demo.json /sdcard/Download/` し、アプリの Settings › Export & Import › Import from a backup › Downloads で選んで「Add only new records」。**設定は反映されない**ので、アプリの設定で、週の開始日を月曜、時刻形式を 24 時間、外観を Light にする。言語は、アプリの Settings › Language で選ぶ（エミュレータのシステム言語は変えない）
4. **ステータスバー:** デモモードで 9:41・電池満タン・Wi-Fi のみにする。`settings put global sysui_demo_allowed 1` のあと、`am broadcast -a com.android.systemui.demo` に `-e command enter`、`clock -e hhmm 0941`、`battery -e level 100 -e plugged false`、`network -e wifi show -e level 4 -e fully true`、`network -e mobile hide`、`notifications -e visible false` を順に送る。**密度や文字サイズを変えると外れる**ので、変えたあとに入れ直す
5. **撮影:** `adb exec-out screencap -p > xx.png`。画面を切り替えたら、2〜4 秒待つ（短いと、スクロールバーが右端に写る。「今日」は 4 秒）。撮ったら、画像を目視し、右端にスクロールバーが無いことも確かめる
6. 終わったら、エミュレータの設定（密度・文字サイズ・デモモード）と、入れたアプリ・`Download` のファイルを戻す。起動したエミュレータは、自分で止める

画像の中身は、ダミーのデータだけ（詳細項目の個別名は写らない。store-listing.md の方針どおり）。

**es・fr・de（2026-12-22 撮影）も、同じ手順。** ru・hi との違いと、つまずいた点：

- 設定の「バージョン」は 1.0.8 が写る（撮ったビルドの版。次のリリースは 1.0.9 の見込みで、写る版と食い違う。気になるなら、リリースするビルドで撮り直す）
- 撮影日がデモデータの最終日（18 日）の4日後なので、「今日」の「最近の記録」は「Today」でなく相対表記（es「hace 4 días」、fr「il y a 4 jours」、de「vor 4 Tagen」）になる。カレンダーは今日（22）が強調色で、18 日を選んで一覧に1件出した。**ru・hi の「今日」「18 日」の構図とは、この点だけ違う**（未来の日にデータを置いて合わせない。「今日」の画面に未来の記録が並ぶのは不自然）
- 「平均の間隔」の小数点は「,」（es「1,6 días」、fr「1,6 jour」、de「1,6 Tage」、ru「1,6 дня」）。撮影の最初のビルドは、小数点が「.」のままだった（既存の挙動）ので、`fix/decimal-separator`（`common.decimalSeparator`）で直したビルドで、**03-insights だけ ru・es・fr・de の4枚を同じ日に撮り直した**。ru の画像は 2026-12-18 に撮ったもの（「1.6 дня」）の差し替えで、変わったのは小数点だけ（ほかの ru の3枚は、そのまま）。**Play Console の ru-RU には、12-18 の画像が入っているので、03-insights を差し替える**（2026-12-22 の 1.0.9 の公開後に照合したところ、公開中の ru-RU は 12-18 の画像のままだった。送信 ID 18 で差し替え、同日 23:11 に公開。公開ページで反映を確認済み）
- 日の選び方は、カレンダーの日付のセルの `contentDescription`（es「18 dic, En pareja: 1」、fr「18 déc., À deux : 1」、de「18. Dez, Zu zweit: 1」）を `uiautomator dump` で探してタップした。座標の固定は、言語で行の位置が変わるので使わない
- Wi-Fi のアイコンが出ないときは、デモモードを `exit` してから `enter` し直し、`clock`・`battery`・`network -e mobile hide`・`network -e wifi show ...`・`notifications` を **1つずつ別の broadcast で、wifi を最後に** 送る（まとめて送ると、wifi が出なかった）
- インポートのファイルピッカーでは、`Download` へ送った `demo.json` が最初の「最近」に出る（`Downloads` を開く必要が無かった）
- 撮影後は、エミュレータの設定を戻し（`wm density reset`、`font_scale 1.0`、デモモード off）、アプリと `Download` のファイルを消して、自分が起動したエミュレータを止めたPlay の画像は、言語ごとに別のものを設定できる。
