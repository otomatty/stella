---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-array-from]
---

# レッスン5-2 並べ替える・書き込む

## このレッスンの目標

- [ ] コピーした配列を sort・reverse で並べ替え、元の並びが残ることを確かめられる
- [ ] 要素があるか確認してコピーの先頭二冊を入れ替え、Array.from で席数ぶんの配列を書ける
- [ ] 数値や本のページ数を比べる比較関数を書き、並べ替えの結果を説明できる

## 5-2-1 コピーしてから並べ替える

> **sort は元の配列を並べ替えるので、コピーしてから呼びます。**

町の図書室で、返却順のほかに題名順の一覧を作ります。`sort` は配列を並べ替え、その配列を返す操作です。戻り値を別の変数に入れても、元の配列そのものが変わります。

何も渡さない `sort()` は文字コード順に比べます。漢字の読みの順とは限りません。次の `titles` は型注釈がなく、型は `string[]` です。

```ts
// 書き換えられる string[] の一覧を用意する
const titles = ["星の地図", "海の図鑑", "森の手紙"];
// 元の一覧を並べ替え、戻り値を受け取る
const sorted = titles.sort();
// 戻り値を表示する
console.log(sorted);
// => ["星の地図", "森の手紙", "海の図鑑"]
// 元の一覧も並べ替わっていることを確かめる
console.log(titles);
// => ["星の地図", "森の手紙", "海の図鑑"]
```

次は、最初の並びからやり直す別の例です。

```ts
// 返却順の一覧を用意する
const titles: readonly string[] = ["星の地図", "海の図鑑", "森の手紙"];
// コピーを作ってから並べ替える
const sorted = [...titles].sort();
// コピーの並びを表示する
console.log(sorted);
// => ["星の地図", "森の手紙", "海の図鑑"]
// 元の返却順を表示する
console.log(titles);
// => ["星の地図", "海の図鑑", "森の手紙"]
```

角かっこの中でコピーを作り、そのコピーに `sort` を呼んでいます。元の返却順を変えずに、並べ替えた一覧を作れます。

読み取り専用の引数では、元の配列に直接 `sort` を呼べません。

```ts
// 読み取り専用の一覧を受け取る関数
function sortedTitles(titles: readonly string[]): string[] {
  // 元の配列を直接並べ替えようとして、型のエラーを確かめる
  titles.sort();
  // エラー: Property 'sort' does not exist on type 'readonly string[]'.
  // コピーした配列なら並べ替えて返せる
  return [...titles].sort();
}
```

エラーになる `titles.sort();` の行を除けば、この関数を書けます。

## 5-2-2 数の大小で並べる

> **sort に比較関数を渡すと、数の大小で並べ替えられます。**

月ごとの貸出冊数を、小さい順に並べます。比較関数なしの `sort()` は、数も文字列として比べます。`10` と `100` は先頭の文字が `1` なので、`9` より前に来ます。

比較関数は、二つの要素を受け取って並ぶ順を決める関数です。`(a, b) => a - b` なら数の小さい順になります。

- 負の数を返すと、`a` が前になります。
- 正の数を返すと、`b` が前になります。
- `0` を返すと、その二つの順は変わりません。

```ts
// 月ごとの貸出冊数を用意する
const counts: readonly number[] = [10, 9, 100];
// コピーを、比較関数なしで並べ替えて表示する
console.log([...counts].sort());
// => [10, 100, 9]
// コピーを、数の小さい順に並べ替えて表示する
console.log([...counts].sort((a, b) => a - b));
// => [9, 10, 100]
```

たとえば `a` が `9`、`b` が `10` なら、差は `-1` です。`a` のほうが前になります。引く順を `b - a` にすると、大きい順になります。

```ts
// 引く順を逆にして、大きい順の一覧を表示する
console.log([...counts].sort((a, b) => b - a));
// => [100, 10, 9]
// 元の月順の一覧を表示する
console.log(counts);
// => [10, 9, 100]
```

どちらもコピーに対して並べ替えるので、元の月順は変わりません。

このあと、問8〜問10を解きます。

## 5-2-3 逆順にする

> **reverse も元の配列を変えるので、コピーしてから逆順にします。**

返却棚の一覧は、古く返ってきた順に並んでいます。新しく返ってきた順に表示するには、`reverse` で要素の順を逆にします。`sort` と同じく、呼び出した配列そのものを変える操作です。

```ts
// 古く返ってきた順に題名を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
// コピーを作り、新しく返ってきた順にする
const recentFirst = [...titles].reverse();
// 新しい一覧を表示する
console.log(recentFirst);
// => ["森の手紙", "星の地図", "海の図鑑"]
// 元の一覧を表示する
console.log(titles);
// => ["海の図鑑", "星の地図", "森の手紙"]
```

次は、最初の並びからやり直し、コピーせずに呼ぶ例です。

```ts
// 書き換えられる string[] の一覧を用意する
const titles = ["海の図鑑", "星の地図", "森の手紙"];
// 元の配列を直接逆順にする
titles.reverse();
// 元の一覧の並びを表示する
console.log(titles);
// => ["森の手紙", "星の地図", "海の図鑑"]
```

`const` で宣言していても、`string[]` の要素の並びは変えられます。返却順を残したい場合は、先にコピーします。

このあと、問11〜問15を解きます。

## 5-2-4 コピーの要素を入れ替える

> **コピーした配列なら、角かっこの番号に代入して要素を書き換えられます。**

返却棚の先頭の二冊を入れ替えます。`readonly string[]` の引数には、直接代入できません。

