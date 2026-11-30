# 開発ラボG 第1部 03章 ユニオン型とそのほかの型 — カリキュラム

8 単元・10 レッスン・48 トピックと、発展問題の単元 1 つです。課題は q01〜q08 (各 20 問と応用問題または総合問題 1 問) と発展問題 2 問の計 170 問です。問題の中身は変えません。動画は 48 本とも未作成で、あとから 1 本ずつ入れます。

## 作り方の方針

1. **新しい書き方 1 つにトピック 1 つ。** 02章と同じく、動画 1 本で書き方を 1 つ見せ、その書き方を使う問題を出します。問題の `after` には必要な最後のトピックの ID を書き、問題の番号順と逆転させません。既習の書き方だけで解ける後続問題も、前の問題より前のトピックへ戻しません。
2. **動画 1 本にゴールを 1 つ決めます。** 下の表のゴールは作る側の目標です。絵コンテの `brief.goal` に写します。スライドの `takeaway` も 1 文にし、その文で扱えない新しい書き方は別のトピックに分けます。
3. **章を通して題材は「町の図書室」です。** 本、会員、貸出、予約、閲覧席、棚を例にします。問題と同じ関数名や、問題と同じ型・プロパティの組み合わせは使いません。成功・失敗の例も、問題の `value`・`error` の組を写さず、貸出日数の `days` と案内文の `message` などにします。
4. **実物を見せます。** スライドは 4〜6 枚で、コードは各ブロックだけで動き、`console.log` と処理行のコメントで結果を追える形にします。処理はコメントを除いて 5 行以内とし、確認に必要な定義は補います。エラーは TypeScript 7.0.2 (課題の環境 `ts-test-02` と同じ) の `strict`・`noUncheckedIndexedAccess` で実際に出る英語の文を使います。トップレベルの変数名に `name`・`status`・`length` は使いません。
5. **01章・02章で習った書き方を再導入しません。** `type`、オプションプロパティ、`??`、`readonly`、スプレッド、配列の添字、`filter` などは既習として使います。語彙台帳はステージごとなので、`requires` には 03章の先行トピックで導入した語だけを書きます。ユニオン型とリテラル型は 01章では推論結果として見ただけなので、この章で導入します。実行時の `typeof` と型を書く位置の `typeof` は区別して説明します。

## 02章までに無く、03章で説明が要る書き方

03章の全 170 問の解答例・雛形のコメントと型・テストを照合しました (2026-11-30)。既習の構文そのものではなく、新しい組み合わせとして説明するものも含めます。

| 書き方 | 最初に要る問題 | 説明するトピック |
| --- | --- | --- |
| 引数に書く `string \| number`、`typeof` と早期 `return` による絞り込み | q01 問1・問3 | 1-1-1・1-1-2 |
| 戻り値に書くリテラル型のユニオン | q01 問7 | 1-1-3 |
| `number \| "不明"` のような型と等価比較、数値のリテラル型 | q01 問10・問17 | 1-1-5 |
| `\|\|` の右側での型の絞り込み | q01 問14 | 1-1-6 |
| 文字列を候補と比べて、候補の型または `undefined` を返す | q02 問2 | 2-1-3 |
| `?.`、`null`、メソッド・添字・入れ子へのオプショナルチェーン | q03 問1・問2・問5・問6 | 3-1-1〜3-1-5 |
| `null` を返す型、`null` と `undefined` の両方の確認 | q03 問8・問11 | 3-2-1・3-2-2 |
| `readonly (string \| undefined)[]` のかっこ | q03 問12 | 3-2-3 |
| `Date` と `toISOString()` による UTC の日時表現 | q03 問20 | 3-2-4 |
| 判別可能なユニオン型、種類による絞り込み、`switch`・`case`、`Math.PI` | q04 問1 | 4-1-1〜4-1-4 |
| 判別用の値と対応するプロパティをそろえて返す | q04 問5 | 4-1-5 |
| `true` と `false` を判別用の値にする | q04 問16 | 4-1-6 |
| 成功と失敗を戻り値で表し、失敗を呼び出し元へ返す | q05 問1・問6・問9 | 5-1-1・5-1-3・5-1-4 |
| `&&` の右側での型の絞り込み | q05 問17 | 5-1-5 |
| `&` で型を合わせる、3 つ以上の交差、交差した型の配列 | q06 問1・問11・問12 | 6-1-1・6-1-4・6-1-5 |
| `as const`、候補を持つ配列に `some` で文字列を照合する | q07 問1・問9 | 7-1-1・7-1-3 |
| `typeof` 型演算子と `(typeof SHELVES)[number]` | q07 問10 | 7-2-1・7-2-2 |
| `keyof typeof` でキーの型を作る | q07 問12 | 7-2-3 |
| `as const` の値から戻り値のリテラル型が推論される | q07 問16 | 7-2-5 |
| 変化しないときは元の値を返し、変化するときは次の状態を作る | q08 問1 | 8-1-1 |
| 元の状態の値から次の値を計算する、共通の値を引き継ぐ | q08 問8・問14 | 8-1-2・8-1-3 |
| 名前を付けた状態のユニオンと成功・失敗の戻り値を組み合わせる | q08 総合問題 | 8-1-4・8-1-5 |

