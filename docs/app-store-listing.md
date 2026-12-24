# App Store 掲載文（コピペ用）

App Store Connect（ASC）へ貼る順に並べてある。各ブロックの中身だけを、そのまま貼る。見出しの括弧内は字数と上限（2026-12-19時点。直したら数え直す）。

**状態（2026-12-24時点）:** 1.0.7 (5) は、2026-12-08（name・description）と 2026-12-17（description・subtitle）の2回、Guideline 1.1 で却下された。2026-12-24 に App Review から電話があり、英語の self-pleasure を消すよう言われた。**2026-12-24 13:59 に、下の文面で再提出した（審査待ち）。** 概要の末尾の対応言語の1文は、ASC には残したまま（下の注記）。

- 上限: 名前 30、サブタイトル 30、プロモーション用テキスト 170、概要 4000、キーワード 100、What's New 4000
- 名前・サブタイトルは「アプリ情報」の欄で、編集できるバージョン（却下された 1.0.7 は編集できる）があるときだけ変えられる。それ以外は、バージョンのページの欄
- **ASC の文面は、Play の文面（[store-listing.md](store-listing.md)）から独立している**（2026-10-31 に決定）。どちらを直しても、もう一方には反映しない
- iOS では「Everything stays on your device」「端末の中に保存」を書いてよい（iOS に Health Connect は無く、端末外へ書く経路が無い）。Play の文面と、この点だけが逆。**CLAUDE.md の「紹介ページ」の節にある「Everything stays on your device」「端末の中だけに」を使わない、という禁止は、HC 同期がある Android 向けの規則。** iOS の文面を、その禁止に合わせて「直さない」
- 概要の末尾の対応言語の1文（「Available in English and Japanese.」「日本語と英語に対応しています。」）は、**2026-12-22 に、ユーザーの判断で削除した**（下の概要の文面は削除済み）。App Store Connect に入っている文面には残っている。**1.0.7 の再提出（2026-12-24）では外さない**（ユーザーの判断）。次のバージョンで外す。言語を足しても、この1文は書かない
- 方針、キーワードの組み方、却下されたときの戻し方、審査の記録、配信国・申告の記録: このファイルの下の「履歴・設定の記録」

## 1. アプリ情報（ASC の「アプリ情報」ページ）

### 名前（9/30）

英語・日本語とも同じ。1.0 と同じ文面（却下された 1.0.7 の「Solo + Us: Sex Tracker」から戻した）。端末上の名前も「Solo + Us」。

```text
Solo + Us
```

### サブタイトル（英語。29/30）

**2026-12-24 に、「Self-pleasure & partner log」から「self-pleasure」を抜いた**（App Review の電話で、英語の self-pleasure は 4+ に適さないので消すよう言われた。日本語は問題ないとのこと）。「intimacy」は、1.0 で承認されたサブタイトル「Your private intimacy log」にあった語。最初の案「Private solo & partner log」は、英語で「private solo」がひとかたまりに読め、何の記録か伝わらないのでやめた。サブタイトルの語（solo・partnered・intimacy・log）は、キーワードとは別にインデックスされる。

```text
Solo & partnered intimacy log
```

### サブタイトル（日本語。15/30）

英語と同じく、今のまま変えない（上の注記のとおり）。性的な語は含まない。

```text
回数や間隔の変化を、数字で確認
```

### カテゴリ

プライマリ: ライフスタイル（Play と同じ判断）。セカンダリ: なし。

### プライバシーポリシー URL

```text
https://yskms.github.io/solo-plus-us/privacy-policy.html
```

## 2. 英語（U.S.）のバージョン情報

### プロモーション用テキスト（114/170）

1.0 から変えない。

```text
Record in a single tap. Everything stays on your device in an encrypted database. No account, no ads, no tracking.
```

### 概要（2021/4000）

1.0 の文面に、1.0.7 の機能の文だけを足したもの（日時の選択、月のスワイプ、過去日への追加、機種変更の案内とバックアップのカード）。

```text
Solo + Us is a private log for your intimate life — solo and partnered alike.

Everything stays on your device. There is no account to create, no server to sync with, and no advertising. Your records are stored locally in an encrypted database.

RECORD IN SECONDS
Open the app and tap once for Solo or Partnered. If you tap by mistake, you can undo it immediately. Recorded the wrong day or time? You can change it afterwards. You can also pick any date and time, in the past or the future, with arrows or a list (a future time asks you to confirm before it is saved).

TRACK ONLY WHAT YOU WANT
Details are always optional and never asked for while recording. Turn on just the ones you care about — protection, duration, mood before and after, and a free-text note — and add them later, on the days you want to. You can also set a default value so a detail is filled in for you.

SEE YOUR PATTERNS
Today shows this month at a glance, with a solo and partnered breakdown and your most recent entries. Calendar gives you a month view and the entries for any day. Swipe the month left or right to move between months, and add an entry to a past day right from the calendar. Summary shows your totals, the solo/partnered split, and your average interval between entries.

BUILT FOR PRIVACY
- Encrypted local database, excluded from iCloud backup
- App Lock with Face ID, Touch ID or your passcode
- The app is blurred in the app switcher
- Optional screenshot blocking
- No account, no ads, no tracking

YOUR DATA IS YOURS
Export a full JSON backup at any time, or a CSV for your own analysis. Import a backup to restore your records, either adding only new entries or replacing everything. Your data stays portable and under your control. Your records do not carry over to a new phone automatically, because the encryption key never leaves your device. Before you switch phones, export a JSON backup and import it on the new one. About every six months, Home also shows a card that reminds you to back up (you can close it).
```

