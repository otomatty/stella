# 開発ラボG 第1部 02章 オブジェクト・配列・タプル — カリキュラム

8 単元・14 レッスン・57 トピックと、発展問題の単元 1 つです。課題は q01〜q08 (各 21 問) と発展問題 (2 問) で、問題の中身は変えていません。動画は 57 本とも未作成で、あとから 1 本ずつ入れます。

## 作り方の方針

1. **新しい書き方 1 つにトピック 1 つ。** 01章と同じく、動画 1 本で書き方を 1 つ見せ、その直後に、その書き方を使う問題を出します。問題の `after` に、その問題までに必要な最後のトピックの ID を書きます。問題の番号順と `after` の順は逆転させません。
2. **動画 1 本にゴールを 1 つ決めます。** 下の表の「ゴール」がそれです。ゴールは作る側の目標で、受講者には見せません。絵コンテ (`video.json`) の `brief.goal` に写します。
3. **章を通して題材は「町の図書室」です。** 本、会員、貸出の記録、棚の在庫を例にします。動画 1 本の中で例を入れ替えません。問題と同じ関数や、問題と同じプロパティの組み合わせは例に使いません (答えを見せないため)。
4. **実物を見せます。** コードと、TypeScript が実際に出すエラーの文を主役にします。たとえ話は、実物より分かりやすくなるときだけ使います。
5. **01章で習った書き方は、説明なしで使います。** 関数、型注釈、`string`・`number`・`boolean`、テンプレートリテラル、`if`、`for`、`for-of` (文字列)、条件演算子、ユニオン型、`undefined`、`throw` などです。02章の語彙台帳 (`introduces`・`requires`) には、02章で導入する語だけを書きます (検査がステージごとのため)。
6. **新しい用語や考え方を見せたら、その直後に確認の問題を出します (2026-12-03 オーナー決定)。** 問題は 3 択で、答えを言ったあとに選択肢を A・B・C の順に一つずつ解説します。考える時間は 5 秒です。

## 01章に無く、02章で説明が要る書き方

問題の解答を全問読んで洗い出しました (2026-11-29)。次の書き方は、01章のスライドにも解答にも出てきません。

| 書き方 | 最初に要る問題 | 説明するトピック |
| --- | --- | --- |
| オブジェクト、オブジェクトの型、省略記法 | q01 問1・問3 | 1-1-1〜1-1-4 |
| 型エイリアス `type` | q01 応用問題 (q03 では問1 から雛形にある) | 1-1-5 |
| `??` | q02 問1 | 2-1-2 |
| `=== undefined`・`!== undefined` で有無を確かめる | q02 問2 | 2-1-3 |
| 配列を `for-of` で回す、`string[]` | q04 問1・問2 | 4-1-1・4-1-2 |
| 配列の添字と `undefined` (`noUncheckedIndexedAccess`) | q04 問3 | 4-1-3 |
| アロー関数 | q04 問5 | 4-2-1 |
| 型注釈つきの変数 (`const result: number[] = [];`) | q04 問17 | 4-3-2 |

## 問題の並びについて気づいたこと (問題は変えていません)

- **q02 問8** の解答例はスプレッド構文 (`{ ...todo, done: true }`) を使いますが、スプレッド構文は次の q03 の主題です。2-1-5 では、スプレッドを使わずにプロパティを写して新しいオブジェクトを作る書き方を見せます (問15 の解答例と同じ形で、問8 もこの書き方でテストに通ります)。
- **q04 問12・問13** の `Math.max(...numbers)` は、配列のスプレッド (q05) より先に出ます。4-3-1 で、引数に広げて渡す使い方だけを先に見せます。
- **q04** は新しい書き方が多い単元です (12 トピック)。レッスンを 3 つに分けます。
- **q07** は新しい構文がほとんどありません。考え方 (型は形で決まる) を 7-1-1 で見せます。
- `task.json` の題のうち、かっこの中身が落ちて意味が取れないものがあります (q03 問6「「山田」の形にする」、q06 問9「「」を返す」、q06 問10、q07 問10)。問題の題を直すと提出の引き継ぎに影響するので、この改訂では直していません。別に直します。

