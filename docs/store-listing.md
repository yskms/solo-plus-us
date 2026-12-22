# Google Play ストア掲載文（コピペ用）

Play Consoleへ貼る順（英語、スペイン語、ドイツ語、ヒンディー語、フランス語、ロシア語、日本語）に並べてある。各ブロックの中身だけを、そのまま貼る。見出しの括弧内は字数と上限（2026-12-22時点。直したら数え直す。Playの数え方は、Consoleの文字数カウンターで最終確認する）。

**直近の送信は、Android 1.0.9（versionCode 15）。2026-12-22 16:24 に送信（送信 ID 17）し、16:33 に「公開」になった**（ユーザーの報告と、Console の送信の詳細）。es・fr・de の掲載の追加と、末尾の1文の削除を Console に入れたことは、ユーザーが確認した。公開ページとの照合（2026-12-22、公開の直後）で、ru-RU の 03-insights の差し替えだけが入っていなかった（下の「公開後の確認」）。**その差し替えは、送信 ID 18（2026-12-22 22:48 に送信、23:11 に公開。変更は「ru-RU の携帯電話版のスクリーンショット」の1件）で出し、公開ページで反映を確認した。**アプリの画面をスペイン語・フランス語・ドイツ語に対応した版で、es・fr・de の掲載の追加、en・ja・ru・hi の詳しい説明の末尾の1文（対応言語）の削除、ru-RU の 03-insights の差し替えを、同じ送信で出す計画だった（2026-12-22）。その前の 1.0.8（versionCode 14）は、2026-12-18 23:28 に送信（送信 ID 16、6件の変更）し、2026-12-19 02:15 に「公開」になった（ユーザーの報告と、Console の送信の詳細。ru・hi の掲載の追加、en・ja の末尾の1文の変更、除外していた14か国の追加を、同じ送信で出した）。下の en・hi・ru・ja の文面は、1.0.8 の公開中の文面から、末尾の対応言語の1文だけを除いてある（2026-12-22 に、ユーザーが全言語で削除すると決めた）。公開ページの本文との照合（「公開後の確認」の手順）は、1.0.9 の公開後にした。審査で指摘が出たときは、「書くときに守ったこと」のとおり、まず旧文面へ戻す。

| 貼る場所 | 1.0.9 の送信で入れるもの（es・fr・de の掲載と末尾の1文の削除は、入れたとユーザーが確認。ほかは未確認） |
|---|---|
| 1. リリースノート | 新規（9タグ。1.0.8 の4言語分は、下の「過去のリリースノート」へ移した） |
| 2. en-US | 詳しい説明の末尾の1文（対応言語）を削除。名前・簡単な説明は公開中のまま（貼り直し不要） |
| 3. es（es-419・es-ES・es-US） | **新規**（「翻訳を管理」で言語を追加）。名前・簡単な説明・詳しい説明・フィーチャーグラフィック・スクリーンショット。es・fr・de の画面を入れたアプリ（1.0.9）と同じ送信で出し、Console へ入れた（2026-12-22、ユーザーの報告）。画像は作成済み（2026-12-22） |
| 4. de-DE | 同上 |
| 5. hi-IN | 詳しい説明の末尾の1文（対応言語）を削除。ほかは公開中のまま |
| 6. fr-FR | 3 と同じ（新規） |
| 7. ru-RU | 詳しい説明の末尾の1文（対応言語）を削除。03-insights のスクリーンショットを差し替え（1.0.9 の公開時は入っていなかった。送信 ID 18 で差し替え、2026-12-22 23:11 に公開）。ほかは公開中のまま |
| 8. ja-JP | 詳しい説明の末尾の1文（対応言語）を削除。ほかは公開中のまま |

言語を足しても、末尾の対応言語の1文は書かない。1.0.8 で出した除外14か国の追加は、「配信国の方針」にある。

- 簡単な説明に、価格・宣伝を示す語（「no ads」「無料」など）を入れない（Console の警告になる）
- 性的な語の置き方、書かないこと、医療効果を主張しないこと: 下の「書くときに守ったこと」
- **Play の文面は、App Store 版（[app-store-listing.md](app-store-listing.md)）から独立している**（2026-10-31 に決定）。どちらを直しても、もう一方には反映しない
- ru・hi の訳の判断、逆翻訳、画像の作り方: [store-listing-i18n.md](store-listing-i18n.md)
- 申告の記録、配信国、ウェブサイト、過去のリリースノート・過去の文面: このファイルの下の「履歴・設定の記録」

## 1. リリースノート（1.0.9、versionCode 15）

リリースの作成画面の「リリースノート」欄。言語タグ付きの形のまま1回に貼る（9タグ。**es は、掲載を入れる es-419・es-ES・es-US の3つに、同じ文を入れる**）。タグの中の字数（各言語の上限は500）: en 161字・es 182字・de 222字・hi 157字・fr 225字・ru 172字・ja 70字。リリース名は `15 (1.0.9)`。
全言語、1行（言語の追加）だけ。ru・es・fr・de の平均間隔の小数点が「,」になった変更（`common.decimalSeparator`）は、細かい変更なので書かない（2026-12-22、ユーザーの判断）。es・fr・de の文は機械翻訳で、母語話者の確認をしていない。

```text
<en-US>
- Added Spanish, French and German. If your device is set to one of them, the app now shows in that language. You can also pick a language in Settings > Language
</en-US>
<es-419>
- Ahora la app está disponible en español, francés y alemán. Si tu dispositivo usa uno de estos idiomas, la app se mostrará en él. También puedes elegir el idioma en Ajustes › Idioma
</es-419>
<es-ES>
- Ahora la app está disponible en español, francés y alemán. Si tu dispositivo usa uno de estos idiomas, la app se mostrará en él. También puedes elegir el idioma en Ajustes › Idioma
</es-ES>
<es-US>
- Ahora la app está disponible en español, francés y alemán. Si tu dispositivo usa uno de estos idiomas, la app se mostrará en él. También puedes elegir el idioma en Ajustes › Idioma
</es-US>
<de-DE>
- Die App ist jetzt auf Spanisch, Französisch und Deutsch verfügbar. Ist dein Gerät auf eine dieser Sprachen eingestellt, erscheint die App in dieser Sprache. Du kannst die Sprache auch unter Einstellungen › Sprache wählen
</de-DE>
<hi-IN>
- स्पेनिश, फ़्रेंच और जर्मन भाषा जोड़ी गई हैं। अगर आपके डिवाइस की भाषा इनमें से कोई है, तो ऐप उसी भाषा में दिखेगा। सेटिंग्स › भाषा से भी भाषा चुनी जा सकती है
</hi-IN>
<fr-FR>
- L’app est désormais disponible en espagnol, en français et en allemand. Si votre appareil est réglé sur l’une de ces langues, l’app s’affichera dans cette langue. Vous pouvez aussi choisir la langue dans Paramètres › Langue
</fr-FR>
<ru-RU>
- Добавлены испанский, французский и немецкий языки. Если на устройстве выбран один из них, приложение будет на нём. Язык также можно выбрать в разделе «Настройки» › «Язык»
</ru-RU>
<ja-JP>
・スペイン語、フランス語、ドイツ語に対応しました。端末の言語がいずれかのときは、その言語で表示されます。設定の「言語」から選ぶこともできます
</ja-JP>
```

## 2. デフォルト言語（英語 en-US）

「ユーザーを増やす」→「ストアでの表示」→「ストアの掲載情報」（デフォルト言語の欄）。

### アプリ名（22/30）変更なし

```text
Solo + Us: Sex Tracker
```

### 簡単な説明（76/80）変更なし

```text
Private sex and self-pleasure log. Optional Health Connect sync, no account.
```

### 詳しい説明（2575/4000）末尾の1文（対応言語）を削除