## 問題の並びについて気づいたこと (問題は変えていません)

- **q01 問7** は型を表す文字列を返し、テストは `string` より狭いリテラル型のユニオンを確かめます。設計案のリテラル型の導入は問10の前だったため、1-1-3 を追加し、問7〜問9をそのあとに置きました。型エイリアスの振り返りと、数値に特定の文字列を混ぜる説明は分けて残します。問17の数値リテラルも 1-1-5 で扱います。
- **q01 問14** の解答例は `\|\|` の右で数値だけが残ることを使います。`if` による絞り込みから一足飛びにならないよう、1-1-6 を追加しました。`&&` の右での絞り込みは q05 問17の前で扱います。
- **q02 問13 `resolveTheme`** は `"system"` の場合を先に返すと、残りが `"light" \| "dark"` になる問題です。1-1-2・1-1-5 の絞り込みを組み合わせる練習で、新しいトピックは要りません。q02 は 3 トピックですが、21 問の演習を含むため予定時間は 1.5 時間にします。
- **q03 問2** は `null` とメソッドへのオプショナルチェーンが同時に出ます。1 本で両方を導入せず、`null` を説明する 3-1-2 と、`text?.toUpperCase()` を使う 3-1-3 に分けました。問5の `text?.[0]` は、文字列自体が無い場合だけでなく空文字列でも `undefined` になります。
- **q03 問20** の `toISOString().slice(0, 10)` は UTC の日付です。手元の地域の日付を取り出す方法としては教えません。有効な `Date` と年が 4 桁の例に絞り、`new Date("2026-11-30T00:00:00Z")` のように時差の解釈が曖昧でない値を使います。応用問題自体は `Date` を使いませんが、単元末に置く決まりに合わせて `after` は 3-2-4 にします。
- **q04 問1・問3** の解答例は `Math.PI` を使います。01章・02章の教材と解答には無かったため、円周率を読む 4-1-4 を追加し、問1の前に置きました。図形の型を写す例は使わず、図書室の丸い閲覧机の周囲の長さなどで説明します。`switch` の各 `case` で `return` して、ユニオンの全候補を扱えば末尾の `return` が不要なことは 4-1-3 で扱います。雛形の「詳しくは04章」という趣旨の案内は書き換えず、ここでは必要な形に絞ります。
- `switch` は 04章 (`devlab-ts-ch04`) の単元 `u02-switch` の主題でもあります。03章 q04 の解答例が使うため、4-1-3 では各 `case` を `return` で終える形だけを先に見せます。語彙台帳はステージごとなので、04章を組み直すときに改めて導入してかまいません。
- **q06 問11** は既に 3 つの型を `&` でつなぎ、問12・問13はその配列を使います。設計案の「型に名前を付ける」を問14の前に置くだけでは不足するため、3 つの型を合わせる 6-1-4 と、`readonly (Titled & Shelved)[]` を読む 6-1-5 を追加しました。
- **q07 問9** は `as const` の配列に `string` を渡して照合します。`includes` が受け取る型は候補のリテラル型に限られるため、`some((shelf) => shelf === text)` を見せます。ここで返す `boolean` だけで呼び出し元の `text` が候補の型になるとは教えません。問10の型を読む前に、実行時の `typeof` と型演算子を分ける 7-2-1 を追加しました。応用問題の雛形にある「07章」という参照も今回は変更しません。
- **q08 問8** の `dim` は元の明るさを使って次の値を計算します。設計案ではこの説明のあとが問10からだったため、8-1-2 のあとを問8〜問13に直しました。問14以降は共通の題名を引き継ぎ、状態を戻す際は不要になるプロパティを残さないことも確かめます。
- **q08 総合問題** のためのトピックは、状態の型に名前を付ける 8-1-4 と、移れたかどうかを返す 8-1-5 に分けました。後者は既習の判別・失敗の早期返却・絞り込み後のスプレッドを組み合わせます。新しい状態に不要なプロパティは、必要なものだけを写して取り除きます。
- **発展問題** は `satisfies` と `enum` からの書き換えを含みます。02章と同じくトピックを設けず、個別の出典を調べながら解く位置付けにします。通常の 8 単元で新しい構文まで説明済みであるとは扱いません。

