# iOS 固有の事項（ビルド・UIScene・戻るボタン・UndoSnackbar）

- 読むタイミング: iOS のローカルビルドや TestFlight 実機確認の手順を決めるとき、UIScene 対応（`plugins/withIosSceneDelegate.js`、`enableSceneSupport` への乗り換え）を触るとき、Stack の戻るボタンの表示や UndoSnackbar とタブバーの重なりを触るとき
- 元の場所: `CLAUDE.md` の「ローカル iOS ビルドは M4 MacBook Air 移行後にブロック解除済み」「iOS 27 (UIScene) 対応」「戻るボタンが前画面のルート名（例: `(tabs)`）を表示してしまう問題」「記録トースト（UndoSnackbar）とボトムタブの重なり」の4節（2026-11-03 に移動）。区切り線より下は原文のまま。ただし、各節が兄弟の節になるよう、見出しの `#` の数だけそろえた（見出しの文言は変えていない）
- 注記（EAS の実行許可）: 「ローカル iOS ビルド…」の節にある「EAS build は引き続き明示的な許可なしに実行しない（ビルド枠が貴重）」の一文は、2026-11-03 に `CLAUDE.md` の同名の節で「EAS の実行許可」として明確化した。実行許可の基準は `CLAUDE.md` を優先する
- 注記（乗り換え）: 「iOS 27 (UIScene) 対応」の節にある `enableSceneSupport` への乗り換えは、ユーザーの指示があるまで実施しない。この禁止は `CLAUDE.md` のスタブにも残している

---

## ローカル iOS ビルドは M4 MacBook Air 移行後にブロック解除済み（2026-09-30 確認）

旧 Mac（Xcode 26.3）では `expo-modules-jsi` の `swift-tools-version: 6.2`
まわりのコンパイラ不具合で `expo run:ios` が失敗していた。**2026-09-28 の
M4 MacBook Air 移行後（macOS 27.0 / Xcode 27.0）はこの不具合が再現しない**
ことを 2026-09-30 に確認済み——今後のセッションでこの制約を前提に判断
しないこと（経緯の詳細は git 履歴参照）。EAS build
は引き続き明示的な許可なしに実行しない（ビルド枠が貴重）。

**実機確認が必要なタスクでは：** Android・iOS ともにローカルで検証可能に
なった。iOS はシミュレータで `xcodebuild` のビルド成功に加え、
`simctl install`/`launch` でのシミュレータ起動・Metro 接続・JS バンドルの
描画（オンボーディング画面表示）を Debug 構成・Release 構成の両方で
確認済み（2026-09-30、下記「iOS 27 (UIScene) 対応」の対応後）。
**物理 iPhone（iPhone 8 / iOS 16.7）では TestFlight 経由で確認済み**
（2026-10-01、ビルド 0.1.0 (2)）：Touch ID での解除・バックグラウンド復帰時の
ロック・App Switcher のぼかし・記録などの基本操作・Google Drive からの
インポート。**iOS の実機確認は TestFlight 経由で行う**（iPhone 8 は Xcode で
直接ペアリングできない——グローバル CLAUDE.md 参照）。ビルドは
`eas build --local -p ios --profile production`、提出は `eas submit -p ios
--path <ipa>`（`eas.json` の `submit.production.ios.ascAppId` 設定済みのため
対話なしで通る）。`expo run:ios`（CLI 経由の自動フロー）もまだ未確認——
DeviceHub.app 関連の既知の問題が出うる（グローバル CLAUDE.md 参照）
ため、都度 `xcodebuild` + `simctl install`/`launch` の直接操作で
代替できる（`xcrun simctl` がシミュレータに対して無反応になった場合の
対処は、Solo + Us 固有の事象ではないためグローバル CLAUDE.md 参照）。

## iOS 27 (UIScene) 対応

