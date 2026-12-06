# Android のネイティブビルド・リリース・R8 の詳細

- 読むタイミング: ネイティブモジュールを追加した／初めて import したとき、Android のリリースビルド（`eas build --local`）と AAB の確認、R8 の設定や検証、AGP/RN/Expo の更新、ダーク/ライト切替や遷移中の帯を触るとき、`expo prebuild` を実行しようとするとき（既定で clean）
- 元の場所: `CLAUDE.md` の「package.json にあるのに未リンクなネイティブモジュール（Gradle デーモンのキャッシュ）」「Android のダーク/ライト切替まわりの落とし穴」「Android リリースビルド（`eas build --local`）の注意」「Android R8（難読化・最適化・縮小）」の4節（最後の節の見出しは、後ろに「`plugins/withAndroidR8.js` は外さない・簡略化しない」と続く）（2026-11-03 に移動）。区切り線より下は原文のまま。ただし、各節が兄弟の節になるよう、見出しの `#` の数だけそろえた（見出しの文言は変えていない）
- 注記（参照元）: `docs/health-connect-dev-notes.md` の「リリースビルド分離」の節が「本ファイル…の節」として参照しているのは、この文書の最初の節（package.json にあるのに未リンクなネイティブモジュール）
- 注記（追加した節）: 末尾の「`expo prebuild` は既定で clean（`android/` を作り直す）。残すなら `--no-clean`」は、2026-11-04 に「`expo prebuild --clean` の影響と、実行前の確認」として新しく書いた節（2026-11-14 に見出しを改めた）で、CLAUDE.md からの移動ではない（CLAUDE.md には載せていない）
- 注記（EAS の実行許可）: 「Android リリースビルド」の節の `eas build --local` の手順は、実行が許可されたあとの手順。実行許可の基準は `CLAUDE.md` の「ローカル iOS ビルドは M4 MacBook Air 移行後にブロック解除済み」の節の「EAS の実行許可」に従う

---

## package.json にあるのに未リンクなネイティブモジュール（Gradle デーモンのキャッシュ）

`expo-application`/`expo-constants` は Phase 1 から `package.json` の
dependencies にあったが、実際には一度もネイティブ側でリンクされておらず、
2026-09-21（Settings > Version 表示で `expo-application` を初めて使おうと
した際）まで気づかれていなかった。`npx expo-modules-autolinking resolve -p
android --json` を直接実行すると両方とも解決対象に含まれるのに、Android の
通常のネイティブビルド（`expo run:android`・`./gradlew installDebug`）を
何度実行しても効果が無かった。

**原因は Gradle デーモンの再利用**：`expo-modules-autolinking` の解決結果は
Gradle の settings 評価フェーズでキャッシュされる。デーモンが起動したまま
だと、依存関係の解決結果が古いまま使い回されることがある（今回は長時間
（2日以上）起動しっぱなしだった `expo run:android` プロセスが影響していた
可能性が高い）。

**新しいネイティブモジュール（native code を持つ Expo モジュール）を
package.json に追加した／既存の未使用モジュールを初めて import した際、
通常のビルドで一見成功していてもリンクされていないことがある。** 疑わしい
場合は、ビルド前に一度 `cd android && ./gradlew --stop` で Gradle デーモンを
止めてから再ビルドすること。`android/build/generated/autolinking/
autolinking.json`（React Native コミュニティ側の legacy autolinking 設定）
は Expo モジュールのリンク状況の確認には使えない——別物なので確認先を
間違えないこと。確実な確認方法は、対象モジュールの値だけが変わる形で
JS 側のフォールバック値と native 側の値を意図的に食い違わせ（例：
`app.json` の `version` を一時的に別の値へ変更して JS だけリロードし、
native から読んだ値が変わらないことを見る）、実際に native 経由で
読めているかを実機で確認すること——見た目の値が同じだと「動いているように
見えるだけ」で気づけない。