```text
Solo + Us is a private log for sex and masturbation (self-pleasure), whether you are on your own or with a partner.

Just as you might track your steps or sleep, you can track your sex life too. Over time, you can see changes in frequency that you might not have noticed otherwise.

Your records are stored on your device in an encrypted database. There is no account to create, no server to sync with, and no advertising.

RECORD IN SECONDS
Open the app and tap once for Solo or Partnered. If you tap by mistake, you can undo it immediately. Recorded the wrong day or time? You can change it afterwards.

TRACK ONLY WHAT YOU WANT
Details are always optional and never asked for while recording. Turn on just the ones you care about (protection, orgasm, duration, mood before and after, and a free-text note) and add them later, on the days you want to. You can also set a default value so a detail is filled in for you.

SEE YOUR PATTERNS
Today shows this month at a glance, with a solo and partnered breakdown and your most recent entries. Calendar gives you a month view and the entries for any day. Summary shows your totals, the solo/partnered split, and your average interval between entries.

HEALTH CONNECT SYNC (OPTIONAL)
Save your log to Health Connect as sexual activity entries, alongside your other health data. Sync is off by default. Turn on Sync to Health Connect in Settings to use it.

Once it is on, new, edited and deleted records are reflected in Health Connect automatically. Only the date, time and whether protection was used are saved. Solo and partnered records are not distinguished. You can also choose to send the records you made before turning it on.

Other apps can read these entries if you allow them to in Health Connect. Solo + Us never reads anything back from Health Connect. Turning sync off, or uninstalling Solo + Us, does not delete entries already in Health Connect. You can delete them there.

BUILT FOR PRIVACY
- Encrypted local database
- App Lock with your device's fingerprint, face or passcode
- Hide the app's preview in Recent Apps
- Optional screenshot blocking
- No account, no ads, no tracking

YOUR DATA IS YOURS
Export a full JSON backup at any time, or a CSV for your own analysis. Import a backup to restore your records, either adding only new entries or replacing everything. Your data stays portable and under your control. Your records do not carry over to a new phone automatically, because the encryption key never leaves your device. Before you switch phones, export a JSON backup and import it on the new one.
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500.png`（変更なし。「Track sex and self-pleasure / Optional Health Connect sync」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/en/` の4枚（01-today、02-calendar、03-insights、04-settings の順。変更なし）
- アプリのアイコン（512×512）: `assets/images/play-store-icon-512.png`（全言語共通。変更なし）

## 3. サブ言語（スペイン語 es-419・es-ES・es-US）新規

「ストアの掲載情報」の「翻訳を管理」で、es-419 を追加して貼る。es-ES・es-US も、Console の候補にあれば、同じ文面を入れる（候補は Console で確認する。Console の統計では、スペイン語の閲覧が es-US から来ていた）。**2026-12-22 に Console へ入れた（ユーザーの報告）。es・fr・de の画面を入れたアプリ（1.0.9）と同じ送信。** 訳の判断・母語話者の確認ができていないこと: [store-listing-i18n.md](store-listing-i18n.md)。

### アプリ名（26/30）

```text
Solo + Us: Registro sexual
```

### 簡単な説明（75/80）

```text
Registro privado de sexo y autoplacer. Health Connect opcional, sin cuenta.
```

### 詳しい説明（2987/4000）

```text
Solo + Us es un registro privado de sexo y masturbación (autoplacer), tanto si estás a solas como en pareja.

Del mismo modo que llevas el control de tus pasos o de tu sueño, también puedes llevar el de tu vida sexual. Con el tiempo, verás cambios en la frecuencia que, de otro modo, quizá no habrías notado.

Tus registros se guardan en tu dispositivo, en una base de datos cifrada. No hay que crear una cuenta, no hay ningún servidor con el que sincronizar y no hay publicidad.

REGISTRA EN SEGUNDOS
Abre la app y toca una vez «A solas» o «En pareja». Si lo tocas sin querer, puedes deshacerlo al instante. ¿Registraste el día o la hora equivocados? Puedes cambiarlos después.

REGISTRA SOLO LO QUE QUIERAS
Los detalles son siempre opcionales y nunca se piden al registrar. Activa solo los que te interesen (protección, orgasmo, duración, estado de ánimo antes y después, y una nota de texto libre) y añádelos más tarde, los días que quieras. También puedes definir un valor predeterminado para que un detalle se rellene solo.

DESCUBRE TUS PATRONES
«Hoy» muestra el mes de un vistazo, con el desglose entre «A solas» y «En pareja» y tus registros más recientes. «Calendario» ofrece una vista mensual y los registros de cualquier día. «Resumen» muestra tus totales, la proporción entre «A solas» y «En pareja» y tu intervalo medio entre registros.

SINCRONIZACIÓN CON HEALTH CONNECT (OPCIONAL)
Guarda tu registro en Health Connect como entradas de actividad sexual, junto con tus demás datos de salud. La sincronización está desactivada de forma predeterminada. Para usarla, activa «Sincronizar con Health Connect» en «Ajustes».

Una vez activada, los registros nuevos, editados y eliminados se reflejan automáticamente en Health Connect. Solo se guardan la fecha, la hora y si se usó protección. No se distingue entre los registros «A solas» y «En pareja». También puedes elegir enviar los registros que hiciste antes de activarla.

Otras apps pueden leer estas entradas si les das permiso en Health Connect. Solo + Us nunca lee nada de Health Connect. Desactivar la sincronización o desinstalar Solo + Us no elimina las entradas que ya están en Health Connect. Puedes eliminarlas allí.

PENSADA PARA LA PRIVACIDAD
- Base de datos local cifrada
- Bloqueo de la app con la huella, el rostro o el código de tu dispositivo
- Oculta la vista previa de la app en las aplicaciones recientes
- Bloqueo de capturas de pantalla opcional
- Sin cuenta, sin anuncios, sin rastreo

TUS DATOS SON TUYOS
Exporta una copia de seguridad completa en JSON en cualquier momento, o un CSV para tu propio análisis. Importa una copia de seguridad para restaurar tus registros, añadiendo solo las entradas nuevas o reemplazándolo todo. Tus datos siguen siendo portables y bajo tu control. Tus registros no se transfieren automáticamente a un teléfono nuevo, porque la clave de cifrado nunca sale de tu dispositivo. Antes de cambiar de teléfono, exporta una copia de seguridad en JSON e impórtala en el nuevo.
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500-es.png`（作成済み、2026-12-22。文面: 「Registro de sexo y autoplacer / Health Connect opcional」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/es/` の4枚（作成済み、2026-12-22。順は en と同じ。撮り方と注意: [store-listing-i18n.md](store-listing-i18n.md)「スクリーンショットの作り方」）

## 4. サブ言語（ドイツ語 de-DE）新規

「ストアの掲載情報」の「翻訳を管理」で de-DE を追加してから貼る。**2026-12-22 に Console へ入れた（ユーザーの報告）。es・fr・de の画面を入れたアプリ（1.0.9）と同じ送信。** 訳の判断・母語話者の確認ができていないこと: [store-listing-i18n.md](store-listing-i18n.md)。

### アプリ名（22/30）

```text
Solo + Us: Sex-Tracker
```

### 簡単な説明（75/80）

```text
Privates Protokoll für Sex und Selbstbefriedigung. Health Connect optional.
```

### 詳しい説明（3178/4000）

```text
Solo + Us ist ein privates Protokoll für Sex und Masturbation (Selbstbefriedigung), ob solo oder zu zweit.

So wie du deine Schritte oder deinen Schlaf festhältst, kannst du auch dein Sexleben festhalten. Mit der Zeit erkennst du Veränderungen in der Häufigkeit, die dir sonst vielleicht nicht aufgefallen wären.

Deine Einträge werden in einer verschlüsselten Datenbank auf deinem Gerät gespeichert. Du musst kein Konto anlegen, es gibt keinen Server zum Synchronisieren und keine Werbung.

IN SEKUNDEN ERFASST
Öffne die App und tippe einmal auf „Solo“ oder „Zu zweit“. Wenn du aus Versehen getippt hast, kannst du es sofort rückgängig machen. Falschen Tag oder falsche Uhrzeit erfasst? Du kannst beides nachträglich ändern.

NUR ERFASSEN, WAS DU WILLST
Details sind immer optional und werden beim Erfassen nie abgefragt. Aktiviere nur die, die dir wichtig sind (Schutz, Orgasmus, Dauer, Stimmung davor und danach sowie eine freie Notiz) und ergänze sie später, an den Tagen, an denen du möchtest. Du kannst auch einen Standardwert festlegen, damit ein Detail automatisch ausgefüllt wird.

DEINE MUSTER ERKENNEN
„Heute“ zeigt den Monat auf einen Blick, mit der Aufteilung in „Solo“ und „Zu zweit“ und deinen letzten Einträgen. „Kalender“ bietet eine Monatsansicht und die Einträge jedes Tages. „Übersicht“ zeigt deine Summen, die Aufteilung in „Solo“ und „Zu zweit“ und den durchschnittlichen Abstand zwischen den Einträgen.

SYNCHRONISIERUNG MIT HEALTH CONNECT (OPTIONAL)
Speichere dein Protokoll als Einträge zu sexueller Aktivität in Health Connect, neben deinen anderen Gesundheitsdaten. Die Synchronisierung ist standardmäßig ausgeschaltet. Um sie zu nutzen, aktiviere in den „Einstellungen“ die Option „Mit Health Connect synchronisieren“.

Sobald sie aktiviert ist, werden neue, bearbeitete und gelöschte Einträge automatisch in Health Connect übernommen. Gespeichert werden nur Datum, Uhrzeit und die Angabe, ob Schutz verwendet wurde. „Solo“ und „Zu zweit“ werden nicht unterschieden. Du kannst auch die Einträge senden, die du vor dem Aktivieren gemacht hast.

Andere Apps können diese Einträge lesen, wenn du es ihnen in Health Connect erlaubst. Solo + Us liest nie etwas aus Health Connect zurück. Wenn du die Synchronisierung ausschaltest oder Solo + Us deinstallierst, werden Einträge, die bereits in Health Connect sind, nicht gelöscht. Du kannst sie dort löschen.

FÜR DEN DATENSCHUTZ GEBAUT
- Verschlüsselte lokale Datenbank
- App-Sperre mit Fingerabdruck, Gesicht oder Gerätecode
- Vorschau der App in den zuletzt verwendeten Apps ausblenden
- Optionale Screenshot-Sperre
- Kein Konto, keine Werbung, kein Tracking

DEINE DATEN GEHÖREN DIR
Exportiere jederzeit eine vollständige JSON-Sicherung oder eine CSV-Datei für deine eigene Auswertung. Importiere eine Sicherung, um deine Einträge wiederherzustellen, entweder nur mit den neuen Einträgen oder durch Ersetzen von allem. Deine Daten bleiben übertragbar und unter deiner Kontrolle. Deine Einträge werden nicht automatisch auf ein neues Handy übertragen, weil der Verschlüsselungsschlüssel dein Gerät nie verlässt. Exportiere vor dem Handywechsel eine JSON-Sicherung und importiere sie auf dem neuen Gerät.
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500-de.png`（作成済み、2026-12-22。文面: 「Sex und Selbstbefriedigung erfassen / Optionale Health-Connect-Synchronisierung」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/de/` の4枚（作成済み、2026-12-22。順は en と同じ。撮り方と注意: [store-listing-i18n.md](store-listing-i18n.md)「スクリーンショットの作り方」）

## 5. サブ言語（ヒンディー語 hi-IN）新規

「翻訳を管理」で hi-IN を追加してから貼る。

### アプリ名（23/30）

```text
Solo + Us: सेक्स ट्रैकर
```

### 簡単な説明（78/80）

```text
सेक्स और हस्तमैथुन का निजी रिकॉर्ड। वैकल्पिक Health Connect सिंक, बिना अकाउंट।
```

### 詳しい説明（2780/4000）末尾の1文（対応言語）を削除

```text
Solo + Us सेक्स और हस्तमैथुन का निजी रिकॉर्ड रखने वाला ऐप है, चाहे आप अकेले हों या अपने पार्टनर के साथ।

