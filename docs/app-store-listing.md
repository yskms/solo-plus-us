# App Store 掲載情報の草案（iOS v1.0.0）

App Store Connect の「iOS アプリ バージョン 1.0」ページと「アプリ情報」に
そのまま貼れる形で書いた草案。Google Play 版（[store-listing.md](store-listing.md)）
の文面と方針を引き継ぎ、iOS で実装が異なる点だけを書き換えている。

- **書くときの方針は、2026-10-31 まで Play 版と同じだった。** Play 版は同日に方針を変え
  （性行為・自慰行為を名指しで書く。store-listing.md「書くときに守ったこと」）、この
  App Store 版から独立した。**この App Store 版は従来の方針のまま**（詳細項目の個別名
  〔オーガズム / 射精〕を出さない）で、変えるかどうかは別に決める（2026-10-31 時点で
  未着手）。**2026-12-06 に、ユーザーが Play 寄りへ差し替える挑戦を提案し、案を書いた**
  （下の「検索で見つけてもらうための掲載文の差し替え案」。**状態は未反映で、このファイルの
  上の文面が、今の承認済みの文面**）。医療効果を主張しない、実装していないこと（同期・
  共有・通知など）を書かない、は両方に共通
- **iOS で書き換えた点**：「アプリ履歴でのプレビュー非表示」→「App Switcher での
  ぼかし」、「指紋 / 顔」→「Face ID / Touch ID」。Health Connect は iOS に
  存在しないため、どちらの言語でも一切触れない
- **避妊（protection）は掲載文に残している**——個別名を出さないのは露骨さで審査に
  引っかかりうる項目（オーガズム / 射精）で、避妊は健康管理寄りの項目のため対象外。
  Play 版も同じ扱いで審査に出した（2026-10-31 に Play 版は独立したので、削る場合は
  この App Store 版の英語・日本語をそろえればよい）
  （レビューで削除案が出たが、上記の理由で残した、2026-10-01）
- 文字数制限は App Store の仕様（名前30・サブタイトル30・プロモーション用
  テキスト170・概要4000・キーワード100）

---

## en-US（主言語）

### 名前（30文字以内）

```
Solo + Us
```

### サブタイトル（30文字以内）

```
Your private intimacy log
```

（25文字）

### プロモーション用テキスト（170文字以内）

審査なしでいつでも差し替えられる欄。

```
Record in a single tap. Everything stays on your device in an encrypted database. No account, no ads, no tracking.
```

（114文字）

### 概要（4000文字以内）

```
Solo + Us is a private log for your intimate life — solo and partnered alike.

Everything stays on your device. There is no account to create, no server to sync with, and no advertising. Your records are stored locally in an encrypted database.

RECORD IN SECONDS
Open the app and tap once for Solo or Partnered. If you tap by mistake, you can undo it immediately. Recorded the wrong day or time? You can change it afterwards.

TRACK ONLY WHAT YOU WANT
Details are always optional and never asked for while recording. Turn on just the ones you care about — protection, duration, mood before and after, and a free-text note — and add them later, on the days you want to. You can also set a default value so a detail is filled in for you.

SEE YOUR PATTERNS
Today shows this month at a glance, with a solo and partnered breakdown and your most recent entries. Calendar gives you a month view and the entries for any day. Summary shows your totals, the solo/partnered split, and your average interval between entries.

BUILT FOR PRIVACY
- Encrypted local database, excluded from iCloud backup
- App Lock with Face ID, Touch ID or your passcode
- The app is blurred in the app switcher
- Optional screenshot blocking
- No account, no ads, no tracking

YOUR DATA IS YOURS
Export a full JSON backup at any time, or a CSV for your own analysis. Import a backup to restore your records, either adding only new entries or replacing everything. Your data stays portable and under your control.

Available in English and Japanese.
```

### キーワード（100文字以内、カンマ区切り）

**アプリ名・サブタイトルにある語は入れない**（Apple が別途インデックスするため、
重複すると100文字の枠を無駄にする——英語のサブタイトルの private / intimacy / log、
アプリ名の solo / us は除外）。性的に露骨な語は入れない。

```
journal,diary,tracker,wellness,health,couple,relationship,partner,encrypted,offline,mood,selfcare
```

（97文字）

---

## ja（追加のローカリゼーション）

### 名前

```
Solo + Us
```

### サブタイトル（30文字以内）

```
性の記録を、自分だけのものに
```

（14文字）

### プロモーション用テキスト（170文字以内）

```
1タップで記録。データはすべて端末の中で暗号化して保存します。アカウント登録も、広告も、トラッキングもありません。
```

（57文字）

### 概要（4000文字以内）

```
Solo + Us は、ひとりの時間もふたりの時間も記録できる、自分だけの記録アプリです。

データはすべて端末の中に保存されます。アカウント登録は不要で、サーバーとの同期もなく、広告もありません。記録は端末内の暗号化されたデータベースに保存されます。

数秒で記録できる
アプリを開いて、「ソロ」か「パートナーと」を選ぶだけ。間違えて押しても、その場で取り消せます。日時を間違えたときは、あとから変更できます。

記録する項目は自分で選ぶ
詳細項目の入力は常に任意で、記録のときに尋ねられることはありません。避妊、所要時間、前後の気分、自由記入のメモなどから、気になるものだけをオンにして、記録したい日にだけ書き足せます。既定値を設定して、自動で入力させることもできます。

記録を振り返る
「今日」では今月の件数と、ソロ / パートナーとの内訳、直近の記録をひと目で確認できます。「カレンダー」では月表示と、その日の記録の一覧が見られます。「サマリー」では合計、内訳、記録と記録の平均間隔が分かります。

プライバシーのための設計
・暗号化されたローカルデータベース（iCloud バックアップの対象外）
・Face ID / Touch ID / パスコードによるアプリロック
・App Switcher（アプリの切り替え画面）でアプリをぼかして表示
・スクリーンショットのブロック（任意）
・アカウント登録なし、広告なし、トラッキングなし

データはあなたのもの
いつでも JSON で完全なバックアップを書き出せます。分析用に CSV で書き出すこともできます。バックアップからの復元にも対応しており、新しい記録だけを追加するか、すべて置き換えるかを選べます。データはいつでも持ち出せ、あなたの手元で管理できます。

日本語と英語に対応しています。
```

