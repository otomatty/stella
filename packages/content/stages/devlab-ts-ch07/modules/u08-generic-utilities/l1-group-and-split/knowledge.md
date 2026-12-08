---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-tuple, SRC-mdn-js-array-includes-20261204, SRC-mdn-js-array-push, SRC-mdn-js-array-slice-20261203, SRC-mdn-js-for-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 本をジャンルごとの棚にまとめる関数の、戻り値の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-group -->

`shelveBy<T>(items: readonly T[], keyFn: (item: T) => string)` に `Book[]` と `(b) => b.genre` を渡し、`picture` の棚と `novel` の棚に本を入れます。

- A. `Record<string, T[]>`
- B. `Record<string, T>`
- C. `T[][]`

<details>
<summary>解答</summary>

**A** — キーが見出しの文字列で、値が見出しごとの本の配列です。値を `T` だけにすると 1 冊しか持てません。

</details>

### Q2. 厚い本と薄い本の二つの束を、1 つの戻り値で返す型はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-split-two -->

`twoPiles<T>` は、条件に合う本の束と、残りの本の束を返します。`const [thick, thin] = twoPiles(books, (book) => book.pages >= 300);` で受け取ります。

- A. `T[]`
- B. `[T[], T[]]`
- C. `T[][]`

<details>
<summary>解答</summary>

**B** — `[T[], T[]]` なら、一つ目も二つ目も `T[]` と決まります。`T[][]` で返すと、分割代入で受け取った値が `T[] | undefined` になり、そのまま `T[]` には使えません。

</details>

### Q3. 著者ごとに最初の 1 冊だけを残すと、どの本が残りますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-unique -->

`firstOfEach` に、星の庭 (森田)、海の地図 (岡本)、月の船 (森田)、森の本 (田中) の順で渡します。`keyFn` は著者を返し、`seen` に無い著者の本だけを結果に足します。

- A. 星の庭、海の地図、森の本
- B. 海の地図、月の船、森の本
- C. 星の庭、海の地図、月の船、森の本

<details>
<summary>解答</summary>

**A** — 星の庭の時点で、森田が `seen` に入ります。月の船は森田が `seen` に有るので足されず、先に出た星の庭が残ります。

</details>

### Q4. 三冊ずつの段の切り出しは、どの式ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t4-chunk -->

`for (let i = 0; i < items.length; i += size)` の中で、`size` は 3 です。`i` が 3 のとき、3 冊ぶんの二段目を切り出します。

- A. `items.slice(i, i + size)`
- B. `items.slice(i, size)`
- C. `items.slice(i + size, i)`

<details>
<summary>解答</summary>

**A** — `i` が 3 なら `items.slice(3, 6)` で、3 冊を切り出します。B は `slice(3, 3)`、C は `slice(6, 3)` で、どちらも空になり 1 冊も取れません。

</details>