```ts
// 読み取り専用の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 先頭を書き換えようとして、型のエラーを確かめる
titles[0] = "星の地図";
// エラー: Index signature in type 'readonly string[]' only permits reading.
```

コピーの型は `string[]` なので、番号を指定して書き込めます。次は別の例です。

```ts
// 元の題名の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "森の手紙"];
// 書き換えるためのコピーを作る
const copied = [...titles];
// コピーの先頭の題名を書き換える
copied[0] = "星の地図";
// コピーの題名を表示する
console.log(copied);
// => ["星の地図", "森の手紙"]
// 元の題名を表示する
console.log(titles);
// => ["海の図鑑", "森の手紙"]
```

二冊を入れ替えるには、先に二つの値を取り出します。片方を先に上書きすると、その場所から元の題名を取り出せなくなるためです。

課題の型検査の設定では、`titles[0]` の型は `string | undefined` です。要素がない場合を先に除けば、取り出した値を `string` として代入できます。

```ts
// 先頭の二冊を入れ替えた新しい一覧を返す関数
function swapFirstTwo(titles: readonly string[]): string[] {
  // 先頭の題名を取り出す
  const first = titles[0];
  // 二冊目の題名を取り出す
  const second = titles[1];
  // どちらかがなければ、入れ替えずに返す
  if (first === undefined || second === undefined) {
    // 元と同じ並びのコピーを返す
    return [...titles];
  }
  // 書き換えるためのコピーを作る
  const copied = [...titles];
  // 二冊目の題名を先頭に入れる
  copied[0] = second;
  // 元の先頭の題名を二冊目に入れる
  copied[1] = first;
  // 入れ替えた一覧を返す
  return copied;
}
```

先頭か二冊目がなければ、同じ並びのコピーを返します。二冊ともあれば、控えた題名をコピーへ逆に書き込みます。次は、この関数を使う別の例です。

```ts
// 元の返却順の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 先頭の二冊を入れ替えた結果を表示する
console.log(swapFirstTwo(titles));
// => ["星の地図", "海の図鑑"]
// 元の一覧を表示する
console.log(titles);
// => ["海の図鑑", "星の地図"]
```

このあと、問16〜問18を解きます。

## 5-2-5 同じ値を並べた配列を作る

> **Array.from に長さと関数を渡すと、決まった長さの配列を作れます。**

開室前の閲覧席は、すべて「空き」です。`Array.from` を使って、席の数に合う一覧を作ります。

一つ目の引数には、`length` を持つオブジェクトを渡します。二つ目の引数は、各要素の値を返す関数です。`() => "空き"` は、引数を受け取らずに文字列を返します。

```ts
// 四席ぶんの空き状況を作って表示する
console.log(Array.from({ length: 4 }, () => "空き"));
// => ["空き", "空き", "空き", "空き"]
// 席の数を受け取って、空き状況の一覧を返す関数
function emptySeats(seats: number): string[] {
  // 席の数を長さにし、各要素を「空き」にする
  return Array.from({ length: seats }, () => "空き");
}
```

`{ length: seats }` は、`length` プロパティに引数 `seats` の値を入れています。変数で長さを用意するときも、同じように書きます。

```ts
// 配列の長さを変数で用意する
const size = 4;
// length に size の値を入れ、四席ぶんを表示する
console.log(Array.from({ length: size }, () => "空き"));
// => ["空き", "空き", "空き", "空き"]
```

`{ length: size }` は、`length` プロパティに変数 `size` の値を入れています。

長さが四なら、関数を四回呼びます。毎回「空き」を返すので、同じ文字列が四つ並びます。

参考資料: [MDN Web Docs: Array.from()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/from) の説明と「連番の生成」の例。

このあと、問19・問20を解きます。

## 5-2-6 オブジェクトの配列を並べ替える

> **オブジェクトの配列は、比較関数でプロパティを比べて並べ替えます。**

本の題名とページ数を一緒に持ち、ページ数の少ない順に表示します。引数の型を `readonly Book[]` にすると、各要素の型は `Book` です。比較関数の `a` と `b` も、本のオブジェクトになります。

```ts
// 題名とページ数を持つ本の型を定義する
type Book = { title: string; pages: number };
// 読み取り専用の本の配列を受け取る関数
function sortByPages(books: readonly Book[]): Book[] {
  // コピーを作り、ページ数の少ない順に並べ替えて返す
  return [...books].sort((a, b) => a.pages - b.pages);
}
```

`a.pages` と `b.pages` は数値なので、差を返して大小を比べられます。`Book` 全体ではなく、並びの基準にするプロパティを取り出しています。

```ts
// 返却順に本の一覧を用意する
const books: readonly Book[] = [
  // 最初に返ってきた本
  { title: "海の図鑑", pages: 240 },
  // 二番目に返ってきた本
  { title: "星の地図", pages: 120 },
  // 三番目に返ってきた本
  { title: "森の手紙", pages: 180 },
];
// ページ数で並べ替えた結果を題名だけで表示する
console.log(sortByPages(books).map((book) => book.title));
// => ["星の地図", "森の手紙", "海の図鑑"]
// 元の返却順を題名だけで表示する
console.log(books.map((book) => book.title));
// => ["海の図鑑", "星の地図", "森の手紙"]
```

120、180、240 ページの順になりました。表示には `map` で題名だけを取り出しています。この例は本のプロパティを書き換えず、コピーした配列の順だけを変えます。

このあと、応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)
- [サバイバルTypeScript: 配列のスプレッド構文](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q05 配列を壊さない操作」の残りの問題に取り組みます。
