# 開発ラボG 第1部 09章 組み込みの API とモジュール — カリキュラム

通常の 5 単元と発展問題の 1 単元で、18 レッスン・44 トピックです。提出する問題は、q01〜q04 が各 21 問、q05 が 24 問、発展問題が 2 問の計 110 問です。通常の 108 問はそれぞれ 1 つのトピックのあとに出します。動画 44 本はすべて新方式です。

## 作り方の方針

1. **新しい書き方 1 つにトピック 1 つ。** 動画 1 本で書き方や判断を 1 つ示します。同じ道具の続きは、Takeaway が 1 文で書けるときにまとめます。各問を解くのに必要な最後のトピックの ID を `task.json` の `after` に書きます。通常の各問はちょうど 1 つのトピックに割り当て、同じ ID の問は課題の定義順に並べます。応用問題と総合問題は各単元の最後に置きます。あとに出す問題があるトピックを作ります。
2. **動画 1 本にゴールを 1 つ決めます。** 表のゴールを絵コンテの `brief.goal` に写します。`brief.points` は 1 つ、スライドの `takeaway` は 1 文です。複数の書き方を扱うときは、表の順序で 1 つの判断に結びます。`brief.goal` は制作側で使い、タイトルと例の場面で受講者を導きます。
3. **動画は最初から [VIDEO_GUIDE.md](../../VIDEO_GUIDE.md) のルール 6・7・8 の形で作ります。** コードの行と状態の変化を同じ画面に置きます。たとえは考え方を初めて見せるときに使います。表の「やりたいこと」「問い」を場面の言葉で話し、そのあとにやり方を見せます。
4. **たとえは、実物より分かりやすくなるときだけ使います。** 44 本中 1 本の見込みです。1-1-1 では部屋番号で定員の札を引ける台帳を見せます。ほかは値、分岐、時刻、ファイル間の矢印をコードの隣で動かします。間違うコードから入る動画は、問いのあとにそのコードを見せます。
5. **章を通して題材は「社内の会議室予約」です。** 部屋番号と定員、設備の候補、予約開始時刻、受付の例外、予約画面のファイルを扱います。例には `capacityByRoom`・`fixtureCodes`・`bookingAt`・`BookingFieldError`・`BookingSlot`・`FLOOR_LABEL` などを使います。次の課題の関数名と、課題の型名・クラス名・定数名は教材例に使いません。
   - q01: `toMap`・`scoreOf`・`hasName`・`withScore`・`withoutName`・`sizeOf`・`namesOf`・`totalScore`・`toObject`・`fromObject`・`charCounts`・`groupByInitial`・`invert`・`mergeAdd`・`topName`・`sortedByValue`・`atLeast`・`mapValues`・`firstIndex`・`lastSeen`・`wordCount`・`topWords`・`mergeCounts`・`groupByLength`。
   - q02: `toSet`・`uniqueCount`・`hasDuplicates`・`uniqueSorted`・`uniqueChars`・`withAdded`・`withRemoved`・`toggle`・`union`・`intersection`・`difference`・`symmetricDifference`・`isSubset`・`hasAll`・`hasAny`・`commonChars`・`firstRepeated`・`uniqueById`・`allTags`・`sameMembers`・`unique`。`User` も避けます。
   - q03: `makeDate`・`yearOf`・`monthOf`・`weekdayName`・`isWeekend`・`addDays`・`addHours`・`formatDate`・`formatTime`・`formatJapanese`・`parseDate`・`isSameDay`・`isBefore`・`daysBetween`・`ageOn`・`startOfDay`・`endOfMonth`・`daysInMonth`・`latest`・`sortDates`。`MS_PER_DAY` も避けます。
   - q04: `fail`・`errorMessage`・`checkRange`・`requireString`・`parseJsonOrNull`・`errorKind`・`httpStatusOf`・`isNotFound`・`toHttpError`・`statusMessage`・`wrapError`・`rootCause`・`tryOr`・`attempt`・`collectErrors`・`withFinally`・`validateAll`・`errorToJson`・`validateEmail`・`validateAge`・`validateUser`・`describeError`。`ValidationError`・`TimeoutError`・`HttpError`・`NotFoundError`・`User`・`ValidationResult` も避けます。
   - q05: `double`・`add`・`sub`・`internalSquare`・`square`・`withTax`・`priceLabel`・`welcome`・`siteTitle`・`cheapest`・`taxed`・`greetUser`・`farewell`・`half`・`catalog`・`taxLabel`・`addItem`・`cartTotal`・`cartSummary`。共有ファイルの `greet` (デフォルト)・`priceWithTax`・`formatYen` と `SITE_NAME`・`products`・`TAX_RATE`・`MAX_ITEMS`・`Product`・`Point`・`Stack`・`CartItem`・`ValidationError`、別名の `yen`・`shop`・`library` も避けます。
   - 発展問題: `parseUser`・`toJson`・`parseEvent`・`eventToJson`・`isPostalCode`・`extractHashtags`・`maskPhone`・`parseLogLine`・`camelToKebab`。解答例の補助関数 `readJson`・`isUser`・`isLevel` と、型 `AppEvent`・`LogLine`、定数 `LOG_LINE` も避けます。
6. **実物を見せます。** スライドは 4〜6 枚です。必要な定義を添え、主な処理は 5 行以内を目安にします。処理行のコメントと `console.log` で結果を追います。ステージは `ts-test-01`、配布課題は `ts-test-02` です。各 starter は TypeScript 7.0.2、`target: ES2022`、`lib: ES2022・DOM`、`module: ESNext`、`moduleResolution: Bundler`、`types: []` です。`strict`・`noUncheckedIndexedAccess`・`noImplicitOverride`・`noEmit`・`skipLibCheck` が有効です。トップレベルの変数名に `name`・`status`・`length` は使いません。
7. **Date はローカル時刻で作って、表示する部品を決めます。** q03 の `vitest.config.js` は Node 環境で、`package.json` の `test` は `vitest` です。どちらにも `TZ` の指定がありません。テストはローカルの `new Date(年, 月番号, 日, …)` とローカルの getter を使っています。月番号は 0〜11 です。入力の 1〜12 からは 1 を引き、表示に戻すときは 1 を足します。`new Date("2026-04-01")` は UTC の 0 時を表します。ローカルの getter では地域によって前日が出ます。通常の動画は固定の数値引数で作った現地の年月日・時分を表示し、時差を含む `Date` の生出力や現在時刻を避けます。時刻の前後は `getTime()` の比較結果を出し、日数はローカルの年月日を `Date.UTC` で共通の目盛りに載せて数えます。UTC とローカルの違いを見せる場面だけ `TZ` を明記し、UTC と `America/Los_Angeles` の固定条件で収録します。[MDN Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)・[MDN Date.UTC](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC)
8. **モジュールは同じ画面に 2 ファイルを並べます。** 左に公開するファイル、右に使うファイルを置き、対応する名前と矢印を同じ色にします。各枠にファイル名と相対パスを示します。再公開では右を公開口に切り替え、呼び出し元と出力は次の場面で見せます。3 ファイル以上の例は、一度に 2 ファイルずつ追います。拡張子を省いた相対パスは課題の `Bundler` と Vitest の環境で見せます。
9. **教える前に使いません。** 01〜08章で習った書き方は既習として使います。09章の新しい書き方は、その動画で示してから確かめに出すか、前の動画で扱います。表のゴール・問い・見せ方を順に照合しました。Map は作る → 探す → コピー → 走査、Set は作る → 取り出す → `has` と更新 → 集合の判定、Date は作る → 日時の部品 → 比較と日数、Error は種類 → 独自クラス → 原因・回復・集約、モジュールは公開と読み込み → 型や既定の公開 → 再公開の順です。個々の参照先は各レッスンの補足に記します。ステージごとの `requires` には、09章の先行トピックで導入した語を書きます。
10. **新しい用語や考え方を見せた直後に、3 択で確かめます。** `quiz` の `think` を 5 秒にし、答えを言ってから A・B・C の順に選択肢を一つずつ解説します。
11. **解答例にある未習の書き方は、問題で求める形に合わせて扱います。** q01 問9 の `Object.fromEntries` は問題文にあるため、1-2-2 で教えます。q02 問19 の `flatMap` は、2-3-2 で二重の `for...of` と `Set.add` に置き換えます。q05 のカートの `reduce` は雛形にあり、課題は関数の中身を保った移動を求めます。5-4-2 ではその範囲を説明し、会議室の例の合計には既習の `for...of` を使います。通常の問題の解答例で `flat` を使う箇所はありません。