**Xcode 27 (iOS 27 SDK) 向けにビルドしたアプリは、UIScene ライフサイクルに
対応していないと起動直後にクラッシュする**（EXC_BREAKPOINT/SIGTRAP、
クラッシュログのスタックトレースに
`UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption` が出る）。
2026-09-30 の作成時点では、Expo・RN 本体に公式のシーン対応が無かったため、
`plugins/withIosSceneDelegate.js`（`filto-app` リポジトリの同名プラグインを
移植）で `AppDelegate.swift`/`SceneDelegate.swift` へ手動でシーン対応を
注入している（`app.json` の `plugins` に登録済み）。その後、公式の手段が
入った（下記）。
2026-09-30 に、このプラグイン適用後にシミュレータで（Debug・Release
構成の両方、コールドスタート・URL 経由の起動を含め）クラッシュせず
起動〜 JS バンドル描画まで進むことを確認済み。2026-10-01 に物理 iPhone
（iPhone 8、TestFlight）でもクラッシュせず動作することを確認済み。

- **`ios/` は `expo prebuild` の自動生成物（gitignore 対象）。修正は必ず
  `plugins/withIosSceneDelegate.js` 側に加えること**——`ios/` を直接編集
  しても次の `prebuild` で消える
- **filto-app からの移植時、Swift 6.2 の「import のアクセスレベル」機能
  (SE-0409) により追加の修正が必要だった**：このプロジェクトの Expo
  テンプレートが生成する `AppDelegate.swift` は `internal import Expo` と
  明示指定しており、`expo-modules-autolinking` が生成する
  `ExpoModulesProvider.swift`（アプリのターゲットに直接コンパイルされる）は
  `internal import ExpoModulesCore` を明示指定している。移植元の
  `SceneDelegate.swift` テンプレートはこれらを暗黙アクセスレベル
  （`import Expo`/`import ExpoModulesCore`）で書いていたため、同一
  モジュール内で「同じモジュールを異なる暗黙アクセスレベルで import」と
  判定されコンパイルエラーになった（`ambiguous implicit access level for
  import of 'Expo'/'ExpoModulesCore'`）。`internal import` に揃えて解決
  済み——**このプラグインを別プロジェクトへ移植する際や、Expo/RN の
  バージョンを上げた際は、`AppDelegate.swift`・自動生成の
  `ExpoModulesProvider.swift` 側の import 指定と、この
  プラグインの `SCENE_DELEGATE_SOURCE` 側の import 指定が一致しているか
  確認すること**（`grep -rn "^import\|^internal import" ios/SoloUs/*.swift`
  等で比較できる）
- **公式の対応手段は既にある（2026-10-31 に判明）が、このプロジェクトはまだ乗り換えて
  いない。** `app.json` の `expo-build-properties`（既に登録済み）の `ios` に
  `enableSceneSupport: true` を足す方法で、`expo` 57.0.23 以上・`expo-build-properties`
  57.0.20 以上が条件（公式ガイド: github.com/expo/fyi の `ios-scene-lifecycle.md`）。
  このプロジェクトは `expo` 57.0.23・`expo-build-properties` 57.0.21 で条件を満たす
  （2026-10-31 時点。ただし検証したのは `expo` 57.0.31 で、57.0.23〜57.0.30 は未確認）。
  検証用の新規プロジェクト（`expo` 57.0.31・`expo-build-properties` 57.0.22）の
  iOS 27 シミュレータでは、Release の起動・URL（コールドスタート含む）・バックグラウンド
  復帰と、`expo-dev-client` 入りの Debug の起動・Metro 接続まで確認済み（2026-10-31。
  設定を外すと症状どおり落ちることも確認）。**このプロジェクト自体**でのビルド・起動・
  TestFlight 実機確認は未実施。乗り換えは `ios/` の起動処理を変える変更なので、
  **ユーザーの指示があるまで実施しない**。乗り換えるときは、併用できない
  （公式は `UIApplicationSceneManifest` が既にあるとエラーにする）ので、先に
  `plugins/withIosSceneDelegate.js` と `app.json` の登録を外す。SDK 58 に上げたら、
  どちらも不要（`enableSceneSupport` は警告が出るだけ）