### What's New（このバージョンの最新情報。1.0.7。880/4000）

却下前から変えない。

```text
- Redesigned the date and time on the Add Activity screen: tap the arrows to move a value up or down, or tap a number to choose from a list. Minutes move in 5-minute steps
- You can now record a future time (you will be asked to confirm before it is saved)
- On the Calendar tab, you can add an activity to a selected day, and swipe the month grid left or right to move to the next or previous month
- Added a note that your records are not carried over to a new phone automatically, because the encryption key never leaves your device. Before you switch phones, export JSON from Settings > Export & Import, then import it on the new phone
- Settings and the Export screen now show the date of your last JSON export. Home shows a reminder card about every six months, and you can close it
- The "Unlock with device authentication" button on the lock screen now looks like a button
```

### キーワード（98/100）

ASCII なので、100文字は100バイト。**1.0 のキーワードへ戻さない**（2026-12-08、ユーザーの判断。利用者に見えない欄で、指摘された欄でもない）。

```text
sex,tracker,masturbation,sexual,diary,journal,frequency,couple,calendar,mood,self,pleasure,lifelog
```

- 2026-12-24：サブタイトルと重なる `intimacy` を外し、`private` も外した。サブタイトルから抜いた self-pleasure の検索（「self pleasure」）を拾うため `self`・`pleasure` を、空いた枠に `lifelog` を足した（ユーザーの判断）。電話で名指しされたのは見える欄の self-pleasure で、キーワードは名指しされていない。概要に語を入れても、App Store の検索には効かない

### スクリーンショットとヘッダ

- スクリーンショット: `assets/store-screenshots/ios/en/` の4枚（01 今日、02 カレンダー、03 サマリー、04 設定の順）。1284×2778（「6.5インチディスプレイ」欄）
- ヘッダ（「アプリプレビューとスクリーンショット」のヘッダ）: **設定しない**（2026-12-08 に削除した。1.0 はヘッダなしで承認された）

## 3. 日本語のバージョン情報

### プロモーション用テキスト（57/170）

1.0 から変えない。

```text
1タップで記録。データはすべて端末の中で暗号化して保存します。アカウント登録も、広告も、トラッキングもありません。
```

### 概要（981/4000）

英語と同じ考え方（1.0 の文面に、1.0.7 の機能の文だけを足したもの）。

```text
Solo + Us は、ひとりの時間もふたりの時間も記録できる、自分だけの記録アプリです。

データはすべて端末の中に保存されます。アカウント登録は不要で、サーバーとの同期もなく、広告もありません。記録は端末内の暗号化されたデータベースに保存されます。

数秒で記録できる
アプリを開いて、「ソロ」か「パートナーと」を選ぶだけ。間違えて押しても、その場で取り消せます。日時を間違えたときは、あとから変更できます。矢印や一覧から、過去や未来の好きな日時を選んで記録することもできます（未来の日時は、保存の前に確認が出ます）。

記録する項目は自分で選ぶ
詳細項目の入力は常に任意で、記録のときに尋ねられることはありません。避妊、所要時間、前後の気分、自由記入のメモなどから、気になるものだけをオンにして、記録したい日にだけ書き足せます。既定値を設定して、自動で入力させることもできます。

記録を振り返る
「今日」では今月の件数と、ソロ / パートナーとの内訳、直近の記録をひと目で確認できます。「カレンダー」では月表示と、その日の記録の一覧が見られます。月は左右のスワイプで移動でき、カレンダーから過去の日に記録を追加することもできます。「サマリー」では合計、内訳、記録と記録の平均間隔が分かります。

プライバシーのための設計
・暗号化されたローカルデータベース（iCloud バックアップの対象外）
・Face ID / Touch ID / パスコードによるアプリロック
・App Switcher（アプリの切り替え画面）でアプリをぼかして表示
・スクリーンショットのブロック（任意）
・アカウント登録なし、広告なし、トラッキングなし

データはあなたのもの
いつでも JSON で完全なバックアップを書き出せます。分析用に CSV で書き出すこともできます。バックアップからの復元にも対応しており、新しい記録だけを追加するか、すべて置き換えるかを選べます。データはいつでも持ち出せ、あなたの手元で管理できます。暗号化の鍵は端末の外に出ないため、機種変更をしても記録は自動では引き継がれません。変更の前に JSON のバックアップを書き出し、新しい端末で読み込んでください。半年に一度ほど、ホームにバックアップをすすめるカードも表示します（閉じられます）。
```