## Android のダーク/ライト切替まわりの落とし穴

画面遷移中に一瞬見える帯や、テーマ切替の反映漏れは `contentStyle`（React Navigation
の各画面コンテナ）や `useColorScheme()` のオーバーライドだけでは直らないことがある。
原因はそれより下のネイティブ層（`android:windowBackground`、`AppCompatDelegate` の
Day/Night モード、ステータスバー）にあることが多く、`values-night/colors.xml` や
`Appearance.setColorScheme()`、`expo-system-ui` での対応が必要になる。色の定数は
`constants/theme.ts`・`plugins/withAndroidNightColors.js`・`app.json` の3箇所に
手動同期が必要（自動参照する手段が無い）。詳細と発見の経緯は README「Phase 3
実装状況 > Appearance」参照。

## Android リリースビルド（`eas build --local`）の注意

- **`versionCode` は手で上げない。** `eas.json` の `production` は
  `autoIncrement: true` で、ビルド時に `app.json` の `android.versionCode` を
  +1 する（ログに `Bumping expo.android.versionCode from N to N+1`）。手で
  上げてからビルドすると二重に上がる（1.0.1 で 4 → 5 になった実例）。ビルド後に
  `app.json` の差分をコミットして AAB と揃える。iOS の `buildNumber` は別管理。
- **`eas` は PATH に無い。** `npx --yes eas-cli@25.3.0 build --local …`（npx
  キャッシュにある版）で実行する。`--output` で出力先を指定する。
- **AAB の中身の確認（bundletool が無いとき）：** `aapt2` は AAB を直接読めない。
  AAB を unzip し、`base/` の `AndroidManifest.xml`（`manifest/` から出す）・
  `resources.pb`・`res/` だけを zip し直して `aapt2 convert --output-format
  binary` → `aapt2 dump badging` で versionCode・versionName・権限を見る
  （`~/Library/Android/sdk/build-tools/*/aapt2`）。健康データ権限
  （`android.permission.health.*`）が無いことを毎回確認する。
  あわせて、`aapt2 dump badging` に `uses-feature-not-required: name='android.hardware.screen.portrait'` が出て、`uses-implied-feature` の screen.portrait が無いことも確認する（下の「縦向き固定と…」）。
- ビルドログの `expo doctor` の「Patch version mismatches」は警告で、ビルドは
  止まらず成功する（既存の状態）。

## Android R8（難読化・最適化・縮小）——`plugins/withAndroidR8.js` は外さない・簡略化しない

2027年2月から、Google Play は DEX が 10MB 超のアプリに難読化・最適化・縮小の各率 25% 以上を
求める。Expo/RN のテンプレートは R8 を使わず、このアプリの DEX は約 46MB（1.0.1）。plugin で
R8 を有効にすると約 9.9MB（各率 80% 台）。実測・確認した範囲は README「Android R8 の有効化」。
各設定が必要な理由は plugin 冒頭のコメントにある。簡略化したくなるが外さないもの：

- **`proguard-android-optimize.txt` への置き換えと `plugins/android-r8-rules.pro`（Expo の注釈
  インターフェースの keep）はセット。** 最適化を有効にして keep を外すと、Expo の Record 変換が
  R8 に壊され、**リリースビルドだけ**で起動直後にネイティブ関数が `NullPointerException` になる
  （debug・`tsc`・`jest` では出ない）。`-dontoptimize` へ戻して済ませない（最適化率が出ない）。
  keep を `Field`・`Required` の2つに絞らない
- **AGP は plugin が 8.12.3（8.12 系の最新パッチ）に指定している。** Play が `r8.json` から率を読むのは
  「AGP 8.10 以降の最新パッチ」のときだけで、RN 固定の 8.12.0 のままだと最適化率・縮小率が `-` になる。
  RN・Expo の更新で AGP が変わったときや 8.12.4 以降が出たときは `AGP_VERSION` を見直す