## 表の読み方

ID は単元・レッスン・トピックの順です。パスは各単元の `modules/<単元>/` からの相対パスです。「導入する語」は `slides.md` の `introduces` に書く語です。「あとに出す問題」は、次の作業で `task.json` の `after` にその行の ID を書く問題です。「—」はそのトピックだけでは問題を出さないことを表します。動画はすべて「未作成」です。

予定時間は 02章を目安に、4〜6 本を 1.5 時間、7〜9 本を 1.75 時間、10 本以上を 2 時間とします。q02 は前述のとおり 1.5 時間、発展問題は 1 時間です。通常の 8 単元で 12.5 時間、発展問題を含めて 13.5 時間になります。

## 第 1 単元 q01 型エイリアスとユニオン型

この単元が終わると、受講者は、複数の型を受け取る関数を書き、値を確かめてからその型の操作を使えます。

単元は `u01-type-alias-union`、6 トピック、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-union`・`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard`・`SRC-typescriptbook-values-types-variables-literal-types`・`SRC-typescriptbook-values-types-variables-type-alias` です。ユニオンの型注釈、制御フローによる絞り込み、リテラル型、型への命名をそれぞれのページで確認します。

### レッスン 1-1 型をつなぐ・確かめる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 1-1-1 | `l1-union-types/t1-union-parameter` | 文字列か数値を受け取る | 引数の型に `string \| number` と書き、文字列でも数値でも受け取れる会員番号を `String(id)` で文字列にできる。 | ユニオン型 | 問1・問2 | 未作成 |
| 1-1-2 | `l1-union-types/t2-typeof-narrowing` | typeof で型を確かめて分ける | `if (typeof id === "number")` の中で数値の操作を使い、その分岐で `return` したあとは文字列の操作を使える。 | typeof・型の絞り込み | 問3〜問6 | 未作成 |
| 1-1-3 | `l1-union-types/t3-return-literal-union` | 決まった値だけを返す型を書く | 戻り値に `"紙の会員証" \| "電子の会員証"` と書き、分岐ごとにその候補を返す関数を作れる。 | リテラル型 | 問7〜問9 | 未作成 |
| 1-1-4 | `l1-union-types/t4-union-alias` | ユニオン型に名前を付ける | `type MemberId = string \| number;` を書き、2 つの関数の引数に同じ型を使える。 | — | — | 未作成 |
| 1-1-5 | `l1-union-types/t5-literal-in-union` | 決まった値と比べて分ける | `type PageCount = number \| "未調査"` の値を `=== "未調査"` で分け、残りを数値として扱える。 | — | 問10〜問13 | 未作成 |
| 1-1-6 | `l1-union-types/t6-or-narrowing` | またはの右側で残った型を使う | `pages === "未調査" \|\| pages <= 100` の右側では `pages` が数値に絞られることを説明できる。 | — | 問14〜問20・応用問題 | 未作成 |

1-1-2 では、分岐で返す値が文字列と数値になる関数の戻り値にも `string | number` を書けることを確認します。1-1-5 の比較に使う候補には数値も使えるので、`1 | 2 | 3` という型の読み方も同じリテラル型の例として見せます。`type` は 02章の振り返りで、語を再導入しません。

## 第 2 単元 q02 リテラル型のユニオン

この単元が終わると、受講者は、候補が決まった引数と戻り値の型を書き、入力文字列が候補に含まれるかを確かめられます。

単元は `u02-literal-unions`、3 トピック、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-literal-types`・`SRC-typescriptbook-values-types-variables-union`・`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard` です。候補の型、戻り値の型、等価比較の分岐での絞り込みを使います。