### What's New（このバージョンの最新情報。1.0.7。394/4000）

却下前から変えない。

```text
・記録を追加の画面の日時選択を作り直しました。矢印で1つずつ増減したり、数字をタップして一覧から選べます。分は5分刻みです
・未来の日時も記録できるようになりました（保存の前に確認が出ます）
・カレンダーで、選んだ日に記録を追加できるようになりました。月のグリッドを左右にスワイプして、前月・次月へ移動することもできます
・機種変更しても、記録は新しい端末へ自動では引き継がれません（暗号化の鍵が端末から出ないため）。その案内を追加しました。変更の前に、設定 > エクスポートとインポート で JSON をエクスポートし、新しい端末でインポートしてください
・設定とエクスポート画面に、最後に JSON をエクスポートした日を表示します。ホームには、半年に一度ほど案内のカードを表示します（閉じられます）
・ロック画面の「端末認証でロック解除」を、ボタンとして分かりやすい見た目にしました
```

### キーワード（100/100）

**1.0 のキーワードへ戻さない**（英語と同じ判断）。

```text
性行為,自慰行為,記録,セックス,オナニー,エッチ,マスターベーション,性生活,トラッカー,頻度,日記,ログ,カップル,夫婦,恋人,パートナー,ソロ,カレンダー,気分,プライベート,ロック,ライフログ
```

### スクリーンショット

`assets/store-screenshots/ios/ja/` の4枚（順は英語と同じ。1284×2778）。ヘッダは使わない。

## 4. 言語共通のバージョン情報

### サポート URL・マーケティング URL（日本語のローカライズも同じ）

```text
https://yskms.github.io/solo-plus-us/ios/
```

### 著作権

```text
2026 yskms
```

## 5. App Review に関する情報（言語共通）

- サインイン情報: 「サインインが必要です」のチェックを**外す**（ログイン機能が無い）
- 連絡先: 名・姓・電話番号・メール（審査担当者からの連絡用で、公開されない。個人の連絡先は、docs に書かない）
- 添付: なし

### メモ（1310字。2026-12-08 の再提出で全文を置き換え、2026-12-24 に最後の段落を足したもの）

却下への対応であることは、最後の段落で伝える。Submission ID や指摘の引用は書かない。

```text
Solo + Us is a private, offline log of the user's own intimate activity (solo or partnered). It has no account, no server and no network features; all data stays on the device in an encrypted SQLite database (SQLCipher).

No sign-in is required. App Lock is off by default, so every screen is reachable right after the first-launch privacy introduction. The app never displays sexual images or explicit descriptions. It records a category (Solo/Partnered), a date and time, and optional details the user chooses.

This is an update to version 1.0, which was released on November 24. It includes the changes made since then: a redesigned date and time input on the Add Activity screen, adding an activity to a selected day from the Calendar tab, swiping the month grid on the Calendar tab, a note and a periodic reminder card about moving records to a new phone, and a more button-like unlock button on the lock screen. There are no changes to permissions, and existing records are kept as they are.

The app name and description have been changed back to the wording approved for version 1.0. The only addition to the description is a short mention of the new features listed above.

Following our phone call, the term "self-pleasure" has been removed from the English subtitle. The Japanese text is unchanged.
```

### 輸出コンプライアンス（暗号化。ビルドごとに聞かれる）

「標準的な暗号化アルゴリズム（Apple の OS 内の暗号化を使用していない）」を選ぶ。**フランスは配信しない**（フランスで配信する場合だけ、フランスの暗号化申告書が要る）。`app.json` に `ITSAppUsesNonExemptEncryption` を書いていないので、ビルドごとに回答が要る。根拠は、下の「輸出コンプライアンスの判断」。

---

## 履歴・設定の記録

ここから下は、貼るものではなく、判断と審査の控え。2026-12-19 に整理した。整理前の全文（検索順位の表、疑わしい箇所の推測、各回の検討）は `git show 95fb852:docs/app-store-listing.md`。検索順位の記録は、yskms-marketing の `docs/solo-plus-us-promotion.md` に移した。

### 書くときの方針

**この節から「ヘッダの作り方」までは、却下された直接的な文面（`git show 981c901:docs/app-store-listing.md` の上半分。名前「Solo + Us: Sex Tracker」、概要の冒頭で sex / masturbation を名指し）の方針と、再挑戦するときの手順。** 次のリリースで再挑戦するときに使う。その中で、**「（今の状態）」と付けた項目は、今 ASC に入っている文面と、審査の現状**についての記述。