जैसे आप अपने कदम या नींद ट्रैक करते हैं, वैसे ही अपनी सेक्स लाइफ़ भी ट्रैक कर सकते हैं। समय के साथ आप देख पाएँगे कि आपकी गतिविधि की आवृत्ति में क्या बदलाव आए हैं, जो शायद आपने पहले नोटिस नहीं किए होंगे।

आपके रिकॉर्ड आपके डिवाइस पर एन्क्रिप्टेड डेटाबेस में सेव रहते हैं। अकाउंट बनाने की ज़रूरत नहीं है, सिंक करने के लिए कोई सर्वर नहीं है और कोई विज्ञापन नहीं हैं।

कुछ ही सेकंड में रिकॉर्ड करें
ऐप खोलें और “अकेले” या “पार्टनर के साथ” पर एक बार टैप करें। गलती से टैप हो जाए तो उसे तुरंत वापस ले सकते हैं। गलत दिन या समय दर्ज हो गया? उसे बाद में बदला जा सकता है।

सिर्फ़ वही दर्ज करें जो आप चाहें
ब्योरे हमेशा वैकल्पिक होते हैं और रिकॉर्ड करते समय कभी नहीं पूछे जाते। सिर्फ़ वही ब्योरे चालू करें जो आपके काम के हों (प्रोटेक्शन, ऑर्गेज़्म, अवधि, पहले और बाद का मूड, और एक फ़्री-टेक्स्ट नोट) और जब चाहें, बाद में जोड़ें। चाहें तो डिफ़ॉल्ट वैल्यू भी सेट कर सकते हैं, ताकि कोई ब्योरा अपने-आप भर जाए।

अपने पैटर्न देखें
“आज” में इस महीने की झलक मिलती है, जिसमें “अकेले” और “पार्टनर के साथ” का बँटवारा और हाल की एंट्री दिखती हैं। “कैलेंडर” में पूरे महीने का व्यू और किसी भी दिन की एंट्री दिखती हैं। “सारांश” में कुल गिनती, “अकेले” और “पार्टनर के साथ” का अनुपात और दो एंट्री के बीच का औसत अंतराल दिखता है।

Health Connect सिंक (वैकल्पिक)
अपने लॉग को Health Connect में यौन गतिविधि की एंट्री के रूप में, अपने बाकी स्वास्थ्य डेटा के साथ सेव करें। सिंक डिफ़ॉल्ट रूप से बंद रहता है। इसे इस्तेमाल करने के लिए सेटिंग्स में “Health Connect से सिंक करें” चालू करें।

चालू करने के बाद नए, बदले गए और हटाए गए रिकॉर्ड अपने-आप Health Connect में दिखने लगते हैं। सिर्फ़ तारीख, समय और यह जानकारी सेव होती है कि प्रोटेक्शन इस्तेमाल हुआ या नहीं। “अकेले” और “पार्टनर के साथ” रिकॉर्ड में फ़र्क नहीं किया जाता। चाहें तो सिंक चालू करने से पहले बनाए गए रिकॉर्ड भी भेज सकते हैं।

अगर आप Health Connect में अनुमति दें, तो दूसरे ऐप ये एंट्री पढ़ सकते हैं। Solo + Us Health Connect से कभी कुछ वापस नहीं पढ़ता। सिंक बंद करने या Solo + Us को अनइंस्टॉल करने पर भी Health Connect में पहले से सेव एंट्री डिलीट नहीं होतीं। उन्हें आप वहीं से डिलीट कर सकते हैं।

प्राइवेसी के लिए बनाया गया
- एन्क्रिप्टेड लोकल डेटाबेस
- आपके डिवाइस के फ़िंगरप्रिंट, फ़ेस या पासकोड से ऐप लॉक
- रीसेंट ऐप्स में ऐप का प्रीव्यू छिपाने की सुविधा
- वैकल्पिक स्क्रीनशॉट ब्लॉकिंग
- कोई अकाउंट, विज्ञापन या ट्रैकिंग नहीं

आपका डेटा आपका है
किसी भी समय पूरा JSON बैकअप या विश्लेषण के लिए CSV एक्सपोर्ट करें। बैकअप इम्पोर्ट करके अपने रिकॉर्ड वापस ला सकते हैं: सिर्फ़ नई एंट्री जोड़ें या सब कुछ बदल दें। आपका डेटा हमेशा पोर्टेबल रहता है और आपके नियंत्रण में रहता है। आपके रिकॉर्ड नए फ़ोन में अपने-आप नहीं जाते, क्योंकि एन्क्रिप्शन की कुंजी आपके डिवाइस से बाहर नहीं जाती। फ़ोन बदलने से पहले JSON बैकअप एक्सपोर्ट करें और नए फ़ोन में इम्पोर्ट करें।
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500-hi.png`（「सेक्स और हस्तमैथुन का रिकॉर्ड / वैकल्पिक Health Connect सिंक」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/hi/` の4枚（順は en と同じ。1.0.8 の画面で撮影、2026-12-18）

## 6. サブ言語（フランス語 fr-FR）新規

「ストアの掲載情報」の「翻訳を管理」で fr-FR を追加してから貼る。**2026-12-22 に Console へ入れた（ユーザーの報告）。es・fr・de の画面を入れたアプリ（1.0.9）と同じ送信。** 訳の判断・母語話者の確認ができていないこと: [store-listing-i18n.md](store-listing-i18n.md)。

### アプリ名（26/30）

```text
Solo + Us : Journal sexuel
```

### 簡単な説明（80/80）

```text
Journal privé du sexe et du plaisir solo. Health Connect en option, sans compte.
```

### 詳しい説明（3248/4000）

