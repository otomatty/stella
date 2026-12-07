---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-statements-unknown, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables]
id: 7-1-4
title: 値の型もキーに合わせる
takeaway: "value の型を T[K] と書くと、key で選んだ項目に合う型の値だけを受け取れます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-1-4 値の型もキーに合わせる

<!-- ノート: 町の図書室で、本の情報カードの項目を 1 つだけ入れ替えた新しいカードを作ります。 -->

---

# 項目を 1 つだけ入れ替える

本の情報カードのページ数だけを入れ替えた、新しいカードを作ります。
ページ数の欄に文字を書く間違いは、起こらないようにします。

<!-- ノート: 項目名と新しい値を渡して、その項目だけが入れ替わった本を返す関数です。 -->

---

# 覚えること

value の型を T[K] と書くと、key で選んだ項目に合う型の値だけを受け取れます。

T[K] は、T の K の項目の値の型です。

<!-- ノート: K が "pages" なら number、"title" なら string です。 -->

---

# unknown だと文字列も通る

```ts
type Book = { id: number; title: string; author: string; pages: number };
const book: Book = { id: 7, title: "月の庭", author: "森", pages: 240 };
function setField<T, K extends keyof T>(item: T, key: K, value: unknown): T {
  return { ...item, [key]: value };
}
const wrong = setField(book, "pages", "多い"); // 型検査は通る
console.log(wrong.pages); // => 多い
```

<!-- ノート: unknown にはどんな値も入るので、pages に文字列が入っても止まりません。 -->

---

# T[K] で項目に合わせる

```ts
function setField<T, K extends keyof T>(item: T, key: K, value: T[K]): T {
  return { ...item, [key]: value };
}
const ok = setField(book, "pages", 400);
console.log(ok.pages); // => 400
setField(book, "pages", "多い"); // number に合わない
```

参考資料は[サバイバルTypeScript「型引数の制約」](https://typescriptbook.jp/reference/generics/type-parameter-constraint)、[同「インデックスアクセス型」](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)、[同「unknown型」](https://typescriptbook.jp/reference/statements/unknown)です。説明とコード例は教材用に作成しています。

<!-- ノート: 前のスライドの Book と book を使います。K が "pages" のとき、value は number だけです。 -->

---

<!-- _class: summary -->
# まとめ

value の型を T[K] と書くと、key で選んだ項目に合う型の値だけを受け取れます。

<!-- ノート: unknown を T[K] に替えるだけで、項目に合わない値を止められます。 -->