### レッスン 2-1 候補を型にする

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 2-1-1 | `l1-literal-unions/t1-literal-union` | 決まった文字列だけを受け取る | `type Shelf = "絵本" \| "図鑑" \| "小説";` を引数の型に使い、候補に無い文字列を渡すとエラーになることを説明できる。 | — | — | 未作成 |
| 2-1-2 | `l1-literal-unions/t2-return-literal` | 候補の中から返す | 戻り値の型を `Shelf` にし、`if` の分岐で候補の文字列を返せる。 | — | 問1 | 未作成 |
| 2-1-3 | `l1-literal-unions/t3-parse-literal` | 文字列を候補に絞り込む | `text === "絵本" \|\| text === "図鑑" \|\| text === "小説"` と確かめて、`Shelf \| undefined` を返す関数を書ける。 | — | 問2〜問20・応用問題 | 未作成 |

2-1-2 では候補以外の文字列を返すとエラーになる例を見せます。2-1-3 では、必要なら既習の `trim()`・`toLowerCase()` で整えた変数を比較します。

## 第 3 単元 q03 null と undefined

この単元が終わると、受講者は、値が無い可能性を型で表し、有無を確かめるかオプショナルチェーンを使って値を扱えます。

単元は `u03-null-undefined`、9 トピック、予定時間は 1.75 時間です。出典は `SRC-typescriptbook-values-types-variables-object-optional-chaining`・`SRC-typescriptbook-values-types-variables-undefined-vs-null`・`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard`・`SRC-typescriptbook-values-types-variables-union`・`SRC-typescriptbook-values-types-variables-array-readonly-array`・`SRC-typescriptbook-values-types-variables-array-array-operations`・`SRC-typescriptbook-builtin-api-date`・`SRC-mdn-js-date-to-isostring` です。最初の 2 ページは `?.` と値が無い場合、制御フローのページは明示的な有無の確認、配列のページは読み取り専用と `filter`、Date のページは日時の値、MDN は UTC と返される文字列の形式に使います。

### レッスン 3-1 値が無い場合に読み取りを止める

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-1-1 | `l1-optional-chaining/t1-optional-chaining` | 無いかもしれない値のプロパティを読む | `string \| undefined` の題名に `bookTitle?.length ?? 0` と書き、値が無いときは 0 を使える。 | ?.・オプショナルチェーン | 問1 | 未作成 |
| 3-1-2 | `l1-optional-chaining/t2-null` | null で値が無いことを表す | `string \| null` と書いた題名にも `bookTitle?.length ?? 0` を使えることを説明できる。 | null | — | 未作成 |
| 3-1-3 | `l1-optional-chaining/t3-optional-method` | 値があるときだけメソッドを呼ぶ | `shelfCode?.toUpperCase() ?? "未登録"` と書き、文字列があるときだけ大文字にできる。 | — | 問2〜問4 | 未作成 |
| 3-1-4 | `l1-optional-chaining/t4-optional-index` | 無いかもしれない文字列の添字を読む | `shelfCode?.[0]` で先頭の文字を読み、文字が無い場合は `??` で補える。 | — | 問5 | 未作成 |
| 3-1-5 | `l1-optional-chaining/t5-nested-optional` | 入れ子のプロパティを ?. でたどる | `{ shelf?: { name: string } }` の値から `book.shelf?.name` を読める。 | — | 問6・問7 | 未作成 |

`?.` が読み取りを止めるのは左の値が `null` または `undefined` のときです。`null` は意図的な不在を表す値として例に使いますが、あらゆる API がその使い分けに従うとは言い切りません。

