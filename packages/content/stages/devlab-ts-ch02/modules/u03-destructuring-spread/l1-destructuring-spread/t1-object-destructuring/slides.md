---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 3-1-1
title: プロパティを変数に取り出す
takeaway: "分割代入は、プロパティと同じ名前の変数に値を取り出します。"
introduces: ["分割代入"]
requires: ["オブジェクト", "型エイリアス"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-1 プロパティを変数に取り出す

<!-- ノート: 町の図書室で、本の題名とページ数から案内文を作ります。 -->

---

# 案内文で book. を繰り返している

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 案内する本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 本を受け取って、案内文を返す関数
function formatBook(book: Book): string {
  // 本の題名とページ数を案内文に埋め込む
  return `${book.title}は${book.pages}ページです`;
}
```

題名もページ数も、使うたびに `book.` を書いています。

<!-- ノート: 案内文には book.title と book.pages が出てきます。本から使う値を先に取り出せば、案内文の中で短い名前を使えそうです。 -->

---

# 覚えること

分割代入は、プロパティと同じ名前の変数に値を取り出します。

<!-- ノート: 波かっこにプロパティ名を並べ、同じ名前の変数へ値を取り出す書き方が分割代入です。title と pages を書くと、二つの変数を一度に作れます。 -->

---

# 題名とページ数を先に取り出す

先ほどの `formatBook` を書き換えます。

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

取り出す行は、`const title = book.title;` と `const pages = book.pages;` の 2 行と同じです。

<!-- ノート: 関数の最初で二つの値を取り出しました。title には海の図鑑、pages には 240 が入り、案内文は書き換える前と同じになります。 -->

---

# 波かっこの中の名前を確かめる

波かっこの中には、取り出すプロパティと同じ名前を書きます。
`Book` には `author` というプロパティがありません。

```ts
// 本にないプロパティを取り出そうとして、型のエラーを確かめる
const { author } = book;
// エラー: Property 'author' does not exist on type 'Book'.
```

参考資料は[サバイバルTypeScript: オブジェクトの分割代入](https://typescriptbook.jp/reference/values-types-variables/object/destructuring-assignment-from-objects)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーは、Book に author がないことを知らせています。title や pages のように、取り出すプロパティの名前を指定します。 -->

---

<!-- _class: summary -->
# まとめ

分割代入は、プロパティと同じ名前の変数に値を取り出します。

<!-- ノート: 分割代入は、プロパティと同じ名前の変数に値を取り出します。 -->