- **`shrinkResources` は無効のまま。** 要件は DEX の率だけ。JS から `require()` した画像はリリースで
  名前引きされ、リソース縮小に消される恐れがある（今は画像の `require()` が無いが、足したとき用の予防）
- `org.gradle.jvmargs` の 4GB 指定を戻さない（minify で AAB に約 100MB の対応表 `proguard.map`
  が入り、2GB だと AAB のバンドルが `Java heap space` で落ちうる）
- **R8 の不具合はリリースの実行時にしか出ない。** Expo・RN・ライブラリ・plugin を更新したら、R8 入りの
  release APK（arm64・debug 署名でよい。`cd android && nice -n 10 ./gradlew assembleRelease
  -PreactNativeArchitectures=arm64-v8a`）をエミュレータへ新規インストールし、オンボーディング→記録→
  App Lock→書き出し・読み込みまで動かして、logcat の `FATAL EXCEPTION`・`has been rejected` を探す。
  `with-health-connect` ビルドは HC 経由の動作も確認する（2026-11-09 に確認済み。環境変数
  `EXPO_PUBLIC_HEALTH_CONNECT_ENABLED=1` を `expo prebuild` と `./gradlew assembleRelease` の両方に付ける。
  結果と、確認しなかった範囲は `docs/health-connect-release.md`）
- DEX は 10MB に近い（9.86MB）。依存を足して 10MB を超えると、率（各 25% 以上）が要件の対象になる

## 縦向き固定と `android.hardware.screen.portrait`（`plugins/withAndroidPortraitNotRequired.js` は外さない）

`app.json` の `orientation: portrait` で、Activity に `screenOrientation="portrait"` が付く。Android は、向きを指定した Activity があると、その向きを**必須の機能とみなす**（公式の uses-feature の説明）。aapt が `android.hardware.screen.portrait` を補い（`aapt2 dump badging` に `uses-implied-feature: ... reason='one or more activities have specified a portrait orientation'`）、Play は縦向きを持たない端末（デスクトップ、Android XR など）を配信対象から外す。

- **経緯（2026-11-20）：** v1.0.6 の AAB（versionCode 11）を Console のリリース画面に出したら、「必須のハードウェア機能の申告により、アプリの配信が制限されています」（`android.hardware.screen.portrait`、電話・タブレット・Desktop・Android XR に影響）が出て、**審査に送信できなかった**。向きの設定は 1.0.5 以前から同じで、これまでの送信では止まらなかった（Console の検査が新しくなった可能性があるが、未確認）
- **今の対処：** plugin が `<uses-feature android:name="android.hardware.screen.portrait" android:required="false" />` を足す。公式の対処（向きを指定していても、必須でなければ、同じ機能を `required="false"` で明示して、補われた必須を無効にする）。**縦向き固定は変えていない**ので、スマートフォンでの見え方は同じ。縦向きを持たない端末でも、アプリは縦向きの画面で開く
- **外さない・戻さない：** plugin を外す、`required` を `true` にする、のどちらも、次のリリースで同じ警告が出て、審査に送信できなくなる。向きの固定（`orientation`）を外して解決しようとしない（画面は縦向き前提）。`test/__tests__/androidPortraitNotRequired.test.ts` が、宣言の内容と `app.json` の登録、`orientation` が `portrait` のままであることを守る
- **確認：** AAB の `aapt2 dump badging`（手順は「Android リリースビルド」の節）に `uses-feature-not-required: name='android.hardware.screen.portrait'` が出て、`uses-implied-feature` の screen.portrait が無いこと。`android/` を消さずに最終の Manifest だけ見るなら、`expo config --type introspect --json` の `uses-feature`。**リリース前の確認項目に加える**

## Android のバックアップ・端末間移行の除外（`plugins/withAndroidNoBackup.js`）は、領域を個別に列挙する