### レッスン 3-2 無い値を返す・確かめる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-2-1 | `l2-return-and-check/t1-return-null` | 見つからないときは null を返す | 戻り値を `number \| null` にして、`index === -1 ? null : index` を返せる。 | — | 問8〜問10 | 未作成 |
| 3-2-2 | `l2-return-and-check/t2-check-both` | null と undefined の両方を確かめる | `value === null \|\| value === undefined` の場合を先に返し、残った値を文字列として扱える。 | — | 問11 | 未作成 |
| 3-2-3 | `l2-return-and-check/t3-union-array` | 無いかもしれない要素の配列を書く | `readonly (string \| undefined)[]` と要素の型をかっこで囲み、`filter((title) => title !== undefined)` で値のある要素を残せる。 | — | 問12〜問19 | 未作成 |
| 3-2-4 | `l2-return-and-check/t4-date-text` | 日付を「年-月-日」の文字列にする | 有効で年が 4 桁の `Date` を `toISOString().slice(0, 10)` で UTC の「年-月-日」の文字列にできる。 | Date・toISOString | 問20・応用問題 | 未作成 |

3-2-2 は `!== null && !== undefined` と両方が存在する側を確かめる形も、同じ有無の判定として確認します。3-2-3 では `readonly (number | null)[]` にもかっこが必要なことと、既習の `for-of` の中で `!== null` と比べられることを補います。3-2-4 の日時の生成は実行例の準備として示し、無効な日時や年が 4 桁に収まらない日時は扱いません。既習の有無の扱いを合わせ、`returnedAt?.toISOString().slice(0, 10) ?? "未返却"` のように、日付が無ければ同じチェーン上の文字列処理も行われない形を確認します。

## 第 4 単元 q04 判別可能なユニオン型

この単元が終わると、受講者は、種類ごとに形が違うオブジェクトを型で表し、種類を確かめてからその形のプロパティを使えます。

単元は `u04-discriminated-unions`、6 トピック、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-discriminated-union`・`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard`・`SRC-typescriptbook-statements-switch`・`SRC-mdn-js-math-pi` です。判別用の文字列・真偽値と絞り込み、`switch` の分岐、円周率の値を各ページで確認します。

### レッスン 4-1 種類を確かめて使う

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-1-1 | `l1-discriminated-unions/t1-tagged-objects` | 種類ごとに形の違うオブジェクトの型 | `{ kind: "book"; pages: number } \| { kind: "dvd"; minutes: number }` と書き、種類を確かめる前に `pages` を読むとエラーになることを説明できる。 | 判別可能なユニオン型 | — | 未作成 |
| 4-1-2 | `l1-discriminated-unions/t2-narrow-by-kind` | kind を比べてその形として使う | `if (item.kind === "book")` の中で `item.pages` を読める。 | — | — | 未作成 |
| 4-1-3 | `l1-discriminated-unions/t3-switch` | switch で種類ごとに分ける | `switch (item.kind)` の各 `case` で全候補の値を `return` し、末尾に戻り値を書かずに関数を完成できる。 | switch・case | — | 未作成 |
| 4-1-4 | `l1-discriminated-unions/t4-math-pi` | Math.PI で円周率を使う | 丸い閲覧机の半径から `2 * Math.PI * radius` で周囲の長さを求められる。 | Math.PI・円周率 | 問1〜問4 | 未作成 |
| 4-1-5 | `l1-discriminated-unions/t5-return-tagged` | 種類をそろえて新しいオブジェクトを返す | `{ kind: "dvd", minutes: item.minutes * 2 }` のように、判別用の値とその種類のプロパティをそろえたオブジェクトを返せる。 | — | 問5〜問15 | 未作成 |
| 4-1-6 | `l1-discriminated-unions/t6-boolean-tag` | true と false で見分ける | `{ found: true; shelf: string } \| { found: false; reason: string }` を `if (result.found)` で分けて、それぞれのプロパティを読める。 | — | 問16〜問20・応用問題 | 未作成 |

4-1-3 では各分岐を `return` で終える形に限り、`break` やフォールスルーを増やしません。判別に使うプロパティ名は `kind` に固定された規則ではなく、自分で決められることを 4-1-2 で説明します。

## 第 5 単元 q05 成功と失敗を表す型

この単元が終わると、受講者は、成功と失敗を戻り値の型に含め、成功時だけ値を使い、失敗をそのまま返せます。

単元は `u05-result-types`、5 トピック、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-discriminated-union`・`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard`・`SRC-typescriptbook-statements-exception` です。真偽値で分けるユニオンと制御フローを使い、例外のページは `throw` が呼び出し元へ処理を移すこととの比較にだけ使います。これらを組み合わせた図書室のコード例は教材用に作成します。