### キーワード（100文字以内）

サブタイトルにある「性」「記録」は入れない（英語と同じ理由）。

```
日記,ログ,プライベート,ウェルネス,セルフケア,パートナー,カップル,恋人,夫婦,暗号化,オフライン,ロック,気分,カレンダー
```

（64文字。「ヘルスケア」は医療・健康管理アプリと誤解されうるため入れない。
枠を無理に埋める必要はない）

---

## バージョン情報・アプリ情報のその他の項目

| 項目 | 内容 |
|---|---|
| サポート URL | https://yskms.github.io/solo-plus-us/ios/ （2026-10-31 に、ルートから切り替えた。日本語のローカライズも同じ） |
| マーケティング URL | https://yskms.github.io/solo-plus-us/ios/ （2026-10-31 にユーザーが入力。日本語のローカライズも同じ） |
| プライバシーポリシー URL | https://yskms.github.io/solo-plus-us/privacy-policy.html |
| 著作権 | `2026 yskms`（他の自分の iOS アプリと表記を揃える。販売元の実名表示とは別欄で、一致させる必要はない） |
| プライマリカテゴリ | ライフスタイル（Play 版と同じ判断） |
| セカンダリカテゴリ | 設定しない |
| 価格 | 無料（アプリ内課金なし） |
| スクリーンショット | `assets/store-screenshots/ios/en/`・`.../ios/ja/` に各4枚（見出し入り）——下記「スクリーンショット」参照 |

### 配信国（2026-10-01 設定）

**13か国を除く全世界**（162の国・地域）。Play 版の方針（store-listing.md
「配信国の方針」）を引き継ぎ、iOS 固有の理由で2か国を追加した。

- Play 版と同じ理由で除外：アラブ首長国連邦 / イエメン / エジプト / オマーン /
  カタール / クウェート / サウジアラビア / バーレーン / パキスタン / モルディブ /
  リビア（Play 版の残り3か国——イラン / バングラデシュ / スーダン——は App Store の
  一覧にそもそも無い）
- **フランス**：内容の規制ではなく、暗号化の輸出申告（下記）でフランスの暗号化
  申告書が必要になるため。申告書を用意すれば後から追加できる
- **中国本土**：ICP 登録番号が無いと配信できないため（性的な内容への規制も厳しい）。
  Play 版は中国本土で Google Play 自体が提供されていないため考慮不要だった。
  2026-12-06 に App Store Connect が出した中国本土向けの2つの案内（セキュリティアセスメントと
  AIGC サービスの申告。既存のアプリは 2027-01-31 まで）は、中国本土を配信国から除外しているので対象外
- Apple シリコン搭載の Mac / Apple Vision Pro での配信はオフ（App Lock・ファイル
  保存の動作を未確認のため）

### App のプライバシー（栄養ラベル）

**「データを収集していない」**で申告する想定。端末外への送信が無く、解析・広告・
クラッシュ収集の SDK も入っていない。Export/Import は利用者自身の操作による
ファイル出力で、アプリからの送信ではない（Play のデータセーフティと同じ判断）。

### 年齢制限（2026-10-01 設定）

質問票の算出結果は **16+**。**上書きで 18+ に設定**（プライバシーポリシー §8 と
Play の対象年齢＝18歳以上に合わせる。画面上でも「最低年齢を定めた EULA がある場合は
それに合わせる」と案内されている）。主な回答：

- 成人向けまたは露骨な表現のテーマ：**頻繁**（アプリの主題そのものが性的な活動）
- 性的内容およびヌード／過激な性的表現およびヌード：なし（画像・描写が無い）
- 健康またはウェルネス関連：はい／医療または治療に関する情報：なし
  （「頻繁」にすると規制対象の医療用デバイスの申告が必要になる。医療情報は扱わない）
- ユーザ生成コンテンツ：いいえ（メモは本人の端末内のみで、他者と共有されない）
- 広告・ウェブアクセス・SNS・メッセージ・暴力・ギャンブル等：すべてなし

**2026-12-06 に、App Store Connect が年齢制限の質問の追加を案内した**（1.0.7 の準備中の画面。「アプリの年齢制限指定に関する回答を更新：位置情報の共有と出会い系」）。
新しいアプリを提出する場合や、そのセクションの他の回答を更新する場合を除き、**2027-01-15 までは回答が必須ではない**。
期限までに「アプリ情報」の年齢制限で回答する。このアプリは位置情報を扱わず、利用者どうしをつなぐ機能も無いので、
「なし」になる見込みだが、質問の文面を読んでから答える。18+ の上書きは維持する。他の回答を更新すると期限前でも必須になるので、
回答するときは、この質問以外を触らない（手順の落とし穴: `~/.claude/docs/app-store-review.md` の Age Rating の節）。

### App Review に関する情報

| 項目 | 内容 |
|---|---|
| サインイン情報 | 「サインインが必要です」のチェックを外す（ログイン機能が無い） |
| 連絡先 | 名・姓・電話番号・メールを入力（審査担当者からの連絡用で、公開されない） |

メモ（審査担当者向け）：

```
Solo + Us is a private, offline log of the user's own intimate activity (solo or partnered). It has no account, no server and no network features; all data stays on the device in an encrypted SQLite database (SQLCipher).

No sign-in is required. App Lock is off by default, so every screen is reachable right after the first-launch privacy introduction. The app never displays sexual images or explicit descriptions — it records a category (Solo/Partnered), a date and time, and optional details the user chooses.
```

