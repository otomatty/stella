---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-type-reuse-utility-types-pick, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-values-types-variables-union]
id: 4-2-2
title: 項目を足す
takeaway: "Pick で取り出した型の後ろに & で別の型をつなぐと、項目を足した型になります。"
introduces: []
requires: [Pick]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 4-2-2 項目を足す

<!-- ノート: 町の図書室の本の情報から、書名だけに所蔵数を足した型を作ります。 -->

---

# 書名に所蔵数を足す

本の情報には、番号・書名・著者・ページ数が入っています。
そのうち書名だけを取り出して、所蔵数の項目を足したいと思います。

<!-- ノート: 所蔵数は、図書室に同じ本が何冊あるかを表します。元の本の型には入っていません。 -->

---

# 覚えること

`Pick<Book, "title">` の後ろに `&` で `{ copies: number }` をつなぐと、書名と所蔵数が両方そろった型になります。
`&` は、取り出した型にも使えます。

<!-- ノート: & の使い方は 03章で習ったものと同じです。Pick の結果につなぐだけです。 -->

---

# 取り出した型に足す

```ts
type Book = { id: number; title: string; author: string; pages: number };
type Stocked = Pick<Book, "title"> & { copies: number };
function stockOf(): Stocked {
  return { title: "月の本", copies: 3 };
}
console.log(stockOf());
// => { title: "月の本", copies: 3 }
```

<!-- ノート: 戻り値には、書名と所蔵数の両方を書きます。どちらかを書き忘れると型検査が通りません。 -->

---

<!-- _class: summary -->
# まとめ

Pick で取り出した型の後ろに & で別の型をつなぐと、項目を足した型になります。

<!-- ノート: 取り出した型にも、& で項目を足せます。 -->