```text
Solo + Us est un journal privé du sexe et de la masturbation (plaisir solo), que vous soyez en solo ou à deux.

Comme vous suivez vos pas ou votre sommeil, vous pouvez aussi suivre votre vie sexuelle. Avec le temps, vous verrez des changements de fréquence que vous n’auriez peut-être pas remarqués autrement.

Vos enregistrements sont stockés sur votre appareil, dans une base de données chiffrée. Aucun compte à créer, aucun serveur avec lequel synchroniser, aucune publicité.

ENREGISTREZ EN QUELQUES SECONDES
Ouvrez l’app et touchez une fois « Solo » ou « À deux ». Si vous touchez par erreur, vous pouvez annuler aussitôt. Vous vous êtes trompé de jour ou d’heure ? Vous pourrez les modifier ensuite.

NE SUIVEZ QUE CE QUE VOUS VOULEZ
Les détails sont toujours facultatifs et ne sont jamais demandés au moment d’enregistrer. Activez seulement ceux qui vous intéressent (protection, orgasme, durée, humeur avant et après, et une note libre) et ajoutez-les plus tard, les jours où vous le souhaitez. Vous pouvez aussi définir une valeur par défaut pour qu’un détail se remplisse tout seul.

DÉCOUVREZ VOS TENDANCES
« Aujourd’hui » affiche le mois d’un coup d’œil, avec la répartition entre « Solo » et « À deux » et vos derniers enregistrements. « Calendrier » offre une vue mensuelle et les enregistrements de n’importe quel jour. « Résumé » présente vos totaux, la répartition entre « Solo » et « À deux » et votre intervalle moyen entre deux enregistrements.

SYNCHRONISATION AVEC HEALTH CONNECT (FACULTATIVE)
Enregistrez votre journal dans Health Connect sous forme d’entrées d’activité sexuelle, avec vos autres données de santé. La synchronisation est désactivée par défaut. Pour l’utiliser, activez « Synchroniser avec Health Connect » dans « Paramètres ».

Une fois activée, les enregistrements nouveaux, modifiés et supprimés sont répercutés automatiquement dans Health Connect. Seuls la date, l’heure et l’utilisation ou non d’une protection sont enregistrées. Les enregistrements « Solo » et « À deux » ne sont pas distingués. Vous pouvez aussi choisir d’envoyer les enregistrements faits avant l’activation.

D’autres apps peuvent lire ces entrées si vous les y autorisez dans Health Connect. Solo + Us ne lit jamais rien depuis Health Connect. Désactiver la synchronisation ou désinstaller Solo + Us ne supprime pas les entrées déjà présentes dans Health Connect. Vous pouvez les y supprimer.

CONÇUE POUR LA CONFIDENTIALITÉ
- Base de données locale chiffrée
- Verrouillage de l’app par empreinte digitale, visage ou code de votre appareil
- Masquage de l’aperçu de l’app dans les applications récentes
- Blocage des captures d’écran (facultatif)
- Aucun compte, aucune publicité, aucun suivi

VOS DONNÉES VOUS APPARTIENNENT
Exportez à tout moment une sauvegarde complète au format JSON, ou un CSV pour votre propre analyse. Importez une sauvegarde pour restaurer vos enregistrements, en ajoutant seulement les nouveaux ou en remplaçant tout. Vos données restent portables et sous votre contrôle. Vos enregistrements ne sont pas transférés automatiquement vers un nouveau téléphone, car la clé de chiffrement ne quitte jamais votre appareil. Avant de changer de téléphone, exportez une sauvegarde JSON et importez-la sur le nouveau.
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500-fr.png`（作成済み、2026-12-22。文面: 「Journal du sexe et du plaisir solo / Health Connect en option」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/fr/` の4枚（作成済み、2026-12-22。順は en と同じ。撮り方と注意: [store-listing-i18n.md](store-listing-i18n.md)「スクリーンショットの作り方」）

## 7. サブ言語（ロシア語 ru-RU）新規

「ストアの掲載情報」の「翻訳を管理」で ru-RU を追加してから貼る。訳の判断・逆翻訳・母語話者の確認ができていないこと: [store-listing-i18n.md](store-listing-i18n.md)。

### アプリ名（23/30）

```text
Solo + Us: Трекер секса
```

### 簡単な説明（71/80）

```text
Приватный журнал секса и самоудовлетворения. Health Connect по желанию.
```

### 詳しい説明（2863/4000）末尾の1文（対応言語）を削除

```text
Solo + Us: приватный журнал секса и мастурбации (самоудовлетворения), в одиночку или с партнёром.

Так же, как вы отслеживаете шаги или сон, можно отслеживать и свою сексуальную жизнь. Со временем вы увидите изменения в частоте, которые иначе могли бы остаться незамеченными.

Ваши записи хранятся на вашем устройстве в зашифрованной базе данных. Не нужно создавать аккаунт, нет сервера для синхронизации и нет рекламы.

ЗАПИСЬ ЗА СЕКУНДЫ
Откройте приложение и один раз нажмите «Соло» или «С партнёром». Если нажали по ошибке, это можно сразу отменить. Записали не тот день или время? Позже их можно изменить.

ОТМЕЧАЙТЕ ТОЛЬКО НУЖНОЕ
Подробности всегда необязательны, и при записи о них не спрашивают. Включите только те, которые важны для вас (защита, оргазм, продолжительность, настроение до и после, текстовая заметка), и добавляйте их позже, в те дни, когда захотите. Можно также задать значение по умолчанию, чтобы подробность заполнялась автоматически.

ЗАМЕЧАЙТЕ ЗАКОНОМЕРНОСТИ
«Сегодня» показывает текущий месяц: разбивку на «Соло» и «С партнёром» и последние записи. «Календарь» показывает месяц целиком и записи за любой день. «Сводка» показывает общее число записей, соотношение «Соло» и «С партнёром» и средний интервал между записями.

СИНХРОНИЗАЦИЯ С HEALTH CONNECT (НЕОБЯЗАТЕЛЬНО)
Сохраняйте журнал в Health Connect в виде записей о сексуальной активности, рядом с другими данными о здоровье. По умолчанию синхронизация выключена. Чтобы использовать её, включите «Синхронизация с Health Connect» в разделе «Настройки».

После включения новые, изменённые и удалённые записи автоматически отражаются в Health Connect. Сохраняются только дата, время и отметка о том, использовалась ли защита. Записи «Соло» и «С партнёром» не различаются. Можно также отправить записи, сделанные до включения синхронизации.

Другие приложения могут читать эти записи, если вы разрешите им это в Health Connect. Solo + Us никогда ничего не читает из Health Connect. Выключение синхронизации или удаление Solo + Us не удаляет записи, уже сохранённые в Health Connect. Их можно удалить там.

СОЗДАНО ДЛЯ ПРИВАТНОСТИ
- Зашифрованная локальная база данных
- Блокировка приложения отпечатком пальца, лицом или кодом устройства
- Скрытие превью приложения в списке недавних приложений
- Блокировка скриншотов (по желанию)
- Без аккаунта, рекламы и отслеживания

ВАШИ ДАННЫЕ ПРИНАДЛЕЖАТ ВАМ
В любой момент можно экспортировать полную резервную копию в формате JSON или файл CSV для собственного анализа. Резервную копию можно импортировать, чтобы восстановить записи: добавить только новые или заменить всё. Ваши данные остаются переносимыми и под вашим контролем. Записи не переносятся на новый телефон автоматически, потому что ключ шифрования никогда не покидает устройство. Перед сменой телефона экспортируйте резервную копию в JSON и импортируйте её на новом устройстве.
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500-ru.png`（「Учёт секса и самоудовлетворения / Health Connect по желанию」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/ru/` の4枚（順は en と同じ。1.0.8 の画面で撮影、2026-12-18）

## 8. サブ言語（日本語 ja-JP）

同じ「ストアの掲載情報」で、日本語（ja-JP）の掲載情報へ切り替えて貼る。

### アプリ名（22/30）変更なし

```text
Solo + Us: 性行為・自慰行為の記録
```

### 簡単な説明（36/80）変更なし

```text
性行為・自慰行為の記録アプリ。ヘルスコネクト対応、アカウント登録は不要。
```

### 詳しい説明（1260/4000）末尾の1文（対応言語）を削除