**公開後の更新（1.0.7 以降）の審査メモ。** 上のメモの最後の段落（「This is a resubmission. …」）は、1.0.0 を再提出したときの文で、
公開後の更新には合わない（1.0.7 の準備画面には、この文が残ったまま引き継がれていた）。前半はそのままにして、最後の段落だけを次の文に差し替える。
審査の指摘の経緯（Submission ID など）は書かない。

```
This is an update to version 1.0, which was released on November 24. It includes the changes made since then: a redesigned date and time input on the Add Activity screen, adding an activity to a selected day from the Calendar tab, swiping the month grid on the Calendar tab, a note and a periodic reminder card about moving records to a new phone, and a more button-like unlock button on the lock screen. There are no changes to permissions, and existing records are kept as they are. The app description is unchanged.
```

**名前・サブタイトル・概要も同じ更新で変える場合は、最後の「The app description is unchanged.」が事実と違う。**
その文を、下の「検索で見つけてもらうための掲載文の差し替え案」の審査メモの文に差し替える。

### 輸出コンプライアンス（暗号化）

SQLCipher（AES）を OpenSSL 実装で使うため、「標準的な暗号化アルゴリズム
（Apple の OS 内の暗号化を使用していない）」に当たる。**フランスで配信する場合
のみ**フランスの暗号化申告書が必要（2026-10-01、TestFlight ビルド 0.1.0 (2) で
この区分で回答済み）。v1.0 はフランスを配信国から除外したため、申告書は不要。
**これは 2026-10-01 時点の Apple ヘルプ（App Store Connect Help「Export compliance
documentation for encryption」）に基づく判断**——Apple 側の扱いが変わりうるため、
提出のたびに公式情報で再確認すること。
**2026-12-06 に再確認した**（[Export compliance documentation for encryption](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption/)。
標準的なアルゴリズムで、Apple の OS 内の暗号化でないものは、フランスで配信する場合にだけ、フランスの申告書が要る）。変更は無く、
1.0.7 (5) も同じ区分（標準的な暗号化アルゴリズム、フランスは配信しない）で回答する。`app.json` に `ITSAppUsesNonExemptEncryption` を書いていないので、ビルドごとに回答が要る。

### スクリーンショット

`assets/store-screenshots/ios/en/`（英語）と `.../ios/ja/` （日本語）の各4枚
（今日 / カレンダー / サマリー / 設定）を App Store Connect に使う。見出し・補足・
淡色背景を合成したもので、**1284×2778**（「6.5インチディスプレイ」欄にそのまま
使えるサイズ）。

- 合成元の撮影画像は `ios/raw/{en,ja}/`。iPhone 14 Plus シミュレータ・ライトテーマ・
  Release 構成で撮影（2026-10-01）。ステータスバーは
  `xcrun simctl status_bar ... override` で 9:41 / 満充電に固定した
- 合成は `ios/build.sh`（ImageMagick。filto-app と同じ構図）。見出し・補足の
  文言を変える場合はこのスクリプトを編集して再実行する
- 背景色は `constants/theme.ts` の solo / partnered を淡くした色（サマリーのみ
  partnered 側）
- データは撮影用のサンプル（9月中心の15件）。撮影日が10月1日だったため
  「今月」は2件、カレンダーは9月を表示している
- Play 版と同じく、設定画面は「記録の項目」の個別名が写らない一覧画面のみ。
  見出し・補足も掲載文と同じ方針（露骨な語を使わない）
- App Store Connect は言語ごとに別の画像を設定できるので、ja のローカリゼーション
  には `ios/ja/` を使う

---

## What's New（バージョン情報）

### 1.0.7（Android に追従する最初の iOS の更新）の下書き（2026-12-06）

iOS 1.0.0 (4) から 1.0.7 までに入った共有 JS の変更のうち、iOS に意味のあるものを集めた。
Play 専用の項目は入れない（v1.0.2 の R8、v1.0.5 の Health Connect、v1.0.6 の「Android の機種変更で
アプリのデータをコピーしない」）。出典は [store-listing.md](store-listing.md) の v1.0.1〜v1.0.7 のリリースノート。
上限は 4000 文字（下記は en 880、ja 394）。**性行為・自慰行為を名指しする語は入れない**
（概要と同じ方針。Guideline 1.1 の却下の原因が特定されていないため）。
書いた機能のうち、日時セレクタ・未来の日時の確認・カレンダーの月スワイプと日を選んでの追加・ロック画面のボタンは、
iOS Simulator で動くことを確認した（2026-12-06。範囲と未確認の項目: [ios-notes.md](ios-notes.md)「iOS Simulator での確認の記録」）。
機種変更の案内のうち、ホームのカード（5つ目の項目の後半）は、出る条件が「180日後」なので、iPhone 8 でも今は出ない
（JSON のインポートでも出せない。理由と確認の方法: ios-notes.md）。カードは他のカードと同じ View で、判定は単体テスト済みなので、
**「出なかった」ことを理由に項目を落とさない**（確認するなら、間隔を 0 にした一時ビルドで）。

```
<en-US>
- Redesigned the date and time on the Add Activity screen: tap the arrows to move a value up or down, or tap a number to choose from a list. Minutes move in 5-minute steps
- You can now record a future time (you will be asked to confirm before it is saved)
- On the Calendar tab, you can add an activity to a selected day, and swipe the month grid left or right to move to the next or previous month
- Added a note that your records are not carried over to a new phone automatically, because the encryption key never leaves your device. Before you switch phones, export JSON from Settings > Export & Import, then import it on the new phone
- Settings and the Export screen now show the date of your last JSON export. Home shows a reminder card about every six months, and you can close it
- The "Unlock with device authentication" button on the lock screen now looks like a button
</en-US>
<ja>
・記録を追加の画面の日時選択を作り直しました。矢印で1つずつ増減したり、数字をタップして一覧から選べます。分は5分刻みです
・未来の日時も記録できるようになりました（保存の前に確認が出ます）
・カレンダーで、選んだ日に記録を追加できるようになりました。月のグリッドを左右にスワイプして、前月・次月へ移動することもできます
・機種変更しても、記録は新しい端末へ自動では引き継がれません（暗号化の鍵が端末から出ないため）。その案内を追加しました。変更の前に、設定 > エクスポートとインポート で JSON をエクスポートし、新しい端末でインポートしてください
・設定とエクスポート画面に、最後に JSON をエクスポートした日を表示します。ホームには、半年に一度ほど案内のカードを表示します（閉じられます）
・ロック画面の「端末認証でロック解除」を、ボタンとして分かりやすい見た目にしました
</ja>
```

