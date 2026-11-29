---
sourceRefs: [SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-array-operations]
---

# レッスン4-2 配列から新しい配列を作る

## このレッスンの目標

- [ ] アロー関数の引数・矢印・返す式を指して説明できる
- [ ] map と filter で新しい配列を作り、結果と元の配列を確かめられる
- [ ] includes と indexOf で題名を探し、join で題名をつないだ文字列を作れる

## 4-2-1 短い関数をその場で書く

> **アロー関数は、引数・矢印・返す式の順に書きます。**

町の図書室では、本を 1 冊借りるごとにスタンプを 2 個押します。冊数からスタンプの数を求める関数は、これまでの書き方では次の形です。

```ts
// 冊数を受け取って、スタンプの数を返す関数
function toStamps(count: number): number {
  // 1 冊につき 2 個のスタンプを数える
  return count * 2;
}
```

矢印の記号を使って関数を書く形を、アロー関数と呼びます。先ほどの関数を、次の定義に置き換えます。関数の定義は、コメントを除いて 3 行から 1 行になります。

```ts
// 冊数からスタンプの数を求める関数を変数に入れる
const toStamps = (count: number) => count * 2;
// 12 冊分のスタンプの数を表示する
console.log(toStamps(12));
// => 24
// 8 冊分のスタンプの数を表示する
console.log(toStamps(8));
// => 16
```

`(count: number)` は数値を受け取る引数、`=>` は矢印です。矢印の右の `count * 2` が、返す値を求める式です。この形では `return` も波かっこも書きません。式の値がそのまま戻り値になります。

変数に入れた関数は、その変数の名前で呼び出せます。`toStamps(8)` では `count` が `8` になり、`8 * 2` の結果の `16` を返します。

## 4-2-2 すべての要素を変える

> **map は、要素を 1 つずつ変えた新しい配列を作ります。**

図書室では、貸出 1 冊につき 10 ポイントが付きます。3 日間の貸出冊数から、日ごとのポイントの配列を作ります。

`map` にアロー関数を渡すと、要素が一つずつその関数に渡されます。返ってきた値を元と同じ順番に並べたものが、新しい配列になります。

```ts
// 貸出冊数を受け取って、日ごとのポイントを返す関数
function toPoints(counts: readonly number[]): number[] {
  // 各日の冊数に 10 を掛けた新しい配列を返す
  return counts.map((count) => count * 10);
}
// 3 日間のポイントを表示する
console.log(toPoints([12, 8, 15]));
// => [120, 80, 150]
```

`map` に直接渡したアロー関数の `count` は、配列の要素の型から `number` と分かります。そのため、型注釈を省いて `(count)` と書けます。

引数の `counts` は、読み取るだけなので `readonly number[]` です。戻り値は新しく作った配列なので、ここでは `readonly` を付けず `number[]` にします。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 貸出冊数を受け取って、日ごとのポイントを返す関数
function toPoints(counts: readonly number[]): number[] {
  // 各日の冊数に 10 を掛けた新しい配列を返す
  return counts.map((count) => count * 10);
}
// ポイントの配列を受け取る
const points = toPoints(counts);
// 元の貸出冊数を表示する
console.log(counts);
// => [12, 8, 15]
// ポイントの配列の要素の数を表示する
console.log(points.length);
// => 3
```

元の `counts` は変わりません。一つの要素から一つの値を作るので、新しい配列の要素の数も 3 つです。

数値を文字列に変えることもできます。次は、同じ `counts` の各要素に「冊」を付ける例です。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 各日の冊数を、単位の付いた文字列に変える
const labels = counts.map((count) => `${count}冊`);
// 文字列の配列を表示する
console.log(labels);
// => ["12冊", "8冊", "15冊"]
```

アロー関数が文字列を返すので、`labels` の型は `string[]` です。

このあと、問5・問6を解きます。

## 4-2-3 条件に合う要素だけを残す