```text
Solo + Us は、性行為（セックス）とオナニー（自慰行為）を記録するトラッカーアプリです。パートナーとの時間も、ひとりの時間も、自分だけのライフログとして残せます。

歩数や睡眠を記録するように、性生活も記録してみませんか？なんとなく感じていた変化も、記録を続けることで数字として見えてきます。

記録は端末内の暗号化されたデータベースに保存されます。アカウント登録は不要で、サーバーとの同期もなく、広告もありません。

数秒で記録できる
アプリを開いて、「ソロ」か「パートナーと」を選ぶだけ。間違えて押しても、その場で取り消せます。日時を間違えたときは、あとから変更できます。

記録する項目は自分で選ぶ
詳細項目の入力は常に任意で、記録のときに尋ねられることはありません。避妊、オーガズム、所要時間、前後の気分、自由記入のメモなどから、気になるものだけをオンにして、記録したい日にだけ書き足せます。既定値を設定して、自動で入力させることもできます。

記録を振り返る
「今日」では今月の件数と、ソロ / パートナーとの内訳、直近の記録をひと目で確認できます。「カレンダー」では月表示と、その日の記録の一覧が見られます。「サマリー」では合計、内訳、記録と記録の平均間隔が分かります。

ヘルスコネクト（Health Connect）と同期（任意）
性行為の記録を、ほかの健康データと一緒にヘルスコネクトに保存できます。初期設定ではオフで、設定の「Health Connect と同期」から有効にできます。

有効にすると、記録の追加・編集・削除がヘルスコネクトにも自動で反映されます。保存されるのは日時と避妊具等の使用有無だけで、ソロとパートナーの区別は保存されません。有効にする前の記録も、送るかどうかを選べます。

ヘルスコネクトでこのデータの読み取りを許可した他のアプリは、これらの記録を読み取れます。Solo + Us がヘルスコネクトから情報を読み取ることはありません。同期をオフにしたり、アンインストールしたりしても、ヘルスコネクトに保存済みの記録は残ります。削除する場合は、ヘルスコネクト側で操作してください。

プライバシーのための設計
・暗号化されたローカルデータベース
・端末の指紋 / 顔 / パスコードによるアプリロック
・アプリ履歴でのプレビューを隠す機能
・スクリーンショットのブロック（任意）
・アカウント登録なし、広告なし、トラッキングなし

データはあなたのもの
いつでも JSON で完全なバックアップを書き出せます。分析用に CSV で書き出すこともできます。バックアップからの復元にも対応しており、新しい記録だけを追加するか、すべて置き換えるかを選べます。データはいつでも持ち出せ、あなたの手元で管理できます。暗号化の鍵は端末の外に出ないため、機種変更をしても記録は自動では引き継がれません。変更の前に JSON のバックアップを書き出し、新しい端末で読み込んでください。
```

### グラフィック

- フィーチャーグラフィック（1024×500）: `assets/images/feature-graphic-1024x500-ja.png`（変更なし。「性行為・自慰行為を記録する / ヘルスコネクトとの同期にも対応」）
- スクリーンショット（携帯電話）: `assets/store-screenshots/ja/` の4枚（順は en と同じ。変更なし）

## 9. 全言語共通の欄（変更なし）

| 項目 | 内容 |
|---|---|
| ウェブサイト | `https://yskms.github.io/solo-plus-us/` |
| メールアドレス | `yskms.studio@gmail.com`（プライバシーポリシー §10 と揃える） |
| プライバシーポリシー | `https://yskms.github.io/solo-plus-us/privacy-policy.html` |
| カテゴリ | ライフスタイル |
| タグ | 追加しない（性的な内容を示すタグは付けない） |
| 外部マーケティング | オフ |

---

## 履歴・設定の記録

ここから下は、貼るものではなく、判断の控え。2026-12-19 に整理した。整理前の全文（変更案の下書き、Console の数字、検索順位の基準値、各回の検討）は `git show c9addc5:docs/store-listing.md`。Console の数字と検索順位の記録は、yskms-marketing の `docs/solo-plus-us-promotion.md` に移した。

### 書くときに守ったこと

- **性行為・自慰行為は名指しで書く（2026-10-31 に方針を変えた）。** ぼかした文面（「intimate life」「性の記録」）では何のアプリか伝わらず、公開から約3週間の実績も振るわなかった（獲得がほとんど無かった）。同種のアプリの実態の調査は、yskms-marketing の `docs/solo-plus-us-promotion.md`
  - 「sex」「性行為」「セックス」は、同種のアプリが名前と簡単な説明に使っている。「orgasm / オーガズム」は、機能名として詳しい説明に書く
  - **英語の「masturbation」と日本語の「オナニー」は、詳しい説明の冒頭の1文だけ**（2026-11-23 に入れ、指摘なしで、すぐ公開された）。説明の他の箇所には足さない（不必要なキーワードの繰り返しは、Play のガイドラインで避けるよう案内されている）。名前・簡単な説明・フィーチャーグラフィックには入れない
  - 日本語は、名前と簡単な説明を「性行為」「自慰行為」（硬い語）にする。詳しい説明の冒頭の1文だけ、括弧で「（セックス）」「オナニー（…）」と「トラッカー」を添える。**「セルフプレジャー」は足さない**（日本語でその語で検索する人はほぼいない、というユーザーの見立て）。英語は「sex」「self-pleasure」
  - **「射精 / ejaculation」は書かない**
  - ポリシー原文（Sexual Content and Profanity）は、掲載情報の「explicit text, or adult/sexual keywords」を禁じている。**前例があることは、警告が出ないことの保証ではない**
  - **指摘が出たら、再送信をくり返さず、まず旧文面へ戻す**（繰り返しの違反は、アカウントへの措置につながりうる）。語が特定できて、他の語は問題ないときだけ、その語を外した版で再送信する。1つずつ外して何度も送り直さない
- 変更は、1回に1つを基本にする（2026-10-31 に名前と説明を同時に変えたのは、公開から3週間でほとんど獲得が無く、1つずつでは効果を切り分けられないための例外）
- 詳しい説明の冒頭に、歩数・睡眠のたとえの段落（ライフログの文脈）がある（2026-11-23）。ja は「自分だけのライフログとして」と書く。**en は「lifelog」の語を足さない**（検索語として弱い）
- **医療上の診断・治療・改善効果を主張しない。** 本アプリは医療機器ではなく、記録に基づく医療上の判断や助言もしない
- **実装していないことを書かない。** サーバーとの同期・共有・通知・バックグラウンド動作は無い。「同期」と書けるのは、Health Connect への任意の書き込みだけ。詳しい説明の「no server to sync with」はサーバーのことで、矛盾しない
- **「Everything stays on your device」「端末の中だけに」は使わない。** Health Connect に書いた記録は、許可した他のアプリが読めるので、データセーフティの「ヘルス情報を共有」と食い違う（2026-11-10 に外した）
- **本文・翻訳・スクリーンショット・アイコン・フィーチャーグラフィックで、表現を揃える。** Play はテキストだけでなく画像もメタデータとして審査する。画像内の性的な語句も、本文と別に審査されうる
- **費用に触れない。** 将来 Export を有料化するなどの変更で食い違うため（当初の「追加の費用もかからない」は、将来の約束に読めるので 2026-10-01 に外した）
- **英語の簡単な説明に、価格・宣伝を示す語を入れない。** 2026-10-08 に、Console が「価格やプロモーションを示すキーワードを使用しないでください」と警告した（当時の末尾は「no account, no ads.」）。「no ads」を外した変更が公開された後（2026-10-18）、警告は消えた（保存しただけでは消えない）。ja の「アカウント登録も広告もなし」は警告されなかった。詳しい説明の「No account, no ads, no tracking」も、警告されていない
- **英語の詳しい説明は、タブ名を「Summary」と書いているが、アプリの英語の画面は「Insights」**（`locales/en.json` の `tabs.insights`）。直すかは未判断（公開中の文面なので、直すなら別の更新にする）

### Health Connect の段落とフィーチャーグラフィックで気をつけたこと（2026-11-10）

- **書く機能と送るデータは、健康アプリ申告・データセーフティ・プライバシーポリシー §4・rationale 画面と同じ範囲**（日時と避妊具等の使用有無だけ、書き込みのみ）。ソロとパートナーの区別が Health Connect に入らないのは仕様（`aboutWhatStaysLocal`）
- **「性行為（sexual activity）の記録」として入ることを明記し、ぼかさない**（「activity records」にぼかす案は採らなかった）。理由は、①名前・説明がすでに性行為と自慰行為を名指ししている ②他のアプリから見えるものなので、何として入るかを書くほうが開示として正確 ③健康アプリ申告の「性と生殖に関する健康」と範囲が揃う
- **書かないこと:** 特定のアプリ（周期管理アプリなど）との互換性（どのアプリが読むかを、このアプリは知らず、確認もしていない）。「避妊」（Health Connect の項目は「保護（protection）」で、避妊具以外の保護も含みうる。アプリ内の表記は「Protection（避妊具等の使用有無）」）。他社のアプリ名・製品名
- 段落の順は、利点 → 保存される範囲と注意点 → 他のアプリが読めることと残り方。置き場所は「SEE YOUR PATTERNS」の後、「BUILT FOR PRIVACY」の前。見出しと本文は、アプリ内の名前（「Sync to Health Connect」「Health Connect と同期」）に揃えた（設定で見つけられるようにするため）
- **日本語の掲載文の「Health Connect」は、カタカナの「ヘルスコネクト」**（2026-11-13、ユーザーの判断。公式の日本語名で、日本語の利用者はカタカナで検索しそう）。対象は、簡単な説明、詳しい説明の HC の段落、フィーチャーグラフィック。**アプリの画面・rationale 画面・プライバシーポリシーの日本語は、英語表記のまま。** 設定のスイッチの名前（「Health Connect と同期」）を、掲載文が引用しているのはこのため。アプリ側もカタカナに揃える計画は、2026-12-18 に取りやめた（[health-connect-release.md](health-connect-release.md)）。掲載文はカタカナ、アプリ内は英語表記のままで、同じ機能を指しており、不整合ではない
- **フィーチャーグラフィックのタグライン**（2026-11-10 に差し替え。2026-11-13 に ja をカタカナへ、日英とも文末の句読点を外した）: en「Track sex and self-pleasure / Optional Health Connect sync」、ja「性行為・自慰行為を記録する / ヘルスコネクトとの同期にも対応」。変更前は、en「Private. Offline. Yours.」、ja「記録は、端末の中だけに。」（Health Connect を有効にした利用者に当てはまらず、何のアプリかも伝わらなかった）。ロゴ・背景・「Solo + Us」はそのままで、タグライン部分だけ描き直した（背景の縦グラデーションで塗り、Helvetica Neue / ヒラギノ角ゴシックで描画）。画像: `assets/images/feature-graphic-1024x500(-ja).png`。ru・hi の作り方: [store-listing-i18n.md](store-listing-i18n.md)

