---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-statements-unknown]
id: 7-1-2
title: キーを T に結ぶ
takeaway: "K extends keyof T と書くと、T の項目名だけを受け取り、戻り値の型を T[K] で項目に合わせられます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-1-2 キーを T に結ぶ

<!-- ノート: 町の図書室では、どの本からでも、項目名を渡してその項目の値を受け取る場面があります。 -->

---

# どの本からでも、項目の値を取り出す

受付で項目の名前を言われたら、その本の項目の値を取り出します。
ページ数なら数値、題名なら文字列として、型も含めて受け取りたい場面です。

<!-- ノート: 渡す名前は、その本が持つ項目名に限りたいところです。 -->

---

# 覚えること

K extends keyof T と書くと、T の項目名だけを受け取り、戻り値の型を T[K] で項目に合わせられます。

K は T の項目名のどれか。T[K] は、その項目の値の型です。

<!-- ノート: 2-1-2 の keyof Book を keyof T に置き換えた形です。 -->

---

# 項目名を T に結ぶ関数

```ts
type Book = { id: number; title: string; author: string; pages: number };
function fieldOf<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key]; // key の項目の値を返す
}
const book: Book = { id: 7, title: "月の庭", author: "森", pages: 240 };
const pages = fieldOf(book, "pages");
console.log(pages); // => 240
```

<!-- ノート: 本を渡すと T は Book になり、K は渡した項目名になります。戻り値の型 T[K] は、Book の pages の型の number です。 -->

---

# 項目名で戻り値の型が決まる

```ts
const title = fieldOf(book, "title");
console.log(title); // => 月の庭
// fieldOf(book, "isbn"); // isbn は keyof Book のどれでもない
```

| 渡す項目名 | 返る値 | 戻り値の型 |
| --- | --- | --- |
| `"pages"` | `240` | `number` |
| `"title"` | `"月の庭"` | `string` |

参考資料は[サバイバルTypeScript「型引数の制約」](https://typescriptbook.jp/reference/generics/type-parameter-constraint)、[同「keyof型演算子」](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)、[同「インデックスアクセス型」](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)です。説明とコード例は教材用に作成しています。

<!-- ノート: 2-1-2 の readField は、どの項目でも string | number でした。fieldOf は、項目ごとの型で返ります。 -->

---

<!-- _class: summary -->
# まとめ

K extends keyof T と書くと、T の項目名だけを受け取り、戻り値の型を T[K] で項目に合わせられます。

<!-- ノート: K で項目名を限り、T[K] で戻り値の型を項目に合わせます。 -->