> **filter に真偽値を返す関数を渡すと、true を返した要素だけの新しい配列を作ります。**

貸出が 10 冊以上あった日の冊数だけを取り出します。`filter` には、`true` か `false` を返すアロー関数を渡します。

```ts
// 貸出冊数を受け取って、10 冊以上の冊数だけを返す関数
function busyCounts(counts: readonly number[]): number[] {
  // 条件に合った要素だけの新しい配列を返す
  return counts.filter((count) => count >= 10);
}
// 10 冊以上あった日の冊数を表示する
console.log(busyCounts([12, 8, 15]));
// => [12, 15]
```

`12 >= 10` は `true`、`8 >= 10` は `false`、`15 >= 10` は `true` です。新しい配列には、条件に合った `12` と `15` が元の順番で入ります。関数が返した真偽値を並べるわけではありません。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 貸出冊数を受け取って、10 冊以上の冊数だけを返す関数
function busyCounts(counts: readonly number[]): number[] {
  // 条件に合った要素だけの新しい配列を返す
  return counts.filter((count) => count >= 10);
}
// 条件に合った冊数を表示する
console.log(busyCounts(counts));
// => [12, 15]
// 元の貸出冊数が変わらないことを確かめる
console.log(counts);
// => [12, 8, 15]
```

元の配列から `8` が消えることはありません。どの要素も条件に合わない場合は、空の配列 `[]` を返します。

このあと、問7・問8を解きます。

## 4-2-4 配列の中を探す

> **includes と indexOf は、配列の要素を探すのにも使えます。**

新着の本に、探している題名があるかを調べます。01章で文字列に使った `includes` と `indexOf` は、配列にもあります。

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 山の図鑑があるかを表示する
console.log(titles.includes("山の図鑑"));
// => true
// 山の図鑑の番号を表示する
console.log(titles.indexOf("山の図鑑"));
// => 1
```

`includes` は、探す要素があれば `true`、無ければ `false` を返します。`indexOf` は最初に見つかった要素の番号を返します。番号は `0` から始まるので、二つ目の「山の図鑑」は `1` です。

配列では、要素全体が同じかを調べます。文字列の中を探す場合と比べてみます。

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 配列に「山」という要素があるかを表示する
console.log(titles.includes("山"));
// => false
// 文字列の一部に「山」があるかを表示する
console.log("山の図鑑".includes("山"));
// => true
// 配列にない題名の番号を調べる
console.log(titles.indexOf("月の図鑑"));
// => -1
```

`"山の図鑑"` という要素はありますが、`"山"` という要素はありません。`indexOf` も要素全体で探し、見つからなければ `-1` を返します。

このあと、問9・問10を解きます。

## 4-2-5 要素をつないで文字列にする

> **join は、要素の間に区切りを入れて 1 つの文字列にします。**

新着の本の題名を、1 行の案内文にまとめます。`join` の引数に区切りの文字列を渡すと、要素を順につないだ文字列が返ります。

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 題名の間に読点を入れて表示する
console.log(titles.join("、"));
// => "海の図鑑、山の図鑑、星の図鑑"
```

戻り値の型は `string` です。区切りは要素同士の間にだけ入り、先頭と最後には付きません。元の `titles` の題名は変わらず、配列のままです。

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 区切りを、前後に空白のあるスラッシュに変える
console.log(titles.join(" / "));
// => "海の図鑑 / 山の図鑑 / 星の図鑑"
// 題名が一つだけなら、区切りは入らない
console.log(["海の図鑑"].join("、"));
// => "海の図鑑"
```

区切りに含めた空白も、要素の間に入ります。要素が一つだけなら、要素同士の間がないので区切りは出ません。

このあと、問11を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: アロー関数](https://typescriptbook.jp/reference/functions/arrow-functions)
- [サバイバルTypeScript: 配列をループする方法](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)
- [サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)

[知識問題](knowledge.md)で理解を確かめてから、レッスン4-3 に進みます。