---

## 検索で見つけてもらうための掲載文の差し替え案（2026-12-06、ユーザー提案。状態: 未反映）

きっかけ（2026-12-06、ユーザー）：App Store で「sex tracker」などと検索しても出てこない。Android（Play）と同じような
アプリ名・説明に差し替え、機能をきちんと紹介する文言を入れたい。別のアプリ（わりかん生活）は、リリース時に却下されたが、
更新では通った事例がある。**正確な内容を書いたうえで、1.0.7 の更新で挑戦する。**

### 確認したこと

- **Apple が検索に使うのは、名前・サブタイトル・キーワード（100文字）・プライマリカテゴリ、と利用者の行動。概要（description）とプロモーション用テキストは、検索に使われない**
  （Apple 公式の検索の説明）。つまり、**見つけてもらうために変えるのは、名前・サブタイトル・キーワード**。概要は、検索ではなく、
  ページを開いた人に機能を正しく伝えるための欄（Guideline 2.3 の正確さ）
- 2026-12-06 時点（iTunes Search API、`entity=software`、`limit=200`、`trackId` 6817953901）。**ブランド名の検索は出る。一般語は出ない**。
  API は、アプリ内の検索と順位が違いうる。また、「sex log」「masturbation tracker」「self pleasure」（US）は、API の結果が 0 件で、測れない
  （成人向けの語を API が返さないとみられる。実機の App Store の検索で、手で確認する）

| 国 | 検索語 | 順位（2026-12-06、反映前） |
|---|---|---|
| US | solo + us | **2位**（88件） |
| US | sex tracker / sex diary / intimacy log | 出ない（159 / 177 / 177件） |
| JP | solo + us | **1位**（45件） |
| JP | セックス 記録 / 性行為 記録 / 自慰行為 記録 / オナニー 記録 | 出ない（19 / 27 / 10 / 10件） |
| JP | オナニー / セックス / ライフログ | 出ない（104 / 157 / 185件） |

- 同じ種類の語を名前に入れた他のアプリが、公開されている（「Sex Tracker」「Sex Diary」「セックス記録」の系統。年齢制限 17+ 以上）。
  **通る前例はあるが、審査の結果を保証しない**（競合名は、公開される docs に書かない）
- **1.0 (4) の却下（Guideline 1.1）は、原因の語句が特定されないまま、掲載文を変えずに再提出して通った**（下の「App Review の記録」）。
  どの語が引っかかったかは、いまも分からない。**今回の案は、却下のときより、直接的な語を、明確に足す**。通る保証は無い
- 申告済みの年齢制限は 18+（「成人向けまたは露骨な表現のテーマ：頻繁」）。主題を名指しで書くことは、申告と矛盾しない

### 案（en-US と ja。承認済みの文面からの変更を最小にした）

**変えるもの：** 名前、サブタイトル、キーワード、概要。プロモーション用テキストは、**この審査では変えない**
（検索に効かず、審査なしで、いつでも差し替えられる。承認の後に、別に試す）。**変えないもの：** スクリーンショット
（露骨な語を使わない見出しのまま）、カテゴリ（ライフスタイル）、サポート URL とマーケティング URL（`/ios/`。CLAUDE.md の
「`/ios/` の文面は変えない」。変えるなら別の判断）、年齢制限、App のプライバシー。

**入れない語：** 詳細項目の個別名（オーガズム / orgasm、射精 / ejaculation）、競合のアプリ名、価格・広告の有無を売りにする語を名前・サブタイトルに。
アプリが実際に持たない機能（同期・共有・通知・Health Connect）。

名前・サブタイトルは、App Store Connect の「アプリ情報」（ローカライズ可能な情報）の欄。キーワード・概要・プロモーション用テキストは、バージョンのページの欄。
**名前・サブタイトルは、編集できるバージョン（「提出準備中」）があるときだけ変えられる。**

```
<en-US>
名前（22文字）
Solo + Us: Sex Tracker

サブタイトル（27文字）
Self-pleasure & partner log

キーワード（98文字）
masturbation,diary,intimacy,sexual,frequency,journal,couple,calendar,private,mood,pleasure,lifelog

<ja>
名前（22文字）
Solo + Us: 性行為・自慰行為の記録

サブタイトル（19文字）
1タップで残して、回数や間隔を振り返る

キーワード（88文字）
セックス,オナニー,エッチ,マスターベーション,性生活,トラッカー,頻度,日記,ログ,カップル,夫婦,恋人,パートナー,ソロ,カレンダー,気分,プライベート,ロック,ライフログ
```

**キーワードは、狙う検索語から逆算した（2026-12-06、ユーザーの指示）。** 欄の中の順番は順位に関係しないが、優先順に並べてあり、ASC で入らなければ後ろから削る。
Apple は名前・サブタイトル・キーワードの語を組み合わせて照合するので、「名前やサブタイトルにある語 + キーワードの語」で検索語が成り立つようにした。

| 優先 | 狙う検索語（en） | 成り立たせる語 | 狙う検索語（ja） | 成り立たせる語 |
|---|---|---|---|---|
| 1 | sex tracker | 名前（sex・tracker） | 性行為 記録 / 自慰行為 記録 | 名前 |
| 2 | masturbation tracker / log | masturbation + 名前・サブタイトル | オナニー / オナニー 記録 | オナニー + 名前の「記録」 |
| 3 | sex diary / sex journal | diary・journal | セックス / セックス 記録 | セックス |
| 4 | intimacy log | intimacy + サブタイトルの log | 性生活 記録 | 性生活 |
| 5 | sexual activity tracker | sexual | エッチ 記録 / マスターベーション | エッチ・マスターベーション |
| 6 | frequency tracker | frequency | 頻度 記録 | 頻度 |
| 7 | couple / calendar / mood 系 | couple・calendar・mood | カップル・夫婦・恋人・カレンダー・気分 | 同左 |