## 表の読み方

ID は単元・レッスン・トピックの順です。パスは各単元の `modules/<単元>/` からの相対パスです。「導入する語」は `slides.md` の `introduces` に書く語です。「あとに出す問題」は、`task.json` の `after` にそのトピックの ID を書く問題です。動画はすべて「未作成」です。

## 第 1 単元 q01 オブジェクトの型

この単元が終わると、受講者は、関連する値をオブジェクトにまとめ、その型を引数と戻り値に書けます。

単元は `u01-object-literal`、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects`・`SRC-typescriptbook-values-types-variables-object-shorthand-property-names`・`SRC-typescriptbook-values-types-variables-type-alias` です。

### レッスン 1-1 オブジェクトの型

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 1-1-1 | `l1-object-literal/t1-object-values` | オブジェクトで値をまとめる | 本の題名とページ数を 1 つのオブジェクトにまとめ、`book.title` の形で値を取り出せる。 | オブジェクト・オブジェクトリテラル | — | 未作成 |
| 1-1-2 | `l1-object-literal/t2-object-type` | オブジェクトの型を引数に書く | 引数の型に `{ title: string; pages: number }` を書き、プロパティが足りない値を渡すとエラーになることを説明できる。 | オブジェクトの型 | 問1・問2 | 未作成 |
| 1-1-3 | `l1-object-literal/t3-return-object` | オブジェクトを作って返す | 戻り値の型にオブジェクトの型を書き、`{ title: title, pages: pages }` を返す関数を書ける。 | — | — | 未作成 |
| 1-1-4 | `l1-object-literal/t4-shorthand` | 名前が同じなら省略して書く | プロパティ名と変数名が同じとき、`{ title, pages }` と短く書ける。 | 省略記法 | 問3〜問20 | 未作成 |
| 1-1-5 | `l1-object-literal/t5-type-alias` | 型に名前を付ける | 何度も書くオブジェクトの型に `type` で名前を付け、引数と戻り値の両方で使える。 | 型エイリアス・type | 応用問題 | 未作成 |

## 第 2 単元 q02 オプションプロパティと readonly

この単元が終わると、受講者は、無くてもよいプロパティと書き換えられないプロパティを型に書き、値が無い場合を扱えます。

単元は `u02-optional-readonly`、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-object-optional-property`・`SRC-typescriptbook-values-types-variables-object-readonly-property`・`SRC-typescriptbook-values-types-variables-undefined-vs-null` です。

### レッスン 2-1 オプションプロパティと readonly

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 2-1-1 | `l1-optional-readonly/t1-optional-property` | 無くてもよいプロパティ | プロパティ名の後ろに `?` を書き、取り出した値の型が `string \| undefined` になることを説明できる。 | オプションプロパティ | — | 未作成 |
| 2-1-2 | `l1-optional-readonly/t2-nullish-coalescing` | 値が無いときの代わりを決める | `member.nickname ?? member.name` のように、`??` の右に代わりの値を書ける。 | ?? | 問1 | 未作成 |
| 2-1-3 | `l1-optional-readonly/t3-check-undefined` | 値があるかを確かめる | `!== undefined` と比べて、値があるときと無いときで処理を分けられる。 | — | 問2〜問6 | 未作成 |
| 2-1-4 | `l1-optional-readonly/t4-readonly-property` | 書き換えられないプロパティ | プロパティ名の前に `readonly` を書き、代入するとエラーになることを説明できる。 | readonly | 問7 | 未作成 |
| 2-1-5 | `l1-optional-readonly/t5-new-object` | 変えるときは新しいオブジェクトを作る | 書き換えたい値だけを変え、ほかの値を写した新しいオブジェクトを返す関数を書ける。 | — | 問8〜問20・応用問題 | 未作成 |

