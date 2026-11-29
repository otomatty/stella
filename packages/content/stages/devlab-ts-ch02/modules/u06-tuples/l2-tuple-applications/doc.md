---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-tuple]
---

# レッスン6-2 文字列を分ける・関数の戻り値をタプルにする

## このレッスンの目標

- [ ] split で棚のラベルを分け、結果の配列の要素を説明できる
- [ ] 分割代入に既定値を書き、要素がないときに入る値と変数の型を説明できる
- [ ] アロー関数の戻り値にタプルの型を書き、map で組の配列を作れる

## 6-2-1 文字列を区切って配列にする

> **split は、区切りの文字で分けた文字列の配列を返します。**

町の図書室で、棚のラベル `"A-3"` から棚と段の情報を取り出します。このラベルは棚 A の 3 段目を表しています。

`split` は文字列のメソッドです。丸かっこの中に区切りの文字を渡すと、その文字で分けた配列を返します。

```ts
// 棚 A の 3 段目を表すラベルを用意する
const label = "A-3";
// ハイフンで分けた文字列の配列を表示する
console.log(label.split("-"));
// => ["A", "3"]
```

区切りの `"-"` 自体は結果に入りません。`"3"` は数値ではなく、文字列のままです。戻り値の型は `string[]` で、要素の個数は型からは分かりません。

```ts
// 区切りが二つあるラベルを分けて表示する
console.log("児童書-A-3".split("-"));
// => ["児童書", "A", "3"]
// 区切りのないラベルを分けて表示する
console.log("A".split("-"));
// => ["A"]
```

区切りが二つあると、三つの要素になります。区切りがなければ、元の文字列が一つだけ入った配列を返します。

## 6-2-2 取り出せないときの値を決める

> **分割代入の変数に = で既定値を書くと、要素が無いときにその値が入ります。**

分けた配列から、棚を `shelf`、段を `level` に取り出します。課題では `strict: true` と `noUncheckedIndexedAccess: true` が有効です。この設定では、`string[]` から取り出した変数の型は `string | undefined` になります。

タプルと違い、`string[]` の型では要素の個数が決まっていません。たとえば `"A"` を分けた配列には、二つ目の要素がありません。その可能性を残したまま、二つの文字列の組として返そうとするとエラーになります。

```ts
// 棚と段を文字列の組として返そうとする関数
function parseLabel(label: string): [string, string] {
  // 要素がない可能性を残したまま取り出す
  const [shelf, level] = label.split("-");
  // 両方の要素で、undefined を返す可能性がエラーになる
  return [shelf, level];
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

このエラーは `shelf` と `level` のそれぞれに出ます。`label.split("-")` の結果を `parts` という変数に入れた場合も、`parts[0]` の型は `string | undefined` です。

取り出した値が `undefined` のときに使う値を、既定値と呼びます。変数名の後ろに `=` と値を書きます。先ほどの関数を、次のように書き換えます。

```ts
// 棚のラベルから、棚と段の組を返す関数
function parseLabel(label: string): [string, string] {
  // 要素がなければ「なし」を入れて取り出す
  const [shelf = "なし", level = "なし"] = label.split("-");
  // 二つの文字列を組にして返す
  return [shelf, level];
}
// 棚と段がある場合を表示する
console.log(parseLabel("A-3"));
// => ["A", "3"]
// 段がない場合を表示する
console.log(parseLabel("A"));
// => ["A", "なし"]
```

`"A-3"` では、二つとも要素があるので既定値を使いません。`"A"` では二つ目が `undefined` になるため、`level` に `"なし"` が入ります。

既定値を指定した `shelf` と `level` は、どちらも `string` です。そのため、`[string, string]` の組として返せます。

このあと、問12〜問19を解きます。

## 6-2-3 アロー関数の戻り値に型を書く

> **アロー関数は、引数のかっこの後ろに戻り値の型を書けます。**

背表紙のラベルの幅を決めるため、題名と文字数の一覧を作ります。ここでは、貸出回数の代わりに文字数を数値として持ちます。一組の型は、同じ `[string, number]` です。

`map` で組を作り、いったん `rows` に入れて返します。アロー関数の戻り値に型を書かないと、次のコードはエラーになります。

```ts
// 題名と文字数の組の配列を返そうとする関数
function withLengths(titles: readonly string[]): [string, number][] {
  // アロー関数の戻り値の型を指定せず、変数に入れる
  const rows = titles.map((title) => [title, title.length]);
  // 変数の型が戻り値の型に合わず、エラーになる
  return rows;
  // エラー: Type '(string | number)[][]' is not assignable to type '[string, number][]'.
  // Type '(string | number)[]' is not assignable to type '[string, number]'.
  // Target requires 2 element(s) but source may have fewer.
}
```

`rows` の型は `(string | number)[][]` です。文字列か数値を要素に持つ配列を、さらに配列にまとめた型です。一組が二つの要素を持つことや、それぞれの位置の型までは決まっていません。

アロー関数の引数のかっこの後ろ、`=>` の前に `: [string, number]` を書きます。先ほどの関数を、次のように書き換えます。

```ts
// 題名から、題名と文字数の組の配列を返す関数
function withLengths(titles: readonly string[]): [string, number][] {
  // 各アロー関数が返す組の型を指定して、一覧を作る
  const rows = titles.map((title): [string, number] => [title, title.length]);
  // タプルの配列になった一覧を返す
  return rows;
}
// 二冊の題名と文字数を表示する
console.log(withLengths(["海の図鑑", "川の音"]));
// => [["海の図鑑", 4], ["川の音", 3]]
```

`title` の型は、元の配列から `string` と分かります。アロー関数が返す型を指定すると、`rows` は `[string, number][]` になります。後ろの `[]` は、組を要素に持つ配列を表します。

`return titles.map(...)` と直接返す場合は、外側の関数の戻り値の型が伝わるため、この例ではアロー関数の戻り値の型を省いてもエラーになりません。

このあと、問20と応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 配列の分割代入](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)
- [サバイバルTypeScript: 分割代入引数](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)
- [サバイバルTypeScript: タプル](https://typescriptbook.jp/reference/values-types-variables/tuple)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q06 タプル」の残りの問題に取り組みます。