- en の「pleasure」は、「self pleasure」（スペースあり）の検索の保険。サブタイトルの「Self-pleasure」がハイフンで分かれてインデックスされるかは、Apple が公開していない。分かれるなら重複なので、枠が要るときは最初に削る
- 「sexual」は「sex」と別の語として扱われうる（Apple が語幹をまとめる保証は無い）ので入れた
- ja の「エッチ」は、Play の掲載文に無い語（Android 準拠の対象外）。日常語で「セックス」より柔らかく、意味は性行為そのもので、アプリの実態とずれない。審査で語の指摘が出たら、最初に外す候補
- 入れない語：「nofap」「quit porn」系（禁欲・回復の検索意図で、このアプリの機能と合わない。Guideline 2.3.7 の無関係な語）、「orgasm」「オーガズム」（上の「入れない語」）、「period」系（生理管理の意図）

- 名前は、Play の名前と同じ（2026-10-31 に決定した、en「Solo + Us: Sex Tracker」、ja「Solo + Us: 性行為・自慰行為の記録」）。端末上の名前は「Solo + Us」のまま
- **サブタイトルとキーワードで、同じ語を繰り返さない**（Apple が名前・サブタイトルを別にインデックスするので、重複は100文字の枠の無駄）。en は、名前の
  solo / us / sex / tracker と、サブタイトルの self-pleasure / partner / log を、キーワードから除いた。ja は、名前の性行為 / 自慰行為 / 記録と、サブタイトルの
  回数 / 間隔 を除いた
- **en のサブタイトルは「Self-pleasure」のまま。「Masturbation & partner log」にしない**（2026-12-06、ユーザーの判断。Android 準拠）。英語の「self-pleasure」と「masturbation」は受ける印象が違い、
  定着した同種のアプリは見える欄に「Self Pleasure」を使っている（store-listing.md「書くときに守ったこと」）。Play も、簡単な説明とフィーチャーグラフィックは「self-pleasure」、
  「masturbation」は詳しい説明の冒頭だけ。iOS もこの配置に合わせ、「masturbation」はキーワードと概要の冒頭で拾う（検索語は、キーワード欄の語でも成り立つ）
- **一番目立つ名前とサブタイトルには、Play の簡単な説明と同じ程度の語（sex、self-pleasure、性行為・自慰行為）までに留めた。** 「masturbation」「セックス」「オナニー」は、
  見えないキーワード欄と、概要の冒頭に置く（Play で 2026-11-23 に公開された、同じ位置づけ）。ja のサブタイトルは、**このアプリで利用者が得るもの（1タップで残せる、回数と間隔を振り返れる）**を書いた。
  **暗号化は、サブタイトルでもキーワードでも訴求しない**（2026-12-06、ユーザーの判断。暗号化は、概要の「プライバシーのための設計」には、事実として残す）。
  最初の案「ソロもパートナーも、ライフログに」は、述語が無く意味が通らず、次の案「暗号化して残す、自分だけのライフログ」は、暗号化が訴求になっていないので、どちらもユーザーの指摘で変えた。
  「ライフログ」は、サブタイトルから、キーワードへ移した（Play の詳しい説明で足した語。検索語としての効果は未検証で、Play の基準値では、足す前は 30〜50 件の中に出なかった）
- en のキーワードは、承認済みの「wellness」「health」「tracker」「partner」「relationship」を外した（名前・サブタイトルと重複するもの、100文字に収まらないもの、医療・健康管理と
  誤解されうるもの）。ja も、承認済みの「ウェルネス」と「暗号化」を外した（「パートナー」は、サブタイトルに入れないので、キーワードに残した）。**ASC の欄が文字数を数える。入らなければ、後ろの語から削る**
- **性的な語を、性的だからという理由だけで婉曲表現に置き換えない**（2026-12-06、ユーザーの方針）。目的は、無難な掲載文ではなく、アプリの実態を正確に伝えたうえで検索から見つけてもらうこと。
  守るのは、実装している機能だけを書く、医療効果を主張しない、露骨な描写・煽情的な宣伝をしない、の3つ。審査のリスクは、根拠（ガイドラインの条文、過去の指摘）と推測を分けて書き、リスクだけを理由に語を弱めない

```
<en-US> 概要（承認済みの文面からの変更は、冒頭2段落と、機能の説明の追記。それ以外は同じ）
Solo + Us is a private log for sex and masturbation (self-pleasure), whether you are on your own or with a partner.

Just as you might track your steps or sleep, you can track your sex life too. Over time, you can see changes in frequency that you might not have noticed otherwise.

Everything stays on your device. There is no account to create, no server to sync with, and no advertising. Your records are stored locally in an encrypted database.

RECORD IN SECONDS
Open the app and tap once for Solo or Partnered. If you tap by mistake, you can undo it immediately. Recorded the wrong day or time? You can change it afterwards. You can also pick any date and time, in the past or the future, with arrows or a list (a future time asks you to confirm before it is saved).

TRACK ONLY WHAT YOU WANT
Details are always optional and never asked for while recording. Turn on just the ones you care about (protection, duration, mood before and after, and a free-text note) and add them later, on the days you want to. You can also set a default value so a detail is filled in for you.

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

Available in English and Japanese.
```

```
<ja> 概要（承認済みの文面からの変更は、冒頭の段落と、機能の説明の追記。それ以外は同じ）
Solo + Us は、性行為（セックス）と自慰行為（オナニー）を記録するトラッカーアプリです。パートナーとの時間も、ひとりの時間も、自分だけのライフログとして残せます。

歩数や睡眠を記録するように、性生活も記録してみませんか？なんとなく感じていた変化も、記録を続けることで数字として見えてきます。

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

日本語と英語に対応しています。
```

