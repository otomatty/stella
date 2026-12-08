---
sourceRefs: [SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptbook-generics, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-statements-unknown]
id: 7-2-1
title: コールバックに T を渡す
takeaway: "コールバックの引数を型変数 T にすると、一覧の要素の型がそのまま引数の型になります。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-2-1 コールバックに T を渡す

<!-- ノート: 町の図書室で、本の一覧からも会員の一覧からも、数の合計を出す関数を作ります。 -->

---

# 同じ関数で合計を出したい

本の一覧からは、ページ数の合計を出します。
会員の一覧からは、年数の合計を出します。

どの項目を足すかは、呼ぶ側が決めます。

<!-- ノート: 足す数の取り出し方は、一覧によって違います。その処理を、呼ぶ側が渡すコールバックに任せます。 -->

---

# 覚えること

コールバックの引数を型変数 T にすると、一覧の要素の型がそのまま引数の型になります。

<!-- ノート: 一覧の要素の型と、コールバックの引数の型に、同じ T を書きます。 -->

---

# 一覧と同じ T を書く

```ts
function totalBy<T>(
  items: readonly T[],
  fn: (item: T) => number,
): number {
  let sum = 0;
  for (const item of items) sum += fn(item);
  return sum;
}
```

items の要素も fn の引数も、同じ T です。

<!-- ノート: 呼ぶ側が渡す一覧から T が決まり、fn の引数 item はその要素の型になります。 -->

---

# 呼ぶと型が決まる

```ts
type Book = { title: string; pages: number };
const books: Book[] = [
  { title: "月の本", pages: 320 },
  { title: "海の本", pages: 250 },
];
console.log(totalBy(books, (book) => book.pages)); // => 570
```

books から T が Book に決まり、book は Book として pages を読めます。

参考資料は[サバイバルTypeScript「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[同「コールバック関数」](https://typescriptbook.jp/reference/functions/callback-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 会員の一覧なら T は Member になり、同じ関数で年数の合計を出せます。 -->

---

<!-- _class: summary -->
# まとめ

コールバックの引数を型変数 T にすると、一覧の要素の型がそのまま引数の型になります。

<!-- ノート: 同じ T を一覧の要素とコールバックの引数に書くと、呼ぶ側が要素の項目を読めます。 -->
