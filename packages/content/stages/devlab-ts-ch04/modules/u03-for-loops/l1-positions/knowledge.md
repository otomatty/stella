---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-subtraction-assignment-20261204, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-push]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 空きが最も少ない棚の添字はいくつですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-best-index -->

空きの数は `[6, 2, 2, 4]` です。先頭から読み、空きがそれまでの候補より少ないときに位置を更新します。

- A. 添字 2
- B. 添字 1
- C. 添字 0

<details>
<summary>解答</summary>

**B** — 最初の候補は添字 0 です。添字 1 で空きが 2 に減るので更新します。添字 2 も空きは 2 なので、先に記録した添字 1 が残ります。

</details>

### Q2. 末尾から 3 つずつ戻ると、どの添字を通りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-descending-index, t3-step -->

棚は 7 つです。`for` 文は `shelves.length - 1` から始め、条件を `i >= 0`、更新式を `i -= 3` にします。

- A. 6 → 3
- B. 7 → 4 → 1
- C. 6 → 3 → 0

<details>
<summary>解答</summary>

**C** — 長さ 7 の配列の末尾は添字 6 です。そこから 3 ずつ引き、条件が 0 を含むので 0 も通ります。7 は配列の範囲外です。

</details>

### Q3. 2 冊目の組を分けると、どの値が入りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-array-entries -->

`returns` は `["月", "森"]` です。`returns.entries()` の組を `[position, bookTitle]` で受け取ります。

- A. `position` は 1、`bookTitle` は `"森"`
- B. `position` は 2、`bookTitle` は `"森"`
- C. `position` は 1、`bookTitle` は `"月"`

<details>
<summary>解答</summary>

**A** — 組は添字と要素の順です。添字は 0 から数えるので、2 冊目は 1 です。書名は同じ位置の「森」が入ります。

</details>

### Q4. 棚番号から数字の位置を集めると、何が残りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t5-text-positions -->

`digitSlots("B7D4")` は半角数字がある添字を、先頭から順に集めます。

- A. `[1, 3]`
- B. `[2, 4]`
- C. `[7, 4]`

<details>
<summary>解答</summary>

**A** — 先頭を 0 と数えるので、7 は添字 1、4 は添字 3 にあります。結果には 0 から数えた添字を、見つけた順に入れます。

</details>