## 既習として使う書き方

次の書き方は章とトピック ID を `CURRICULUM.md` と 01章の `slides.md` で確かめました。

| 書き方 | 習った章とトピック ID |
| --- | --- |
| 課題の関数に付ける `export`、型推論の例で使う `export const` | 01章 1-1-3・3-1-1 |
| テンプレートリテラル、`String()`、`Math.round`、大きい値を残す、早期 return | 01章 1-1-13・1-3-5・1-3-6・1-3-7・7-1-2 |
| `throw new Error`、`Number()`、`Number.isNaN`・`Number.isInteger`、小文字にそろえる | 01章 4-1-4・8-1-2・4-1-6・4-1-9・5-1-3 |
| `??`、分割代入・スプレッド、`for...of`、添字の `undefined` | 02章 2-1-2・3-1-1・3-1-2・4-1-2・4-1-3 |
| アロー関数、`map`・`filter`、`push`・`forEach`・`every` | 02章 4-2-1〜4-2-3・4-3-2〜4-3-4 |
| コピーして `sort`、数値の比較関数、タプルの型と分割代入 | 02章 5-2-1・5-2-2・6-1-1・6-1-2 |
| `Object.keys`・`Object.entries`、配列の `.join()` | 02章 8-2-1・8-2-4・8-3-2 |
| 成功と失敗を分ける Result 型、`.some()`、`?.` | 03章 5-1-1〜5-1-5・7-1-3・3-1-1 |
| `continue`・`break`、入れ子の繰り返し、`while` | 04章 4-2-1〜4-2-3 |
| `try`・`catch`、`JSON.parse`、`unknown` を `instanceof Error` で絞って `message`・`name` を読む | 04章 5-1-3・5-1-4・5-2-4〜5-2-6 |
| `RangeError`、`typeof`、ループ内の `catch`、`cause`、`finally` | 04章 5-3-3・5-3-4・5-4-1〜5-4-3 |
| 戻り値の `never`、`JSON.stringify`、正規表現の `exec` と桁数、空白で `split` | 04章 7-1-1・7-1-2・8-2-2・8-2-4・8-3-4 |
| 引数に関数の型を書き、渡された関数を呼ぶ | 05章 7-1-1〜7-3-4 |
| `class` と `new`、フィールドの `readonly`、クラスの `extends`、`super(...)`、自作クラスの `instanceof` | 06章 1-1-1・2-1-1・2-2-1・4-1-2・4-2-2 |
| `Record<string, V>`、型変数 `<T>` と `readonly T[]`、キーごとにまとめる・最初の 1 件を残す | 07章 5-2-1・6-1-1・6-1-2・8-1-1・8-1-3 |
| 404 を分けて扱う、失敗を値で返す、元の原因を残して投げ直す | 08章 3-2-1・4-1-2・4-1-3 |

`Map` は 08章の発展問題 `dedupe` に出ています。この問題は自習です。09章 1-1-1 で初めて動画で教えます。08章 2-1-2 では経過時間を測るために `Date.now()` が出てきます。暦の扱いは09章で教えます。

## 08章までに無く、09章で説明が要る書き方

課題の定義、雛形のコメント、解答例、テストを照合しました。既習の道具で新しい判断をする箇所も表に入れています。

| 書き方 | 最初に要る問題 | 説明するトピック |
| --- | --- | --- |
| `new Map<K, V>(組の配列)`、空の Map、キーの型と値の型、`size` | q01 問1・問6 | 1-1-1 |
| `get` は値か `undefined`、`has` はキーの有無 | q01 問2・問3 | 1-1-2 |
| `new Map(元)` のコピーに `set`・`delete` | q01 問4・問5 | 1-1-3 |
| `keys`・`values`・`entries` と Map 自体の走査、追加順 | q01 問7・問8・問13 | 1-2-1 |
| `Object.fromEntries` と `new Map(Object.entries(...))` | q01 問9・問10 | 1-2-2 |
| キーごとの現在値を読んで足す、値の配列を育てる | q01 問11・問12・問14 | 1-2-3 |
| Map の組を抽出・変換して別の Map を作る | q01 問17・問18 | 1-3-1 |
| 追加順を使い、同点順を保って上位を選ぶ | q01 問15・問16 | 1-3-2 |
| 条件を満たすときだけキーの記録を更新する、`ReadonlyMap`、入力文字をキーにする判断 | q01 問19・問20・応用問題 | 1-3-3 |
| `new Set<T>(配列)` と `size` で重複を見分ける | q02 問1〜問3 | 2-1-1 |
| `new Set(文字列)` と `[...集合]`、最初に入った順 | q02 問4・問5 | 2-1-2 |
| `has`・`add`・`delete` をコピーに使う | q02 問6〜問8 | 2-1-3 |
| スプレッドでつないで和集合を作る | q02 問9 | 2-2-1 |
| `has` で共通・差・片方だけの要素を選ぶ | q02 問10〜問12・問16 | 2-2-2 |
| `every`・`some`・`size` と `has` で集合の関係を判定する | q02 問13〜問15・問20 | 2-3-1 |
| `Set` に処理済みのキーを記録して次を判断する | q02 問17〜問19・応用問題 | 2-3-2 |
| 数値引数の `new Date` とローカルの `getFullYear`・`getMonth`・`getDate`・`getHours`、深夜の作り直し | q03 問1〜問3・問16 | 3-1-1 |
| `getDay` と曜日の番号 | q03 問4・問5 | 3-1-2 |
| `getTime` で複製して `setDate`・`setHours`、日付の繰り上がり | q03 問6・問7 | 3-2-1 |
| `getMinutes`、`String(...).padStart` で表示の桁をそろえる | q03 問8〜問10 | 3-2-2 |
| 日付だけの文字列と UTC、文字列の年月日からローカルの Date を作る | q03 問11 | 3-2-3 |
| 年月日だけの一致、月日が基準日に達したかを判定する | q03 問12・問15 | 3-3-1 |
| `getTime` の数で時刻を比較・選択・整列する | q03 問13・問19・問20 | 3-3-2 |
| ローカルの年月日を `Date.UTC` で数にし、暦の日数差を求める | q03 問14 | 3-3-3 |
| 翌月の 0 日で月末を出す | q03 問17・問18・応用問題 | 3-4-1 |
| `RangeError` と `TypeError` を入力の失敗の種類として選ぶ | q04 問1・問3・問4 | 4-1-1 |
| `SyntaxError` だけを捕まえる、具体的なエラーから順に判定する | q04 問5・問6 | 4-1-2 |
| `extends Error` に `super`・`name`・読み取り専用の情報を足す | q04 問7・問8 | 4-2-1 |
| 親子のエラーを見分け、追加の項目から返す値や案内を変える | q04 問9〜問12 | 4-2-2 |
| `unknown` の失敗をログ用の `{ name, message }` にそろえる | q04 問2・問20 | 4-2-3 |
| `cause` の連鎖を `unknown` としてたどる | q04 問13・問14 | 4-3-1 |
| 呼び出しの失敗を代わりの値や判別できる結果にする | q04 問15・問16 | 4-3-2 |
| `finally` で返り値や例外を保ったまま終了を記録する | q04 問18 | 4-4-1 |
| 失敗を集め、必要なら `AggregateError` の `errors` として一度に投げる | q04 問17・問19・応用問題 | 4-4-2 |
| 名前付きの値の `export` と `import { … }`、相対パス | q05 問1・問2・問6・問17〜問20 | 5-1-1 |
| 宣言と公開を分けて `export { … }` にまとめる | q05 問4 | 5-1-2 |
| `as` で公開名・手元の名前を付け替える | q05 問5・問7 | 5-1-3 |
| `export default` と括弧なしの `import` | q05 問8・問16 | 5-2-1 |
| `import * as` と名前空間からの値の参照 | q05 問9 | 5-2-2 |
| `export type`、`import type`、`import { type … }` | q05 問3・問10 | 5-2-3 |
| `export { … } from` の名前付き・別名・`default as` | q05 問11〜問13 | 5-3-1 |
| `export type { … } from` と混在する再公開リスト | q05 問14 | 5-3-2 |
| `export * as … from` で名前空間を再公開する | q05 問15 | 5-4-1 |
| 定義を移し、元の公開口を再公開だけで保つ | q05 応用問題 3 問・総合問題 | 5-4-2 |

