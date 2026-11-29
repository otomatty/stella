---
sourceRefs: [SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-object-excess-property-checking]
---

# レッスン7-1 構造的型付け

## このレッスンの目標

- [ ] 関数が使うプロパティを引数の型に書き、本と雑誌を渡せる理由を説明できる
- [ ] オブジェクトの配列の型を書き、配列を先頭と残りに分けられる
- [ ] 直接書いたオブジェクトの余分なプロパティを見つけ、型のエラーを直せる

## 7-1-1 型は形で決まる

> **引数の型に書いたプロパティを持つオブジェクトなら、型の名前が違っても渡せます。**

町の図書室で、本と雑誌の題名を棚のラベルにします。本には著者、雑誌には号数も記録しています。

```ts
// 本は、題名とページ数と著者を持つ
type Book = { title: string; pages: number; author: string };
// 雑誌は、題名とページ数と号数を持つ
type Magazine = { title: string; pages: number; issue: number };
// 棚に置く本を用意する
const book: Book = { title: "海の図鑑", pages: 240, author: "山田" };
// 棚に置く雑誌を用意する
const magazine: Magazine = { title: "月刊 星空", pages: 80, issue: 12 };
```

ラベルに使うのは題名だけです。引数の型を `Book` にすると、著者を持たない雑誌は渡せません。そのままでは、雑誌用にも同じ処理の関数が必要です。

引数の型に、関数が使う `{ title: string }` だけを書いてみます。

```ts
// 題名を受け取って、棚のラベルを返す関数
function shelfLabel(item: { title: string }): string {
  // 題名をかっこで囲んで返す
  return `【${item.title}】`;
}
// 本のラベルを表示する
console.log(shelfLabel(book));
// => "【海の図鑑】"
// 雑誌のラベルを表示する
console.log(shelfLabel(magazine));
// => "【月刊 星空】"
```

`Book` も `Magazine` も、文字列の `title` を持つので渡せます。この呼び出しでは、`pages`・`author`・`issue` の有無は問いません。

型の名前ではなく、持っているプロパティとその型で渡せるかを決めます。この仕組みを、構造的型付けと呼びます。必要なプロパティのない閲覧席は、同じ関数には渡せません。

```ts
// 閲覧席は、席の番号を持つ
type Seat = { seatNumber: number };
// 3 番の閲覧席を用意する
const seat: Seat = { seatNumber: 3 };
// 題名のない閲覧席を渡して、型のエラーを確かめる
shelfLabel(seat);
// エラー: Argument of type 'Seat' is not assignable to parameter of type '{ title: string; }'.
// Property 'title' is missing in type 'Seat' but required in type '{ title: string; }'.
```

エラーの詳細には、必要な `title` が `Seat` にないと書かれています。本や雑誌は渡せても、題名のない閲覧席は渡せません。

このあと、問1〜問11を解きます。

## 7-1-2 オブジェクトの配列の型

> **オブジェクトの型の後ろに [] を付けると、その形のオブジェクトの配列の型になります。**

先ほどの本と雑誌を一つの配列に入れます。200 ページ以上のものが何冊あるかを調べるために使うのは、`pages` だけです。

要素の型を `{ pages: number }` と書きます。その後ろに `[]` を付けると、配列の型 `{ pages: number }[]` になります。書き換えずに受け取るため、前に `readonly` を付けます。

```ts
// ページ数を持つものの配列を受け取る関数
function countThick(items: readonly { pages: number }[]): number {
  // 200 ページ以上のものを残し、その冊数を返す
  return items.filter((item) => item.pages >= 200).length;
}
// 本と雑誌を一緒に渡して、冊数を表示する
console.log(countThick([book, magazine]));
// => 1
```

本も雑誌も、数値の `pages` を持つので渡せます。`filter` で残るのは 240 ページの本だけです。その配列の長さを返すので、結果は `1` です。

配列の要素も、1 つずつ必要な形を持つか確かめられます。先ほどの閲覧席 `seat` を混ぜると、型のエラーになります。

```ts
// ページ数のない要素を混ぜて、型のエラーを確かめる
countThick([book, seat]);
// エラー: Property 'pages' is missing in type 'Seat' but required in type '{ pages: number; }'.
```