`dataExtractionRules` の `domain` は、`root`・`file`・`database`・`sharedpref`・`external` が**別々の領域**。`root` が指すのはデータディレクトリ直下のファイルだけで、`files/`・`databases/`・`shared_prefs/` は含まない（AOSP の `BackupAgent#fullBackup` は、`root` の走査からこの3つを外し、それぞれを別の領域として処理する。Android 公式の説明も別の値として並べている）。

- **経緯：** 2026-11-14 まで `<exclude domain="root" />` だけで、DB（`Paths.document` は Android では `files/`、`file` 領域）も SecureStore（`shared_prefs/SecureStore.xml`、`sharedpref` 領域）も、端末間移行から外れていなかった。記事の下書きのレビューで指摘され、AOSP のソースで確かめて直した（D-07 の追記）。Android 12 以降では `allowBackup="false"` が端末間移行で無視される（下の「`allowBackup="false"` は…」）ので、Pixel を含む Android 12 以降の端末で、出荷済みの版（1.0.5 まで）は、機種変更の端末間移行で DB と鍵の暗号文が新しい端末へ移りうる状態だった。鍵は Keystore にあって移らないので、結果は「DB があるのに鍵が読めず、復旧画面に入る」見込み（SecureStore のソースでは、鍵が無いときは `null` を返してエントリを消し、`getOrCreateDatabaseKey` が `DatabaseKeyUnavailableError` を投げる。実機では未確認）。既に移行したユーザーは、この復旧画面で受け止める
- **今の規則：** 9つの領域すべてを、`cloud-backup` と `device-transfer` の両方から除外する（`path="."`）。資格情報保護ストレージの `root`・`file`・`database`・`sharedpref`・`external` と、デバイス保護ストレージの `device_root`・`device_file`・`device_database`・`device_sharedpref`。`BackupAgent#fullBackup` は、この両方を同じ規則で走査し、`FullBackup` は `device_*` の4つを XML の値として解釈する（AOSP の Android 12・13・14・15 のタグと main のソースで確認。公式ドキュメントの `domain` の値にも載っている。どちらも読んだだけで、実機では動かしていない）。使っているのは `file` と `sharedpref` だけだが、全部入れるのは、別の場所に状態を置くライブラリが増えても、黙って移らないようにするため。当初の修正（同日）は `device_*` を「使っていないので」除外していたが、この理由と食い違うので、レビュー指摘で追加した
- **`root` だけに戻さない・領域を減らさない。** 「全部 `root` で足りるはず」と簡略化したくなるが、効かない。`test/__tests__/androidBackupRules.test.ts` が、9領域（テスト側に固定で書いてある）が `cloud-backup`・`device-transfer` の両方にあること、Manifest の3属性（`allowBackup`・`fullBackupContent`・`dataExtractionRules`）が付くこと、`app.json` の `configureAndroidBackup: false` を確かめる。領域を減らす・属性を外すと落ちることは、壊して確認した（2026-11-14）
- **expo-secure-store のプラグインは `configureAndroidBackup: false`**（`app.json`）。既定では、プラグインが SecureStore だけを除外する自前の規則を入れるが、このアプリは `dataExtractionRules` を自前の1つに置き換えるため、そちらは使われない（Expo のドキュメントも、独自の規則を使うときは `sharedpref` の `SecureStore` を自分で除外するよう案内している）。Expo の mod は登録と逆順に走るので、`app.json` で先に登録した expo-secure-store の処理は、自前の plugin の**後**に走る。結果が変わらないのは、そのプラグインが他の値を上書きしない設計だから（`false` のときは自分の規則のパスと一致する属性だけを消し、`true` のときは他の値があれば警告して何もしない）。単体テストはこの順序を守れない。最終的な保証は、下の確認手順2のマージ後の Manifest。`android/` を消さずに最終の属性だけ見るなら `npx expo config --type introspect --json` が使える（`application[0]` の `android:allowBackup`・`fullBackupContent`・`dataExtractionRules` を確認。2026-11-14 に3つとも想定どおりだった）
- **`keychainAccessible`（`WHEN_UNLOCKED_THIS_DEVICE_ONLY`）は iOS 専用。** Android では無視され、「この端末だけ」にしているのは Keystore の鍵が取り出せないことと、上の除外
- **`allowBackup="false"` は、Android 12 以降の端末間移行を止めない。** AOSP の `BackupEligibilityRules#isAppBackupAllowed` は、端末間移行（`DEVICE_TRANSFER`）では、システムアプリ以外について、compat change `IGNORE_ALLOW_BACKUP_IN_D2D` が有効なら `allowBackup` の値にかかわらず許可する。この変更は targetSdk 31 以上で既定で有効（このアプリは 36）。Android 12・13・14・15 のタグと main のソースで確認した（2026-11-14）。`@Overridable` なのでメーカーが変えている可能性はあるが、公式の「一部のメーカーの端末」という書き方より、AOSP の既定のほうが広い。Pixel でも止まらない前提で扱う。端末間移行を止めているのは `dataExtractionRules` だけなので、`allowBackup="false"` があるからと規則を省かない
- Android 11 以下は `allowBackup="false"` と `fullBackupContent="false"` で止まる想定