## 問題の並びについて気づいたこと (問題は変えていません)

- **`task.json` の問題名は文の途中で切れています。** q01 問2 の「なければ 0」、q03 問11 の「形が違えば `Error`」、q04 問13 の原因の引き継ぎは雛形にあります。q03 問10 は見出しに無い曜日と全角の括弧もテストに出ます。
- **Map と Set は更新順が結果に出ます。** Map の上書きは既存キーの位置を保ちます。Set の片方だけの要素は、先に左だけ、次に右だけを並べます。1-2-1・2-2-2 では展開した配列で順を示します。
- **解答例と動画の書き方がずれます。** q02 問19 は `flatMap` の代わりに二重ループを使います。q03 問14 と応用問題の解答例はローカルの深夜の差を丸めます。動画は暦の部品を UTC の目盛りで引き算します。q05 のカートは方針 11 のとおり既存の関数を移します。
- **1 本にまとめる箇所は、判断を 1 つに絞ります。** 1-2-3 はキーごとの現在値を育てる、2-2-2 は別の集合にあるかで選ぶ、3-2-1 はコピーに対して暦を動かす、5-3-1 は既存の値を公開口から渡す、という順で説明します。各レッスンの補足に、同じ判断を使う問題を書きます。
- **問題番号が前後します。** q01 は件数の問6 を作成直後、組を走査する問13 を問7・問8 と一緒に扱います。問17・問18 は問15・問16 より先です。q02 は問16 が問13〜問15 より先、問20 が問17〜問19 より先です。q03 は問16 を最初、問15 を問13・問14 より先、問19・問20 を問14・問17・問18 より先に出します。
- **Error とモジュールも、前に要る書き方から並べます。** q04 問2 は問20 と同じ 4-2-3、問18 は問17 より先です。q05 問6・問17〜問20 は 5-1-1、問7 は問5 と同じ 5-1-3、問16 は問8 と同じ 5-2-1、問3 は問10 と同じ 5-2-3 に置きます。
- **応用問題・総合問題は各単元の最後に置きます。** q05 の最後の 4 問は別々の提出問題です。3 つの移動先と再公開する元ファイルを、課題の定義順で案内します。

## 表の読み方

ID は単元・レッスン・トピックの順です。パスは各単元の `modules/<単元>/` からの相対パスです。「導入する語」は `slides.md` の `introduces` に書きます。「やりたいこと」「問い」「見せ方」は、絵コンテの場面の元にします。見せ方は次の 4 つです。

- **たとえ → コードと図**。ルール 7 のたとえの場面から入り、続けてコードと図に移ります。
- **コードと図**。ルール 6 の形でコードと図を同じ画面に置きます。
- **間違うコード → コードと図**。問いのあとに間違うコードを見せ、エラーや困る結果を確かめてから直します。
- **たとえ + 間違うコード**。間違うコードのあとにたとえを置き、コードと図に移ります。

1 本で 2 つの書き方を見せるトピックは、見せ方の列に「順序」として見せる順を書きます。「あとに出す問題」は、その行の ID を `task.json` の `after` に書く問題です。「動画」はすべて「新方式」です。

予定時間は各単元の `unit.json` の `plannedHours` (q01〜q04 は 1.25 時間、q05 は 1.5 時間) に、動画とスライドを合わせて 1 トピック約 10 分を足します。単元ごとに 0.25 時間刻みで切り上げます。発展問題は既存の 1 時間で見積もります。単元とステージの予定時間は、絵コンテを作るときに `unit.json` と `stage.json` に記録します。

## 第 1 単元 q01 Map

この単元が終わると、受講者は、部屋番号に値を対応づけ、追加順を保ちながら検索・集計・変換ができます。

単元は `u01-map`、9 トピック、予定時間は 2.75 時間です。`SRC-typescriptbook-builtin-api-map` を Map の基本に、MDN の Map・`Object.fromEntries`・配列の `sort` を順序と変換の根拠に使います。

### レッスン 1-1 キーで値を扱う

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1-1-1 | `l1-map-basics/t1-create` | キーと値の組から Map を作る | `new Map<string, number>([["A1", 6], ["B2", 10]])` を作り、`.size` が `2` になると確かめられる。空の Map は `0` 件になる。 | 部屋番号と定員を対にして、何部屋分あるか知りたい。 | 番号と定員の組を、番号ごとに引ける形で持つには、どう書けばよいでしょうか。 | たとえ → コードと図。順序は台帳の札 → 組の配列 → 2 枠の Map → 件数。 | Map, キー, size | 問1・問6 | 新方式 |
| 1-1-2 | `l1-map-basics/t2-lookup` | キーから値や登録の有無を調べる | `capacityByRoom.get("C3") ?? 0` で未登録の定員は `0`、`capacityByRoom.has("C3")` は `false` と出せる。 | 指定された部屋の定員と、そもそも登録済みかを調べたい。 | 部屋番号から定員と登録の有無をどう調べればよいでしょうか。 | コードと図。順序は `get` の値と `undefined` → `??` の補い → `has` の真偽値。 | Map.get, Map.has | 問2・問3 | 新方式 |
| 1-1-3 | `l1-map-basics/t3-copy-edit` | コピーに対して登録内容を変える | `const revised = new Map(capacityByRoom); revised.set("A1", 8); revised.delete("B2");` で、変更後は `A1` が `8`、`B2` は無し、元の定員は `6` と `10` のままにできる。 | 現行の部屋一覧を残し、改修後の案を作りたい。 | 今の表を残して定員を変更したり、部屋を取り除いたりするにはどう書けばよいでしょうか。 | コードと図。順序はコピー → `set` の上書き・追加 → `delete`。2 枠を並べて変わった札を示す。 | Map.set, Map.delete | 問4・問5 | 新方式 |

`get` と `has` は部屋番号で照会する 1 本にまとめます。問4 と問5 は受け取った Map を変えません。1-1-3 の値は数なので、コピーの説明は Map の枠を分けるところまでにします。

### レッスン 1-2 組を取り出してまとめる

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1-2-1 | `l2-map-entries/t1-iterate` | キー・値・組を追加順に取り出す | `[...capacityByRoom.keys()]` は `["A1", "B2"]`、`values()` を足すと `16` になる。`for (const [room, seats] of capacityByRoom)` で組を受け取り、定員が異なる例で `6 → "A1"` の逆引きを作れる。 | 部屋番号の一覧、全室の定員の合計、定員から番号を引く表を作りたい。 | 同じ台帳から必要な部分だけ順に取り出すには、どう書けばよいでしょうか。 | コードと図。順序は `keys` → `values` → `entries` と Map 自体の `for...of`。組の左右を入れ替えて別の Map に置く。 | Map.keys, Map.values, Map.entries | 問7・問8・問13 | 新方式 |
| 1-2-2 | `l2-map-entries/t2-object` | Map とオブジェクトを組で行き来する | `Object.fromEntries(capacityByRoom)` で `{ A1: 6, B2: 10 }` を作り、`new Map(Object.entries(roomSheet))` で `get("B2")` が `10` の Map に戻せる。 | 定員表をオブジェクトで受け渡し、受付でまた番号から検索したい。 | 番号と定員の組を保って、2 つの形を行き来するにはどう書けばよいでしょうか。 | コードと図。順序は `Object.fromEntries` で組をプロパティに → 既習の `Object.entries` で組に戻して `new Map`。 | Object.fromEntries | 問9・問10 | 新方式 |
| 1-2-3 | `l2-map-entries/t3-accumulate` | 同じキーの現在値に足す | `requestsByRoom.set(room, (requestsByRoom.get(room) ?? 0) + 1)` で `["A1", "B2", "A1"]` を `A1 → 2, B2 → 1` に集計できる。値が配列なら受付時刻 `[9, 11]` を同じ部屋にまとめられる。 | 部屋ごとの利用回数や、予約が入った時刻をまとめたい。 | 同じ部屋の記録が来るたびに、そこへ足すにはどう書けばよいでしょうか。 | コードと図。順序は初回と 2 回目の加算 → 初回に配列を作り、あれば `push` → 加算する量を別の記録の件数に替える。 | — | 問11・問12・問14 | 新方式 |

1-2-1 は Map を追加順で読む 1 本です。`entries()` と Map 自体は同じ順で組を渡します。問13 の逆引きで同じ値が続くと、逆引きのキーが重なり、後の `set` が値を上書きします。問14 は先に左をコピーし、右だけのキーを右の出現順に足します。1-2-2 は文字列キーを使います。任意の型のキーをそのままオブジェクトに写せるという説明は避けます。

