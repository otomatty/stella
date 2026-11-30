---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-type-alias]
---

# レッスン6-1 型を合わせる

## このレッスンの目標

- [ ] 複数の型を & でつなぎ、両方の情報を使える
- [ ] 必要な情報をそろえた新しいオブジェクトを返せる
- [ ] 交差した型を配列の要素や型の別名に使える

## 6-1-1 & で 2 つの型を合わせる

> **Titled & Shelved は両方の型を満たすので、title と shelf を読めます。**

図書室の案内には、本の題名と置いてある棚が必要です。題名だけを受け取る関数では、棚の場所を案内できません。

型を `&` でつなぐ書き方をインターセクション型と呼びます。`Titled & Shelved` は、題名を持つ型と棚を持つ型を両方満たします。`|` がどちらかの型を表すのに対し、`&` ではどちらの条件も必要です。引数の型に書くと、関数の中で両方のプロパティを読めます。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名と棚の両方を使って案内する
function bookLocation(book: Titled & Shelved): string {
  // 必要な情報を一つの文字列にする
  return book.title + " / " + book.shelf;
}
// 両方を持つ本を渡す
console.log(bookLocation({ title: "海の図鑑", shelf: "A-3" }));
// => "海の図鑑 / A-3"
```

次は型が合わない例です。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名しか持たない引数から棚を読もうとする
function shelfOfBook(book: Titled): string {
  return book.shelf;
  // エラー: Property 'shelf' does not exist on type 'Titled'.
}
```

`Titled` だけでは `shelf` の存在を保証できません。両方の情報を使う関数の引数には `Titled & Shelved` と書きます。型を書くだけで実物のプロパティが増えるわけではありません。

このあと、q06 の問1を解きます。

## 6-1-2 合わせた型の値を作って返す

> **戻り値が Titled & Shelved なら、title と shelf をそろえたオブジェクトを返します。**

受付で題名と棚の記号を別々に入力しました。本の案内に渡せる一つの値にまとめたいところです。

戻り値の位置にも `&` でつないだ型を書けます。関数が返す値は、両方の型を満たす必要があります。次の例では、受け取った `title` と `shelf` を省略記法で同じ名前のプロパティに入れます。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名と棚から案内用の本を作る
function catalogBook(title: string, shelf: string): Titled & Shelved {
  // 両方のプロパティをそろえて返す
  return { title, shelf };
}
// 作った本の棚を確認する
console.log(catalogBook("海の図鑑", "A-3").shelf);
// => "A-3"
```

次は型が合わない例です。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 棚のない本を返そうとする
function incompleteBook(title: string): Titled & Shelved {
  return { title };
  // エラー: Type '{ title: string; }' is not assignable to type 'Titled & Shelved'.
  // Property 'shelf' is missing in type '{ title: string; }' but required in type 'Shelved'.
}
```

題名はありますが、棚がありません。エラーの続きにある `Property 'shelf' is missing` が不足している項目を示します。戻り値の型を満たすように `shelf` も作って返します。

このあと、q06 の問2を解きます。

## 6-1-3 スプレッドでプロパティを足して返す

> **{ ...book, shelf } は、元の本の情報に棚を足した新しい値になります。**

題名を登録した本に、あとから棚が決まりました。受付時の本を残しながら、棚のある本を作りたい場面です。

02章のスプレッド構文で `book` のプロパティを写し、`shelf` を足します。`...book` が `Titled` の条件を、追加した `shelf` が `Shelved` の条件を満たします。元の `book` へ代入せず、新しいオブジェクトを返します。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名を残し、棚を足した本を返す
function shelveBook(book: Titled, shelf: string): Titled & Shelved {
  // スプレッドのあとに棚を書く
  return { ...book, shelf };
}
// 新しい本の棚を確認する
console.log(shelveBook({ title: "海の図鑑" }, "A-3").shelf);
// => "A-3"
```

次は型が合わない例です。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 棚を作らず元の本だけを返そうとする
function unchangedBook(book: Titled): Titled & Shelved {
  return book;
  // エラー: Type 'Titled' is not assignable to type 'Titled & Shelved'.
  // Property 'shelf' is missing in type 'Titled' but required in type 'Shelved'.
}
```

戻り値に型を書いても、元の本へ `shelf` は追加されません。実際に返す値に棚を足す必要があります。同じ名前のプロパティを変える場合も、02章と同じくスプレッドのあとに新しい値を書きます。

このあと、q06 の問3〜問10を解きます。日時を文字列にする書き方は 3-2-4 を振り返ってください。

## 6-1-4 3 つの型を合わせる