- **既知の制約：コールドスタート（未起動状態）でのディープリンクの URL が
  JS 側の `Linking.getInitialURL()` に渡らない**（ウォームスタートは問題
  ない）。2026-09-30 時点でアプリ内にディープリンク機能は無いため実害は
  無いが、ウィジェット・通知・共有シート等で `soloplusus://` を使い始める
  場合は要注意。根拠・再現手順は `plugins/withIosSceneDelegate.js` の
  `willConnectTo` 内コメント参照。公式の `enableSceneSupport` 構成（`expo` 57.0.31、
  検証用プロジェクト）では、コールドスタートの URL が `getInitialURL()` に届くことを
  確認済み（2026-10-31）。乗り換えれば、この制約は解消する見込み。ただし、このプロジェクトの
  `expo` 57.0.23 では未確認なので、乗り換えたら、アプリを終了して `xcrun simctl openurl` で
  開き、`getInitialURL()` に届くかを確かめる
- **App Lock・App Switcher ぼかし・`AppState` 依存の同期/言語処理は、
  シーン方式でも影響しないとソースコード上（静的確認のみ）で確認済み**
  （2026-09-30）——いずれも `UIApplicationDelegate` のコールバックではなく
  `NotificationCenter` 経由で `UIApplication` レベルの通知を購読しており、
  この種の通知はシーン方式でも引き続き発行されるため。2026-10-01 に
  iPhone 8 実機（TestFlight）でバックグラウンド復帰時のロックと App Switcher
  のぼかしを目視確認済み

## 戻るボタンが前画面のルート名（例: `(tabs)`）を表示してしまう問題

iOS の戻るボタンは、前の画面の `Stack.Screen` に `title` が未設定だと
ルート名をそのまま表示・読み上げる——通常表示・長押しの履歴メニュー・
VoiceOver のいずれも同じフォールバック先になる。`app/_layout.tsx` の
`<Stack.Screen name="(tabs)">` に `title: 'Solo + Us'` を明示して解消済み
（2026-09-30、シミュレーターの長押しメニューで実際に `"Solo + Us"` と
表示されることを確認済み）。

同ファイルの `headerBackButtonDisplayMode: 'minimal'`（Stack 全体で戻る
ボタンの文字を常に非表示にする設定）とは役割が別——`minimal` は見た目の
調整で、長押しメニュー・VoiceOver の表示元には効かない。新しく
`Stack.Screen` を追加する際、`title` を省略すると同じ問題が再発するので
注意（役割の違いは `app/_layout.tsx` 内のコメント参照）。

## 記録トースト（UndoSnackbar）とボトムタブの重なり

`components/UndoSnackbar.tsx` はルート直下（`(tabs)` の外）に描画され、
以前は下端固定位置（`bottom: 24`）だったためボトムタブ（自前実装、
`app/(tabs)/_layout.tsx`）と重なっていた。`contexts/TabBarHeight.tsx` で
タブバーの実測高さを共有し、その分だけ底上げして解消済み（2026-09-30、
シミュレーターで記録保存して確認済み）。`(tabs)` 以外の画面（`record`・
`activity/[id]`）ではタブバー分の高さが残ったままトーストが高めに出る
既知の制約はレビューで許容済み——詳細と理由は
`contexts/TabBarHeight.tsx` の doc comment 参照。

## シミュレータで Add Activity などを操作して確認する手順のメモ（2026-11-06）

`xcodebuild`（Debug、`-sdk iphonesimulator`）→ `simctl install`/`launch` → `idb`（`idb_companion` を `--grpc-domain-sock` 付きで起動）で操作する。
`idb ui describe-all` のアクセシビリティの木で、画面の要素・値・読み上げ対象を確認できる（スクリーンショットだけでは分からない）。

- **シミュレータにアプリのデータが残っていて、App Lock が有効だと、解除画面（「端末認証でロック解除」）で止まる。** シミュレータには生体認証・パスコードが
  登録されていないので解除できない。`xcrun simctl uninstall <UDID> com.yskms.soloplusus` で、このアプリだけ消して入れ直す（デバイス全体の消去はしない）。
  オンボーディングの「記録を保護しますか？」は「後で」で進む