## 第 3 単元 q03 分割代入とスプレッド構文

この単元が終わると、受講者は、オブジェクトから値を取り出す書き方と、一部だけ変えたコピーを作る書き方を使えます。

単元は `u03-destructuring-spread`、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects`・`SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object`・`SRC-typescriptbook-functions-destructuring-assignment-parameters` です。

### レッスン 3-1 分割代入とスプレッド構文

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-1-1 | `l1-destructuring-spread/t1-object-destructuring` | プロパティを変数に取り出す | `const { title, pages } = book;` で、プロパティと同じ名前の変数に値を取り出せる。 | 分割代入 | 問1 | 未作成 |
| 3-1-2 | `l1-destructuring-spread/t2-object-spread` | 一部だけ変えたコピーを作る | `{ ...book, pages: 320 }` で、1 つのプロパティだけを変えた新しいオブジェクトを作れる。 | スプレッド構文 | 問2〜問9 | 未作成 |
| 3-1-3 | `l1-destructuring-spread/t3-spread-order` | 後ろに書いたものが優先される | 2 つのオブジェクトをスプレッドで重ねたとき、同じ名前のプロパティは後ろの値になることを説明できる。 | — | 問10〜問12 | 未作成 |
| 3-1-4 | `l1-destructuring-spread/t4-parameter-destructuring` | 引数の位置で取り出す | `function f({ title }: Book)` と書き、関数の中でプロパティを直接使える。 | — | 問13〜問16 | 未作成 |
| 3-1-5 | `l1-destructuring-spread/t5-rename` | 取り出すときに名前を付け替える | `const { title: label } = book;` で、プロパティとは別の名前の変数に取り出せる。 | — | 問17〜問20・応用問題 | 未作成 |

## 第 4 単元 q04 配列の型

この単元が終わると、受講者は、配列の型を書き、要素を順に処理し、配列から新しい配列や値を作れます。

単元は `u04-array-types`、予定時間は 2 時間です。出典は `SRC-typescriptbook-values-types-variables-array-type-annotation-of-array`・`SRC-typescriptbook-values-types-variables-array-readonly-array`・`SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array`・`SRC-typescriptbook-values-types-variables-array-array-operations`・`SRC-typescriptbook-functions-arrow-functions` です。

### レッスン 4-1 配列の型と要素

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-1-1 | `l1-array-elements/t1-readonly-array` | 書き換えない配列の型 | 受け取るだけの配列の引数に `readonly string[]` を書き、要素を足そうとするとエラーになることを説明できる。 | 読み取り専用の配列・string[] | — | 未作成 |
| 4-1-2 | `l1-array-elements/t2-array-for-of` | 配列の要素を順に取り出す | `for (const count of counts)` で要素を 1 つずつ取り出し、合計を求められる。 | 要素 | 問1・問2 | 未作成 |
| 4-1-3 | `l1-array-elements/t3-array-index` | 番号で要素を取り出す | `titles[0]` で要素を取り出し、要素が無いときは `undefined` になるので `??` で補うことを説明できる。 | — | 問3・問4 | 未作成 |

### レッスン 4-2 配列から新しい配列を作る

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-2-1 | `l2-array-methods/t1-arrow-function` | 短い関数をその場で書く | `(count) => count * 2` の、引数・矢印・返す式の 3 つの部分を指して説明できる。 | アロー関数 | — | 未作成 |
| 4-2-2 | `l2-array-methods/t2-map` | すべての要素を変える | `map` にアロー関数を渡し、要素を 1 つずつ変えた新しい配列を作れる。戻り値の型に `number[]` を書ける。 | map | 問5・問6 | 未作成 |
| 4-2-3 | `l2-array-methods/t3-filter` | 条件に合う要素だけを残す | `filter` に `true` か `false` を返すアロー関数を渡し、合う要素だけの新しい配列を作れる。 | filter | 問7・問8 | 未作成 |
| 4-2-4 | `l2-array-methods/t4-array-search` | 配列の中を探す | 文字列で使った `includes` と `indexOf` を、配列の要素を探すのに使える。 | — | 問9・問10 | 未作成 |
| 4-2-5 | `l2-array-methods/t5-join` | 要素をつないで文字列にする | `join(", ")` で、要素の間に区切りを入れた 1 つの文字列を作れる。 | join | 問11 | 未作成 |

### レッスン 4-3 配列を渡す・組み立てる・調べる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-3-1 | `l3-array-build/t1-spread-arguments` | 配列を引数に広げて渡す | `Math.max(...counts)` で、配列の要素を 1 つずつの引数として渡せる。 | — | 問12〜問16 | 未作成 |
| 4-3-2 | `l3-array-build/t2-push` | 空の配列に要素を足していく | `const result: number[] = [];` と型を書いた空の配列を作り、`push` で要素を足して返せる。 | push | 問17・問18 | 未作成 |
| 4-3-3 | `l3-array-build/t3-for-each` | 位置も受け取ってくり返す | `forEach((count, i) => { ... })` で、要素とその位置を受け取って処理できる。 | forEach | 問19 | 未作成 |
| 4-3-4 | `l3-array-build/t4-every` | すべての要素が条件に合うかを調べる | `every` に真偽値を返す関数を渡し、全部の要素が条件に合うときだけ `true` になる判定を書ける。 | every | 問20・応用問題 | 未作成 |

## 第 5 単元 q05 配列を壊さない操作

この単元が終わると、受講者は、受け取った配列を書き換えずに、足す・除く・並べ替える・入れ替える処理を書けます。

単元は `u05-immutable-arrays`、予定時間は 1.75 時間です。出典は `SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array`・`SRC-typescriptbook-values-types-variables-array-array-operations`・`SRC-typescriptbook-values-types-variables-array-readonly-array` です。

### レッスン 5-1 足す・取り出す・除く

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-1-1 | `l1-new-arrays/t1-array-spread` | 要素を足した新しい配列を作る | `[...titles, title]` で、元の配列を変えずに要素を足した配列を作れる。 | — | 問1・問2 | 未作成 |
| 5-1-2 | `l1-new-arrays/t2-array-slice` | 配列の一部を取り出す | `slice(1)` と `slice(0, -1)` で、先頭や最後を除いた新しい配列を作れる。 | — | 問3〜問5 | 未作成 |
| 5-1-3 | `l1-new-arrays/t3-index-callback` | 位置を使って除く・置き換える | `filter` や `map` に渡す関数の 2 つ目の引数で位置を受け取り、指定した位置の要素だけを除く・置き換える処理を書ける。 | — | 問6・問7 | 未作成 |

### レッスン 5-2 並べ替える・書き込む

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-2-1 | `l2-sort-and-fill/t1-copy-then-sort` | コピーしてから並べ替える | `sort` が元の配列を並べ替えてしまうことを確かめ、`[...titles].sort()` とコピーしてから並べ替えられる。 | sort | — | 未作成 |
| 5-2-2 | `l2-sort-and-fill/t2-compare-function` | 数の大小で並べる | `sort((a, b) => a - b)` の比較関数で、数を小さい順・大きい順に並べられる。 | 比較関数 | 問8〜問10 | 未作成 |
| 5-2-3 | `l2-sort-and-fill/t3-reverse` | 逆順にする | `[...titles].reverse()` で、元の配列を変えずに逆順の配列を作れる。 | reverse | 問11〜問15 | 未作成 |
| 5-2-4 | `l2-sort-and-fill/t4-assign-by-index` | コピーの要素を入れ替える | コピーした配列の `copied[i] = value` に代入して、2 つの要素を入れ替えられる。 | — | 問16〜問18 | 未作成 |
| 5-2-5 | `l2-sort-and-fill/t5-array-from` | 同じ値を並べた配列を作る | `Array.from({ length }, () => value)` で、決まった長さの配列を作れる。 | Array.from | 問19・問20 | 未作成 |
| 5-2-6 | `l2-sort-and-fill/t6-object-array` | オブジェクトの配列を並べ替える | 引数に `readonly Book[]` を書き、比較関数でプロパティを比べて並べ替えられる。 | — | 応用問題 | 未作成 |

## 第 6 単元 q06 タプル

この単元が終わると、受講者は、並び順と型が決まった値の組をタプルの型で書き、分けて取り出せます。

単元は `u06-tuples`、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-tuple`・`SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array`・`SRC-typescriptbook-functions-destructuring-assignment-parameters` です。