概要の根拠：

- iOS で意味のある機能だけを書いた。Health Connect は書かない。**「Everything stays on your device」「端末の中に保存」は、iOS では書いてよい**（iOS に Health Connect は無く、端末外へ書く経路が
  無い。承認済みの文面も同じ）。Play の文面と、この点だけが逆になる（CLAUDE.md の「紹介ページ」の節の禁止は、Android の HC 同期がある文面とページに対するもの）
- 機能の記述は、1.0.7 の中身と、`docs/ios-notes.md` の iOS Simulator での確認（日時セレクタ、未来の確認、カレンダーのスワイプと日を選んでの追加）に対応する。
  **ホームのバックアップカードは、出る条件が「180日後」で、実機で見ていない**（ios-notes.md）。概要に書くのは、判定が単体テスト済みで、他のカードと同じ View のため
- ja の冒頭は「性行為（セックス）と自慰行為（オナニー）」にした（2026-12-06、ユーザーの指摘。硬い語を主にして、検索される語を括弧に添える形を、2つとも揃える）。
  **Play で公開中の文面（store-listing.md）と、紹介ページ `public/ja/index.html` は、「オナニー（自慰行為）」の順のまま**。Play の文面は、公開済みで指摘も出ていないので、ここでは変えない。
  揃えるなら、Play を先に直し（別の審査になる）、ページが追従する（CLAUDE.md の「紹介ページ」の節）
- 「orgasm」「オーガズム」は入れない（Play の詳しい説明には入っているが、検索の効果が薄く、App Store の審査で引っかかるリスクだけが増える）
- 「まず直接的に」でなく、**Play で公開済みで指摘が出ていない文面と同じ位置・同じ語だけを使った**（簡単な説明の語は名前とサブタイトルへ、詳しい説明の冒頭の語は概要の冒頭へ）

### 審査メモ（この差し替えを同じ更新に入れるとき）

上の「公開後の更新（1.0.7 以降）の審査メモ」の最後の文「The app description is unchanged.」を、次の2文に差し替える。審査担当者に、変えたことを隠さない。

```
The app name, subtitle, keywords and description were rewritten to state the app's purpose and features more directly. The app itself is unchanged in this respect: it records only a category (Solo/Partnered), a date and time, and optional details the user chooses, and it never displays sexual images or explicit descriptions.
```

### リスクと判断

- **挑戦の中身：** 1.0 のとき Apple が「description を含むマーケティング」を指摘した（Guideline 1.1）。今回は、その同じ欄を、より直接的にする。却下される可能性はある。
  **Apple の1.0 のときの警告（同種の提出を繰り返すとアカウントに措置）が、今も残る前提で、1回の提出で結果を見る。小さな言い換えを繰り返さない**
- **根拠のあるリスク（条文）：** Guideline 2.3.8 は、アプリの年齢制限が高くても、メタデータ（名前・アイコン・スクリーンショット・プレビュー）は 4+ に適したものにするよう求めている。
  2.3.7 は、不適切な語や無関係な語をメタデータに詰めることを禁じている。18+ だから何でも書けるわけではない。一方で、今回の語はどれもアプリの機能そのもの（無関係な語ではない）で、
  描写・画像は無い。どこまでが「4+ に適した」名前かは条文に基準が無く、ここからは推測になる。**このリスクを承知のうえで、1回の提出で結果を見る**
- **推奨：1.0.7 に同梱する。** 新しいビルドは要らず（ビルド 5 のまま）、掲載文だけの却下なら、掲載文を直して再提出できる（ビルドの作り直しは不要）。
  同梱しない場合は、メタデータを変えるためだけに、次のバージョンのビルドが要る（バージョンを上げ、Android と版がずれる）
- **最悪の場合：** 1.0 のときは、却下から Apple の返信まで約3.5週間かかった（10/10 → 11/04）。同梱した場合、1.0.7 の更新も、その間公開されない。
  iOS の利用者に急ぎの修正は無い（追従の内容は機能の追加）ので、許容できると見ている。**許容できないなら、1.0.7 は承認済みの文面で先に出し、掲載文の差し替えは次の更新に回す**
- **却下されたときの戻し方：** 具体的な語の指摘があれば、その語だけ外して再提出する。指摘が曖昧なら、**このファイルの上の、承認済みの文面（名前「Solo + Us」、サブタイトル、キーワード、概要）へ全部戻して**再提出する
  （名前・サブタイトルも、編集できる状態になる）。Resolution Center への質問は、1回だけにする（1.0 のとき、2通目に返信が無かった）
- **公開される情報：** 掲載文は、どちらにしても公開される。この docs も公開される前提（CLAUDE.md）で、競合名は書いていない
- **検索の効果は、保証できない。** 新しいアプリで、評価・インストールの蓄積が少ないので、名前に語を入れても、上位に出るとは限らない（Apple は、名前・サブタイトル・キーワードに加え、利用者の行動も使う）

### 手順（ユーザーが App Store Connect で行う）

1. 1.0.7 のページ（「提出準備中」）で、en-US と ja の、キーワードと概要を、上の文面に置き換える。プロモーション用テキストは、そのまま
2. 「アプリ情報」で、en-US と ja の、名前とサブタイトルを置き換える（名前が他のアプリと重複すると、保存時にエラーが出る）
3. 審査メモの最後の文を、上の2文に差し替える
4. 他の項目（What's New、ビルド、リリース方法）は、1.0.7 の下書きのとおり。提出する

### 結果の見方

- 承認・公開されたら、**反映の2〜7日後に、上の表と同じ検索を取り直す**（iTunes Search API。同じ手順）。**1回で判断しない**（順位は国・端末・時期で変わる。インデックスの反映にも遅れがある）。
  API で測れない語は、実機の App Store の検索で、手で見る