- **性的な語を、性的だからという理由だけで婉曲表現に置き換えない**（2026-12-06、ユーザーの方針）。目的は、アプリの実態を正確に伝えたうえで、検索から見つけてもらうこと。守るのは、実装している機能だけを書く、医療効果を主張しない、露骨な描写・煽情的な宣伝をしない、の3つ。審査のリスクは、根拠（条文、過去の指摘）と推測を分けて書き、リスクだけを理由に語を弱めない（CLAUDE.md「ストア掲載・審査への姿勢」）
- **次のリリースで、また直接的な掲載文に挑戦する予定**（2026-12-08、ユーザーの方針）。再挑戦するときは、名前・サブタイトルに合わせてヘッダも作り直す（下の「ヘッダの作り方」）
- 見える欄（名前・サブタイトル）は、Play の簡単な説明と同じ程度の語（sex、self-pleasure、性行為・自慰行為）。**直接的な語（masturbation、セックス、オナニー）は、キーワードと概要の冒頭**に置く（Play で 2026-11-23 に公開された配置と同じ）
- **App Store の見える欄（名前・サブタイトル・概要）に、英語の「self-pleasure」は使えない**（2026-12-24、App Review の電話。4+ に適さない、と言われた。日本語の文面は問題なく、**「オナニー」も大丈夫**と言われた。次に日本語の見える欄を直接的にするときの根拠になる）。キーワードは名指しされていない。Play の見える欄の self-pleasure は、Play では公開されているので変えない
- （以下は 2026-12-06 の判断。App Store では上のとおり使えない）**英語のサブタイトルは「Self-pleasure」。「Masturbation」にしない**（2026-12-06、ユーザーの判断。Android 準拠）。英語の self-pleasure と masturbation は受ける印象が違い、定着した同種のアプリは、見える欄に「Self Pleasure」を使っている（[store-listing.md](store-listing.md)「書くときに守ったこと」）
- 名前は Play と同じ（2026-10-31 に決定）。端末上の名前は「Solo + Us」のまま
- 日本語のサブタイトルは、利用者が得るもの（回数や間隔の変化が数字で分かる）を書く（2026-12-06、ユーザーが決定）。**暗号化は、サブタイトルでもキーワードでも訴求しない**（ユーザーの判断。概要の「プライバシーのための設計」には、事実として残す）
- 入れない語: 詳細項目の個別名（orgasm / オーガズム、ejaculation / 射精）、競合のアプリ名、実装していない機能（同期・共有・通知・Health Connect）
- 日本語の概要の冒頭は「性行為（セックス）と自慰行為（オナニー）」（硬い語を主に、検索される語を括弧に）。Play と `public/ja/index.html` は「オナニー（自慰行為）」の順のまま（揃えるなら、Play を先に直す）
- 避妊（protection）は、健康管理寄りの項目なので書いている
- 概要の機能は、1.0.7 の中身と、iOS Simulator での確認（[ios-notes.md](ios-notes.md)）に対応する。ホームのバックアップカードは、出る条件が180日後で、実機では見ていないが、判定は単体テスト済みで、他のカードと同じ View

### キーワードの組み方

**狙う検索語から逆算した。** Apple は、名前・サブタイトル・キーワードの語を組み合わせて照合するので、「名前やサブタイトルの語 + キーワードの語」で検索語が成り立つようにした。欄の中の順番は順位に関係しないが、優先順に並べてあり、入らなければ後ろから削る。名前・サブタイトルにある語は、キーワードに入れない（枠の無駄）。

| 優先 | 狙う検索語（en） | 成り立たせる語 | 狙う検索語（ja） | 成り立たせる語 |
|---|---|---|---|---|
| 1 | sex tracker | 名前（sex・tracker） | 性行為 記録 / 自慰行為 記録 | 名前 |
| 2 | masturbation tracker / log | masturbation + 名前・サブタイトル | オナニー / オナニー 記録 | オナニー + 名前の「記録」 |
| 3 | sex diary / sex journal | diary・journal | セックス / セックス 記録 | セックス |
| 4 | intimacy log | intimacy + サブタイトルの log | 性生活 記録 | 性生活 |
| 5 | sexual activity tracker | sexual | エッチ 記録 / マスターベーション | エッチ・マスターベーション |
| 6 | frequency tracker | frequency | 頻度 記録 | 頻度 |
| 7 | couple / calendar / mood 系 | couple・calendar・mood | カップル・夫婦・恋人・カレンダー・気分 | 同左 |

- 英語の「pleasure」は、「self pleasure」（スペースあり）の検索の保険。サブタイトルの「Self-pleasure」がハイフンで分かれてインデックスされるかは、Apple が公開していない。枠が要るときは最初に削る
- 「sexual」は「sex」と別の語として扱われうる（語幹をまとめる保証は無い）ので入れた
- 日本語の「エッチ」は、Play の掲載文に無い語。意味は性行為そのもので、実態とずれない。審査で語の指摘が出たら、最初に外す候補
- 入れない語: 「nofap」「quit porn」系（禁欲・回復の検索意図で機能と合わない。Guideline 2.3.7 の無関係な語）、「period」系（生理管理の意図）、「wellness」「health」「ヘルスケア」（医療・健康管理アプリと誤解されうる）
- **検索に使われるのは、名前・サブタイトル・キーワード・プライマリカテゴリと、利用者の行動。概要とプロモーション用テキストは、検索に使われない**（Apple 公式の検索の説明）。概要は、ページを開いた人に機能を正しく伝えるための欄
- **（今の状態）** 現行のキーワード（1.0.7）は、却下前の 1.0.7 の版を、名前を戻した分だけ組み直したもの。名前から外れた語（英語の sex・tracker、日本語の性行為・自慰行為・記録）を足し、英語はサブタイトルにある pleasure を外し、枠が足りないので優先度の低い lifelog を外した。承認済みの 1.0 のキーワードでは、検索にほぼ出ていなかった。**再び却下されて、指摘にキーワードが含まれていたら**、1.0 のキーワード（`git show f41b186:docs/app-store-listing.md`）へ戻す
- 検索順位は、公開の2〜7日後に、同じ検索を取り直して記録する（1回で判断しない。国・端末・時期で変わり、反映にも遅れがある）。反映前（2026-12-06）の順位は、yskms-marketing に移した。公開が済んだら、紹介ページ `/ios/` を変えるかを別に決める（掲載文と食い違うため。変える場合は、先にユーザーに確認する。CLAUDE.md）