### レッスン 6-1 タプルの型と取り出し

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 6-1-1 | `l1-tuple-basics/t1-tuple-type` | 並び順と型が決まった配列 | `[string, number]` と書き、順番や個数が違う値を返すとエラーになることを説明できる。 | タプル | 問1 | 未作成 |
| 6-1-2 | `l1-tuple-basics/t2-array-destructuring` | 配列を変数に分けて取り出す | `const [title, count] = pair;` で、並び順のとおりに変数へ取り出せる。 | — | 問2〜問8 | 未作成 |
| 6-1-3 | `l1-tuple-basics/t3-parameter-destructuring` | 引数の位置で配列を取り出す | `function f([title, count]: [string, number])` と書き、関数の中で要素を直接使える。 | — | 問9〜問11 | 未作成 |

### レッスン 6-2 文字列を分ける・関数の戻り値をタプルにする

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 6-2-1 | `l2-tuple-applications/t1-split` | 文字列を区切って配列にする | `split(" ")` で、区切りの文字で分けた文字列の配列を作れる。 | split | — | 未作成 |
| 6-2-2 | `l2-tuple-applications/t2-destructuring-default` | 取り出せないときの値を決める | `const [last = "", first = ""] = parts;` と書き、要素が無いときに入る値を決められる。 | 既定値 | 問12〜問19 | 未作成 |
| 6-2-3 | `l2-tuple-applications/t3-arrow-return-type` | アロー関数の戻り値に型を書く | `(title, i): [number, string] => [i, title]` と書き、`map` の結果をタプルの配列にできる。 | — | 問20・応用問題 | 未作成 |