確認の手順と、確認した範囲（2026-11-14）：

1. `npx expo prebuild --platform android --no-install` のあと、`android/app/src/main/res/xml/solo_plus_us_no_backup_rules.xml` に9つの領域があること
2. `cd android && nice -n 10 ./gradlew :app:processReleaseManifest :app:mergeReleaseResources` のあと、`android/app/build/intermediates/merged_manifests/release/` の Manifest に、`allowBackup="false"`・`fullBackupContent="false"`・`dataExtractionRules="@xml/solo_plus_us_no_backup_rules"` があり、`secure_store_*` の参照が無いこと。確認したら `./gradlew --stop`
3. **実際の端末間移行は、まだ試していない。** Android 公式「Test backup and restore」の手順（Play 対応のエミュレータで `bmgr` の D2D transport（`com.google.android.gms/.backup.migrate.service.D2dTransport`）を選び、`bmgr backupnow <package>`）で試せる。**出荷する設定（`allowBackup="false"`）のままのビルドで試す。** 試験用に `allowBackup="true"` へ変える必要は無い（AOSP は端末間移行で `allowBackup` を無視する。上記）。transport が端末間移行を示すフラグ（`FLAG_DEVICE_TO_DEVICE_TRANSFER`）を返せば、`UserBackupManagerService#getBackupDestinationFromTransport` が `DEVICE_TRANSFER` の判定を使う（AOSP のソースで確認）。D2dTransport 自体は Google Play 開発者サービスの一部でソースが無く、そのフラグを返すことは確認できていない。比較のため、`root` だけの旧設定のビルドでデータが出ることも確かめられると、試験として強い。`bmgr init` は transport の保存データを初期化するので、実記録のある Pixel 11 では実行しない
4. **lint（確認済み、2026-11-14）。** 規則の XML は、lint（`FullBackupContent` と同じ検査器、重大度 FATAL）が検査する。`cd android && nice -n 10 ./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a` で `:app:lintVitalRelease` が走り、9領域の規則で `BUILD SUCCESSFUL`（フルビルドで 6分7秒）。バックアップ規則に関する指摘は無かった。`bundleRelease`（AAB）でも `:app:lintVitalRelease` が走って成功することは、1.0.6 の `eas build --local` のログで確認した（2026-11-20）。ビルド後の APK の中身は、リソースのパスが短縮されている（`res/AX.xml` のような名前）ので、`aapt2 dump resources` で `xml/solo_plus_us_no_backup_rules` の実パスを引いてから、`aapt2 dump xmltree --file <実パス>` で読む。9領域が `cloud-backup`・`device-transfer` の両方に入っていた

## `react-native-pager-view` の patch（`patches/react-native-pager-view+8.0.2.patch`）は外さない