### レッスン 1-3 条件に合う記録を作る

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1-3-1 | `l3-map-results/t1-transform` | 組を選び直して別の Map にする | `new Map([...capacityByRoom].filter(([, seats]) => seats >= 8))` で `B2 → 10` だけを残せる。数を 2 倍にする関数を渡す例では `A1 → 12, B2 → 20` を別の Map に作れる。 | 大人数向けの部屋だけの表や、机の配置を変えた場合の定員表を作りたい。 | 元の表を残し、条件や計算を各組に当てるにはどう書けばよいでしょうか。 | コードと図。順序は組を展開して `filter` → 組を `map` で作り直す → それぞれ `new Map`。組を返すコールバックにタプル型を書く。 | — | 問17・問18 | 新方式 |
| 1-3-2 | `l3-map-results/t2-rank` | 同点の順を保って上位を選ぶ | `const ordered = [...capacityByRoom].sort((a, b) => b[1] - a[1]);` で `A1 → 6, B2 → 10, C3 → 10` を `B2, C3, A1` の順にし、`ordered[0]?.[0]` で `"B2"`、空なら `undefined` を得られる。 | 定員の多い部屋を優先し、同じ定員なら台帳で先の部屋を先に出したい。 | 台帳の順を同点の決め手として使うには、どう書けばよいでしょうか。 | コードと図。順序は組を追加順に出す → 比較結果が `0` の 2 枠は順を保つ → 先頭または上位だけを取る。 | 安定ソート | 問15・問16 | 新方式 |
| 1-3-3 | `l3-map-results/t3-update-conditionally` | 条件を満たしたときだけ記録を更新する | `const previous = checkInByRoom.get(room); if (previous === undefined \|\| minute > previous) checkInByRoom.set(room, minute);` で、同じ部屋に `510, 490, 540` が来たとき `540` を残せる。最初の位置を残すなら `!map.has(room)` で初回だけ書ける。 | 部屋ごとに最初に現れた位置や、いちばん新しい受付時刻を残したい。 | いつ台帳を書き換えるかを、部屋ごとにどう決めればよいでしょうか。 | コードと図。順序は `has` で初回だけ書く → `get` で古い記録を確認して更新。最後に既存の集計と上位抽出につなぐ。 | ReadonlyMap | 問19・問20・応用問題 `q01-map` | 新方式 |

問15 の解答例はループで最大を追います。比較を `>` にすると同点で置き換えません。動画では問16 と同じ並べ方から先頭を選ぶ形を見せます。1-3-3 は `get`・`has`・`set` を導入済みです。応用問題は、空白で区切って小文字にした単語の集計、同点順を保つ上位、2 つの集計の合算、文字数ごとのグループです。読み取り専用の入力は `ReadonlyMap`、返す Map は別に作ります。入力由来の `constructor` や `__proto__` と普通のオブジェクトのプロトタイプが関わる理由は、応用の説明欄に向け、キー用の枠を持つ Map の図で示します。

## 第 2 単元 q02 Set

この単元が終わると、受講者は、重複を除き、集合の有無を使って、候補を選んだり処理済みのものを覚えたりできます。

単元は `u02-set`、7 トピック、予定時間は 2.5 時間です。`SRC-typescriptbook-builtin-api-set` と MDN の Set を、重複、追加順、所属の確認の根拠に使います。

### レッスン 2-1 重複のない集まりを作る

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2-1-1 | `l1-set-basics/t1-create` | 同じ値を 1 件にして数える | `new Set<string>(["画面", "机", "画面"])` の `.size` は `2` で、元の `.length` の `3` より少ないので重複ありと分かる。 | 設備の希望に同じ項目が何回か届いています。必要な設備の種類数を知りたい。 | 重なった希望をまとめ、重複があったことも確かめるにはどう書けばよいでしょうか。 | コードと図。2 枚目の「画面」の札は枠を増やさず、件数の 3 と 2 を並べる。 | Set, 集合 | 問1〜問3 | 新方式 |
| 2-1-2 | `l1-set-basics/t2-to-array` | 重複を除いた結果を配列に取り出す | `[...new Set([12, 2, 12])].sort((a, b) => a - b)` は `[2, 12]`、`[...new Set("ABAC")].join("")` は `"ABC"` になる。 | 重複を除いた備品番号を小さい順に、設備の略号を届いた順に掲示したい。 | 重複を除いた集まりを、並べ替えたり文字にしたりするにはどう書けばよいでしょうか。 | コードと図。順序は展開して配列へ → 数の並べ替え → 文字列を渡すと文字ごとに入り、同じ展開から文字をつなげる。 | — | 問4・問5 | 新方式 |
| 2-1-3 | `l1-set-basics/t3-copy-edit` | 有無を見てコピーの選択を切り替える | `const draft = new Set(fixtureCodes); if (draft.has("画面")) draft.delete("画面"); else draft.add("画面");` で、元が `["画面", "机"]` なら変更後は `["机"]`、元が `["机"]` なら `["机", "画面"]` になる。 | 確定済みの設備一覧を残し、予約案で設備の選択を切り替えたい。 | 選ばれていたら外し、無ければ足すにはどう書けばよいでしょうか。 | コードと図。順序はコピーと `has` → `delete` と `add` を分岐の両側に置く。 | Set.has, Set.add, Set.delete | 問6〜問8 | 新方式 |

Set の `size` とコピーは Map で見た形を使います。2-1-2 は集合にしたあとで配列へ戻す 1 本です。2-1-3 で Set 用の `has` を示してから、集合の比較に進みます。

### レッスン 2-2 候補を合わせる・選ぶ

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2-2-1 | `l2-set-operations/t1-union` | どちらかにある候補を集める | `new Set([...morning, ...afternoon])` で、`["画面", "机"]` と `["マイク", "画面"]` から `["画面", "机", "マイク"]` の順で得られる。 | 午前と午後の予約から、準備する設備の一覧を作りたい。 | 両方の希望をまとめ、同じ設備を 1 回だけ並べるにはどう書けばよいでしょうか。 | コードと図。左の札を置き、右はまだ無い札だけが後ろに増える。 | 和集合 | 問9 | 新方式 |
| 2-2-2 | `l2-set-operations/t2-membership-filter` | 別の集合にあるかで候補を選ぶ | `new Set([...morning].filter((code) => afternoon.has(code)))` で共通の `["画面"]` を得られる。条件を反転すると左だけの `["机"]`、右だけの `["マイク"]` と合わせると `["机", "マイク"]` になる。 | 両枠で使う設備と、片方だけで準備する設備を区別したい。 | 別の時間帯にも希望があるかで、設備をどう選び分ければよいでしょうか。 | コードと図。順序は `has` の札を通す → `!has` で左だけ取る → 左右を替えて同じ選別を行い、左だけの後ろに右だけを足す。 | 共通部分, 差集合, 対称差 | 問10〜問12・問16 | 新方式 |

2-2-2 は `filter` に渡す有無の条件を替える 1 本です。問16 は両方にある文字を左の初出順で `join` します。`Set.prototype.union` などは課題の `ES2022` の型定義に無いため、和・共通・差は展開と `has` で書きます。

### レッスン 2-3 所属を判断に使う

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2-3-1 | `l3-set-checks/t1-all-or-any` | 全部・どれか・同じを判定する | 設備が `["画面", "机"]` のとき、`["画面", "マイク"].every((code) => roomFixtures.has(code))` は `false`、同じ条件の `some` は `true`。別の集合と `size` が同じで全要素が入っていれば同じ集まりと判定できる。 | 必須設備が全部あるか、候補の設備が一つでもあるか、別室と同じ設備かを調べたい。 | 個別の有無を使って、設備の一覧どうしを比べるにはどう書けばよいでしょうか。 | コードと図。順序は各札の真偽値 → `every` と `some` → 件数と全件の確認。空の候補では `every` が `true` と示す。 | 部分集合 | 問13〜問15・問20 | 新方式 |
| 2-3-2 | `l3-set-checks/t2-seen` | 見た項目を記録して次の判断に使う | `if (visitedCodes.has(code)) continue; visitedCodes.add(code); chosenCodes.push(code);` をループ内で使い、`["R2", "R1", "R2"]` を `["R2", "R1"]` にできる。重複側で `return code` すれば最初に再登場した `"R2"` を返せる。 | 複数の予約票を前から読み、同じ設備や予約番号を何度も処理せずに進めたい。 | いまの項目を前に見たかを、どう覚えておけばよいでしょうか。 | コードと図。順序は確認 → 初回だけ追加 → 同じ判定で停止や初回の票の保存に切り替える → 二重ループで各票の設備を読む。 | — | 問17〜問19・応用問題 `q02-set` | 新方式 |

