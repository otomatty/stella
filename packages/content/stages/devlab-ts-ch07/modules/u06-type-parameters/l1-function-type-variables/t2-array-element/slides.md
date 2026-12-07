---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-typescriptbook-values-types-variables-array-array-operations]
id: 6-1-2
title: 配列の要素の型を T にする
takeaway: "配列の要素の型を型変数 T にすると、先頭の要素を、その要素の型で受け取れます。"
introduces: []
requires: [ジェネリクス, 型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 6-1-2 配列の要素の型を T にする

<!-- ノート: 町の図書室で、本の一覧と会員番号の一覧から、それぞれ先頭の 1 件を取り出します。 -->

---

# 一覧の先頭を取り出す

本の一覧からも、会員番号の一覧からも、先頭の 1 件を取り出したい場面です。
取り出す処理は、1 つにまとめたいと思います。

<!-- ノート: 一覧の種類ごとに関数を書くと、同じ処理が何本もできます。要素の型を型変数にして、1 つの関数にまとめます。 -->

---

# 要素の型を T にする

```ts
type Book = { id: number; title: string };
function headOf<T>(items: readonly T[]): T | undefined {
  return items[0]; // 一覧が空なら undefined
}
const books: Book[] = [{ id: 1, title: "星の庭" }];
const firstBook = headOf(books); // Book | undefined
```

<!-- ノート: 引数は readonly T[] で受けます。戻り値は T に undefined を足した型です。一覧に要素がなければ、先頭を読んでも undefined になるためです。 -->

---

# 渡した一覧に合わせて T が替わる

| 渡す一覧 | T | 戻り値の型 |
| --- | --- | --- |
| `books: Book[]` | `Book` | `Book \| undefined` |
| `ids: number[]` | `number` | `number \| undefined` |

```ts
const ids: number[] = [101, 102];
const firstId = headOf(ids); // number | undefined
```

<!-- ノート: 関数は同じで、渡した一覧の要素の型が T に入ります。戻り値の型も、T に合わせて替わります。 -->

---

# T[] を返す形と lastIndexOf

```ts
function firstTwo<T>(items: readonly T[]): T[] {
  return items.slice(0, 2); // 先頭から 2 件の配列
}
const pages: number[] = [120, 80, 120];
console.log(firstTwo(pages)); // => [120, 80]
console.log(pages.lastIndexOf(120)); // => 2
```

戻り値を T[] にすると、要素の型をそのまま残した配列を返せます。
`lastIndexOf` は、同じ要素が最後に見つかった位置を返す配列のメソッドです。

参考資料は[サバイバルTypeScript「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[同「読み取り専用の配列」](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)、[同「配列要素へのアクセス」](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)、[同「配列の破壊的操作」](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 問題で使う T[] を返す形と、lastIndexOf の使い方を一言で触れます。lastIndexOf は、与えた要素が最後に見つかった位置を返します。 -->

---

<!-- _class: summary -->
# まとめ

配列の要素の型を型変数 T にすると、先頭の要素を、その要素の型で受け取れます。

<!-- ノート: 配列の要素の型を型変数 T にすると、先頭の要素を、その要素の型で受け取れます。 -->