- 順位が変わらなかった場合も、その結果を、この節に書く（「名前とサブタイトルとキーワードを変えても、一般語で出なかった」も、次の判断の材料）
- 公開が済んだら、紹介ページ `/ios/` を変えるかを、別に決める（掲載文と食い違うため。変える場合は、先にユーザーに確認する。CLAUDE.md）

---

## App Review の記録

### 1.0 (4) の却下（Guideline 1.1、2026-10-10）

| 日時（JST） | 出来事 |
|---|---|
| 2026-10-01 16:35 | 1.0 (4) を提出（提出 ID `dbe8be07-cdfb-4d79-912f-978ad6155f1d`） |
| 2026-10-09 | Apple が審査（審査端末 iPhone 17 Pro Max） |
| 2026-10-10 06:08 | **Guideline 1.1 - Safety - Objectionable Content で却下** |
| 2026-10-10 07:21 | Resolution Center で返信：アプリの説明（私的なオフライン記録、露骨な画像・文章なし、アカウント・ネットワーク・共有なし、18+）を伝え、description のどの語句が問題かを質問 |
| 2026-10-18 | 8日間返信なし。同じスレッドに追撃の返信を1通送信（Submission ID を明記し、「語句だけか、アプリの主題そのものか」を質問） |
| 2026-10-23 | 13日間返信なし。**Contact Us**（App Review > 「アプリの却下や削除に関するサポート」、メールで返信を受ける形式）から、Resolution Center の質問の状況確認を依頼。**お問い合わせ番号 103005858359**。Related Guideline Issues は 1.1、Describe Your Issue は「I'm waiting to hear back from App Review」を選択 |
| 2026-11-04 01:15 頃（メールの受信時刻） | **Apple（App Review）から返信**：「ガイドライン順守への取り組みに感謝する。以前の却下は解決済み。App Store Connect でアプリを再提出してください」。**問題の語句も、何が決め手になったかも書かれていない**（Resolution Center へ届いたもので、Contact Us への返信かどうかも不明） |
| 2026-11-04 13:16 | **再提出**（提出 ID は同じ `dbe8be07-…`、ビルド 1.0.0 (4)、審査ステータスは「審査待ち」）。掲載文は変えていない。審査メモの末尾に「再提出であり、11/4 の App Review のメッセージで Guideline 1.1 の却下は解決済みとされた」という1行だけを足した。再提出後は、このスレッドに返信する欄が出なくなった（「解決済み」が最後のやり取りのため。問題はないと見ている） |

**公開（2026-11-24）。** 再提出（11/4）の後、App Store Connect から「Your app, Solo + Us, is
"Ready for Distribution"」のメールが届いた（2026-11-24（火）10:10 JST の受信。App Version 1.0、
Platform iOS、App Apple ID `6817953901`）。リリース方法が「承認後に自動リリース」なので、通過と公開は
ほぼ同時とみられる。**審査通過そのものの通知と、通過した日時は記録が無い**（ユーザーは忙しく、
2026-12-06 に気づいて報告した）。2026-12-06 に、`https://apps.apple.com/us/app/solo-us/id6817953901`
が HTTP 200 で応答することを確認した（配信国ごとの表示までは未確認）。**再提出で、掲載文は変えていない**
ので、却下の原因だった語句は、結局特定されないまま、現行の文面（名指しをしない「intimate life」の言い方）で通った。
Google Play のバッジを載せた `/ios/` のままでも、指摘は出ていない（2026-12-06 時点）。

**Apple の指摘の要点**（原文は英語）：

- 「アプリのマーケティングに、好ましくない内容・サービスに言及する語や画像がある。
  該当する項目は **description** を含む（`including, but not limited to`）」
- 「一般の利用者にとって安全で適切であること」を求めている
- 「適切な変更なしに再提出する、または似たマーケティングとコンセプトの新規アプリを
  提出すると、同じ違反になる」（条件つきの定型文に見える。**コンセプト自体が却下理由と
  断定する文ではない**が、否定もできない）
- Extended Review の警告：同種の問題を含む提出を繰り返すと審査が長くなり、繰り返す
  アカウントは Apple Developer Program から外される恐れがある

**未確定のこと**：どの語句が問題か、語句の問題かアプリの主題の問題か。Apple は
具体的な語句を示していない。

**2026-11-04 の返信後も、原因は未確定のまま**（Apple は語句を示さなかった）。下の
「疑わしい箇所」は推測のままで、確定として扱わない。docs 上、10/23〜11/04 に App Store
Connect 側で変えた記録があるのは、サポート URL・マーケティング URL の `/ios/` への切り替え
（10/31、下記）だけで、掲載文本体は 10/31 時点で未着手。**再提出（App Store Connect の
「App Review に再提出」）は 2026-11-04 13:16 に済み**。掲載文だけの扱いなので新しいビルドは不要で、
リリース方法は「承認後に自動リリース」のため、承認されるとそのまま公開される。

**疑わしい箇所（推測。Apple の返答があるまで確定しない）**：

- 概要1行目「a private log for your intimate life — solo and partnered alike」
- サブタイトル（英「Your private intimacy log」、日「性の記録を、自分だけのものに」。
  description 項目ではないが `not limited to`。日本語は「性」を直接含む）
- 「protection」／「避妊」、「a free-text note」

**方針（2026-10-23 更新）**：

- Apple の返答を待つ。**具体的な指示が出る前に、当てずっぽうで再提出しない**
  （Extended Review の警告があるため、出し直しは1回で通したい）
- 返答が無い場合の目安は 2026-10-23 頃。2〜3営業日待っても無反応なら Contact Us
  （App Review 系）を使う。電話は使わない（ユーザーの意向）。それでも進まなければ、
  自主修正した掲載文での再提出か、App Review Board への異議申し立てを検討する
