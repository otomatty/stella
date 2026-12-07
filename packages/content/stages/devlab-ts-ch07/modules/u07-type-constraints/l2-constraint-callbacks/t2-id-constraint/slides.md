---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 7-2-2
title: id を持つ型に限る
takeaway: "T extends { id: number } と書くと、id を持つ型に限れます。patch の型を Partial<T> にすると、直す項目だけを渡せます。"
introduces: []
requires: [型引数の制約, 型変数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-2-2 id を持つ型に限る

<!-- ノート: 町の図書室で、番号の付いた本の一覧から、1 冊だけを一部直した新しい一覧を作ります。 -->

---

# 1 冊だけを直したい

番号の付いた本が 3 冊あります。
2 番の本だけ、ページ数を 400 に直した新しい一覧を作ります。

ほかの 2 冊は、そのままにします。

<!-- ノート: 直す本を番号で選ぶので、渡す本には番号が必要です。直す項目は、ページ数だけでも、書名だけでもかまいません。 -->

---

# 覚えること

T extends { id: number } と書くと、id を持つ型に限れます。
patch の型を Partial<T> にすると、直す項目だけを渡せます。

<!-- ノート: 制約を付けるので、関数の中で item.id を読めます。patch は T の一部の項目だけを持つ型です。 -->

---

# id を持つ型に限り、一部だけ上書きする

```ts
function replaceById<T extends { id: number }>(
  items: readonly T[],
  id: number,
  patch: Partial<T>,
): T[] {
  return items.map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
}
```

番号が合う本だけ、patch を後ろに広げて上書きします。

<!-- ノート: items の要素 item に id を読めるのは、T を id を持つ型に限ったからです。スプレッドは後に書いた patch の項目が優先されます。 -->

---

# 呼ぶと型が決まる

```ts
type Book = { id: number; title: string; pages: number };
const books: Book[] = [
  { id: 1, title: "月の本", pages: 320 },
  { id: 2, title: "海の本", pages: 250 },
  { id: 3, title: "星の本", pages: 180 },
];
const next = replaceById(books, 2, { pages: 400 });
console.log(next.map((b) => b.pages)); // => [320, 400, 180]
```

books から T が Book に決まり、patch には pages だけの値を渡せます。

参考資料は[サバイバルTypeScript「型引数の制約」](https://typescriptbook.jp/reference/generics/type-parameter-constraint)、[同「Partial<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/partial)です。説明とコード例は教材用に作成しています。

<!-- ノート: Book は id を持つので制約を満たします。もとの books は変わらず、2 番の本だけが 400 ページになった新しい一覧が返ります。 -->

---

<!-- _class: summary -->
# まとめ

T extends { id: number } と書くと、id を持つ型に限れます。patch の型を Partial<T> にすると、直す項目だけを渡せます。

<!-- ノート: 番号が合う本だけを上書きした新しい配列を返す関数が、id を持つ型なら何にでも使えます。 -->
