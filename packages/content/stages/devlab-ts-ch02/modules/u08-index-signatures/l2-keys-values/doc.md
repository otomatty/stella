---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-object-index-signature]
---

# レッスン8-2 キーと値を取り出す

## このレッスンの目標

- [ ] キー・値・組のどれが必要かに応じて、取り出す方法を選べる
- [ ] 型を書いた空のオブジェクトに、頭文字ごとの冊数を書き足せる
- [ ] あとで値を入れる変数の型を書き、空の在庫で返す値を説明できる

## 8-2-1 キーの一覧を取り出す

> **Object.keys は、オブジェクトのキーを並べた配列を返します。**

町の図書室で、扱っている本の題名を案内の一行にまとめます。`Object.keys(stock)` は、題名だけを並べた `string[]` を返します。`Object` は大文字で始め、丸かっこの中に在庫を渡します。`stock.keys()` という呼び方ではありません。

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// キーを並べた配列を受け取る
const titles: string[] = Object.keys(stock);
// 題名の配列を表示する
console.log(titles);
// => ["海の図鑑", "星の地図", "森の手紙"]
// 題名を読点でつないで表示する
console.log(Object.keys(stock).join("、"));
// => "海の図鑑、星の地図、森の手紙"
```

返された値は配列なので、`join` などの配列のメソッドを使えます。星の地図は在庫が 0 冊でも、キーとして登録されているため一覧に入ります。

このあと、問4を解きます。

## 8-2-2 値の一覧を取り出す

> **Object.values は、オブジェクトの値を並べた配列を返します。**

在庫が 0 冊の題名がいくつあるかを数えます。この処理には題名は要らず、冊数だけが必要です。先ほどの在庫から値を取り出します。

```ts
// 冊数だけを配列にして表示する
console.log(Object.values(stock));
// => [2, 0, 5]
```

値はすべて数値なので、この配列の型は `number[]` です。`for-of` で一つずつ見て、0 のときだけ数を増やします。

```ts
// 在庫が 0 冊の題名の数を返す関数
function countSoldOut(stock: { [title: string]: number }): number {
  // 数えた題名の数を 0 から始める
  let emptyTitles = 0;
  // 冊数を一つずつ取り出す
  for (const count of Object.values(stock)) {
    // 0 冊のときだけ数える
    if (count === 0) {
      // 該当する題名の数を 1 増やす
      emptyTitles += 1;
    }
  }
  // 数えた結果を返す
  return emptyTitles;
}
// 在庫が 0 冊の題名の数を表示する
console.log(countSoldOut(stock));
// => 1
```

2 では増やさず、0 で一つ増やし、5 では増やしません。0 冊の題名は一つなので、結果は `1` です。

このあと、問5・問6を解きます。

## 8-2-3 空のオブジェクトに書き足す

> **型を書いた空のオブジェクトには、角かっこのキーに代入して値を書き足せます。**

題名の頭文字ごとに冊数を数え、索引を作ります。どの頭文字があるかは、一覧を見るまで分かりません。まず `const headCounts: { [head: string]: number } = {};` と型を書いた空のオブジェクトを用意します。

角かっこのキーを代入の左側に書くと、そのキーの値を書き込めます。`const` でも、オブジェクトのプロパティには代入できます。

```ts
// 題名の頭文字ごとに冊数を数える関数
function countByHead(titles: readonly string[]): { [head: string]: number } {
  // キーが頭文字、値が冊数の空のオブジェクトを用意する
  const headCounts: { [head: string]: number } = {};
  // 題名を一つずつ取り出す
  for (const title of titles) {
    // 題名の最初の一文字を取り出す
    const head = title.charAt(0);
    // まだない頭文字は 0 から数え、冊数を 1 増やす
    headCounts[head] = (headCounts[head] ?? 0) + 1;
  }
  // 頭文字ごとの冊数を返す
  return headCounts;
}
// 四冊の題名から索引を作って表示する
console.log(countByHead(["海の図鑑", "星の地図", "海の生きもの", "森の手紙"]));
// => { 海: 2, 星: 1, 森: 1 }
```

最初の海では、まだキーがないので `?? 0` で 0 から数えます。二度目の海では、すでにある 1 に足して 2 にします。`?? 0` がない場合を、別の例で確かめます。

```ts
// 頭文字ごとの冊数を入れる空のオブジェクトを用意する
const headCounts: { [head: string]: number } = {};
// 最初に数える頭文字を用意する
const head: string = "海";
// 代わりの値を書かずに足そうとする
headCounts[head] = headCounts[head] + 1;
// エラー: Object is possibly 'undefined'.
```

読み取った値には `undefined` の可能性があります。数値として足す前に、代わりの 0 を補います。

このあと、問7〜問9を解きます。

## 8-2-4 キーと値を組で取り出す

> **Object.entries は、キーと値の組を並べた配列を返します。**

在庫が 0 冊の題名を配列に集めます。今度は、冊数を調べるための値と、結果に残す題名の両方が必要です。`Object.entries` は `[キー, 値]` の組を並べた配列を返します。

```ts
// 最初に用意した在庫から、キーと値の組を取り出す
console.log(Object.entries(stock));
// => [["海の図鑑", 2], ["星の地図", 0], ["森の手紙", 5]]
```

この在庫では、一つの組は `[string, number]` のタプルです。`for (const [title, count] of ...)` と書くと、変数の位置で分割代入できます。組の先頭を `title`、二つ目を `count` で受け取ります。

```ts
// 0 冊の本の題名を配列で返す関数
function soldOutTitles(stock: { [title: string]: number }): string[] {
  // 見つけた題名を入れる空の配列を用意する
  const soldOut: string[] = [];
  // キーと値の組を、題名と冊数に分けて受け取る
  for (const [title, count] of Object.entries(stock)) {
    // 在庫が 0 冊かを調べる
    if (count === 0) {
      // 0 冊の本の題名を足す
      soldOut.push(title);
    }
  }
  // 集めた題名を返す
  return soldOut;
}
// 0 冊の本の題名を表示する
console.log(soldOutTitles(stock));
// => ["星の地図"]
```

冊数が 0 なのは星の地図なので、その題名だけを `push` します。

## 8-2-5 あとで入れる変数に型を書く

> **あとで値を入れる変数は、let に型を書いて先に用意します。**

在庫がいちばん少ない題名を探します。題名はまだ決まっていないので、`let fewest: string | undefined;` と型だけを書きます。初期値を書かない場合、最初の値は `undefined` です。

比較する冊数は `Infinity` から始めます。この例のような有限の冊数より大きい値なので、最初の本で必ず入れ替わります。

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 在庫がいちばん少ない題名を返す関数
function fewestTitle(stock: { [title: string]: number }): string | undefined {
  // 題名が決まるまで undefined の変数を用意する
  let fewest: string | undefined;
  // どの冊数よりも大きい値から比較を始める
  let least = Infinity;
  // 題名と冊数を順に取り出す
  for (const [title, count] of Object.entries(stock)) {
    // これまでより少ない冊数かを調べる
    if (count < least) {
      // 少ないほうの題名を覚える
      fewest = title;
      // 比較に使う冊数も更新する
      least = count;
    }
  }
  // 見つかった題名、または undefined を返す
  return fewest;
}
// いちばん少ない題名を表示する
console.log(fewestTitle(stock));
// => "星の地図"
// 空の在庫でも確かめる
console.log(fewestTitle({}));
// => undefined
```