- 初回の Metro のバンドルは、iOS 向けに約50秒かかる（「Bundling 71%…」が出ている間は待つ）
- シミュレータの言語が日本語の場合、時刻表示の既定は24時間になる（12時間表記は、設定 > 時刻表示で切り替える）
- **Metro を使わずに確認するなら、Release 構成でビルドする**（2026-12-06）。`xcodebuild -workspace SoloUs.xcworkspace -scheme SoloUs -configuration Release -sdk iphonesimulator -destination 'id=<UDID>' ONLY_ACTIVE_ARCH=YES build`。初回は Pods 全体のコンパイルで十数分かかる。その前に `expo prebuild --platform ios --no-clean --no-install` で、`ios/` の版と buildNumber を `app.json` に合わせる（Info.plist が古いままになる）
- **`idb ui tap` は、短いタップだと `Switch`（アプリロックのトグル）に効かないことがある。** `--duration 0.15` を付けると効く
- **日時の一覧（`OptionListPopover`）は、選択中の値が中央に来るように開く。** 行の座標は開くたびに変わるので、`describe-all` で読み直してからタップする（前回の座標を使うと、別の値を選ぶ）
- **App Lock をオンにして解除ボタンを押すと、システムの「iPhone のパスコードを入力」画面が出る**（2026-12-06）。このシミュレータのパスコードは不明で、解除はできなかった。✕で閉じると、ロック画面に戻る


## Android 版への追従（iOS の更新の出し方、2026-12-06）

iOS 1.0.0 (4) が 2026-11-24 に公開されていたと気づいた 2026-12-06 時点で、Android は 1.0.7 まで進んでいた。そのときの整理と、以後の方針。

### 基本の考え方

- **コードは1本（`main`）。iOS 用のブランチも、変更の移植も要らない。** 追従は、`main` をそのまま iOS ビルドして出すだけ。`app.json` の `version` は iOS と共通で、`buildNumber` は `eas build -p ios` の `autoIncrement` で iOS だけが上がる（ビルド後に `app.json` の差分をコミットして揃える）。1.0.0 から 1.0.7 へ飛んでもよい（Apple は増えていれば受け付ける）
- 1.0.0 (4)（`ios-1.0.0-4`）から 1.0.7 までは、`package.json`・`database/migrations/`・`schema.ts` に差分が無い。`database/key.ts` と `plugins/withIosSceneDelegate.js` はコメントだけの変更（plugin が生成する `SceneDelegate.swift` のコメントの文面は変わるが、動作は同じ）。差分の大半は Android 専用（R8、バックアップ除外、縦向き plugin、pager-view の patch、Health Connect）で、iOS に載るのは共有 JS の変更だけ

### 提出した版の記録（追記専用。公開が分かったら、その列だけ埋める）

| ストア | 版 | tag | 提出 | 公開が分かった日（確認元） |
|---|---|---|---|---|
| iOS | 1.0.0 (4) | `ios-1.0.0-4`（後付け） | 2026-10-01（10-10 に却下、11-04 に再提出） | 2026-11-24（App Store Connect のメール） |
| iOS | 1.0.7 (5) | `ios-1.0.7-5` | 2026-12-06（App Store Connect へアップロード） | 未確認 |
| Android | 1.0.6（versionCode 12） | なし（後付けしていない） | 2026-11-20 | 2026-11-23 までに（ユーザーの報告） |
| Android | 1.0.7（versionCode 13） | `android-1.0.7-13`（後付け） | 2026-12-06 | 2026-12-17 までに（ユーザーの報告。Play ストアの「最終更新日」が 2026-12-06） |
| Android | 1.0.8（versionCode 14） | `android-1.0.8-14` | 2026-12-18 にビルド（ru・hi の画面と掲載の追加版）。2026-12-18 23:28 に送信（送信 ID 16） | 2026-12-19 02:15（ユーザーの報告と、Console の送信の詳細） |
| Android | 1.0.9（versionCode 15） | `android-1.0.9-15` | 2026-12-22 にビルド（es・fr・de の画面と、小数点の修正）。2026-12-22 16:24 に送信（送信 ID 17） | 2026-12-22 16:33（ユーザーの報告と、Console の送信の詳細） |