### リスクと戻し方

- **根拠のあるリスク（条文）:** Guideline 2.3.8 は、年齢制限が高くても、メタデータ（名前・アイコン・スクリーンショット・プレビュー）は 4+ に適したものにするよう求めている。2.3.7 は、不適切な語・無関係な語を禁じている。今回の語はどれもアプリの機能そのもので、描写・画像は無い。どこまでが「4+ に適した」名前かは、条文に基準が無く、そこからは推測。同じ種類の語を名前に入れた他のアプリは公開されている（17+ 以上）が、結果の保証にはならない
- **（今の状態）結果:** 直接的な文面（1.0.7 (5)）は、2026-12-08 に却下された（name と description を名指し）。承認済みの文面へ戻して再提出したが、2026-12-17 に再び却下された（description と subtitle）。同じ文面でも、担当者によって判断が分かれている
- 同種の提出を繰り返すとアカウントに措置がある、という Extended Review の警告が、1.0 のときから付いている。小さな言い換えを繰り返さない
- 掲載文だけの却下なら、ビルドはそのままで、掲載文を直して再提出できる。1.0 のときは、却下から Apple の返信まで約3.5週間かかった
- **却下されたときの手順（2026-12-06 の提出前に決めたもの。1回目の却下では使ったが、2回目の却下には当てはまらない）:** 具体的な語の指摘があれば、その語だけ外して再提出する。指摘が曖昧なら、承認済みの文面（1.0。`git show f41b186:docs/app-store-listing.md`）へ全部戻して再提出する。Resolution Center への質問は1回だけ（1.0 のとき、2通目に返信が無かった）
- **（今の状態）2026-12-24 13:59 に、英語のサブタイトルから self-pleasure を抜いて再提出した（審査待ち）**（App Review の電話で言われた。日本語は問題ないとのこと）。英語のサブタイトル・キーワード・審査メモの最後の段落は、上の「1.」「2.」「5.」のとおり
- 変えないもの: スクリーンショット（露骨な語を使わない見出し）、カテゴリ、サポート URL・マーケティング URL（`/ios/`）、年齢制限、App のプライバシー

### ヘッダの作り方

今のヘッダ画像（`assets/images/app-store-header-3840x1646.png`）は「Sex Tracker」を描いていて、却下された名前と同じ語を含むので、設定しない。再挑戦するときに、名前・サブタイトルに合わせて作り直す（元画像は `ios/raw/app-store-header-base.png` で、ロゴと背景だけを使う）。アップロード後、ASC のプレビューで、どの向きでも文字が切れないか見る。

```text
cd assets/store-screenshots/ios
AB="/System/Library/Fonts/Supplemental/Arial Black.ttf"
./build-header.sh raw/app-store-header-base.png ../../images/app-store-header-3840x1646.png '<名前の後半>' '<サブタイトル>' "$AB" "$AB"
```

### What's New の根拠

iOS 1.0.0 (4) から 1.0.7 までに入った共有 JS の変更のうち、iOS に意味のあるものを集めた。Play 専用の項目（1.0.2 の R8、1.0.5 の Health Connect、1.0.6 の「Android の機種変更でアプリのデータをコピーしない」）は入れない。出典は [store-listing.md](store-listing.md) の「過去のリリースノート」（1.0.1〜1.0.7）。更新内容の説明なので、性行為・自慰行為を名指しする語は要らない。

日時セレクタ・未来の日時の確認・カレンダーの月スワイプと日を選んでの追加・ロック画面のボタンは、iOS Simulator で確認した（2026-12-06。[ios-notes.md](ios-notes.md)「iOS Simulator での確認の記録」）。ホームのカード（5つ目の項目の後半）は、出る条件が「180日後」なので今は出ないが、判定は単体テスト済みなので、**「出なかった」ことを理由に項目を落とさない**（確認するなら、間隔を 0 にした一時ビルドで）。

### バージョン情報・アプリ情報のその他の項目

