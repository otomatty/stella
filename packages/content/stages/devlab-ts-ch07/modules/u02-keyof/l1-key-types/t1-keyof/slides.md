---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-string]
id: 2-1-1
title: 型から項目名の型を作る
takeaway: "keyof Book と書くと、Book の項目名だけを受け取る型を作れます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 型から項目名の型を作る

<!-- ノート: 町の図書室の本には、番号・題名・著者・ページ数の四つの項目があります。その項目名だけを受け取る型を作ります。 -->

---

# 本にある項目名だけを受け取りたい

本には、番号、題名、著者、ページ数の四つの項目があります。
項目の名前を一つ受け取る関数では、本にない名前は受け取りたくありません。

<!-- ノート: 項目名を文字列のまま受け取ると、本にない名前も通ってしまいます。 -->

---

# 覚えること

keyof Book と書くと、Book の項目名だけを受け取る型を作れます。

keyof は、オブジェクトの型からプロパティ名を型として返す型演算子です。

<!-- ノート: 項目名の型は、Book の項目名を一つずつ書き写さなくても作れます。 -->

---

# 型に keyof を付ける

```ts
type Book = { id: number; title: string; author: string; pages: number };
type BookKey = keyof Book; // "id" | "title" | "author" | "pages"
const first: BookKey = "title";
console.log(first); // => title
```

<!-- ノート: 値に typeof を付けて型を取り出してから keyof を付けるのではなく、型にそのまま keyof を付けます。BookKey は四つの項目名のユニオン型です。 -->

---

# 代入する名前を変えて確かめる

| 代入する名前 | 結果 |
| --- | --- |
| `"title"` | 通る |
| `"pages"` | 通る |
| `"isbn"` | コンパイルエラー |

参考資料は[サバイバルTypeScript「keyof型演算子」](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)、[同「typeof型演算子」](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)、[同「リテラル型」](https://typescriptbook.jp/reference/values-types-variables/literal-types)です。説明とコード例は教材用に作成しています。

<!-- ノート: Book にない isbn は、BookKey に代入できません。 -->

---

<!-- _class: summary -->
# まとめ

keyof Book と書くと、Book の項目名だけを受け取る型を作れます。

<!-- ノート: keyof Book と書くと、Book の項目名だけを受け取る型を作れます。 -->
