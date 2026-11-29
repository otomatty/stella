---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-functions-function-declaration]
id: 1-1-5
title: 型に名前を付ける
takeaway: "type で、オブジェクトの型に名前を付けられます。"
introduces: ["型エイリアス", "type"]
requires: ["オブジェクトの型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-5 型に名前を付ける

<!-- ノート: 町の図書室で本を作る関数と案内文を作る関数には、同じ本の型が出てきます。 -->

---

# 同じ型を何度も書いている

`formatBook` の引数も、`buildBook` の戻り値も、
`{ title: string; pages: number }` です。

同じ本の型を、使うたびに書き直す必要があるでしょうか。

<!-- ノート: 案内文を作る側と、本を作って返す側で、同じプロパティと型を並べています。本を扱う関数が増えると、同じ型を書く場所も増えます。 -->

---

# 覚えること

type で、オブジェクトの型に名前を付けられます。

<!-- ノート: 型に名前を付けたものを、型エイリアスと呼びます。type、型の名前、イコール、名前を付ける型の順に書きます。型の名前は Book のように大文字で始めます。 -->

---

# Book という型名を使う

```ts
// 題名とページ数を持つ型に Book という名前を付ける
type Book = { title: string; pages: number };
// 戻り値の型を Book と書く
function buildBook(title: string, pages: number): Book {
  // 題名とページ数を持つ本を返す
  return { title, pages };
}
```

<!-- ノート: 本の型に Book という名前を付けました。戻り値の型には、長い波かっこの代わりに Book と書けます。返す値に必要なプロパティは、名前を付ける前と同じです。 -->

---

# 引数にも同じ型名を使う

```ts
// 引数の型にも Book を使う
function formatBook(book: Book): string {
  // 本の二つの値を案内文に埋め込んで返す
  return `${book.title}は${book.pages}ページです`;
}
// 作った本を渡して、案内文を表示する
console.log(formatBook(buildBook("海の図鑑", 240)));
// => "海の図鑑は240ページです"
```

参考資料は[サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)です。説明とコード例は教材用に作成しています。

<!-- ノート: 直前に定義した Book を、引数の型にも使います。buildBook が返す本を formatBook に渡すと、海の図鑑は 240 ページです、という案内文になります。二つの関数が同じ型の定義を使っています。 -->

---

<!-- _class: summary -->
# まとめ

type で、オブジェクトの型に名前を付けられます。

<!-- ノート: type で、オブジェクトの型に名前を付けられます。 -->