### レッスン 5-1 成功したかを戻り値に含める

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-1-1 | `l1-result-types/t1-result-type` | 成功と失敗を 1 つの型で表す | `{ ok: true; days: number } \| { ok: false; message: string }` の型に合う成功と失敗の値を作れる。 | Result 型 | 問1・問2 | 未作成 |
| 5-1-2 | `l1-result-types/t2-read-result` | ok を確かめてから値を読む | `result.ok ? result.days : fallback` と書き、成功したときだけ日数を使える。 | — | 問3〜問5 | 未作成 |
| 5-1-3 | `l1-result-types/t3-return-failure` | 例外を投げずに失敗を返す | 貸出日数の条件を確かめ、満たさなければ `{ ok: false, message: "日数を確認してください" }` を `return` できる。 | — | 問6〜問8 | 未作成 |
| 5-1-4 | `l1-result-types/t4-pass-failure` | 失敗はそのまま返す | `if (!result.ok) { return result; }` と書き、失敗を引き継いだあとの処理で成功時の日数を使える。 | — | 問9〜問16 | 未作成 |
| 5-1-5 | `l1-result-types/t5-and-narrowing` | かつの右側で成功した値を読む | `result.ok && result.days < minDays` の右側では成功の型に絞られていることを説明できる。 | — | 問17〜問20・応用問題 | 未作成 |

Result 型は成功・失敗を表す型の呼び名で、TypeScript の組み込み型ではありません。例の型名は `LoanCheck` とし、ジェネリクスは導入しません。5-1-3 では `throw` との処理の違いを比べますが、`try/catch` の書き方は増やしません。5-1-4 の失敗の形は呼び出し元の戻り値の型にも合っていることを確認します。

## 第 6 単元 q06 インターセクション型

この単元が終わると、受講者は、複数の型をすべて満たす値を型で表し、必要なプロパティを持つ新しいオブジェクトを返せます。