カレンダータブは、月グリッドの左右スワイプ（JS の `PanResponder`）を効かせるため、カレンダーが表示されて止まっている間だけ、タブのページャーの `scrollEnabled` を `false` にしている（`app/(tabs)/_layout.tsx`）。**Android では、これだけでは月スワイプが効かない。** 2026-12-06 に Android エミュレータ（`Filto_API_36`）で確認して分かった（iOS Simulator では `scrollEnabled` だけで効く）。

- **原因：** ページャー最上位のネイティブビュー `NestedScrollableHost`（`node_modules/react-native-pager-view/android/.../NestedScrollableHost.kt`）が、`handleInterceptTouchEvent` で、指がタッチスロップ（`ACTION_MOVE` の移動が約16dp）を超えると、ViewPager2 の入力が無効（`isUserInputEnabled = false`）でも `NativeGestureUtil.notifyNativeGestureStarted` を呼ぶ。React Native はこれを受けて JS のタッチをキャンセルするので、PanResponder は `grant` された直後に `terminate` され、`release` に届かない（JS のログで確認。`terminationRequest` は出ず、ネイティブ側のキャンセル）
- **対処：** patch で、`child` の ViewPager2 が `isUserInputEnabled == false` のときは、`handleInterceptTouchEvent` の先頭で `return` する（3行）。入力を受けないページャーは、ジェスチャーの開始も通知しない。他の挙動は変えない
- **JS だけでは直せない（試した・検討して外した案）：** タッチ開始時に PanResponder を取る（`onStartShouldSetPanResponder`）と、日付セルの `Pressable` が先に取るので、セルから始めたスワイプが効かない。捕捉フェーズで取ると、セルのタップが効かなくなる。`terminate` を「スワイプの確定」とみなす案は、指がスロップを超えた瞬間に確定してしまい（離すのを待たない）、iOS と挙動が分かれる
- **patch の作り方で注意すること：** `npx patch-package react-native-pager-view --exclude '(^|/)build/|package\.json$'`。`android/build`（Gradle の生成物）を拾わないよう `--exclude` が要る（`expo-screen-capture` の patch で起きた事故と同じ）。生成後は `patches/` の差分が `NestedScrollableHost.kt` の1ファイルだけか確認する
- **`react-native-pager-view` を更新するとき：** patch のファイル名に版が入っているので、版が変わると適用されない。`NestedScrollableHost.kt` の中身を見て、上流で直っていなければ patch を作り直す。上流で直っていれば patch を消す。`test/__tests__/pagerViewPatch.test.ts` が、patch の版の一致と、node_modules にガードが入っていることを確かめる
- **R8：** patch は `as?` のキャストとプロパティの読み取りだけで、リフレクションも新しいクラス参照も無いので、keep 規則への影響は無いと見ている。R8 入りの release APK（arm64、`with-health-connect`）のエミュレータ（`Filto_API_36`）で、月スワイプ・一覧のタブ切替・戻ったあとの再スワイプが動くことを確認した（2026-12-06、v1.0.7 のビルド前）。次に R8 の確認をするときも、カレンダーの月スワイプを見る
- **確認の手順（Android エミュレータ）：** 新規インストールはオンボーディングから始まる（`Continue` を1回タップ）。Today から `adb shell input swipe 900 1200 150 1200 300` でカレンダーへ入り、グリッド上（`y≈800`）で同じ向きにスワイプして、月が変わりタブが変わらないこと、下のリスト（`y≈1900`）のスワイプで Insights へ移ること、Insights から右スワイプで戻ったあとも月スワイプが効くことを見る。月が変わらなければ、まず patch が node_modules に入っているか（`npx patch-package`）を疑う

## `expo prebuild` は既定で clean（`android/` を作り直す）。残すなら `--no-clean`

