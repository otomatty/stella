---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-functions-arrow-functions]
---

# レッスン8-3 まとめる・文字列にする

## このレッスンの目標

- [ ] 値が配列のインデックスシグネチャを書き、棚ごとに題名をまとめられる
- [ ] アロー関数の引数で組を分け、`map` と `join` で在庫を文字列にできる
- [ ] 波かっこの本体に `if` と `return` を書き、冊数で案内文を分けられる

## 8-3-1 値に配列を持たせる

> **インデックスシグネチャの値の型には、配列の型も書けます。**

町の図書室で、在庫の本を棚ごとの題名の一覧にまとめます。これまでの値は数値でしたが、棚には複数の題名を持たせます。`{ [shelf: string]: string[] }` と書くと、棚の文字列をキー、題名の配列を値にできます。

```ts
// 題名と棚を持つ本の型を定義する
type Book = { title: string; shelf: string };
// 棚ごとにまとめたい本を用意する
const books: readonly Book[] = [
  // A 棚にある本
  { title: "海の図鑑", shelf: "A" },
  // B 棚にある本
  { title: "星の地図", shelf: "B" },
  // A 棚にある別の本
  { title: "森の手紙", shelf: "A" },
];
// 本の一覧を、棚ごとの題名の配列にまとめる関数
function titlesByShelf(books: readonly Book[]): { [shelf: string]: string[] } {
  // 棚をキー、題名の配列を値に持つ空のオブジェクトを用意する
  const byShelf: { [shelf: string]: string[] } = {};
  // 本を一冊ずつ見る
  for (const book of books) {
    // 配列がなければ空から始め、題名を足した新しい配列を入れる
    byShelf[book.shelf] = [...(byShelf[book.shelf] ?? []), book.title];
  }
  // 棚ごとの一覧を返す
  return byShelf;
}
// 棚ごとにまとめた題名を表示する
console.log(titlesByShelf(books));
// => { A: ["海の図鑑", "森の手紙"], B: ["星の地図"] }
```

まだない棚を読むと `undefined` なので、`?? []` で空の配列を補います。その部分を丸かっこで囲み、スプレッドで広げます。後ろに題名を足して、新しい配列をその棚へ入れます。

A 棚を二度目に見るときは、すでに海の図鑑が入っています。その配列を写し、森の手紙を足すので、A 棚の題名は二つになります。

配列があると決めつけて `push` を呼ぶと、次のエラーになります。

```ts
// まだ棚がないオブジェクトを用意する
const byShelf: { [shelf: string]: string[] } = {};
// A 棚に置く本を用意する
const book: Book = { title: "海の図鑑", shelf: "A" };
// 配列があると決めつけて題名を足そうとする
byShelf[book.shelf].push(book.title);
// エラー: Object is possibly 'undefined'.
```

`byShelf[book.shelf]` の型は `string[] | undefined` です。先ほどの関数のように、配列がない場合を補ってから使います。

このあと、問15〜問18を解きます。

## 8-3-2 組を文字列にしてつなぐ

> **Object.entries の結果に map と join を続けると、キーと値を 1 つの文字列にできます。**

題名と在庫の冊数を、掲示用の一行にします。`Object.entries` で組の配列を作り、`map` で各組を文字列に変え、`join` でつなぎます。

`map` に渡すアロー関数の引数を `([title, count])` と書きます。6-1-3 の `function f([title, count]: [string, number])` と同じように、受け取る位置で組を分けられます。アロー関数でも、分割代入の角かっこを丸かっこで囲みます。

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 在庫を掲示用の一行にする関数
function stockText(stock: { [title: string]: number }): string {
  // キーと値の組を取り出す
  return Object.entries(stock)
    // 組を題名と冊数に分け、文字列に変える
    .map(([title, count]) => `${title}: ${count}冊`)
    // 各文字列を読点でつなぐ
    .join("、");
}
// 掲示用の一行を表示する
console.log(stockText(stock));
// => "海の図鑑: 2冊、星の地図: 0冊、森の手紙: 5冊"
```

`map` の直後は、三つの文字列が入った配列です。`join("、")` がその間に読点を入れて、一つの文字列にします。長い一行にせず、`.map(...)` と `.join(...)` の前で改行しています。

このあと、問19・問20を解きます。

## 8-3-3 アロー関数の中で場合を分ける

> **アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。**

在庫が 0 冊の本は、「0冊」ではなく「在庫なし」と表示します。アロー関数の矢印の後ろを波かっこで囲むと、`if` などの文を書けます。この形では、返す値に `return` が必要です。

`forEach` に渡した波かっこの関数は、値を返しませんでした。`map` に渡す関数は、新しい配列の要素になる値を毎回返します。

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 冊数に応じた案内文の配列を返す関数
function stockLines(stock: { [title: string]: number }): string[] {
  // 組を一つずつ案内文に変えた配列を返す
  return Object.entries(stock).map(([title, count]) => {
    // 在庫が 0 冊かを調べる
    if (count === 0) {
      // 0 冊なら在庫なしの文を返す
      return `${title}: 在庫なし`;
    }
    // それ以外なら冊数の文を返す
    return `${title}: ${count}冊`;
  });
}
// 先ほどの在庫から案内文を作って表示する
console.log(stockLines(stock));
// => ["海の図鑑: 2冊", "星の地図: 在庫なし", "森の手紙: 5冊"]
```

星の地図では `if` の中で返します。海の図鑑と森の手紙では、`if` の外で冊数を含む文を返します。次は、その外側の `return` を除いた失敗例です。

```ts
// 案内文の配列を返すつもりの関数
function stockLines(stock: { [title: string]: number }): string[] {
  // 0 冊以外では undefined になる配列を返そうとする
  return Object.entries(stock).map(([title, count]) => {
    // 在庫が 0 冊かを調べる
    if (count === 0) {
      // 0 冊の場合だけ文字列を返す
      return `${title}: 在庫なし`;
    }
    // ここに必要な return を書き忘れている
  });
  // エラー: Type '(string | undefined)[]' is not assignable to type 'string[]'.
  // Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

0 冊以外では、アロー関数が `return` を通らず終わるため `undefined` を返します。文字列だけの配列ではなくなるので、`string[]` という戻り値の型に合いません。どちらの場合にも文字列を返すように書きます。

このあと、総合問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)
- [サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)
- [サバイバルTypeScript: アロー関数](https://typescriptbook.jp/reference/functions/arrow-functions)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q08 インデックス型」の残りの問題に取り組みます。
