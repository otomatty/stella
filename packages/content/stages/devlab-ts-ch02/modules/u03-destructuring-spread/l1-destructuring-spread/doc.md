---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-functions-destructuring-assignment-parameters]
---

# レッスン3-1 分割代入とスプレッド構文

## このレッスンの目標

- [ ] 分割代入で本の値を取り出し、変数の名前を付け替えられる
- [ ] スプレッド構文で一部を変えたコピーを作り、順番で残る値の違いを説明できる
- [ ] 引数の位置で分割代入をする関数を書き、本を渡して呼び出せる

## 3-1-1 プロパティを変数に取り出す

> **分割代入は、プロパティと同じ名前の変数に値を取り出します。**

町の図書室で、本の題名とページ数から案内文を作ります。このレッスンでは、次の `Book` と `book` を使います。

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 案内する本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
```

案内文を作る関数では、`book.title` と `book.pages` のように `book.` を繰り返し書いていました。

```ts
// 本を受け取って、案内文を返す関数
function formatBook(book: Book): string {
  // 本の題名とページ数を案内文に埋め込む
  return `${book.title}は${book.pages}ページです`;
}
```

波かっこにプロパティ名を並べ、同じ名前の変数へ値を取り出す書き方が分割代入です。先ほどの関数を、最初に値を取り出す形に書き換えます。

```ts
// 本を受け取って、案内文を返す関数
function formatBook(book: Book): string {
  // 題名とページ数を同じ名前の変数に取り出す
  const { title, pages } = book;
  // 取り出した値を案内文に埋め込む
  return `${title}は${pages}ページです`;
}
// 本を渡して、案内文を表示する
console.log(formatBook(book));
// => "海の図鑑は240ページです"
```

`const { title, pages } = book;` は、`const title = book.title;` と `const pages = book.pages;` の 2 行と同じです。`title` には文字列、`pages` には数値が入ります。

波かっこの中には、取り出すプロパティと同じ名前を書きます。`Book` にない `author` を書くと、TypeScript が誤りを知らせます。

```ts
// 本にないプロパティを取り出そうとして、型のエラーを確かめる
const { author } = book;
// エラー: Property 'author' does not exist on type 'Book'.
```

このあと、問1を解きます。

## 3-1-2 一部だけ変えたコピーを作る

> **スプレッド構文で写したあとにプロパティを書くと、その値だけを変えたコピーになります。**

本のページ数を数え直したら、320 ページでした。元の本を残したまま、ページ数だけを直した本を作ります。q02 では、変えないプロパティも一つずつ写していました。

```ts
// 題名と棚を写し、ページ数だけを直す
const revised = { title: book.title, pages: 320, shelf: book.shelf };
```

プロパティが増えると、写す部分も長くなります。オブジェクトリテラルの中で、三つのドットを付けてプロパティを写す書き方がスプレッド構文です。先ほどの `revised` を作る行を書き換えます。

```ts
// 本のプロパティを写し、ページ数だけを直す
const revised = { ...book, pages: 320 };
// 元の本のページ数を表示する
console.log(book.pages);
// => 240
// 新しい本のページ数を表示する
console.log(revised.pages);
// => 320
// 題名が元の本と同じか確かめる
console.log(revised.title === book.title);
// => true
// 棚の記号が元の本と同じか確かめる
console.log(revised.shelf === book.shelf);
// => true
```

`...book` が `title`・`pages`・`shelf` を写します。そのあとに `pages: 320` と書くので、新しい本のページ数だけが変わります。元の `book.pages` は `240` のままです。

このあと、問2〜問9を解きます。

## 3-1-3 後ろに書いたものが優先される

> **同じ名前のプロパティは、後ろに書いた値が残ります。**

今度は、ページ数と棚の記号を直す連絡が、別のオブジェクトで届いた場面です。本と修正の内容を、左から順に写します。

```ts
// 届いた修正の内容を用意する
const fix = { pages: 320, shelf: "B-1" };
// 本を写してから、修正の内容を重ねる
const corrected = { ...book, ...fix };
// 修正のない題名を表示する
console.log(corrected.title);
// => "海の図鑑"
// 修正後のページ数を表示する
console.log(corrected.pages);
// => 320
// 修正後の棚の記号を表示する
console.log(corrected.shelf);
// => "B-1"
```

`pages` と `shelf` は両方にあるので、後ろの `fix` の値が残ります。`fix` にない `title` は、`book` から写した値のままです。

順番を逆にすると、残る値も変わります。

```ts
// 修正の内容を写してから、元の本を重ねる
const reversed = { ...fix, ...book };
// 題名を表示する
console.log(reversed.title);
// => "海の図鑑"
// 後ろの本から写したページ数を表示する
console.log(reversed.pages);
// => 240
// 後ろの本から写した棚の記号を表示する
console.log(reversed.shelf);
// => "A-3"
```

この順では、`pages` と `shelf` が元の本の値で上書きされます。三つのプロパティの値は、すべて `book` と同じです。

このあと、問10〜問12を解きます。

## 3-1-4 引数の位置で取り出す

> **引数の位置に波かっこを書くと、プロパティを直接受け取れます。**

3-1-1 の `formatBook` は、関数の最初で分割代入をしていました。引数の名前を書いていた位置に `{ title, pages }` を書く形へ、関数を書き換えます。

```ts
// 引数の位置で、題名とページ数を取り出す関数
function formatBook({ title, pages }: Book): string {
  // 受け取った値をそのまま案内文に埋め込む
  return `${title}は${pages}ページです`;
}
// これまでと同じように本を一つ渡す
console.log(formatBook(book));
// => "海の図鑑は240ページです"
```

型注釈の `: Book` は、波かっこの後ろに書きます。関数の中では `title` と `pages` をそのまま使えます。

呼び出す側は、`formatBook(book)` のままです。本を一つ渡すと、関数がその本から題名とページ数を取り出します。

このあと、問13〜問16を解きます。

## 3-1-5 取り出すときに名前を付け替える

> **分割代入でコロンの後ろに名前を書くと、その名前の変数に取り出せます。**

棚に貼る札の文字に、本の題名を使います。本のプロパティ名は `title` のまま、取り出した値を `label` という変数名で扱います。

```ts
// 題名を label という名前の変数に取り出す
const { title: label } = book;
// 札に使う文字を表示する
console.log(label);
// => "海の図鑑"
```

コロンの左がプロパティ名、右が新しい変数名です。この位置の `label` は型の名前ではありません。`label` の型は、取り出した `title` の値と同じ `string` です。

この分割代入では、`title` という変数は作られません。前の節で使った `title` も関数の中だけの変数なので、ここでは使えません。

```ts
// 作られていない変数を表示しようとして、エラーを確かめる
console.log(title);
// エラー: Cannot find name 'title'.
```

`book.title` のプロパティ名は変わりません。取り出した値を使うときは、コロンの右に書いた `label` を使います。

このあと、問17〜問20と応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オブジェクトの分割代入](https://typescriptbook.jp/reference/values-types-variables/object/destructuring-assignment-from-objects)
- [サバイバルTypeScript: オブジェクトのスプレッド構文](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)
- [サバイバルTypeScript: 分割代入引数](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q03 分割代入とスプレッド構文」の残りの問題に取り組みます。