- **2026-10-23 に Contact Us を送信済み（上記の番号）。期限は 2026-10-27（火）。**
  それまでに具体的な返答が無ければ、疑わしい箇所をまとめて直した掲載文で再提出する
  （却下されたバージョンの掲載文を App Store Connect の「編集」から直す。掲載文だけの
  修正なので新しいビルドは不要）。小さな言い換えを繰り返して何度も却下されるのは避ける。
  異議申し立ては最後の手段（Developer Forums には、申し立てが画面に表示されない・
  1か月以上返答が無い、という報告がある。送信後に App Store Connect に記録が
  出ているか確認する）
- **自主修正する場合も、アプリの実態をぼかして書かない。** 誤解を招くメタデータは
  別の指摘（2.3 系）になりうるうえ、提出済みのレビューメモ（私的なオフライン記録と
  明記）とも食い違う。意味は変えず、表現だけ穏やかにする
- 「App Store 版を正本にして Play 版が追従する」関係は、2026-10-31 にやめた
  （store-listing.md 冒頭）。この App Store 版の掲載文を直しても、Play Console には
  反映しない

### 紹介ページとサポート URL（2026-10-29 の判断）

※ 2026-10-31 に URL を分けた（次の節）。以下の「文面を触らない」などの制約は、今は
**`public/ios/index.html`（`/solo-plus-us/ios/`）にかかる**。ルート（`public/index.html`）は
Android 用で、制約の対象ではない。

2026-10-29 の時点では、`public/index.html`（`https://yskms.github.io/solo-plus-us/`）が、
Play のストア掲載情報の「ウェブサイト」欄であり、App Store Connect の「サポート URL」でもあった。

- **文面を触らない**：Apple がマーケティングの語句を指摘していたので、決着するまで
  title・description・本文を書き足さず、言い換えない。og・JSON-LD の description は、
  meta description をそのまま写したもの。**2026-11-24 に、この文面のままで App Store 版が
  公開された。** 決着はしたが、通った文面を変えると、次の提出で同じ指摘を呼びうるので、
  今も変えない（変えるときはユーザーに確認する）
- **App Store のリンクと `/ja/` は足さない**：決着して文面が定まってから足す。JSON-LD の
  `operatingSystem` は `Android` のままで、iOS が公開されたら `"iOS, Android"` にする。
  **→ 2026-12-06 に、`/ios/` へ App Store のバッジ（`https://apps.apple.com/us/app/solo-us/id6817953901`）と
  `"iOS, Android"` を足した**（ブランチ `feat/ios-page-app-store-badge`、マージ前）。`/ja/` は
  Android 用なので足さない（下の節と同じ）
- **Google Play のバッジは、審査中でも載せたままにする**（ユーザーが判断。2026-10-29）。
  RE:TR4CKS の紹介ページ（iOS のサポート・マーケティング URL）も、App Store・Google Play の
  両バッジを載せたまま iOS 1.1.1・1.2.0 が公開されているため。**Apple が他プラットフォームの
  表示（Guideline 2.3.10）を指摘したら、このバッジを外す**
- **これらの事情を HTML コメントに書かない**：コメントは配信されて誰でも読める。上の判断は
  いったん HTML コメントに書いて公開した（`b2f0c59` の公開から、この修正の公開まで）が、
  サポート URL のページに出す必要は無いので、CLAUDE.md の「紹介ページ」の節と、この節へ移した

### 紹介ページの URL を分ける（2026-10-31 の決定）

このアプリは Android が主なので、ルート（`/solo-plus-us/`）を Android 用にし、iOS 用に別の
URL（`/solo-plus-us/ios/`）を作った。ルートは Play の「ウェブサイト」欄、iOS 用は
App Store Connect の「サポート URL」と「マーケティング URL」に使う。プライバシーポリシー
（`/solo-plus-us/privacy-policy.html`）は共有のまま動かさない。

**実施の記録（2026-10-31）。** ① `/ios/` を公開（`1bdb7a0`。Deploy Pages 成功、200、
canonical・og:url は `/ios/`）→ ② ユーザーが App Store Connect の、却下中のバージョンの
サポート URL とマーケティング URL（日本語のローカライズも）を `/ios/` に変更 →
③ ルートを Android 用の文面に変更（`05ef332`。Deploy Pages 成功、200。title は
「Solo + Us: Sex Tracker - Private sex and self-pleasure log」）。`/ios/` の title・description は
従来の文面（「A private log for your intimate life」）のまま。sitemap（ハブの
`yskms.github.io/sitemap.xml`）には `/solo-plus-us/` だけが載っていて、`/ios/` は載せていない
（サポート用のページなので、載せなくてよい）。

- **順序を守った（済）。** ルートは、却下中の iOS 版のサポート URL を兼ねていた。ルートの文面を
  先に変えると、iOS のサポート URL の中身が変わってしまうため。
  ① `/ios/` を、今のルートと同じ文面で作って公開する（canonical は `/ios/` 自身にする）
  → ② App Store Connect の、却下中のバージョンのサポート URL を `/ios/` に変える
  → ③ ルートの文面を Android 用に変える（性行為・自慰行為を名指しで書く。
  `docs/store-listing.md` の Play の掲載文と揃える）。①②が済むまで、ルートの title・
  description・本文は変えない
- Android 用の日本語ページ（`/ja/`）は、作ってよい（以前の「iOS が決着するまで作らない」
  は、ルートが iOS のサポート URL を兼ねていたための制約だった。2026-11-21 に `public/ja/index.html`
  として作成した。ルートは英語、`/ja/` は日本語の静的ページ）
- App Store のリンクは `/ios/` に、iOS が公開されてから足す。ルートには足さない
  （2026-12-06 に `/ios/` へ足した。バッジは Apple 公式の SVG を `developer.apple.com` から読み込む）
- sitemap と、ハブ（`yskms.github.io`）からのリンクは、新しいページを足す前に必ず見直す
  （yskms-marketing の `docs/site-plan.md`）。ハブのカードの説明は、2026-10-31 に、ルートの文面に
  合わせて直した（`yskms.github.io` の `0d364fd`。英語「Private sex and self-pleasure log」、
  日本語「性行為・自慰行為の記録」）