### 公開後の確認（Play の商品ページの本文を取る）

- WebFetch では、タイトルだけの数十文字が返ることがある。`curl -sL -A '<ブラウザの User-Agent>' 'https://play.google.com/store/apps/details?id=com.yskms.soloplusus&hl=ja&gl=JP'` なら、約1.1MBの HTML が返り、本文が取れる。詳しい説明は JSON の文字列として入っていて、改行は `<br>` なので、`\n` に直し、`json.loads` と `html.unescape` を通してから、このファイルのコードブロックと突き合わせる。簡単な説明と「最終更新日」も、同じ HTML に入っている
- 2026-12-06 に、公開中の ja・en の詳しい説明が、このファイルのコードブロックと全文一致することを確認した（ja 1277文字、en 2611文字。当時の文面）
- **2026-12-22（1.0.9 の公開の直後）の照合:** 公開ページ9つ（hl=en-US・es-419・es・es-US・de・hi・fr・ru・ja）の名前（`<h1>`）・簡単な説明（`<meta itemprop="description">`）・詳しい説明（`data-g-id="description"`）・「What’s new」が、このファイルのコードブロック（2〜8 とリリースノート9タグ）と**全文一致した**（fr の名前の「:」の前の no-break space も一致）。スクリーンショットは、公開ページの画像（`=s0` で原寸）を `assets/store-screenshots/` と画素差で比べた。es・fr・de・hi の各4枚と、ru の 01・02・04 は同一（差 0.00）。**ru の 03-insights だけ、2026-12-18 の版（`fb445b1`、「1.6 дня」）のまま**で、2026-12-22 の撮り直し（`e4f5663`、「1,6 дня」）は入っていなかった。その後、送信 ID 18（22:48 送信、23:11 公開）で差し替え、公開ページの ru の4枚が、すべてローカルと同一（差 0.00）になったことを確認した。en・ja の画像は取得できたが、変更の対象ではないので比べていない
- 検索順位は、Play のウェブ検索（`play.google.com/store/search`、ログアウト・個人化なし）の先頭30〜50件で見る。端末での検索結果とは違いうる。基準値と記録は、yskms-marketing の `docs/solo-plus-us-promotion.md`

### 配信国の方針

**「できるだけ多くの国に出す。ただし、性的な内容を含むアプリの規制が厳しいとされる地域は外す」**（2026-09-24 決定）。次の14か国を除外して公開した。

サウジアラビア / アラブ首長国連邦 / カタール / クウェート / バーレーン / オマーン / イエメン / イラン / パキスタン / バングラデシュ / モルディブ / エジプト / スーダン / リビア

- 現実的に起きうるのは、**その国での配信停止**であって、開発者個人が法的責任を問われる事態ではない（国単位の措置で、アカウント全体には通常波及しない）
- 利用者側のリスクは国によって違う。婚姻外・同性間の行為が処罰対象の国では、端末にアプリが入っていること自体が不利に働きうる。App Lock や Recent Apps のプレビュー非表示は、こうした状況も想定した機能
- インドネシア・マレーシア・ナイジェリア・ウガンダは「判断が分かれる」候補だったが、除外していない
- **配信国は後から変更できる。** 問題が起きなければ広げ、指摘があれば狭める
- キューバ・イラン・ロシア・ベラルーシ等は、米国の輸出規制や Google 側の措置で、選択しても実際には配信されない場合がある
- **2026-12-06 に、ユーザーが14か国を「すべて」配信国に広げると決めた**（アフガニスタンは、もともと除外していない）。理由は、性的な内容を提供するアプリではなく、記録のアプリであること。**2026-12-18 に Console で14か国を追加した**（公開の概要に「14 か国 / 地域を追加」と出た）。1.0.8 と ru・hi の掲載と同じ送信に入れ、**2026-12-19 02:15 に公開になった**（Console の送信 ID 16 のステータス）。各国のストアへの実際の反映は、未確認
- 多言語の掲載文は、カスタム掲載情報ではなく、言語の追加（翻訳）で対応する（2026-12-06、ユーザーの方針）。検索語「sex」向けのカスタム掲載情報（Console が提案）は使わない。申告したレーティング「詳しい記述を伴わない性行為への言及」を超える表現になりうるため

### Play Console 申告の記録

更新版を出すときに、同じ回答で通るか、変わったかを判断するための控え。最初の記録は 2026-09-24（v0.1.0 提出時）。**Health Connect を有効化する版では、★ の項目を必ず見直すこと。**

| 項目 | 回答 | 根拠 |
|---|---|---|
| ログインの詳細（旧「アプリのアクセス権」） | アクセス制限なし（いいえ） | ログイン・課金・コード入力が無い。App Lock は既定 OFF の端末認証で、審査時に到達を妨げない |
| 対象年齢 | 18歳以上のみ／未成年のブロックを有効 | プライバシーポリシー §8 と一致 |
| コンテンツのレーティング カテゴリ | その他のすべてのアプリの種類 | ゲームでもソーシャル/コミュニケーションでもない（ユーザー間の共有機能が無い） |
| コンテンツのレーティング 回答 | パッケージ内にレーティング関連コンテンツ「あり」／性的コンテンツ「あり」→「挑発的/性的なテーマや話題」→「詳しい記述を伴わない性行為への言及」。他はすべて「いいえ」 | 画面に出るのは分類名と数値のみで、描写・画像は無い。メモ欄の内容は端末内の本人データで共有されない |
| レーティング結果 | ESRB 13+／PEGI 12／IARC Generic 12+／USK 6+ | 対象年齢18歳以上の方が厳しいため矛盾しない |
| データセーフティ ★ | v1.0.0〜v1.0.4（HC なし版）は、収集・共有なし。**HC 版（1.0.5 以降）は「健康に関する情報」を共有（アプリの機能）で申告し、収集は申告なし。入力内容の正本は [health-connect-release.md](health-connect-release.md)** | 端末外への送信が無い（HC への書き込みを除く）。解析/広告/クラッシュ SDK 無し。Export/Import は利用者起点のファイル操作 |
| 健康アプリ申告 ★ | 「性と生殖に関する健康」を選択（地域ごとの追加要件は無しと表示された） | 記録対象が性行為と避妊具の使用有無 |
| 健康アプリ申告（2026-10-01 修正） | 上記に加えて「その他」にもチェックし、詳細説明欄（250文字まで）に気分トラッキングを追記 | 掲載文の「mood before and after」（気分の記録）が「性と生殖に関する健康」の範囲外とみなされ、「健康アプリに関する申告の内容が正確ではありません（その他）」のポリシー違反で、初回審査が否承認（2026-09-23 提出、2026-10-01 に適用）。説明文: 「記録の際、気分（記録前後の変化）を任意項目として記録できます。これは利用者本人が振り返るための個人的な記録であり、診断・治療・医学的な助言を目的としたものではありません。アプリ内では件数や記録間隔などの単純な集計を表示しますが、医学的な分析・評価は行いません。」。再審査請求（異議申し立て）ではなく、「公開の概要」から通常の審査フローで再送信した |
| アイコン不一致での却下（2026-10-06） | 申告の変更ではなく、**アイコンを入れ替えた AAB の再提出が必要** | 「誤解を与える表現: インストールされたアプリのアイコンまたは名称が、ストアの掲載情報と異なる」。審査機に入った実アイコンは Expo テンプレート既定の青い三角で、掲載情報の512pxアイコン（青緑×サーモンの「＋」）と別物だった。原因は、提出済みの AAB（versionCode 2）が、アイコン一式を「＋」へ差し替えたコミットより**前**のビルドだったこと。現在のアイコンで AAB を作り直し、versionCode 3（1.0.0）で再提出した（2026-10-07。AAB 内のランチャーアイコン、versionName、健康データ権限が無いことを確認し、内部テスト → Pixel 11 で実機確認 → 製品版）。再審査請求ではなく再提出にした（健康アプリ申告の件と同じ切り分け） |
| カテゴリ | ライフスタイル | 主目的が健康管理ではなく私的なライフログ。HC を有効化した 1.0.5 でも変えなかった |
| タグ | 設定しない | 性的な内容を示すタグを付けない方針 |
| 外部マーケティング | オフ | Play 外への広告掲載を望まない（内容の性質上） |
| 広告 | 広告を含まない | |
| 配信国 | 全世界（**2026-12-19 に、除外していた14か国を追加して公開。** それまでは、上の14か国を除く全世界） | 「配信国の方針」 |