**この Expo CLI では、`--clean` を付けなくても clean が既定。** `expo prebuild` の引数処理が `clean: !args['--no-clean']` で、ヘルプにも `--no-clean  Apply changes to the existing native folders instead of recreating them` とある（`node_modules/expo/node_modules/@expo/cli/build/src/prebuild/index.js`）。つまり、`npx expo prebuild` も `npm run prebuild`（`expo prebuild`）も、`android/`（と `ios/`）を削除して作り直し、`Clearing android` と表示される。`android/app/build` などのビルドキャッシュも、前回の APK も消える。**`android/` を残したまま plugin や `app.json` の変更だけを反映したいときは `--no-clean` を付ける。**

- **経緯：** 2026-11-14 に、`--clean` なしで `android/` が作り直されることに気づいた（`docs/health-connect-release.md` と README にも、原因不明の同じ観察が残っている）。当初「`android/` の必須ファイルが見つからず malformed と判定された」と推測して書いたが、誤りだった。判定関数（`hasRequiredAndroidFilesAsync`）を実行中の `android/` に当てると、malformed ではなかった。`--no-clean` を付けると、`Clearing android` は出ず `reusing /android` と表示され、`android/app/build`（854MB）・`android/.gradle`・前回の APK が残った（2026-11-14 に確認。規則 XML などの生成物は更新される）
- 対話のターミナルで実行しても、clean の分岐では確認は出ない（確認が出るのは、`--no-clean` で malformed と判定されたときだけ）

`android/` と `ios/` は `expo prebuild` の生成物で、どちらも gitignore 対象（`.gitignore` の `/android`・`/ios`）。既定（clean）では、既存の `android/` と `ios/` を削除してから、`app.json`・`app.config.js`・`plugins/*.js` とテンプレートで作り直す（`--platform` で片方だけにもできる）。

- **端末に入っているアプリやそのデータには影響しない。** 影響するのは、この Mac のディスク上の生成物だけ
- **gitignore 対象なので、削除したものは git から戻せない。** 生成物に直接加えた変更や、手で置いたファイルは失われる。このプロジェクトでは、修正を `plugins/*.js`・`app.json` 側に入れる方針（`ios/` を直接編集しても次の prebuild で消える）。2026-11-04 に調べた範囲では、`android/`・`ios/` に、再生成できないファイル（`local.properties`、`google-services.json`、リリース用の keystore や証明書、`credentials.json`、`xcuserdata`）は無かった。ただし、生成ファイルの中の細かい手編集までは、この確認では分からない
- **ビルドキャッシュが全部消え、次のビルドはフルリビルドになる**（`android/.gradle`・`android/build`・`android/app/build`・`.cxx`、`ios/Pods`・`ios/build`）。ファンレス機の発熱と CPU 負荷が大きい。Android のビルドには `nice -n 10` を付ける。`ios/Podfile.lock` も消えるため、Pod のバージョンが再解決されて変わりうる（`pod install` にネットワークが要る）
- `android/app/debug.keystore` はテンプレートから再生成される。SHA1 は `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25` で、React Native テンプレート標準の debug 鍵として知られる値と一致した（2026-11-04）。再生成されても署名は変わらず、debug 署名で入れてある端末に `adb install -r` で上書きできる。リリース署名（EAS・Play）は `android/` の外にある
- `android/gradle.properties` も再生成される。Gradle の並列数の制限は `~/.gradle/gradle.properties` にあるため、失われない（グローバルの CLAUDE.md）

実行前の確認：

1. 作り直しが本当に必要か。plugin や `app.json` の変更を反映したいだけなら、`--no-clean` を付ける（付けないと、既定の clean でキャッシュが消える）
2. `android/`・`ios/` に、手で入れた変更や置いたファイルが無いか。疑わしいときは、先に `android/`・`ios/` を別の場所へコピーしておき、実行後に差分を取る
3. ほかのビルド（`./gradlew`・`xcodebuild`）が動いていないか
4. 実行後はフルリビルドになる。時間と発熱を見込む