**「今、ストアで公開されている版」は、この表に書かない。** 審査の結果で変わり、書き換え続けないと古くなって誤りの元になる（提出しただけで、公開されたとは限らない）。現在の公開版は、各ストアの Console と README で見る。この表は、どのビルドをどのコミットから出したか（追従の差分の起点）を残すためのもの。

### tag の運用

- 提出のたびに、ビルド元のコミット（ビルド後に `app.json` を揃えたコミット）へ annotated tag を打つ。iOS は `ios-<version>-<buildNumber>`、Android は `android-<version>-<versionCode>`
- **tag は「提出したビルド」の印で、公開された印ではない。** 審査で却下されて出し直すと、`versionCode` / `buildNumber` が変わるので、新しい名前の tag を足す。旧い tag は、提出した事実の記録として残す（公開されたかは、上の表の最後の列）
- 後付けの tag は、メッセージに「後付け」「推定」と書く。`ios-1.0.0-4` と `android-1.0.7-13` は後付けで、ビルド元は `app.json` の履歴と docs の記録からの推定（作業ツリーがきれいな状態でそのコミットからビルドしたかは、履歴からは確認できない）
- **tag は `git push` だけでは送られない。** push は、ブランチと同じく、指示があったときだけ行う。送るときは `git push origin ios-1.0.0-4 android-1.0.7-13` のように名指しする（`--tags` は、意図しない tag まで送るので使わない）

### iOS はまとめて出す。優先して出す条件

- **Android と同じ頻度では出さない。** 理由は、提出のたびに Guideline 1.1 で却下されうるリスクがあること（2026-10-10 の却下は、原因の語句が特定されないまま通った。更新の What's New や審査メモにも、同じ配慮が要る）と、iPhone 8 の TestFlight 確認の手間。**審査の長さは理由にしない**（初回の約8週間は、却下と返信待ちを含む期間で、更新の審査の目安ではない）
- 次のどれかがあるときは、まとめるのを待たず出す。いずれも**公開版からの更新確認が必須**
  - DB の migration の追加
  - Expo / RN / ネイティブ依存の更新（SDK 58 への更新を含む）
  - iOS に効く plugin の変更（`withIosSceneDelegate.js`、`enableSceneSupport` への乗り換えなど）
  - iOS 固有の不具合の修正

### iOS の更新を出す前の確認

- **iOS Simulator（iPhone 18 Pro）で、共有 JS の変更を一通り確認する。** 1.0.0 (4) 以降に入った変更の範囲は、`git diff ios-1.0.0-4..HEAD --stat -- . ':!docs' ':!README.md'` で見る
- **公開版からの更新は、iPhone 8 の実機で確認する。** 先に App Store 版を入れておき、その上に TestFlight 版を上書きすれば、データを残したまま本物の更新経路を確かめられ、TestFlight の確認と1回で済む。migration が無い更新なら、Simulator で旧版を再現しない（旧コミットの prebuild とフルビルドが、ファンレス機で二重になる）。**migration を足した更新では、この確認を省かない**
  - **iPhone 8 に実際の記録が入っているなら、上書きの前に Export（JSON）を取り、保存先にファイルがあることを確かめてから行う。** 共有シートは保存の成否を返さない。iOS の DB は OS のバックアップから除外していて（D-07）、migration に不具合があって壊れても、OS 側からは戻せない。JSON で戻せるのは記録と、記録項目・表示・言語の設定だけで、App Lock・スクリーンショットの設定は戻らない（CLAUDE.md の「DBスキーマ変更後の実機テストはmigrationを確認する」、`docs/device-testing-notes.md` と同じ扱い）
- What's New は、Play のリリースノート（[store-listing.md](store-listing.md)）から、iOS で意味のある項目だけを集める。Play 専用の項目（Health Connect、バックアップ除外、縦向き、R8）は外す。説明文（概要）は変えない。下書きは [app-store-listing.md](app-store-listing.md)の 2・3 の「What's New」と「What's New の根拠」