> **Titled & Shelved & Paged は、3 つの型の条件をすべて満たす値を表します。**

棚の案内にページ数も載せることになりました。題名・棚・ページ数を別々に定義した型から、本の型を組み立てます。

`&` でつなぐ型は二つに限りません。`Titled & Shelved & Paged` なら、`title`・`shelf`・`pages` がすべて必要です。一つのオブジェクトに三つの情報をそろえます。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// ページ数を持つ型
type Paged = { pages: number };
// 三つの情報から本を作る
function registerVolume(title: string, shelf: string, pages: number): Titled & Shelved & Paged {
  // 三つの型の条件をそろえる
  return { title, shelf, pages };
}
// 登録したページ数を確認する
console.log(registerVolume("海の図鑑", "A-3", 240).pages);
// => 240
```

次は型が合わない例です。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// ページ数を持つ型
type Paged = { pages: number };
// ページ数の値を文字列で渡してしまう
const volume: Titled & Shelved & Paged = { title: "海の図鑑", shelf: "A-3", pages: "240" };
// エラー: Type 'string' is not assignable to type 'number'.
```

プロパティの有無だけでなく、値の型もそれぞれの条件に合う必要があります。`Paged` の `pages` は数値なので、引用符なしの `240` を渡します。

このあと、q06 の問11を解きます。

## 6-1-5 合わせた型を配列の要素にする

> **readonly (Titled & Shelved)[] は、各要素が両方の型を満たす読み取り専用の配列です。**

棚卸しでは、何冊もの本について題名と棚を見ます。配列の各要素に、両方の情報があると示したいところです。

配列の要素の型を `(Titled & Shelved)` とかっこで囲み、そのあとに `[]` を書きます。先頭の `readonly` は配列の書き換えを制限します。`map` や `for-of` で取り出す各要素では `title` と `shelf` を読めます。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 各要素の題名と棚を案内文にする
function catalogLines(books: readonly (Titled & Shelved)[]): string[] {
  // 各本が両方の情報を持つ
  return books.map((book) => book.title + " / " + book.shelf);
}
// 一冊の案内を表示する
console.log(catalogLines([{ title: "海の図鑑", shelf: "A-3" }]).join("、"));
// => "海の図鑑 / A-3"
```

次は型が合わない例です。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 棚しか保証しない配列を受け取る
function catalogTitles(books: readonly Shelved[]): string[] {
  return books.map((book) => book.title);
  // エラー: Property 'title' does not exist on type 'Shelved'.
}
```

配列の中にある値の条件は、要素の型で決まります。題名も使うなら要素の型を `(Titled & Shelved)` にします。`Titled & Shelved[]` では、配列そのものと `Titled` を交差させる別の意味になるため、かっこを省きません。

このあと、q06 の問12・問13を解きます。配列の先頭を取り出すと `undefined` の可能性がある点は02章と同じです。

## 6-1-6 & でつないだ型に名前を付ける

> **type で交差した型に名前を付けると、同じ条件を引数や戻り値に使えます。**

本の案内を作る関数と、棚を移す関数で同じ型を使います。三つの条件を何度も書くと、直す場所も増えてしまいます。

02章で使った `type` の右側に、`&` でつないだ型を書きます。型名だけでなく、`{ pages: number }` のようなオブジェクトの型も直接つなげられます。別名を付けても、必要なプロパティは変わりません。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 三つの条件を満たす型に名前を付ける
type ShelvedBook = Titled & Shelved & { pages: number };
// 同じ型の本を受け取り、棚だけ変えた本を返す
function relocateBook(book: ShelvedBook, shelf: string): ShelvedBook {
  // ほかの情報は元の本から写す
  return { ...book, shelf };
}
// 移動後の棚を確認する
console.log(relocateBook({ title: "海の図鑑", shelf: "A-3", pages: 240 }, "B-2").shelf);
// => "B-2"
```

次は型が合わない例です。

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 型名のないオブジェクト型も交差させる
type ShelvedBook = Titled & Shelved & { pages: number };
// 型に存在しない情報を読もうとする
function authorOfBook(book: ShelvedBook): string {
  return book.author;
  // エラー: Property 'author' does not exist on type 'ShelvedBook'.
}
```

別名は条件をまとめて指すためのものです。著者の情報はどの型にも定義していないので読めません。既存の型からさらに型を作る場合も、`& { ... }` で必要な情報を追加できます。

このあと、q06 の問14〜問20と応用問題を解きます。

## もっと知りたい人へ

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)
- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)

説明とコード例は教材用に作成しています。

[知識問題で確かめる](knowledge.md)