問18 は ID の Set で最初の人を選び、問19 はタグを投稿順に読みます。問19 のテストは並びを含む結果を見ます。二重の `for...of` と `Set.add` で同じ結果になります。応用問題は 07章の `<T>` と `readonly T[]` を使い、集めた要素は配列で返します。部分集合の答えは真偽値です。説明欄は 1 万件ずつの配列で、`includes` の最悪の走査と、Set を一度作って `has` を最大 1 万回呼ぶ形の差を考えます。実装内での比較回数は固定しません。

## 第 3 単元 q03 Date

この単元が終わると、受講者は、予約日時をローカル時刻で作り、日付と時刻を必要な形にして、前後や暦の日数を調べられます。

単元は `u03-date`、9 トピック、予定時間は 2.75 時間です。`SRC-typescriptbook-builtin-api-date` と `SRC-mdn-js-date` を日時の作成と操作に使います。桁そろえと暦の日数には MDN の `padStart` と `Date.UTC` も参照します。

### レッスン 3-1 現地の暦を読む

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3-1-1 | `l1-calendar-parts/t1-local-date` | 年月日の部品で現地の日付を作る | `const bookingAt = new Date(2026, 5 - 1, 12, 9);` から `getFullYear()` は `2026`、`getMonth() + 1` は `5`、`getDate()` は `12`、`getHours()` は `9` と読める。年月日だけで作り直すと同じ日の時は `0` になる。 | 5 月 12 日の朝の予約を作り、当日分の集計用に同じ日の始まりも作りたい。 | 画面の年月日を現地の日時にし、日時から日付の部品を読むにはどう書けばよいでしょうか。 | コードと図。順序は月を 1 減らして作る → 年月日と時を読む → 年月日だけで作り直して時を読む。作り直しに渡す月は 0 始まりのまま示す。 | Date, ローカル時刻, 月番号 | 問1〜問3・問16 | 新方式 |
| 3-1-2 | `l1-calendar-parts/t2-weekday` | 曜日の番号を使う | `new Date(2026, 4, 16).getDay()` は `6` なので、曜日の配列から `"土"` を読み、`day === 0 \|\| day === 6` で週末と判定できる。 | 予約票に曜日を出し、週末の予約も判別したい。 | 日付から、曜日を表示や判定に使える形で得るにはどう書けばよいでしょうか。 | コードと図。順序は日曜が 0 の 7 枠 → `getDay` の番号 → 曜日の文字と週末の印。 | getDay | 問4・問5 | 新方式 |

3-1-1 の問16 は時分秒とミリ秒を省いた数値引数で深夜を作ります。元の Date はそのままです。3-1-2 では `getDate` の日付と `getDay` の曜日を同じカレンダーで示し、配列の添字に `??` を使う形は 02章の既習として使います。

### レッスン 3-2 予約日時を動かす・表示する

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3-2-1 | `l2-edit-and-display/t1-copy-shift` | コピーの暦を進める | `const proposal = new Date(bookingAt.getTime()); proposal.setDate(proposal.getDate() + 1);` で 6 月 30 日 22 時の予約から 7 月 1 日 22 時の案を作れる。同じ元から時を `setHours(... + 3)` で進めると 7 月 1 日 1 時になる。 | 元の予約を残して、翌日の同じ時間や 3 時間あとを提案したい。 | 元の日時を残し、月や日をまたいで予約をずらすにはどう書けばよいでしょうか。 | コードと図。順序は `getTime` のミリ秒でコピー → `setDate` の繰り上がりと負の増分 → 別のコピーの `setHours`。 | getTime, setDate, setHours | 問6・問7 | 新方式 |
| 3-2-2 | `l2-edit-and-display/t2-format-parts` | 日時の部品をそろえて表示する | `String(bookingAt.getMinutes()).padStart(2, "0")` で分の `5` を `"05"` にし、5 月 12 日 9 時 5 分から `"2026-05-12"`・`"09:05"`・`"2026年5月12日（火）"` の表示を作れる。 | 予約一覧と案内札で、同じ日時をそれぞれの書式で出したい。 | 必要な部品を取り出し、指定の桁や曜日で表示するにはどう書けばよいでしょうか。 | コードと図。順序は時分を読む → `String` と `padStart` で桁をそろえる → 年月日・時分・曜日ありの札に組み立てる。 | getMinutes, padStart | 問8〜問10 | 新方式 |
| 3-2-3 | `l2-edit-and-display/t3-parse-local` | 日付の文字から現地の日時を作る | `/^(\d{4})-(\d{2})-(\d{2})$/.exec(text)` を確かめ、`Number` で部品を読み、`new Date(year, month - 1, day)` で `"2026-05-12"` からローカルの 5 月 12 日 0 時を作れる。`"2026/05/12"` なら `Error` を投げる。 | 入力された日付の文字を、現地のその日の予約に使いたい。 | 日付の形を確かめて、入力した日の始まりにするにはどう書けばよいでしょうか。 | 間違うコード → コードと図。順序は `new Date(text)` に日付だけを渡したときの UTC と地域別の表示 → 桁を照合 → 数値引数で現地の日時を作る。 | UTC | 問11 | 新方式 |

3-2-1 はコピーの暦を動かす 1 本です。`getTime()` は時点を表すミリ秒の数と説明し、出力にはコピー後のローカルの部品を使います。`setHours` は現地の時計を進める操作です。夏時間をまたぐと経過ミリ秒で同じ時間数を足した場合とずれることを補足します。3-2-3 では 04章の正規表現と既習の `throw new Error` を使います。`new Date("2026-04-01")` の結果を同じローカル getter で読むと、収録条件が UTC なら 4 月 1 日 0 時、ロサンゼルスなら 3 月 31 日 17 時です。問11 は指定の文字の形を求めています。実在する日付まで厳密に検査する例は、その判定を含む課題で扱います。

### レッスン 3-3 比べる基準を選ぶ

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3-3-1 | `l3-compare-dates/t1-calendar-match` | 暦の部品だけで基準日と比べる | `a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()` で 5 月 12 日の 9 時と 16 時を同じ日と判定できる。利用開始が 2023 年 5 月 13 日なら、2026 年 5 月 12 日で満 2 年、13 日で満 3 年と出せる。 | 時刻が違っても同じ日の予約をまとめたい。部屋の運用を始めてから丸何年かも知りたい。 | 年月日のどこを比べれば、同じ日か、今年の節目を迎えたかが分かるでしょうか。 | コードと図。順序は年月日を全て比較 → 満年数では年の差を出し、月日が節目の手前なら 1 を引く。 | — | 問12・問15 | 新方式 |
| 3-3-2 | `l3-compare-dates/t2-instant-order` | 時刻の前後を数で比べる | `a.getTime() < b.getTime()` は同じ日の 9 時と 11 時なら `true`。`[...bookingTimes].sort((a, b) => a.getTime() - b.getTime())` で `[11, 9, 10]` 時の予約を `[9, 10, 11]` 時の順にし、最大をループで選ぶと元の 11 時の Date を返せる。 | 予約の開始順を並べ、いちばん遅い開始時刻を見つけたい。 | 分まで含めて前後を比べるには、何を基準にすればよいでしょうか。 | コードと図。順序は `getTime` を同じ線の位置に載せる → 比較で後の値を選ぶ → コピーを数値の比較関数で並べる。 | — | 問13・問19・問20 | 新方式 |
| 3-3-3 | `l3-compare-dates/t3-calendar-distance` | 時刻を外して暦の日数を数える | `const calendarMark = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());` を使い、`(calendarMark(b) - calendarMark(a)) / (24 * 60 * 60 * 1000)` で 5 月 12 日 23 時から翌日 1 時までを `1` 日、逆順を `-1` 日とできる。 | 予約が日付を何日またいだかを数えたい。 | 過ぎた時間の長さと分けて、暦の日数をどう数えればよいでしょうか。 | コードと図。順序はローカルの年月日を取る → UTC の日付の目盛りに置く → 1 日分のミリ秒で割る。 | Date.UTC | 問14 | 新方式 |