## 第 7 単元 q07 構造的型付け

この単元が終わると、受講者は、関数が使うプロパティだけを引数の型に書き、形が合うオブジェクトなら渡せることを説明できます。

単元は `u07-structural-typing`、予定時間は 1.5 時間です。出典は `SRC-typescriptbook-values-types-variables-structural-subtyping`・`SRC-typescriptbook-values-types-variables-object-excess-property-checking`・`SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array` です。

### レッスン 7-1 構造的型付け

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 7-1-1 | `l1-structural-typing/t1-shape-not-name` | 型は形で決まる | 引数の型に `{ title: string }` だけを書いた関数へ、`title` を持つ本も雑誌も渡せることを説明できる。 | 構造的型付け | 問1〜問11 | 未作成 |
| 7-1-2 | `l1-structural-typing/t2-object-array-type` | オブジェクトの配列の型 | `readonly { pages: number }[]` と、要素の型をその場で書いた配列の型を書ける。 | — | 問12〜問17 | 未作成 |
| 7-1-3 | `l1-structural-typing/t3-rest-elements` | 先頭と残りに分ける | `const [first, ...rest] = titles;` で、最初の要素と残りの配列に分けられる。 | — | 問18〜問20 | 未作成 |
| 7-1-4 | `l1-structural-typing/t4-excess-property` | その場で書いたオブジェクトは厳しく確かめられる | 変数に入れたオブジェクトは余分なプロパティがあっても渡せるが、引数にその場で書いたオブジェクトはエラーになることを説明できる。 | 余剰プロパティチェック | 応用問題 | 未作成 |