### iOS Simulator での確認の記録（2026-12-06）

`main`（`31de54d`）を、iPhone 18 Pro のシミュレータ（日本語、Release 構成、1.0.7 (4)）に、このアプリを消した直後の状態から入れて確認した。**iPhone 8 の実機（TestFlight）は未確認。**

確認できたこと（`idb` のアクセシビリティの木とスクリーンショット）:

- 記録を追加の日時セレクタ（`DateTimeSelector`）: 矢印（分は 27 → 30 → 25 と、5分刻みに寄る。時の増減）、数字をタップして開く一覧（選択中の値が中央に来る、12月は31日まで、画面内に収まる）、未来の日時で「ソロ」を押したときだけ出る確認アラート（キャンセルで戻る）
- 一覧を開いたままバックグラウンドへ送り、戻ったとき、ロック画面（「端末認証でロック解除」。ボタンの見た目になっている）が一覧を完全に覆い、背後の要素は読み上げの木にも出ない
- カレンダー: 月グリッドの左右スワイプで前月・次月へ移る、一覧の左右スワイプでタブが切り替わる（サマリー → カレンダーへ戻る）、戻ったあとも月スワイプが効く、日を選んでの「この日に記録を追加」（選んだ日＋現在時刻が入り、保存するとカレンダーに反映される）
- 記録済みの編集画面: ネイティブの日時 picker（ホイール）が開く。削除の確認に Health Connect の文言は出ない
- 設定: HEALTH の項目は出ない。データの欄に、まだ JSON をエクスポートしていない旨の機種変更の案内が出る。バージョンは 1.0.7
- JSON のインポート（同日、2回目の確認）: iOS のファイルピッカーでファイルを選ぶ → 「1件の記録が見つかりました」の確認 → 「新しい記録だけを追加」で追加完了、まで動く。取り込んだ記録は、Home の「直近の記録」「最近の記録」に出る。試験用の JSON は、Simulator の「このiPhone内」（`.../AppGroup/<group.com.apple.FileProvider.LocalStorage>/File Provider Storage/`）に置いた（確認後に削除した）

確認していないこと:

- iPhone 8 実機での表示と、公開版（1.0.0 (4)）からの上書き更新（上の「iOS の更新を出す前の確認」）
- Home の「機種変更の前に、エクスポートを」カード。**出ているところは見ていない。そして、JSON のインポートでは、出せない。** インポートが終わると、`reminderDismissedAt` を現在時刻にする（`app/settings/data.tsx` の `markReminderHandledAfterImport`。復元は、バックアップを使ったとみなす）ため、作成日時を 249 日前にした JSON を取り込んでも、カードは出なかった（2026-12-06、Simulator で確認）。カードが出るのは、最古の記録の作成日時・最後のエクスポート・最後にカードを閉じた日のうち、最も新しい日から 180 日後（`lib/backupReminder.ts`）なので、今の実機でも出ない。早くて、Android の利用者は 2027 年 3 月ごろ、iOS の公開後に使い始めた利用者は 2027 年 5 月ごろ。**描画を見るなら、`BACKUP_REMINDER_INTERVAL_DAYS` を一時的に 0 にしたローカルビルド（コミットしない）で、カードの表示と「エクスポートを開く」「閉じる」の動きだけ確かめる。** 間隔が 0 だと、閉じて保存した直後の判定もまた「出す」になるので、**閉じたカードは、その画面にいる間だけ隠れ（`app/(tabs)/index.tsx` の `reminderHandledRef`）、アプリを再起動するなどして画面を作り直すと、再び出る。それは正常で、不具合ではない。** 判定そのものは、単体テスト `lib/__tests__/backupReminder.test.ts`
- App Lock の解除に成功した後の動き（シミュレータのパスコードが不明で解除できなかった。この版で変わったのは、ロック画面のボタンの見た目だけ）
- 英語表示、VoiceOver、大きな文字サイズ