単元は `u06-intersection-types`、6 トピック、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-intersection`・`SRC-typescriptbook-values-types-variables-type-alias`・`SRC-typescriptbook-values-types-variables-array-readonly-array` です。交差はすべての型を満たすこと、型への命名、読み取り専用の配列の書き方を使います。スプレッドは 02章、Date の扱いはこの章の 3-2-4 の復習です。

### レッスン 6-1 型を合わせる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 6-1-1 | `l1-intersection-types/t1-intersection` | & で 2 つの型を合わせる | 引数に `Titled & Shelved` と書き、`title` と `shelf` の両方を読める。 | インターセクション型・& | 問1 | 未作成 |
| 6-1-2 | `l1-intersection-types/t2-build-intersection` | 合わせた型の値を作って返す | 戻り値を `Titled & Shelved` にし、両方のプロパティを持つ `{ title, shelf }` を返せる。 | — | 問2 | 未作成 |
| 6-1-3 | `l1-intersection-types/t3-spread-add` | スプレッドでプロパティを足して返す | `{ ...book, shelf }` を `Titled & Shelved` の値として返せる。 | — | 問3〜問10 | 未作成 |
| 6-1-4 | `l1-intersection-types/t4-three-types` | 3 つの型を合わせる | `Titled & Shelved & Paged` を戻り値の型にし、`{ title, shelf, pages }` を返せる。 | — | 問11 | 未作成 |
| 6-1-5 | `l1-intersection-types/t5-intersection-array` | 合わせた型を配列の要素にする | `readonly (Titled & Shelved)[]` と書き、取り出した各要素の `title` と `shelf` を使える。 | — | 問12・問13 | 未作成 |
| 6-1-6 | `l1-intersection-types/t6-name-intersection` | & でつないだ型に名前を付ける | `type ShelvedBook = Titled & Shelved & { pages: number };` と書き、合わせた型に名前を付けて使える。 | — | 問14〜問20・応用問題 | 未作成 |

6-1-2 では片方のプロパティが足りない値は返せないことを確かめます。6-1-6 では既存の型名だけでなく、その場で書いたオブジェクトの型も `&` でつなげられることを見せます。

## 第 7 単元 q07 as const

この単元が終わると、受講者は、定数に書いた値やキーから型を作り、値と型の候補をそろえて使えます。

単元は `u07-const-assertions`、8 トピック、予定時間は 1.75 時間です。出典は `SRC-typescriptbook-values-types-variables-const-assertion`・`SRC-mdn-js-array-some`・`SRC-typescriptbook-type-reuse-typeof-type-operator`・`SRC-typescriptbook-type-reuse-indexed-access-types`・`SRC-typescriptbook-type-reuse-keyof-type-operator`・`SRC-typescriptbook-values-types-variables-array-readonly-array` です。`as const` の型推論、`some` の判定、値から型を参照する `typeof`、要素の型、キーの型、読み取り専用の配列を各ページで確認します。

### レッスン 7-1 値を候補のまま扱う

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 7-1-1 | `l1-as-const/t1-array-as-const` | 配列に as const を付ける | `["絵本", "図鑑"] as const` の型が `readonly ["絵本", "図鑑"]` になることを説明できる。 | as const | 問1 | 未作成 |
| 7-1-2 | `l1-as-const/t2-object-as-const` | オブジェクトに as const を付ける | `{ short: 7, long: 14 } as const` のプロパティが `readonly` になり、値の型が数値のリテラル型になることを説明できる。 | — | 問2〜問8 | 未作成 |
| 7-1-3 | `l1-as-const/t3-some` | as const の配列に文字列があるかを調べる | `SHELVES.some((shelf) => shelf === text)` と書き、`string` の入力が候補のどれかと等しいかを調べられる。 | some | 問9 | 未作成 |

`as const` は型として書き換えを制限するもので、実行時に値を凍結する操作ではありません。7-1-3 は比較が `true` になる要素が 1 つでもあれば `true` を返すことを示し、`includes(text)` が型エラーになる理由も確認します。

### レッスン 7-2 値から型を作る

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 7-2-1 | `l2-types-from-values/t1-typeof-type` | 定数の型を型の位置で参照する | `type Shelves = typeof SHELVES;` の `typeof` が、実行時の文字列ではなく定数の型を参照することを説明できる。 | typeof 型演算子 | — | 未作成 |
| 7-2-2 | `l2-types-from-values/t2-element-type` | 配列の要素から型を作る | `type Shelf = (typeof SHELVES)[number];` と書き、定数の配列の要素から候補の型を作れる。 | インデックスアクセス型 | 問10・問11 | 未作成 |
| 7-2-3 | `l2-types-from-values/t3-keyof` | オブジェクトのキーから型を作る | `keyof typeof LOAN_DAYS` でキーの型を作り、その型の引数 `kind` で `LOAN_DAYS[kind]` を読める。 | keyof | 問12〜問14 | 未作成 |
| 7-2-4 | `l2-types-from-values/t4-copy-readonly` | 書き換えられる配列にして返す | 読み取り専用の `SHELVES` を `[...SHELVES]` でコピーし、`Shelf[]` として返せる。 | — | 問15 | 未作成 |
| 7-2-5 | `l2-types-from-values/t5-inferred-literal` | 戻り値の型を書かずにリテラル型を返す | `as const` の `LOAN_DAYS` から `LOAN_DAYS[kind]` を返す関数の戻り値が `7 \| 14` に推論されることを説明できる。 | — | 問16〜問20・応用問題 | 未作成 |

`typeof` は 1-1-2 で導入した実行時の演算子と同じ表記ですが、7-2-1 の語彙は「typeof 型演算子」として区別します。7-2-2 の `[number]` は配列を実行時に読む添字ではなく、型から要素の型を参照する書き方です。7-2-4 では元の `SHELVES` はそのまま `Shelf[]` として返せないことを確かめます。添字が実行時の数値なら要素が無い可能性があり、`??` や存在の確認を使う点は 02章と同じです。

## 第 8 単元 q08 状態の切り替え

この単元が終わると、受講者は、現在の状態から次の状態を作り、変えられない場合も含めて戻り値で表せます。

単元は `u08-state-transitions`、5 トピック、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-discriminated-union`・`SRC-typescriptbook-values-types-variables-type-alias`・`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard` です。状態の形をユニオンで表すこと、状態の型への命名、分岐後の絞り込みの根拠に使います。図書室の状態変更はそれらを組み合わせた教材独自の例です。

