---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature]
---

# レッスン8-1 キーを決めずに値を持つ

## このレッスンの目標

- [ ] 題名ごとの在庫数を、インデックスシグネチャの型で書ける
- [ ] 変数のキーで値を取り出し、キーがない場合を `??` で補える
- [ ] 変数の値をキーにして、元の在庫を残した新しいオブジェクトを作れる

## 8-1-1 キーを決めずに値を持つ型

> **インデックスシグネチャは、キーの名前を決めずに、キーと値の型だけを書きます。**

町の図書室で、題名ごとの在庫数を記録します。これまでのオブジェクトの型には、プロパティ名を前もって全部書いていました。本が増えたり減ったりするたびに、型も書き直すことになります。

```ts
// 二つの題名だけを型に書き、三つ目を足すとエラーになる
const fixed: { 海の図鑑: number; 星の地図: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 1 };
// エラー: Object literal may only specify known properties, and '森の手紙' does not exist in type '{ 海の図鑑: number; 星の地図: number; }'.
```

プロパティ名をここではキーと呼びます。`{ [title: string]: number }` は、キーは文字列、値は数値とだけ決める型です。この書き方がインデックスシグネチャです。インデックス型とも呼びます。

```ts
// 題名をキー、在庫の冊数を値に持つ
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 題名ごとの在庫を表示する
console.log(stock);
// => { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 }
```

角かっこの中の `title` は、キーが何を表すかを読む人に伝える名前です。好きに付けられ、キーの数も決めません。ただし、値の型には合う必要があります。

```ts
// 冊数に文字列を入れて、型のエラーを確かめる
const wrongValue: { [title: string]: number } = { 海の図鑑: "2冊" };
// エラー: Type 'string' is not assignable to type 'number'.
```

文字列の `"2冊"` は入れられません。数値の `2` なら、この型に合います。

## 8-1-2 変数のキーで値を取り出す

> **角かっこに変数を書くと、その変数の値をキーにして値を取り出せます。**

調べたい題名が変数 `title` に入っています。`stock.title` と書くと、`title` という名前のキーを探します。変数に入っている題名を使うには、`stock[title]` と書きます。先ほどの `stock` で比べます。

```ts
// 調べたい題名を用意する
const title = "海の図鑑";
// title という名前のキーを探す
console.log(stock.title);
// => undefined
// 変数の値である海の図鑑をキーにして取り出す
console.log(stock[title]);
// => 2
// 登録されていない題名の値を取り出す
console.log(stock["川の音"]);
// => undefined
```

課題では `strict` と `noUncheckedIndexedAccess` が有効です。どんな題名でも指定できるため、`stock[title]` の型は `number | undefined` になります。次は、取り出した値をそのまま `number` に入れようとする失敗例です。

```ts
// 指定された題名の在庫を案内する関数
function stockMessage(stock: { [title: string]: number }, title: string): string {
  // undefined の可能性を残したまま number に入れようとする
  const count: number = stock[title];
  // エラー: Type 'number | undefined' is not assignable to type 'number'.
  // Type 'undefined' is not assignable to type 'number'.
  // 案内文を返す
  return `${title}の在庫は${count}冊です`;
}
```

この関数を次のように直します。キーがないときは `?? 0` で 0 冊として扱います。

```ts
// 指定された題名の在庫を案内する関数
function stockMessage(stock: { [title: string]: number }, title: string): string {
  // キーがなければ 0 冊として扱う
  const count = stock[title] ?? 0;
  // 題名と冊数を案内文にして返す
  return `${title}の在庫は${count}冊です`;
}
// 登録済みの本の案内を表示する
console.log(stockMessage(stock, "海の図鑑"));
// => "海の図鑑の在庫は2冊です"
// 未登録の本の案内を表示する
console.log(stockMessage(stock, "川の音"));
// => "川の音の在庫は0冊です"
```

このあと、問1・問2を解きます。

## 8-1-3 変数をキーにしてプロパティを書く

> **オブジェクトリテラルのキーを角かっこで囲むと、変数の値がキーになります。**

新しく入った「川の音」を、1 冊として登録します。`{ ...stock, title: 1 }` では、`title` という名前のキーが増えます。`{ ...stock, [title]: 1 }` なら、変数の値がキーになります。

```ts
// 元の在庫を残し、新しい本を登録した在庫を返す関数
function withNewBook(stock: { [title: string]: number }, title: string): { [title: string]: number } {
  // 元の在庫を写し、引数の題名を 1 冊で登録する
  return { ...stock, [title]: 1 };
}
// 川の音を登録した新しい在庫を表示する
console.log(withNewBook(stock, "川の音"));
// => { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5, 川の音: 1 }
// 元の在庫を表示する
console.log(stock);
// => { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 }
```

元の `stock` に代入していないので、その内容は変わりません。スプレッドより後ろに `[title]: 1` を書くため、同じ題名がすでにあれば、新しい在庫では 1 冊になります。

このあと、問3を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)

[知識問題](knowledge.md)で理解を確かめてから、レッスン8-2 に進みます。
