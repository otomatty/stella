---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-functions-type-guard-functions, SRC-mdn-js-array-some, SRC-mdn-js-in-operator-20261204, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
id: 2-2-2
title: 文字列が項目名か確かめる
takeaway: "戻り値の型を text is keyof Book と書くと、真の分岐で文字列を項目名として読めます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-2-2 文字列が項目名か確かめる

<!-- ノート: 町の図書室の検索欄に入れられた文字が、本の項目名なら、その項目を読みます。 -->

---

# 検索欄の文字が項目名なら読みたい

本の情報には、`id`・`title`・`author`・`pages` の 4 つの項目があります。
検索欄に入れられた文字が項目名なら、その項目を読みたいと思います。

<!-- ノート: 検索欄の文字は、利用者が自由に入れるので、本の項目名とは限りません。 -->

---

# string は広すぎる型

```ts
type Book = { id: number; title: string; author: string; pages: number };
const book: Book = { id: 3, title: "月の本", author: "山田", pages: 320 };
function readField(text: string) {
  return book[text]; // text は項目名とは限らない
}
```

<!-- ノート: text は string 型で、isbn のような本にない文字列も入ります。 -->

---

# 一覧と some で確かめる

```ts
const BOOK_KEYS: readonly (keyof Book)[] = ["id", "title", "author", "pages"];
function isBookKey(text: string): boolean {
  return BOOK_KEYS.some((key) => key === text);
}
console.log(isBookKey("pages")); // true
console.log(isBookKey("isbn")); // false
```

<!-- ノート: boolean を返すだけでは、text は文字列のままです。 -->

---

# 型述語で絞って読む

```ts
function isBookKey(text: string): text is keyof Book {
  return BOOK_KEYS.some((key) => key === text);
}
function readField(text: string) {
  if (isBookKey(text)) return book[text];
  return undefined;
}
console.log(readField("pages")); // 320
console.log(readField("isbn")); // undefined
```

<!-- ノート: 真の分岐では text が keyof Book として扱われます。05章の型述語の型を keyof Book に替えた形です。 -->

---

<!-- _class: summary -->
# まとめ

戻り値の型を text is keyof Book と書くと、真の分岐で文字列を項目名として読めます。

<!-- ノート: 補足として、key in obj でも項目の有無を確かめられます。引数が何かのオブジェクトなら、型は object と書きます。 -->