### 掲載情報のその他の項目

| 項目 | 内容 |
|---|---|
| アプリのアイコン | 512×512 PNG（`assets/images/play-store-icon-512.png`） |
| フィーチャーグラフィック | 1024×500 PNG（`assets/images/feature-graphic-1024x500.png`（en）、`-ja.png`・`-ru.png`・`-hi.png`） |
| スクリーンショット（携帯電話） | `assets/store-screenshots/{en,ja,ru,hi}/` に各4枚（今日 / カレンダー / サマリー / 設定）。Play は言語ごとに別の画像を設定できる。**en・ja は、Pixel 11・1080×2424・ライトテーマ（2026-09-23）で、Health Connect の無い版の画面**（設定に HC の行が無く、バージョンは 0.1.0）。設定画面は、プライバシーのセクションが見える位置で、詳細項目の個別名は写っていない。**ru・hi は、Android エミュレータ・1080×2424・ライトテーマで、1.0.8 の画面**（2026-12-18。撮り方: [store-listing-i18n.md](store-listing-i18n.md)） |

**ウェブサイト（`public/index.html` と、日本語の `public/ja/index.html`）の文面。** 詳しい説明（HC 版）と食い違わせない。

- 「Everything stays on your device」「端末の中だけ」は使わず、HC 同期（任意）の説明を載せる。日本語の HC は、掲載文に揃えてカタカナ
- **ヒーローの本文（3段落）は、Play の詳しい説明の冒頭3段落と同じ文**（2026-11-23 から）。3段落目（暗号化・アカウントなし・サーバーとの同期なし・広告なし）は、掲載文と同じ文を保つ。Play の冒頭3段落を直したときに、一緒に直す
- **直接的な語（英語の「masturbation」、日本語の「セックス」「オナニー」）は、ヒーローの1段落目だけに書く。** 見出し・title・meta description・og・JSON-LD は、簡単な説明に揃えたまま、入れない
- ページの日本語は、プレビューの非表示を「最近使ったアプリ」と書く（アプリ自身の言い方。掲載文は「アプリ履歴」のままで、次に掲載文を直すときに揃えてよい）。「ソロ」「パートナーと」は、アプリのボタンのラベルなので、鉤括弧で引用する
- ページの画像は、上のスクリーンショットを Web 用に縮小した webp（`public/assets/images/shot-{en,ja}-{today,calendar,insights,settings}.webp`、幅540px）。ストアのスクリーンショットを差し替えたら、リポジトリのルートで次を実行して作り直す。今の画像は、設定画面に「Version 0.1.0」が写っている（ページ上では小さく、読めない）

```bash
for lang in en ja; do for n in 01-today 02-calendar 03-insights 04-settings; do
  cwebp -quiet -q 82 -m 6 -resize 540 0 assets/store-screenshots/$lang/$n.png \
    -o public/assets/images/shot-$lang-${n#*-}.webp
done; done
```

### ストア設定の方針

- **カテゴリは Lifestyle。** 主目的は健康管理ではなく、私的なライフログ。Health & Fitness への変更は、Health Connect との連携を主な機能として打ち出す時点で再検討する（カテゴリは後から変更できる）。カテゴリの選択は、審査要件を避ける手段ではない
- **Health apps declaration は、カテゴリに関係なく必須。** Google Play で公開するすべての開発者が対象で、健康機能が無いアプリも「無い」と申告する（2026-09-24 に <https://support.google.com/googleplay/android-developer/answer/14738291> で確認。例外はシステムサービスと private app のみ）。内容は、上の申告の記録。HC の機能や権限を変える版では、必ず更新する
- **スクリーンショットに、詳細項目の設定画面（「記録の項目」）を使わない。** 個別の項目名が表示される。載せるなら、露骨な項目名が画面内に入らない構図にする（レビュー指摘、2026-09-23）
- 健康アプリ申告・データセーフティ・掲載文・プライバシーポリシーは、同じ範囲で書く。HC 版の確認事項: [health-connect-release.md](health-connect-release.md)

### 過去のリリースノート

貼り付け用ではなく、次のリリースノートを書くときの参考（App Store の What's New は、ここから iOS で意味のある項目だけを集める。[ios-notes.md](ios-notes.md)）。

- 各言語の上限は500字。価格・宣伝を示す語を入れない
- 内部処理だけの版は、「アプリのサイズを小さくし、内部処理を最適化しました」のように、控えめに書く
- Health Connect に触れるのは、HC の機能や権限を変える版だけ。書いた機能と送るデータが、申告・プライバシーポリシーと一致していること
- 端末間移行の除外は、「新しい端末へコピーされない」とだけ書く（実際の端末間移行は未確認で、「起動できなくなっていた」とまでは言えない）

#### 1.0.8（versionCode 14）

ru・hi の画面と、ru・hi の掲載の追加、14か国の追加。2026-12-18 にビルドし、同日 23:28 に審査へ提出。2026-12-19 02:15 に公開（ユーザーの報告）。リリース名は `14 (1.0.8)`。

```text
<en-US>
- Added Russian and Hindi. If your device is set to one of them, the app now shows in that language. You can also pick a language in Settings > Language
</en-US>
<ja-JP>
・ロシア語とヒンディー語に対応しました。端末の言語がどちらかのときは、その言語で表示されます。設定の「言語」から選ぶこともできます
</ja-JP>
<ru-RU>
- Добавлены русский язык и хинди. Если на устройстве выбран один из этих языков, приложение будет на нём. Язык также можно выбрать в разделе «Настройки» › «Язык»
</ru-RU>
<hi-IN>
- रूसी और हिंदी भाषा जोड़ी गई हैं। अगर आपके डिवाइस की भाषा इनमें से कोई है, तो ऐप उसी भाषा में दिखेगा। सेटिंग्स › भाषा से भी भाषा चुनी जा सकती है
</hi-IN>
```

#### 1.0.7（versionCode 13）

カレンダーの月スワイプ。2026-12-06 にビルドし、同日に製品版で審査へ提出。2026-12-17 に公開済みと、ユーザーが報告。リリース名は `13 (1.0.7)`。

```text
<en-US>
- On the Calendar tab, swipe left or right on the month grid to move to the next or previous month. The month slides with your finger. Swiping the list below still switches tabs
</en-US>
<ja-JP>
・カレンダーで、月のグリッドを左右にスワイプして、前月・次月へ移動できるようにしました。月は指に付いてきて入れ替わります。下の一覧を左右にスワイプすると、これまでどおりタブが切り替わります
</ja-JP>
```

#### 1.0.6（versionCode 12）

機種変更の案内と、端末間移行の除外。2026-11-20 にビルドし、同日に審査へ提出。2026-11-23 に、問題なく公開されたと、ユーザーが報告（公開日時は未確認）。リリース名は `12 (1.0.6)`（versionCode 11 の AAB は、Console の「必須のハードウェア機能」の警告で審査に送れず、12 に置き換えた）。詳しい説明の末尾へ、機種変更の案内の2文を足す変更も、同じ送信に入れた。

```text
<en-US>
- Added a note that your records are not carried over to a new phone automatically, because the encryption key never leaves your device. Before you switch phones, export JSON from Settings > Export & Import, then import it on the new phone
- Settings and the Export screen now show the date of your last JSON export. Home shows a reminder card about every six months, and you can close it
- On Android, setting up a new phone no longer copies the app's data to it
</en-US>
<ja-JP>
・機種変更しても、記録は新しい端末へ自動では引き継がれません（暗号化の鍵が端末から出ないため）。その案内を追加しました。変更の前に、設定 > エクスポートとインポート で JSON をエクスポートし、新しい端末でインポートしてください
・設定とエクスポート画面に、最後に JSON をエクスポートした日を表示します。ホームには、半年に一度ほど案内のカードを表示します（閉じられます）
・Android の機種変更で、アプリのデータが新しい端末へコピーされないように修正しました
</ja-JP>
```

#### 1.0.5（versionCode 10）

Health Connect 対応版（D-55）。2026-11-10 に審査へ提出、2026-11-13 までに公開。リリース名は `10 (1.0.5)`（versionCode 9 の AAB は同意ダイアログを含まないため、10 に置き換えた）。