| 項目 | 内容 |
|---|---|
| 価格 | 無料（アプリ内課金なし） |
| スクリーンショット | `assets/store-screenshots/ios/en/`・`.../ios/ja/` に各4枚（見出し入り）。下の「スクリーンショットの作り方」 |
| Apple シリコン搭載の Mac / Apple Vision Pro での配信 | オフ（App Lock・ファイル保存の動作を未確認のため） |

#### 配信国（2026-10-01 設定）

**13か国を除く全世界**（162の国・地域）。設定した 2026-10-01 時点の Play 版の方針（当時の14か国の除外。[store-listing.md](store-listing.md)「配信国の方針」）を引き継ぎ、iOS 固有の理由で2か国を追加した。

**方針（2026-12-19、ユーザー）: Play 版と同じ理由で除外していた11か国は、App Store でも広げる。** ASC で変更した記録は無い（実施したら、日付をここに足す）。フランス・中国本土は、別の理由（暗号化の申告書、ICP 登録番号）なので、この方針の対象外として扱う（広げたい場合は、別に判断する）。

- 設定時に、Play 版と同じ理由で除外: アラブ首長国連邦 / イエメン / エジプト / オマーン / カタール / クウェート / サウジアラビア / バーレーン / パキスタン / モルディブ / リビア（Play 版の残り3か国は、App Store の一覧にそもそも無い）。**Play 版は、2026-12-18 に14か国すべてを配信国に広げた。App Store も、上の方針のとおり広げる**
- **フランス:** 内容の規制ではなく、暗号化の輸出申告（下記）で、フランスの暗号化申告書が必要になるため。申告書を用意すれば、後から追加できる
- **中国本土:** ICP 登録番号が無いと配信できないため（性的な内容への規制も厳しい）。2026-12-06 に ASC が出した中国本土向けの2つの案内（セキュリティアセスメントと AIGC サービスの申告。既存のアプリは 2027-01-31 まで）は、中国本土を配信国から除外しているので対象外

#### App のプライバシー（栄養ラベル）

**「データを収集していない」**で申告する想定。端末外への送信が無く、解析・広告・クラッシュ収集の SDK も入っていない。Export/Import は、利用者自身の操作によるファイル出力で、アプリからの送信ではない（Play のデータセーフティと同じ判断）。

#### 年齢制限（2026-10-01 設定）

質問票の算出結果は **16+**。**上書きで 18+ に設定**（プライバシーポリシー §8 と、Play の対象年齢＝18歳以上に合わせる。画面上でも「最低年齢を定めた EULA がある場合はそれに合わせる」と案内されている）。主な回答:

- 成人向けまたは露骨な表現のテーマ: **頻繁**（アプリの主題そのものが性的な活動）
- 性的内容およびヌード／過激な性的表現およびヌード: なし（画像・描写が無い）
- 健康またはウェルネス関連: はい。医療または治療に関する情報: なし（「頻繁」にすると、規制対象の医療用デバイスの申告が必要になる。医療情報は扱わない）
- ユーザ生成コンテンツ: いいえ（メモは本人の端末内のみで、他者と共有されない）
- 広告・ウェブアクセス・SNS・メッセージ・暴力・ギャンブル等: すべてなし

2026-12-06 に、ASC が年齢制限の質問の追加（位置情報の共有と出会い系）を案内し、ユーザーが1.0.7 の提出前に回答した。回答後も 18+（ブラジル 18+、韓国 19+）のまま。「年齢適合性URL」に付いた「編集済み」の印は、この回答によるもの。

#### 輸出コンプライアンスの判断

SQLCipher（AES）を OpenSSL 実装で使うため、「標準的な暗号化アルゴリズム（Apple の OS 内の暗号化を使用していない）」に当たる。**フランスで配信する場合のみ**、フランスの暗号化申告書が必要。1.0 は、フランスを配信国から除外したので、申告書は不要。これは、Apple ヘルプ（[Export compliance documentation for encryption](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption/)）に基づく判断で、2026-10-01 に判断し、2026-12-06 に再確認した（変更なし）。Apple 側の扱いが変わりうるので、提出のたびに公式情報で再確認する。

#### スクリーンショットの作り方

`assets/store-screenshots/ios/en/`・`.../ios/ja/` の各4枚（今日 / カレンダー / サマリー / 設定）。見出し・補足・淡色背景を合成したもので、**1284×2778**。

- 合成元の撮影画像は `ios/raw/{en,ja}/`。iPhone 14 Plus シミュレータ・ライトテーマ・Release 構成で撮影（2026-10-01）。ステータスバーは `xcrun simctl status_bar ... override` で 9:41・満充電に固定した
- 合成は `ios/build.sh`（ImageMagick。filto-app と同じ構図）。見出し・補足の文言を変えるときは、このスクリプトを編集して再実行する
- 背景色は `constants/theme.ts` の solo / partnered を淡くした色（サマリーのみ partnered 側）
- データは撮影用のサンプル（9月中心の15件）。撮影日が10月1日だったため、「今月」は2件、カレンダーは9月を表示している
- Play 版と同じく、設定画面は「記録の項目」の個別名が写らない一覧画面のみ。見出し・補足も、掲載文と同じ方針（露骨な語を使わない）
- ASC は言語ごとに別の画像を設定できるので、日本語のローカライズには `ios/ja/` を使う

