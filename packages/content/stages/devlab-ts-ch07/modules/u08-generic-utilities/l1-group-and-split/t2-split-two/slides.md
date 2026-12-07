---
sourceRefs: [SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-generics-type-variables, SRC-mdn-js-array-push]
id: 8-1-2
title: 2 つに分けてタプルで返す
takeaway: "T の配列を二つ並べたタプルを戻り値の型にすると、二つの束を 1 つの戻り値で返せます。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 8-1-2 2 つに分けてタプルで返す

<!-- ノート: 町の図書室で、本の一覧を厚い本と薄い本の二つの束に分けます。 -->

---

# 厚い本と薄い本に分ける

本の一覧に、320・250・410 ページの 3 冊があります。
300 ページ以上の束と、それ未満の束に分けたい場面です。

<!-- ノート: 二つの束はどちらも本の配列です。これを 1 つの戻り値で返したいところです。 -->

---

# 覚えること

T の配列を二つ並べたタプルを戻り値の型にすると、二つの束を 1 つの戻り値で返せます。

タプルは、[ ] の中に型を並べて書きます。

<!-- ノート: 戻り値の型は [T[], T[]] です。一つ目が条件に合う束、二つ目が残りの束です。 -->

---

# 二つの束を返す関数

```ts
function twoPiles<T>(
  items: readonly T[],
  predicate: (item: T) => boolean,
): [T[], T[]] {
  const matched: T[] = [];
  const rest: T[] = [];
  for (const item of items) {
    if (predicate(item)) matched.push(item);
    else rest.push(item);
  }
  return [matched, rest];
}
```

<!-- ノート: 条件に合う本を matched に、合わない本を rest に集め、角かっこに並べて返します。 -->

---

# 分割代入で受け取る

```ts
type Book = { id: number; pages: number };
const books: Book[] = [
  { id: 1, pages: 320 },
  { id: 2, pages: 250 },
  { id: 3, pages: 410 },
];
const [thick, thin] = twoPiles(books, (book) => book.pages >= 300);
console.log(thick.map((book) => book.pages)); // => [ 320, 410 ]
console.log(thin.map((book) => book.pages)); // => [ 250 ]
```

参考資料は[サバイバルTypeScript「タプル」](https://typescriptbook.jp/reference/values-types-variables/tuple)、[同「配列の分割代入」](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型引数を書かなくても、T は Book になります。返った二つの束を分割代入で thick と thin に受け取ります。 -->

---

<!-- _class: summary -->
# まとめ

T の配列を二つ並べたタプルを戻り値の型にすると、二つの束を 1 つの戻り値で返せます。

<!-- ノート: T の配列を二つ並べたタプルを戻り値の型にすると、二つの束を 1 つの戻り値で返せます。 -->
