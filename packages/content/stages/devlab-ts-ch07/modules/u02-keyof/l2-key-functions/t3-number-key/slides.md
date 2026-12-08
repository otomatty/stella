---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-values-types-variables-union]
id: 2-2-3
title: 数値のプロパティだけに絞る
takeaway: "引き算できる項目名だけを受け取るには、引数 key の型を数値の項目名 2 つに絞ります。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-2-3 数値のプロパティだけに絞る

<!-- ノート: 町の図書室で、2 冊の本をページ数か番号の差で比べます。 -->

---

# 2 冊の本を数値で比べたい

本には、番号・題名・著者・ページ数の 4 つの項目があります。
月の本は 320 ページ、丘の本は 250 ページです。
ページ数か番号の差を、項目名を渡して求めたいと思います。

<!-- ノート: 番号とページ数は数値、題名と著者は文字列です。 -->

---

# keyof Book のままでは引き算できない

```ts
type Book = { id: number; title: string; author: string; pages: number };
const moon: Book = { id: 1, title: "月の本", author: "山田", pages: 320 };
const hill: Book = { id: 2, title: "丘の本", author: "森", pages: 250 };
function gap(a: Book, b: Book, key: keyof Book): number {
  return a[key] - b[key]; // コンパイルエラー
}
```

<!-- ノート: key が title なら、a[key] は文字列です。文字列は引き算できません。 -->

---

# 数値の項目名だけに絞る

```ts
function gap(a: Book, b: Book, key: "id" | "pages"): number {
  return a[key] - b[key];
}
console.log(gap(moon, hill, "pages")); // => 70
console.log(gap(moon, hill, "id")); // => -1
```

<!-- ノート: 前のスライドの Book・moon・hill を使います。key に渡せるのは id か pages だけで、どちらを読んでも値は数値です。 -->

---

<!-- _class: summary -->
# まとめ

引き算できる項目名だけを受け取るには、引数 key の型を数値の項目名 2 つに絞ります。

<!-- ノート: keyof Book には文字列の項目名も入るので、引き算には向きません。 -->