### App Review の記録

#### 1.0 (4)（Guideline 1.1 で却下、再提出で通った。2026-10〜11）

| 日時（JST） | 出来事 |
|---|---|
| 2026-10-01 16:35 | 1.0 (4) を提出（提出 ID `dbe8be07-cdfb-4d79-912f-978ad6155f1d`） |
| 2026-10-10 06:08 | **Guideline 1.1 - Safety - Objectionable Content で却下**（審査は 10-09、審査端末 iPhone 17 Pro Max） |
| 2026-10-10 07:21 | Resolution Center で返信: アプリの説明（私的なオフライン記録、露骨な画像・文章なし、アカウント・ネットワーク・共有なし、18+）を伝え、description のどの語句が問題かを質問 |
| 2026-10-18 | 8日間返信なし。同じスレッドに追撃の返信を1通（Submission ID を明記し、「語句だけか、アプリの主題そのものか」を質問） |
| 2026-10-23 | 13日間返信なし。Contact Us（App Review > 「アプリの却下や削除に関するサポート」）から状況確認を依頼（お問い合わせ番号 103005858359） |
| 2026-11-04 01:15 頃 | **Apple から返信**: 「以前の却下は解決済み。ASC でアプリを再提出してください」。問題の語句も、決め手も書かれていない |
| 2026-11-04 13:16 | 再提出（提出 ID は同じ）。**掲載文は変えていない。** 審査メモの末尾に、「再提出であり、11/4 の App Review のメッセージで Guideline 1.1 の却下は解決済みとされた」という1行だけを足した |
| 2026-11-24 | 公開（「Ready for Distribution」のメール。受信は 10:10 JST。App Apple ID `6817953901`）。リリース方法が「承認後に自動リリース」なので、通過と公開はほぼ同時とみられる。審査通過そのものの通知と、通過した日時は、記録が無い |

- **Apple の指摘の要点**（原文は英語）: マーケティングに、好ましくない内容・サービスに言及する語や画像がある。該当する項目は **description** を含む（`including, but not limited to`）。「一般の利用者にとって安全で適切であること」を求めている。「適切な変更なしに再提出する、または似たマーケティングとコンセプトの新規アプリを提出すると、同じ違反になる」（定型文に見える）。Extended Review の警告: 同種の提出を繰り返すと審査が長くなり、繰り返すアカウントは Apple Developer Program から外される恐れがある
- **原因は、特定されないまま。** 語句の問題か、アプリの主題の問題かも不明。疑った箇所（推測）は、概要1行目の「intimate life」、当時のサブタイトル、「protection」／「避妊」、「a free-text note」
- 再提出で、掲載文を変えずに通った。Google Play のバッジを載せた `/ios/` のままでも、指摘は出ていない（2026-12-06 時点）
- 自主修正する場合も、アプリの実態をぼかして書かない。誤解を招くメタデータは、別の指摘（2.3 系）になりうるうえ、提出済みの審査メモ（私的なオフライン記録と明記）とも食い違う。意味は変えず、表現だけ穏やかにする

#### 1.0.7 (5)（Guideline 1.1 で2回却下。2026-12）