## 第 8 単元 q08 インデックス型

この単元が終わると、受講者は、キーが前もって決まらない集計を、インデックスシグネチャの型で書けます。

単元は `u08-index-signatures`、予定時間は 2 時間です。出典は `SRC-typescriptbook-values-types-variables-object-index-signature`・`SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object`・`SRC-typescriptbook-functions-arrow-functions` です。

### レッスン 8-1 キーを決めずに値を持つ

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-1-1 | `l1-index-signature/t1-index-signature` | キーを決めずに値を持つ型 | 題名ごとの在庫数のように、キーの名前が決まらないオブジェクトの型を `{ [title: string]: number }` と書ける。 | インデックスシグネチャ | — | 未作成 |
| 8-1-2 | `l1-index-signature/t2-read-by-key` | 変数のキーで値を取り出す | `stock[title]` で値を取り出し、キーが無いときは `undefined` になるので `??` で補える。 | — | 問1・問2 | 未作成 |
| 8-1-3 | `l1-index-signature/t3-computed-key` | 変数をキーにしてプロパティを書く | `{ ...stock, [title]: count }` と角かっこで書き、変数の値をキーにしたプロパティを足せる。 | — | 問3 | 未作成 |

### レッスン 8-2 キーと値を取り出す

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-2-1 | `l2-keys-values/t1-object-keys` | キーの一覧を取り出す | `Object.keys(stock)` で、キーを並べた配列を取り出せる。 | Object.keys | 問4 | 未作成 |
| 8-2-2 | `l2-keys-values/t2-object-values` | 値の一覧を取り出す | `Object.values(stock)` で値を並べた配列を取り出し、`for-of` で合計を求められる。 | Object.values | 問5・問6 | 未作成 |
| 8-2-3 | `l2-keys-values/t3-write-by-key` | 空のオブジェクトに書き足す | 型を書いた空のオブジェクトを作り、`counts[word] = (counts[word] ?? 0) + 1;` で数を積み上げられる。 | — | 問7〜問9 | 未作成 |
| 8-2-4 | `l2-keys-values/t4-object-entries` | キーと値を組で取り出す | `for (const [title, count] of Object.entries(stock))` で、キーと値を同時に取り出せる。 | Object.entries | — | 未作成 |
| 8-2-5 | `l2-keys-values/t5-declare-later` | あとで入れる変数に型を書く | 最大を探すときに、`let top: string \| undefined;` と `let best = -Infinity;` を先に用意できる。 | — | 問10〜問14 | 未作成 |

### レッスン 8-3 まとめる・文字列にする

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-3-1 | `l3-group-and-format/t1-array-values` | 値に配列を持たせる | `{ [shelf: string]: string[] }` の型を書き、キーごとの配列に要素を足した新しい配列を入れられる。 | — | 問15〜問18 | 未作成 |
| 8-3-2 | `l3-group-and-format/t2-entries-to-text` | 組を文字列にしてつなぐ | `Object.entries(stock).map(([title, count]) => ...).join(", ")` で、キーと値を 1 つの文字列にできる。 | — | 問19・問20 | 未作成 |
| 8-3-3 | `l3-group-and-format/t3-arrow-block` | アロー関数の中で場合を分ける | アロー関数の本体を `{ }` で書き、`if` と `return` で要素ごとに返す値を分けられる。 | — | 総合問題 | 未作成 |

## 発展問題

単元は `u100-extra` (2 問) で、01章と同じくトピックは置きません。予定時間は 1 時間のままです。8 単元を終えたあとに解きます。

## 動画を作るとき

- 1 本ずつ作り、確かめてから上げます (絵コンテ → `video:verify-sources` → 静止画 → 動画 → アップロード)。
- 絵コンテの `brief.goal` に、上の表のゴールを写します。
- 場面ごとの `sources` には、その単元の出典のページから写した引用を書きます。
- 作ったら、表の「動画」を「新方式」に直します。