`book` が必要な形を持っていても、`seat` には `pages` がありません。配列全体を渡すには、どの要素も数値の `pages` を持つ必要があります。

このあと、問12〜問17を解きます。

## 7-1-3 先頭と残りに分ける

> **分割代入の最後に ...変数 と書くと、残りの要素を配列で受け取れます。**

返却された本の題名から、次に棚へ戻す一冊と、残りの冊数を案内します。分割代入の最後に `...rest` と書くと、先頭を取り出した残りが配列に入ります。

```ts
// 返却された順に、本の題名を並べる
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
// 先頭の題名と、残りの題名の配列に分ける
const [first, ...rest] = titles;
// 先頭の題名を表示する
console.log(first);
// => "海の図鑑"
// 残りの題名の配列を表示する
console.log(rest);
// => ["星の地図", "森の手紙"]
```

`...rest` は、分割代入の最後に 1 つだけ書けます。配列を作るときの `[...titles, title]` は、要素を広げて並べるスプレッドです。分割代入では取り出す側に書き、残りをまとめて受け取ります。

この課題では `strict` と `noUncheckedIndexedAccess` が有効です。`titles` が空かもしれないので、`first` の型は `string | undefined` です。`rest` の型は `string[]` で、残りがなければ空の配列になります。

案内文を返す関数では、`first` が `undefined` の場合を先に分けます。

```ts
// 返却された本から、次の一冊と残りの冊数を案内する関数
function nextAndWaiting(titles: readonly string[]): string {
  // 先頭の題名と、残りの題名の配列に分ける
  const [first, ...rest] = titles;
  // 先頭の題名がない場合を確かめる
  if (first === undefined) {
    // 返却された本がないことを伝える
    return "返却された本はありません";
  }
  // 題名がある場合は、次の一冊と残りの冊数を伝える
  return `次は${first}、残りは${rest.length}冊です`;
}
// 3 冊が返却されたときの案内を表示する
console.log(nextAndWaiting(["海の図鑑", "星の地図", "森の手紙"]));
// => "次は海の図鑑、残りは2冊です"
// 返却された本がないときの案内を表示する
console.log(nextAndWaiting([]));
// => "返却された本はありません"
```

`undefined` の場合は途中で案内を返します。そのため、最後の `return` では `first` を文字列として使えます。

このあと、問18〜問20を解きます。

## 7-1-4 その場で書いたオブジェクトは厳しく確かめられる

> **その場で書いたオブジェクトに、型に無いプロパティがあると、エラーになります。**

`shelfLabel` には、`pages` などを持つ `book` を渡せました。ところが、題名とページ数を呼び出しのかっこの中に直接書くと、型のエラーになります。

```ts
// 題名とページ数を直接書いて、型のエラーを確かめる
shelfLabel({ title: "海の図鑑", pages: 240 });
// エラー: Object literal may only specify known properties, and 'pages' does not exist in type '{ title: string; }'.
// 同じ題名とページ数を、変数に入れる
const picked = { title: "海の図鑑", pages: 240 };
// 変数で渡すと、型のエラーにはならない
shelfLabel(picked);
```

最初の呼び出しでは、`pages` が引数の型にないと指摘されます。変数 `picked` を渡す呼び出しでは、必要な `title: string` を持つので渡せます。

直接書いたオブジェクトリテラルには、余剰プロパティチェックという追加の検査が働きます。型に無いプロパティは、書き間違いや渡し先の間違いかもしれません。TypeScript はその可能性を知らせています。

この関数に直接書いて渡すときは、使わない `pages` を取り除きます。

```ts
// ラベルに使う題名だけを直接書いて渡す
console.log(shelfLabel({ title: "海の図鑑" }));
// => "【海の図鑑】"
```

このあと、応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: TypeScriptと構造的型付け](https://typescriptbook.jp/reference/values-types-variables/structural-subtyping)
- [サバイバルTypeScript: 配列の分割代入](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)
- [サバイバルTypeScript: 余剰プロパティチェック](https://typescriptbook.jp/reference/values-types-variables/object/excess-property-checking)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q07 構造的型付け」の残りの問題に取り組みます。