```text
<en-US>
- Added optional Health Connect sync. Turn it on in Settings > Health Connect to save the date and time of your records, and whether protection was used, to Health Connect. It is off by default, and the app never reads anything back from Health Connect
- The delete confirmation now tells you that a deleted record is also removed from Health Connect when sync is on
</en-US>
<ja-JP>
・Health Connect との連携（任意）を追加しました。設定 > Health Connect で有効にすると、記録の日時と、避妊具等の使用有無が Health Connect に保存されます。既定ではオフで、Health Connect から何かを読み込むことはありません
・記録を削除するときの確認で、同期が有効な場合は Health Connect からも削除されることをお知らせするようにしました
</ja-JP>
```

#### 1.0.4（versionCode 8）

日時入力を、スクロール式のホイールから、矢印と一覧に作り直した版（D-57）。未来の日時も記録できる。JS のみの変更で、DB スキーマ・ネイティブ・権限は変わらない。リリース名は `8 (1.0.4)`。

```text
<en-US>
- Redesigned the date and time picker on the Add Activity screen: tap the arrows to move a value up or down, or tap a number to choose from a list. Minutes move in 5-minute steps
- You can now record a future time (you will be asked to confirm before it is saved)
</en-US>
<ja-JP>
・記録を追加の画面の日時選択を作り直しました。矢印で1つずつ増減したり、数字をタップして一覧から選べます。分は5分刻みです
・未来の日時も記録できるようになりました（保存の前に確認が出ます）
</ja-JP>
```

#### 1.0.3（versionCode 7）

記録を追加の画面の日時選択を、ネイティブの日付・時刻ダイアログから、画面内のホイールに置き換えた版（1.0.4 で作り直した）。JS のみの変更。リリース名は `7 (1.0.3)`。

```text
<en-US>
- The date and time picker on the Add Activity screen is now a set of scrolling wheels: turn the year, month, day, hour and minute to pick a time
</en-US>
<ja-JP>
・記録を追加の画面で、年・月・日・時・分のホイールを回して、日時をすばやく選べるようになりました
</ja-JP>
```

#### 1.0.2（versionCode 6）

R8（難読化・最適化・縮小）を有効にしたビルド。利用者に見える機能の変更は無い。リリース名は `6 (1.0.2)`。

```text
<en-US>
- Made the app smaller and optimized its internal processing
</en-US>
<ja-JP>
・アプリのサイズを小さくし、内部処理を最適化しました
</ja-JP>
```

#### 1.0.1（versionCode 5）

2026-10-24 に製品版へ提出（段階的公開は100%）。リリース名は `5 (1.0.1)`。versionCode 4 は欠番（手で 4 に上げてからビルドしたところ、`autoIncrement` がさらに 5 へ上げた）。

```text
<en-US>
- Add an activity to a selected day right from the Calendar tab
- The "Unlock with device authentication" button on the lock screen now looks like a button
</en-US>
<ja-JP>
・カレンダーから、選んだ日に記録を追加できるようになりました
・ロック画面の「端末認証でロック解除」を、ボタンとして分かりやすい見た目にしました
</ja-JP>
```

#### 1.0.0（versionCode 3）

初回リリース。リリース名は `3 (1.0.0)`。versionCode 2（0.1.0）は公開されないまま、アイコン不一致の却下で、versionCode 3 に置き換えた。一度も公開されていないので、文面は「First release」のままでよい。詳細項目の個別名は書かない。「English and Japanese」の記述は、当時の記録なので直さない。

```text
<en-US>
First release.
- Record Solo or Partnered in a single tap, with Undo and editable date and time
- Optional details: protection, duration, mood before and after, and notes
- Month view, calendar, and totals with your average interval
- Encrypted local database, App Lock, hidden preview in Recent Apps
- JSON and CSV export, JSON import
- English and Japanese
</en-US>
<ja-JP>
最初のリリースです。
・ソロ / パートナーとを1タップで記録。取り消しと日時の変更にも対応
・任意の詳細項目：避妊、所要時間、前後の気分、メモ
・今月の件数、カレンダー、合計と平均間隔
・暗号化されたローカルデータベース、アプリロック、アプリ履歴でのプレビュー非表示
・JSON / CSV でのエクスポート、JSON からのインポート
・日本語と英語に対応
</ja-JP>
```

### 過去の掲載文の変更（戻すとき・見比べるとき）

| 日付 | 変更 | 結果 |
|---|---|---|
| 2026-10-08 | en の簡単な説明から「no ads」を外した（Console の警告） | 公開後の 2026-10-18 に、警告が消えた |
| 2026-10-31 | 名前（変更前は「Solo + Us」）、簡単な説明、詳しい説明の冒頭と詳細項目の列挙（orgasm を追加）。旧文面: `git show 3f960f7:docs/store-listing.md` | 2026-11-04 に審査完了 |
| 2026-11-10 | 詳しい説明を HC 版に（冒頭の2段落目から「Everything stays on your device」を外し、HC の段落を追加）。1.0.5 の提出と同じ送信 | 2026-11-13 までに公開 |
| 2026-11-13 | 簡単な説明に HC 対応を入れ、暗号化を外した（日英）。ja の詳しい説明の HC をカタカナに。フィーチャーグラフィックも差し替え | 2026-11-16 22:20 に公開（Console の送信 ID 11） |
| 2026-11-20 | 詳しい説明の末尾の「YOUR DATA IS YOURS」に、機種変更の案内の2文を追加（1.0.6 の提出と同じ送信） | 公開 |
| 2026-11-23 | 詳しい説明の冒頭の1文に「masturbation」「オナニー」「セックス」「トラッカー」を追加（簡単な説明は変えない） | 審査がすぐ済んで公開 |
| 2026-11-23 その2 | 詳しい説明の冒頭に、歩数・睡眠の段落（ライフログの文脈）を追加。ja の1段落目の末尾を「自分だけのライフログとして」に | 指摘なしで、すぐ公開 |
| 2026-12-18 | 詳しい説明の末尾の1文を、4言語対応に。ru・hi の掲載を追加（1.0.8 の送信と同時） | 指摘なしで公開（2026-12-18 23:28 に送信、2026-12-19 02:15 に公開。送信 ID 16。ユーザーの報告） |
| 2026-12-22 | 詳しい説明の末尾の対応言語の1文を、全言語で削除（ユーザーの判断）。es・fr・de の掲載の追加と同じ送信で出す予定 | 未送信（docs の文面だけ変更済み） |

**簡単な説明の旧文面**（2026-11-13 より前。2026-10-31 から公開）:

- en「Private sex and self-pleasure log. Offline, encrypted, no account needed.」（73文字）
- ja「性行為・自慰行為の記録アプリ。端末内で暗号化、アカウント登録は不要。」（34文字）

**詳しい説明の冒頭の旧文面**（戻すとき。A は 2026-11-23 その2 の前、B は 2026-11-23 の前。全部の語を外すのは B）:

```text
<en-US> A
Solo + Us is a private log for sex and masturbation (self-pleasure), whether you are on your own or with a partner.

Your records are stored on your device in an encrypted database. There is no account to create, no server to sync with, and no advertising.

<en-US> B
Solo + Us is a private log for sex and self-pleasure, whether you are on your own or with a partner.

Your records are stored on your device in an encrypted database. There is no account to create, no server to sync with, and no advertising.

<ja-JP> A
Solo + Us は、性行為（セックス）とオナニー（自慰行為）を記録するトラッカーアプリです。パートナーとの時間も、ひとりの時間も、自分だけの記録として残せます。

記録は端末内の暗号化されたデータベースに保存されます。アカウント登録は不要で、サーバーとの同期もなく、広告もありません。

<ja-JP> B
Solo + Us は、性行為と自慰行為を記録するアプリです。パートナーとの時間も、ひとりの時間も、自分だけの記録として残せます。

記録は端末内の暗号化されたデータベースに保存されます。アカウント登録は不要で、サーバーとの同期もなく、広告もありません。
```

**末尾の1文の旧文面**（2026-12-18 より前）: en「Available in English and Japanese.」、ja「日本語と英語に対応しています。」

**末尾の1文（1.0.8、2026-12-18 から Console に出ている文面。2026-12-22 に削除を決めた）:** en「Available in English, Japanese, Russian and Hindi.」、ja「日本語、英語、ロシア語、ヒンディー語に対応しています。」、ru「Приложение доступно на английском, японском, русском языках и на хинди.」、hi「ऐप अंग्रेज़ी, जापानी, रूसी और हिंदी भाषा में उपलब्ध है।」。本文の最後の段落の後に、空行を1つ挟んで置いていた。削除を戻すときは、この文を戻し、見出しの字数に（空行を含めて）足す