3-3-1 は時刻を除いて部品を比べる 1 本です。問15 は誕生日の当日に満年齢が 1 増えます。3-3-2 は問19 の空配列で `undefined` を返し、選んだ Date は元の要素のまま返します。3-3-3 は Date の時点の差と、年月日を目盛りに置き直した差を分けます。解答例のローカル深夜の丸めともテストの入力では結果が一致します。動画の 4 桁の年は 2026 年に固定します。`Date.UTC` と数値引数の `new Date` は年 0〜99 を 1900〜1999 と解釈します。

### レッスン 3-4 月の境目を使う

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3-4-1 | `l4-month-boundaries/t1-last-day` | 翌月の 0 日から月末を求める | `new Date(2026, 5, 0).getDate()` で 5 月の日数 `31`、`new Date(2028, 2, 0)` の月と日から `2` 月 `29` 日を読める。既存の日時から作るなら `new Date(d.getFullYear(), d.getMonth() + 1, 0)` と書ける。 | 月ごとに予約受付の最終日を決めたい。 | 月によって日数が違うとき、月の最後を求めるにはどう書けばよいでしょうか。 | コードと図。順序は翌月 1 日の枠から 1 枠手前の 0 日 → 月末の Date と日数 → 繰り上がりと年またぎをカレンダーで確認。 | — | 問17・問18・応用問題 `q03-date` | 新方式 |

応用問題の移動・整形は 3-2-1・3-2-2、曜日は 3-1-2、日付差は 3-3-3 で見せた形を使います。応用の説明欄は範囲外の日の繰り上がりを 3-2-1 のカレンダーにつなげます。収録では時差を含む日時文字列を出力として使う場面を、3-2-3 の固定条件の比較に限ります。

## 第 4 単元 q04 Error

この単元が終わると、受講者は、予約を受けられない理由をエラーの種類や追加の情報で伝え、受け取った失敗を条件に応じて扱えます。

単元は `u04-error`、9 トピック、予定時間は 2.75 時間です。`SRC-typescriptbook-builtin-api-error` と `SRC-typescriptbook-statements-exception` を例外の基礎に使います。MDN の Error、エラーの各プロパティ、`AggregateError` を種類と記録の根拠にします。

### レッスン 4-1 入力の失敗を見分ける

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4-1-1 | `l1-error-kinds/t1-reject-input` | 入力の失敗に合う例外を投げる | `if (typeof minutes !== "number") throw new TypeError("分数は数で指定します");`、範囲外では `throw new RangeError("30〜120分で指定します");` と書ける。`"60"` は `TypeError`、`150` は `RangeError`、`60` は `60` を返せる。必ず中断する受付関数は `: never` と書ける。 | 予約時間を受け付けるとき、数でない値と、予約できる時間の範囲外を区別して伝えたい。 | 受付を止める理由に合う種類を選ぶには、どう書けばよいでしょうか。 | コードと図。順序は既習の `throw new Error` と `never` → 値の種類で `TypeError` → 数の範囲で `RangeError`。 | TypeError | 問1・問3・問4 | 新方式 |
| 4-1-2 | `l1-error-kinds/t2-selective-catch` | 種類を確かめ、扱える例外だけ拾う | `catch (failure) { if (failure instanceof SyntaxError) return null; throw failure; }` を使い、`JSON.parse("{")` の失敗を `null` にし、ほかの例外は外へ届けられる。種類を分類するときは `new RangeError(...)` を `"RangeError"` にできる。 | 予約票の文字が読めないときは入力をやり直してもらい、別の故障は処理の外へ知らせたい。 | 受け取った失敗が、ここで扱える種類かどうかをどう見分ければよいでしょうか。 | 間違うコード → コードと図。順序は壊れた JSON で `SyntaxError` を示す → すべてを `null` にする分岐を直す → 分類では個別の種類から `Error` へ進む。 | SyntaxError | 問5・問6 | 新方式 |

問1 の `never` は 04章の既習です。`RangeError` は 04章で範囲外を示すために使いました。ここで `TypeError` を並べ、失敗の種類を選びます。4-1-2 では `JSON.parse` が壊れた JSON に対して投げる例外を見せたあと、その型を `instanceof` で判定します。問5 は `unknown` で値を受け、問6 は一般の `Error` の分岐を具体的な種類よりあとに置きます。

### レッスン 4-2 エラーに受付の情報を載せる

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4-2-1 | `l2-custom-errors/t1-extend-error` | 受付に必要な情報を持つエラーを作る | `class BookingFieldError extends Error` に `readonly field: string` を持たせ、`super(detail)` のあと `this.name = "BookingFieldError"` と項目を設定する。作った値から `"roomCode"`、`"部屋番号が空です"`、`"BookingFieldError"` を読める。 | 予約票のどの欄で失敗したかを、案内文と一緒に伝えたい。 | 理由の文に加えて、入力欄の情報を運ぶにはどう書けばよいでしょうか。 | コードと図。順序は既習のクラスの継承 → 親が持つ `message` → 子の `field` と `name`。 | 独自エラー | 問7・問8 | 新方式 |
| 4-2-2 | `l2-custom-errors/t2-subtypes` | 親子のエラーから案内を選ぶ | `RoomUnavailable extends BookingCodeError` を定義し、`new RoomUnavailable("A1")` は子にも親にも `instanceof` が `true` になると確かめる。子を先に判定して `"この部屋は使えません"`、残りの親では `code` を含む案内を返せる。 | 部屋が使えないときは専用の案内にし、ほかの受付の失敗は番号で知らせたい。 | 同じ系統のエラーをひとまとめに扱いつつ、特定の種類をどう分ければよいでしょうか。 | コードと図。順序は子が親にも当たる図 → 子を先に判定 → 親の追加項目で区別 → 受付番号から子と親のどちらを作るか決める。 | — | 問9〜問12 | 新方式 |
| 4-2-3 | `l2-custom-errors/t3-log-record` | 届いた理由を記録用の形にそろえる | `failure instanceof Error ? { name: failure.name, message: failure.message } : { name: "Unknown", message: String(failure) }` で、`"再確認"` を受けたとき `{ name: "Unknown", message: "再確認" }` を作れる。独自エラーのときは設定した種類と理由を残せる。 | 受付で受け取った失敗を、同じ 2 欄の記録にして残したい。 | 届く値の種類が決まっていなくても、どうやって記録をそろえればよいでしょうか。 | コードと図。順序は `instanceof Error` で確認 → 理由の文を選ぶ → 種類を添えてオブジェクトにする。 | — | 問2・問20 | 新方式 |

問7・問8 の `readonly` と `super` は 06章の既習です。4-2-2 で使う親と子のクラスは定義を添えます。問9〜問12 では各雛形に定義済みの `HttpError`・`NotFoundError` を使います。問10 は子クラスに加えて、通常の `HttpError` で `status === 404` の場合も含みます。問12 は子、親、一般の `Error`、その他の順に判定します。問20 の返り値はオブジェクトです。例では `JSON.stringify` を呼ばず、問2 の未知の値向けの文言と問20 の `String` の使い分けは補足で触れます。

### レッスン 4-3 失敗を次の処理へ渡す

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4-3-1 | `l3-pass-failures/t1-cause-chain` | エラーに残した原因をたどる | `new Error("予約できません", { cause: priorFailure })` で元の理由を持たせ、`while (current instanceof Error && current.cause !== undefined) { current = current.cause; }` で原因が `"設備記録が空です"` ならその文字列までたどれる。 | 画面では短く案内し、問い合わせのときには最初の失敗を知りたい。 | 理由を付けて伝え直したとき、どうすれば元まで戻れるでしょうか。 | コードと図。順序は既習の `cause` で札をつなぐ → `unknown` から 1 段ずつたどる → 原因を持たない札や文字列で止まる。 | 原因の連鎖 | 問13・問14 | 新方式 |
| 4-3-2 | `l3-pass-failures/t2-return-outcome` | 失敗時の結果を呼び出し側に返す | `try { return readCapacity(); } catch { return 0; }` で失敗時に `0` を使える。同じ境界で `{ ok: true, value: readCapacity() }` と `{ ok: false, error: … }` を選ぶと、定員 `0` と読み取りの失敗を区別できる。 | 定員が読めないとき、予備の扱いで続ける画面と、失敗を表示する画面を作りたい。 | 同じ読み取りで、失敗をどういう結果として渡せばよいでしょうか。 | コードと図。順序は代わりの数 → 成功と失敗の札 → `Error` 以外で失敗した場合は `String` で理由をそろえる。 | — | 問15・問16 | 新方式 |

