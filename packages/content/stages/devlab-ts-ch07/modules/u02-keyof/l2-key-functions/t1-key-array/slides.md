---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-type-inference, SRC-typescriptbook-values-types-variables-literal-types]
id: 2-2-1
title: 項目名の並びで値を並べる
takeaway: "keyof の並びを map に渡して book[key] と読むと、値を項目名と同じ順に並べられます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-2-1 項目名の並びで値を並べる

<!-- ノート: 町の図書室の貸出一覧に出す項目を、並びで決めます。 -->

---

# 一覧に出す項目を決める

本の札には、番号・書名・著者・ページ数が書いてあります。
貸出の一覧には、書名と著者だけを出したいと思います。

<!-- ノート: 出す項目を並びで決めておき、その順に値を取り出して並べたい場面です。 -->

---

# 覚えること

項目名の並びを `map` に渡し、`book[key]` と読むと、値を項目名と同じ順に並べられます。

並びの型は、`keyof Book` を要素にした読み取り専用の配列です。

<!-- ノート: keyof Book は、Book の項目名だけを入れられる型です。 -->

---

# 項目名の並びから値の並びを作る

```ts
type Book = { id: number; title: string; author: string; pages: number };
const book: Book = { id: 7, title: "月の本", author: "山田", pages: 320 };
const SHOWN: readonly (keyof Book)[] = ["title", "author"];
const row = SHOWN.map((key) => book[key]);
console.log(row); // => ["月の本", "山田"]
```

<!-- ノート: map は key に項目名を 1 つずつ受け取ります。book[key] で、その項目の値を読みます。 -->

---

# 並びを変えて確かめる

| SHOWN の中身 | row の値 |
| --- | --- |
| `["title", "author"]` | `["月の本", "山田"]` |
| `["author", "title"]` | `["山田", "月の本"]` |
| `["pages"]` | `[320]` |

`["title", "isbn"]` のように Book に無い項目名を入れると、コンパイルエラーになります。参考資料は[サバイバルTypeScript「keyof型演算子」](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)、[同「読み取り専用の配列」](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 値の順は、SHOWN に並べた項目名の順です。 -->

---

<!-- _class: summary -->
# まとめ

keyof の並びを map に渡して book[key] と読むと、値を項目名と同じ順に並べられます。

<!-- ノート: 項目名の並びが、そのまま値の並びの順になります。 -->
