---
sourceRefs: [SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-type-guard-functions, SRC-mdn-js-array-filter, SRC-typescriptlang-handbook-narrowing-20261130]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 題名と冊数から文を作る関数で、結果の型になる型変数はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-three-variables -->

`combine<T, U, V>(titles: readonly T[], counts: readonly U[], format: (title: T, count: U) => V): V[]` に、`["月の本", "星の本"]` と `[2, 1]` を渡し、`format` が `"月の本 x2"` のような文を返します。

- A. `T` (`string`)
- B. `U` (`number`)
- C. `V` (`string`)

<details>
<summary>解答</summary>

**C** — `format` が返す文の型が `V` です。`T` は題名、`U` は冊数の型で、戻り値の配列は `V[]` になります。

</details>

### Q2. 空欄を除いた結果を `T[]` として返すには、どう書きますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-compact -->

`present<T>(items: readonly (T | null | undefined)[]): T[]` の中で、`null` と `undefined` の欄を `filter` で除きます。

- A. `items.filter(Boolean)`
- B. `items.filter((item): item is T => item != null)`
- C. `items.filter((item): boolean => item != null)`

<details>
<summary>解答</summary>

**B** — 判定の戻り値の型に `item is T` と書くと、`true` を返した値が `T` になり、結果が `T[]` になります。A と C は値から空欄を除いても、型は `(T | null | undefined)[]` のままで、`T[]` に代入できません。

</details>