問13 は包んだ `Error` を返し、問14 の原因の終点は文字列などの `Error` 以外にもなります。`current: unknown` は `instanceof` のあとだけ `cause` を読みます。例は循環のない鎖を使います。4-3-2 は 03章の Result 型と 04章の例外処理を同期のコールバックで使います。

### レッスン 4-4 終了を記録し、失敗を集める

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4-4-1 | `l4-close-and-collect/t1-finally` | 受付の終わりを必ず記録する | `try { return readCapacity(); } finally { bookingLog.push("受付終了"); }` で、成功時は定員 `6`、失敗時は同じ例外が外へ届き、どちらでもログに `"受付終了"` が 1 件残る。 | 定員の取得が成功しても失敗しても、確認が終わったことを記録したい。 | 結果を呼び出し元に渡す前に、同じ終了処理をするにはどう書けばよいでしょうか。 | コードと図。戻り値と例外の矢印がどちらも `finally` を経由する。 | — | 問18 | 新方式 |
| 4-4-2 | `l4-close-and-collect/t2-aggregate` | 失敗を集めてまとめて伝える | 候補を一件ずつ検査して `failures.push(failure)` で集め、失敗があれば `throw new AggregateError(failures, "予約を確認してください");` と書ける。2 件失敗なら `.errors.length` は `2` になる。 | 複数の予約欄を最後まで調べ、一回の案内で直す箇所を伝えたい。 | 途中の失敗を残しながら、検査を最後まで続けるにはどう書けばよいでしょうか。 | コードと図。順序はループ内で既知の失敗を集める → 一覧を返す形 → 呼び出し元へ 1 つの例外で渡し `.errors` を読む。 | AggregateError | 問17・問19・応用問題 `q04-error` | 新方式 |

4-4-1 は既習の `finally` を、結果をそのまま渡すコールバックに使います。問17 は個々の `message` と未知の失敗向けの文を集めます。問19 は負数ごとの `RangeError` をまとめて投げます。応用問題では、独自エラーを使ってメールと年齢を両方調べます。失敗は `AggregateError` に入れず Result 型の `errors` に残します。想定外の失敗は 4-1-2 と同じように投げ直し、案内文は 4-2 の形で作ります。

## 第 5 単元 q05 import と export

この単元が終わると、受講者は、予約画面で使う値と型をファイル間で受け渡し、使う側の公開口を保ちながら定義を分けられます。

単元は `u05-modules`、10 トピック、予定時間は 3.25 時間です。`SRC-typescriptbook-import-export-require` と MDN の `import`・`export`・モジュールガイドを、公開・読み込み・再公開の根拠に使います。例の実行は課題の環境にそろえます。

### レッスン 5-1 名前を付けて受け渡す

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5-1-1 | `l1-named-exports/t1-named-values` | 名前付きで公開した値を使う | `room-rules.ts` の `export const FLOOR_LABEL = "東棟"` と `export function seatsPerRow() { return 6; }` を `import { FLOOR_LABEL, seatsPerRow } from "./room-rules"` で読み、`"東棟: 1列6席"` を出せる。 | 予約の一覧と詳細の両方で、同じ棟の名前と座席の決まりを使いたい。 | 別ファイルにある公開済みの値を、名前で選んで使うにはどう書けばよいでしょうか。 | コードと図。順序は `export` を付けた宣言 → 相対パスでファイルを指定 → 同じ名前を波かっこで選んで出力。最後にアロー関数やクラスにも同じ公開の印を付ける。 | モジュール, 名前付きエクスポート, 相対パス | 問1・問2・問6・問17〜問20 | 新方式 |
| 5-1-2 | `l1-named-exports/t2-export-list` | 公開する名前を末尾にまとめる | `const morningSeats = 6; const eveningSeats = 10; export { morningSeats, eveningSeats };` と書き、使う側が 5-1-1 の形で読み込むと合計 `16` を得られる。 | ファイルの最後を見れば、外から使える項目が分かるようにしたい。 | 定義した名前を一か所で選んで公開するにはどう書けばよいでしょうか。 | コードと図。末尾のリストで公開した札だけが右のファイルに届く。 | エクスポートリスト | 問4 | 新方式 |
| 5-1-3 | `l1-named-exports/t3-alias` | 公開名や読み込むときの名前を変える | `export { internalCapacity as reservedSeats }` と `import { reservedSeats as seatsForBooking } from "./room-rules"` で、公開側の `internalCapacity` を使う側の `seatsForBooking` として読み、値 `6` を得られる。 | 内部の名を保ったまま予約向けの名前で公開し、使う画面では画面に合う名前で読みたい。 | 同じ値に付く名前を、ファイルの境目でどう変えればよいでしょうか。 | コードと図。順序は公開側の `as` で名前を変える → 利用側の `as` でローカル名を変える。値の札は同じ色にする。 | as, 別名 | 問5・問7 | 新方式 |

問6・問18・問19 は共有ファイルの値を使い、既習の `map`・`join`・テンプレートリテラル・`Math.round` で結果を作ります。問17・問20 は宣言の前に `export` を付ける形です。問20 のクラスは雛形に定義済みです。`get` のアクセサーを解説の前提にはせず、教材例は 06章で扱ったクラスの宣言を公開します。問4 は定義を保って末尾で公開し、問5・問7 は `as` の向きを 2 ファイルで確かめます。

### レッスン 5-2 値の受け取り方と型を選ぶ

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5-2-1 | `l2-import-forms/t1-default` | ファイルの既定の公開を受け取る | `export default bookingHeading` で関数を公開し、使う側で `import headingForBooking from "./booking-heading"` と書く。`headingForBooking("A1")` は `"A1の予約"` を返す。 | 見出しを作る専用ファイルから、そのファイルの主な処理を使いたい。 | ファイルの既定の 1 つを手元の名前で受け取るには、どう書けばよいでしょうか。 | コードと図。順序は左の `default` 枠 → 右の波かっこなしの読み込み → 左右で異なる名前から同じ定義を指す。 | デフォルトエクスポート | 問8・問16 | 新方式 |
| 5-2-2 | `l2-import-forms/t2-namespace` | 公開した値をひとまとまりで読む | `import * as roomRules from "./room-rules"` で読み、`roomRules.FLOOR_LABEL` が `"東棟"`、`roomRules.seatsPerRow()` が `6` になる。 | 予約画面で使う決まりが増えても、どのファイルの値か分かるようにしたい。 | 公開されている値を、一つのまとまりとして使うにはどう書けばよいでしょうか。 | コードと図。複数の公開名が右側の 1 枠にまとまり、ドットで中身を一つ選ぶ。 | 名前空間, import * as | 問9 | 新方式 |
| 5-2-3 | `l2-import-forms/t3-types` | 型だけをファイル間で受け渡す | `export type BookingSlot = { roomCode: string }` を `import type { BookingSlot } from "./booking-types"` で読み、`const slot: BookingSlot = { roomCode: "A1" };` から `"A1"` を出せる。 | ファイルが違っても、予約枠の項目名と型をそろえたい。 | データの形だけを別ファイルから使うには、どう書けばよいでしょうか。 | コードと図。順序は左で型を公開 → 右で `import type` → 名前付きの値と同じリストに入れるなら `import { type BookingSlot, … }`。実行時に残る値の札と型検査で使う札を並べる。 | export type, import type | 問3・問10 | 新方式 |

問10 は `readonly Product[]` から最小の商品を返し、空なら `undefined` です。選択は既習のループと数の比較で足ります。5-2-1、5-2-2、5-2-3 は、公開した値の名前と使う側の名前を見せたあとで扱います。型の読み込みは実行に残らないことを 5-2-3 で確かめます。