| 日時（JST） | 出来事 |
|---|---|
| 2026-12-06 22:14 頃 | 1.0.7 (5) を提出（提出 ID `4a3a93c0-c620-4761-b7b2-0348b3da3123`）。名前「Solo + Us: Sex Tracker」、概要の冒頭で sex / masturbation を名指し |
| 2026-12-08 10:42 | **Guideline 1.1 で却下**（メールの受信時刻。審査端末 iPhone 17 Pro Max）。名指しは **description と name**（`including, but not limited to`）。1.0 のときと同じ定型文で、具体的な語句は示されていない |
| 2026-12-08 | **再提出**（ユーザーの方針: 運の要素が大きく、明言も無いので、まず通すことを優先する）。指摘された名前と概要だけを、承認済みの 1.0 の文面へ戻し（概要には、1.0.7 の機能の文だけを足した）、名前と同じ語を描いたヘッダを外した。サブタイトルとキーワードは、1.0.7 のまま。ビルド 5 のまま。Resolution Center への質問はしない（審査メモの最後の段落で伝えた） |
| 2026-12-17 17:24 | **再び Guideline 1.1 で却下**（同じ提出 ID。審査端末 iPad Air 11-inch (M3)）。名指しは **description と subtitle**。description は、1.0 で承認され公開中の文面（新機能の文だけ追加）に戻していたので、**同じ文面でも、担当者によって判断が分かれている**。subtitle は、英「Self-pleasure & partner log」、日「回数や間隔の変化を、数字で確認」 |
| 2026-12-18 | ユーザーが Resolution Center へ日本語で返信（アプリの説明、概要は 1.0 で承認済みの文面であること、概要とサブタイトルのどの語句が問題かの質問。Apple の文面に「Reply to this message in your preferred language」とある） |
| 2026-12-21 23:00 頃 | **Apple が返信。質問（どの語句か）には答えていない。** Guideline 1.1 を読むこと、不適切な内容に関わる表現を消すこと、不適切な内容を提供するアプリなら再提出しないこと、という一般論と、Extended Review の警告の繰り返し。ユーザーは、英語で再度、概要とサブタイトルの具体的な語句と、却下の理由が性行為を表す語そのものか別の点かを質問する予定（1.0 の文面が承認・公開中であることも添える）。返信が無ければ、1.0 のときと同じく Contact Us が次の手 |
| 2026-12-22 | ユーザーが Resolution Center へ英語で再度質問（概要・サブタイトルの具体的な語句、却下の理由が性行為を表す語そのものか別の点か、概要は 1.0 で承認され公開中の文面に新機能の文を足しただけであること、答えられないならより具体的に説明できる担当者へのエスカレーションの依頼）。1週間ほど返信が無ければ Contact Us |
| 2026-12-23 17:19 | Apple から、電話の日程の連絡（3〜5営業日以内に電話する、連絡先・タイムゾーン・希望言語の確認）。あわせて、1.1 の該当欄として **description と keywords** を挙げた（同じ定型文）。電話はその翌日に来た |
| 2026-12-24 | **App Review（担当 Vivienne）から電話**。口頭で、**英語の「self-pleasure」は 4+ に適さないので消して提出すること、日本語は問題ない（「オナニー」も大丈夫）**、と言われた。電話の後に届いたメッセージ（12:36）は、description と subtitle を挙げた定型文のままで、語句は書かれていない。**初めて具体的な語が示された**（口頭のみ） |
| 2026-12-24 13:59 | **再提出**（同じ提出 ID、ビルド 5、審査待ち）。英語のサブタイトルを「Solo & partnered intimacy log」に、英語のキーワードを `self`・`pleasure`・`lifelog` 入りに直し、審査メモに電話を受けての1段落を足した。日本語と概要は変えていない。Resolution Center のメッセージは、12/22 0:28 の再質問の後、12/23 17:19 と 12/24 12:36（電話の後の定型文）に Apple から届いている（下の行） |

- 名前の後半「Sex Tracker」が、最初の却下の理由の一つとみられる（推測）。概要は 1.0 でも指摘されたので、語句ではなく、欄そのものが見られている可能性もある
- 審査に迎合しない方針（CLAUDE.md「ストア掲載・審査への姿勢」）。返信の内容で、指摘された欄だけに対応する

### 紹介ページとサポート URL

ルート（`public/index.html`、`/solo-plus-us/`）は **Android 用**、`/ios/`（`public/ios/index.html`）は **iOS 用**（2026-10-31 に分けた。このアプリは Android が主）。ルートは Play の「ウェブサイト」欄、`/ios/` は ASC の「サポート URL」と「マーケティング URL」（日本語のローカライズも）。プライバシーポリシー（`/solo-plus-us/privacy-policy.html`）は共有のまま動かさない。

- **経緯:** 2026-10-29 まで、ルートが iOS のサポート URL も兼ねていた。Apple がマーケティングの語句を指摘していたので、決着まで、title・description・本文を触らなかった。2026-10-31 に、①`/ios/` を従来の文面で公開 → ②ユーザーが、却下中のバージョンのサポート URL とマーケティング URL を `/ios/` に変更 → ③ルートを Android 用の文面に変更、の順で分けた。**順序を守った理由:** ルートの文面を先に変えると、iOS のサポート URL の中身が変わるため
- **2026-12-08 に、「文面を触らない」凍結はやめた**（CLAUDE.md「ストア掲載・審査への姿勢」。審査を理由に文面を凍結しない）。`/ios/` は、2026-12-08 時点で、1.0 のときの文面（名指しをしない「intimate life」の言い方）のまま。変える・変えないは、掲載文が決着してから、別に決める（変える場合は、先にユーザーに確認する）
- 2026-12-06 に、`/ios/` へ App Store のバッジ（`https://apps.apple.com/us/app/solo-us/id6817953901`）と、JSON-LD の `"iOS, Android"` を足した。**ルートと `/ja/` には足さない**（Android 用）。日本語の Android 用ページ `/ja/` は、2026-11-21 に作った
- **Google Play のバッジは、`/ios/` にも載せたままでよい**（ユーザーが判断。2026-10-29）。RE:TR4CKS の紹介ページも、両バッジを載せたまま iOS が公開されている。**Apple が他プラットフォームの表示（Guideline 2.3.10）を指摘したら、このバッジを外す**
- **これらの事情を HTML コメントに書かない。** コメントは、そのまま配信されて誰でも読める（一度書いて公開し、直した）
- sitemap と、ハブ（`yskms.github.io`）からのリンクは、新しいページを足す前に必ず見直す（yskms-marketing の `docs/site-plan.md`）。`/ios/` は、サポート用のページなので、sitemap に載せない。ハブのカードの説明は、2026-10-31 に、ルートの文面に合わせて直した
