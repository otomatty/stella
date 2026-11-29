---
sourceRefs: [SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-functions-destructuring-assignment-parameters]
---

# レッスン6-1 タプルの型と取り出し

## このレッスンの目標

- [ ] 題名と貸出回数の組を返す関数に、タプルの型を書ける
- [ ] タプルから分割代入で値を取り出し、それぞれの型を説明できる
- [ ] 引数の位置でタプルを分け、要素が足りない呼び出しを指摘できる

## 6-1-1 並び順と型が決まった配列

> **タプルの型は、角かっこの中に、要素の型を並び順のとおりに書きます。**

町の図書室で、本の題名と貸出回数をまとめて返します。題名は文字列、貸出回数は数値です。`string[]` や `number[]` では、文字列と数値を混ぜた組を表せません。

要素の個数と、それぞれの位置の型を決めた配列をタプルと呼びます。`[string, number]` なら、一つ目は文字列、二つ目は数値です。本のオブジェクトから、この順に値を取り出して返します。

```ts
// 題名と貸出回数を持つ本の型を定義する
type Book = { title: string; loans: number };
// 本を受け取り、題名と貸出回数の組を返す関数
function toEntry(book: Book): [string, number] {
  // 型に書いた順に、題名と貸出回数を並べて返す
  return [book.title, book.loans];
}
// 本から作った組を表示する
console.log(toEntry({ title: "海の図鑑", loans: 12 }));
// => ["海の図鑑", 12]
```

型に書いた順番と、返す値の順番をそろえます。次は、同じ `Book` を使い、先ほどの関数の返す順番だけを変えた例です。

```ts
// 返す順番の誤りを確かめる関数
function toEntry(book: Book): [string, number] {
  // 数値を先、文字列を後にして返そうとする
  return [book.loans, book.title];
  // エラー: Type 'number' is not assignable to type 'string'.
  // エラー: Type 'string' is not assignable to type 'number'.
}
```

`book.loans` は一つ目に必要な `string` に合いません。`book.title` も二つ目に必要な `number` に合わず、要素ごとにエラーが出ます。

次は、返す要素を題名だけに変えた別の例です。

```ts
// 返す要素が足りない場合を確かめる関数
function toEntry(book: Book): [string, number] {
  // 二つ必要なところに、一つだけ返そうとする
  return [book.title];
  // エラー: Type '[string]' is not assignable to type '[string, number]'.
  // Source has 1 element(s) but target requires 2.
}
```

型には二つの要素があるので、一つでは足りません。タプルから値を取り出すときも、位置に合った型になります。次は、関数を使わずに組を用意する例です。

```ts
// 題名と貸出回数の組を用意する
const entry: [string, number] = ["海の図鑑", 12];
// 一つ目の題名を表示する
console.log(entry[0]);
// => "海の図鑑"
// 二つ目の貸出回数を表示する
console.log(entry[1]);
// => 12
```

`entry[0]` の型は `string`、`entry[1]` の型は `number` です。課題の `strict: true`・`noUncheckedIndexedAccess: true` の設定でも、これらには `undefined` が付きません。型で定義した二つの要素があるためです。

同じ `entry` の、範囲外の位置を指定してみます。

```ts
// 三つ目は定義されていないので、型のエラーになる
entry[2];
// エラー: Tuple type '[string, number]' of length '2' has no element at index '2'.
```

位置は 0 から数えます。二つの要素を持つこの組では、使える位置は 0 と 1 です。

このあと、問1を解きます。

## 6-1-2 配列を変数に分けて取り出す

> **角かっこの中に変数を並べると、配列の要素を並び順のとおりに取り出せます。**

`entry[0]` と `entry[1]` だけでは、どちらが何の値か読み取りにくくなります。案内文を作る関数では、題名と貸出回数に名前を付けて使います。

オブジェクトの分割代入は、波かっことプロパティ名を使いました。配列の分割代入は角かっこを使い、並び順で値を対応させます。

```ts
// 題名と貸出回数の組から、案内文を返す関数
function describeEntry(entry: [string, number]): string {
  // 一つ目を title、二つ目を loans に取り出す
  const [title, loans] = entry;
  // 取り出した値を案内文に埋め込んで返す
  return `${title}は${loans}回貸し出されました`;
}
// 組を渡して、案内文を表示する
console.log(describeEntry(["海の図鑑", 12]));
// => "海の図鑑は12回貸し出されました"
```

`title` の型は `string`、`loans` の型は `number` です。タプルの要素を取り出しているので、どちらにも `undefined` は付きません。

変数名は自由に付けられます。次は、同じ並び順で別の名前を使う例です。

```ts
// 題名と貸出回数の組を用意する
const entry: [string, number] = ["星の地図", 7];
// 一つ目と二つ目を、別の名前の変数に取り出す
const [bookTitle, total] = entry;
// 一つ目の値を表示する
console.log(bookTitle);
// => "星の地図"
// 二つ目の値を表示する
console.log(total);
// => 7
```

`bookTitle` には一つ目の題名、`total` には二つ目の貸出回数が入ります。対応を決めるのは、変数名ではなく角かっこの中の位置です。

このあと、問2〜問8を解きます。

## 6-1-3 引数の位置で配列を取り出す

> **引数の位置に角かっこと変数を書くと、受け取ったタプルの要素をそのまま使えます。**

先ほどの `describeEntry` は、`entry` を受け取るとすぐに分けています。引数の位置で分割代入すれば、関数の中の分割代入の行を省けます。

オブジェクトで `function f({ title }: Book)` と書いたときと同じ考え方です。タプルでは `[title, loans]` の後ろにコロンを置き、組全体の型を書きます。先ほどの関数を次のように書き換えます。

```ts
// 題名と貸出回数を、引数の位置で取り出す関数
function describeEntry([title, loans]: [string, number]): string {
  // 取り出した値をそのまま案内文にして返す
  return `${title}は${loans}回貸し出されました`;
}
// 呼び出す側は同じ組を渡す
console.log(describeEntry(["海の図鑑", 12]));
// => "海の図鑑は12回貸し出されました"
```

`title` は `string`、`loans` は `number` です。呼び出す側は、二つの値を別々の引数にせず、一つのタプルを渡します。

同じ関数に、題名だけの組を渡してみます。

```ts
// 貸出回数のない組を渡して、型のエラーを確かめる
describeEntry(["海の図鑑"]);
// エラー: Argument of type '[string]' is not assignable to parameter of type '[string, number]'.
// Source has 1 element(s) but target requires 2.
```

引数の位置で分ける書き方でも、型で必要な二つの要素は省けません。

このあと、問9〜問11を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: タプル](https://typescriptbook.jp/reference/values-types-variables/tuple)
- [サバイバルTypeScript: 配列の分割代入](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)
- [サバイバルTypeScript: 分割代入引数](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)

[知識問題](knowledge.md)で理解を確かめてから、レッスン6-2 に進みます。