`least` は `Infinity` → `2` → `0` と変わり、5 では変わりません。`fewest` は海の図鑑から星の地図に変わります。在庫が空なら、一度も代入せず `undefined` のまま返します。そのため、戻り値の型にも `undefined` を含めます。

先ほどの関数で宣言だけを `let fewest: string;` に変えると、最後の行でエラーになります。

```ts
// 在庫がいちばん少ない題名を返す関数
function fewestTitle(stock: { [title: string]: number }): string | undefined {
  // undefined を型に含めず、初期値も書かずに用意する
  let fewest: string;
  // 比較を始める値を用意する
  let least = Infinity;
  // 題名と冊数を順に取り出す
  for (const [title, count] of Object.entries(stock)) {
    // 少ない冊数が見つかったか調べる
    if (count < least) {
      // 見つけた題名を入れる
      fewest = title;
      // 比較する冊数を更新する
      least = count;
    }
  }
  // 未代入の可能性がある変数を返そうとする
  return fewest;
  // エラー: Variable 'fewest' is used before being assigned.
}
```

初期値を書かない場合は、代入しない経路も型に表します。いちばん大きいものを探すときは、どんな数よりも小さい `-Infinity` から始めます。

このあと、問10〜問14を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)
- [サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)

[知識問題](knowledge.md)で理解を確かめてから、レッスン8-3 に進みます。