### レッスン 5-3 既存の定義を再公開する

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5-3-1 | `l3-re-export/t1-values` | 元の値を公開口から渡す | `export { seatsPerRow as seatsInRow } from "./room-rules"` で公開口を作り、利用側から `seatsInRow()` を呼ぶと `6`、元の関数と `===` で比べると `true` になる。`export { default as bookingHeading } from "./booking-heading"` で既定の値も名前付きで渡せる。 | 予約画面用の公開口から、別ファイルで定義した関数を使えるようにしたい。 | 定義を書き直さずに、別のファイルから同じ値を公開するにはどう書けばよいでしょうか。 | コードと図。順序は名前を保った再公開 → `as` で別名 → 元の名前が `default` の場合。公開元と公開口の 2 枠を先に、利用側と出力を次に見せる。 | 再エクスポート | 問11〜問13 | 新方式 |
| 5-3-2 | `l3-re-export/t2-types` | 型を公開口から渡す | `export type { BookingSlot } from "./booking-types"` と書くと、使う側が公開口から `import type { BookingSlot }` で読み込め、予約枠の `roomCode` が `"A1"` の値を検査できる。 | 予約画面から使う値と同じ公開口で、予約枠の形も使えるようにしたい。 | 型だけを定義元から公開口へ渡すにはどう書けばよいでしょうか。 | コードと図。順序は型だけの再公開 → 値も同じ元にある例では `export { type BookingSlot, … } from …`。使う側に実行用の型の値は増えないことを札で示す。 | 型の再エクスポート | 問14 | 新方式 |

5-3-1 は同じ値を別の公開口へ渡す 1 本です。問11・問12 のテストは元の関数と同一であることを確かめます。問13 は元の関数名と呼び出しの結果を確かめます。`as` とデフォルトは 5-1-3・5-2-1 の既習です。5-3-2 の問14 は型の再公開です。値と型が混ざる書き方を最後に 1 行見せ、総合問題でも使えるようにします。

### レッスン 5-4 窓口を保ってファイルを分ける

| ID | パス | テーマ (題) | ゴール | やりたいこと | 問い | 見せ方 | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5-4-1 | `l4-split-module/t1-namespace` | まとまりを一つの名前で再公開する | `export * as roomRules from "./room-rules"` と公開口に書き、使う側で `import { roomRules } from "./booking-entry"` と読むと `roomRules.FLOOR_LABEL` は `"東棟"` になる。 | 予約画面の公開口から、部屋の決まりのまとまりを一つの名前で使えるようにしたい。 | 別ファイルで公開されている一式を、そのまままとまりで渡すにはどう書けばよいでしょうか。 | コードと図。5-2-2 の名前空間の枠を公開口に移し、右の利用側は名前付きで受け取る。 | export * as | 問15 | 新方式 |
| 5-4-2 | `l4-split-module/t2-keep-entry` | 定義を移しても公開口を保つ | `booking-rules.ts` に規則、`booking-caption.ts` に既定の表示関数、`booking-slots.ts` に型と予約一覧の処理を置く。`booking-entry.ts` の再公開により、従来の場所から読み込んだ `captionForSlot("A1")` が `"A1の予約"` と返る。 | 予約の規則、表示、一覧処理を別々に直せるようにしたい。すでに使っている画面からは、今までと同じ名前で呼びたい。 | 定義を役割ごとに移しても、使う画面の読み込み先をどう保てばよいでしょうか。 | コードと図。順序は規則の名前付き公開 → 表示の既定公開 → 一覧側で使う値の読み込み → 元の公開口に再公開を置き、同じ呼び出しと出力を確認。1 場面に 2 ファイルずつ並べる。 | — | 応用問題 `q05-modules-price`・応用問題 `q05-modules-format`・応用問題 `q05-modules-cart`・総合問題 `q05-modules` | 新方式 |

5-4-2 の例では、移動先から元の公開口へ戻って読み込まないように、一覧側から規則と表示の定義元へ矢印を引きます。課題は価格、表示、カートの 3 ファイルに移し、元のファイルには 3 行の再公開を置きます。カートだけは個数の検査を足します。`Number.isInteger` と `extends Error` は既習です。追加する `ValidationError` はカートのファイルで名前付き公開し、元の公開口のテストが確かめる公開名には足しません。カートの合計にある `reduce` は元のコードに含まれ、そのまま移します。総合問題のテストは関数の同一性、公開名、再公開した型を確かめます。解説欄では名前付きとデフォルトの違いを説明します。

## 発展問題

単元は `u100-extra`（2 問）で、予定時間は 1 時間です。通常の 5 単元を終えたあとに調べながら解きます。トピックとトピックを指す `after` は設けません。

- **発展1 `e01-json`。** 外から来た JSON を `unknown` で受け、利用者とイベントの形を確かめます。2 空白の字下げ、文字列からの Date の復元と無効日時の判定、UTC の日時文字列での書き出しも扱います。`SRC-mdn-js-json-parse-20261204`・`SRC-mdn-js-json-stringify-20261204`・`SRC-mdn-js-date-to-isostring` を参照します。
- **発展2 `e02-regexp`。** 郵便番号、ハッシュタグ、電話番号、ログの抽出、名前の変換を正規表現で扱います。名前付きキャプチャグループと `g` フラグ付き `test` の `lastIndex` は調べて確かめます。`SRC-typescriptbook-builtin-api-regexp`・`SRC-mdn-js-regexp-reference-20261204` を参照します。

## 参照元の登録状況

### 登録済み

- Map のキー、操作、走査は `SRC-typescriptbook-builtin-api-map`、同点順の保持は `SRC-mdn-js-array-sort-20261203` を使います。
- Set の重複、追加順、所属は `SRC-typescriptbook-builtin-api-set` を使います。
- ローカル時刻の作成と操作は `SRC-typescriptbook-builtin-api-date`・`SRC-mdn-js-date`、発展の UTC の文字列表現は `SRC-mdn-js-date-to-isostring` を使います。
- 例外と継承は `SRC-typescriptbook-builtin-api-error`・`SRC-typescriptbook-statements-exception`・`SRC-typescriptbook-object-oriented-class-class-inheritance` を使います。プロパティと種類は `SRC-mdn-js-error-constructor-20261205`・`SRC-mdn-js-error-name-20261204`・`SRC-mdn-js-error-message-20261204`・`SRC-mdn-js-error-cause-20261204`・`SRC-mdn-js-rangeerror-20261204`・`SRC-mdn-js-syntaxerror-20261204` を使います。
- モジュールの公開と読み込みは `SRC-typescriptbook-import-export-require` を使います。
- JSON と正規表現は `SRC-mdn-js-json-parse-20261204`・`SRC-mdn-js-json-stringify-20261204`・`SRC-typescriptbook-builtin-api-regexp`・`SRC-mdn-js-regexp-reference-20261204` を使います。

### 登録が要る資料

- Map の操作と追加順。[MDN Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- 組からオブジェクトへの変換。[MDN Object.fromEntries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries)
- Set の重複・追加順・検索。[MDN Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- 日付だけの文字列の UTC 解釈、数値引数の月番号と繰り上がり、UTC の日数の目盛り。[MDN Date() constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date)・[MDN Date.UTC()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC)
- 日時の数字の桁そろえ。[MDN String.prototype.padStart()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart)
- エラーの親クラス、型の違い、複数の理由の集約。[MDN Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)・[MDN TypeError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError)・[MDN AggregateError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError)
- 名前付き・デフォルト・名前空間・別名・再公開。[MDN import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)・[MDN export](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export)・[MDN JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

## 動画の絵コンテ

- 44 本の絵コンテを各トピックの `video.json` に収録する予定です。`brief.goal` は表のゴールに対応させます。場面と問いは表の「やりたいこと」「問い」を元にします。会議室予約の同じ例をコードと出力で追います。
- 場面の `sources` に根拠となる引用を記録します。単元で使う資料は `references.json` に記録します。絵コンテを作ったら `video:verify-sources` で引用を確かめ、生成した静止画と動画を確認してからアップロードします。
- 日付だけの文字列は `TZ=UTC` と `TZ=America/Los_Angeles` で比較します。ほかの場面の年月日や時分は固定のローカル部品を読みます。診断番号や診断文を画面に載せる場合は、絵コンテを作るときに課題の設定と TypeScript 7.0.2 で確かめます。
- 単元とステージの予定時間は絵コンテを作るときに記録します。

## 章全体の予定時間

| 単元 | トピック数 | 予定時間 |
| --- | --- | --- |
| q01 `u01-map` | 9 | 2.75 時間 |
| q02 `u02-set` | 7 | 2.5 時間 |
| q03 `u03-date` | 9 | 2.75 時間 |
| q04 `u04-error` | 9 | 2.75 時間 |
| q05 `u05-modules` | 10 | 3.25 時間 |
| 通常の 5 単元 | 44 | 14 時間 |
| 発展問題 `u100-extra` | 0 | 1 時間 |

通常の 5 単元は 14 時間です。発展問題の 1 時間を含め、章全体の予定時間は **15 時間**です。現在の `stage.json` の `plannedHours` は 9 時間です。