### レッスン 8-1 状態に合わせて次の値を作る

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-1-1 | `l1-state-transitions/t1-transition` | 次の状態のオブジェクトを返す | 閲覧席の `{ phase: "free" } \| { phase: "taken"; memberCode: string }` を確かめ、移れるときは次の状態を作り、移れないときは元の値を返せる。 | — | 問1〜問7 | 未作成 |
| 8-1-2 | `l1-state-transitions/t2-carry-value` | 前の状態の値から次の状態を作る | 貸出中の `remainingDays` と延長日数を足して、次の `remainingDays` を持つオブジェクトを返せる。 | — | 問8〜問13 | 未作成 |
| 8-1-3 | `l1-state-transitions/t3-keep-common` | どの状態にもある値を引き継ぐ | どの貸出状態にもある `bookTitle` を `bookTitle: loan.bookTitle` と写して、次の状態を作れる。 | — | 問14〜問20 | 未作成 |
| 8-1-4 | `l1-state-transitions/t4-named-states` | 状態ごとに名前を付けてつなぐ | `type Reservation = WaitingReservation \| ReadyReservation;` と書き、名前を付けた状態の型を 1 つのユニオンにできる。 | — | — | 未作成 |
| 8-1-5 | `l1-state-transitions/t5-transition-result` | 移れないときは失敗を返す | 予約の状態を確かめ、移れなければ `{ ok: false, message }`、移れれば `{ ok: true, reservation }` の形で結果を返せる。 | — | 総合問題 | 未作成 |

8-1-1 は元のオブジェクトのプロパティを書き換えず、変化する場合だけ新しいオブジェクトを作ります。8-1-3 は次の状態で使うプロパティだけを写す例にします。8-1-5 は絞り込み後に `{ ...reservation, phase: "ready", shelf }` と既習のスプレッドで次の状態を作る形も使いますが、不要なプロパティを取り除く場面では必要なものだけを明示的に書きます。ゴールは結果を返す 1 つに絞り、型の命名は 8-1-4 に任せます。

## 発展問題

単元は `u100-extra` (2 問) で、02章と同じくトピックは置きません。予定時間は 1 時間のままです。8 単元を終えたあとに解き、トピックを指す `after` は設けません。

出典は `SRC-typescriptbook-values-types-variables-satisfies`・`SRC-typescriptbook-values-types-variables-enum`・`SRC-typescriptbook-values-types-variables-literal-types`・`SRC-typescriptbook-values-types-variables-const-assertion`・`SRC-typescriptbook-type-reuse-keyof-type-operator` です。発展1は `satisfies` で必要な形を確かめながら個別のキーを保つ書き方を調べます。発展2は `enum` とリテラル型・定数オブジェクトを比べて書き換えます。発展問題のための通常トピックや動画は増やしません。

## 動画を作るとき

- 1 本ずつ作り、確かめてから上げます (絵コンテ → `video:verify-sources` → 静止画 → 動画 → アップロード)。
- 絵コンテの `brief.goal` に、上の表のゴールを写します。
- 場面ごとの `sources` には、その単元の出典ページの説明に対応する箇所から引用を書きます。
- スライドとまとめの参考リンクの近くに「説明とコード例は教材用に作成しています。」と書きます。
- 作ったら、表の「動画」を「新方式」に直します。今回はすべて「未作成」のままです。
