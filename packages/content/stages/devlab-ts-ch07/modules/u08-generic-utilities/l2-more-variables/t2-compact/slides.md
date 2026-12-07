---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptbook-generics-type-variables, SRC-mdn-js-array-filter, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-mdn-js-boolean-20261207]
id: 8-2-2
title: null を除いて型からも消す
takeaway: "判定の戻り値の型に item is T と書くと、null を除いた結果を T の配列として返せます。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 8-2-2 null を除いて型からも消す

<!-- ノート: 町の図書室の棚卸しで、空欄の混じった本の一覧から、本だけの配列を作ります。 -->

---

# 空欄を除いた一覧が欲しい

棚卸しの一覧には、本の欄が三つあります。
真ん中の欄が空欄 (`null`) です。
空欄を除いて、本だけの配列として扱いたい場面です。

<!-- ノート: 値から null を除くだけでなく、戻り値の型からも null を消したいところです。 -->

---

# 覚えること

判定の戻り値の型に `item is T` と書くと、`null` を除いた結果を `T` の配列として返せます。

<!-- ノート: item is T と書いた判定は、真を返した値を T として扱わせます。 -->

---

# Boolean を渡すと型に null が残る

```ts
function present<T>(items: readonly (T | null | undefined)[]): T[] {
  return items.filter(Boolean); // 戻り値の型が合わない
}
```

結果の型は `(T | null | undefined)[]` のままなので、`T[]` に代入できません。

<!-- ノート: 値から空欄を除いても、型には null が残ります。 -->

---

# item is T で T の配列にする

```ts
type Book = { id: number; title: string };
const moon: Book = { id: 1, title: "月の本" };
const star: Book = { id: 2, title: "星の本" };

function present<T>(items: readonly (T | null | undefined)[]): T[] {
  return items.filter((item): item is T => item != null);
}

const counted = [moon, null, star];
console.log(present(counted).map((book) => book.title)); // => [ "月の本", "星の本" ]
```

参考資料は[サバイバルTypeScript「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[MDN Array.prototype.filter()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型引数を書かなくても、T は Book になります。戻り値は Book の配列です。 -->

---

<!-- _class: summary -->
# まとめ

判定の戻り値の型に `item is T` と書くと、`null` を除いた結果を `T` の配列として返せます。

<!-- ノート: Boolean を渡しても、型から null は消えません。 -->
