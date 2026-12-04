---
sourceRefs: [SRC-mdn-js-array-isarray-20261204, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-unknown, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptlang-handbook-narrowing-20261130]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 何も入っていない配列を渡すと、どの結果になりますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-is-array -->

`Array.isArray` が `true` のときだけ、図書室の受取記録の `length` を読みます。

- A. 判定は false で、件数は読まない
- B. 判定は true で、件数は 0 と読む
- C. 判定は true で、件数は 1 と読む

<details>
<summary>解答</summary>

**B** — 空の配列でも判定は true です。要素は一つもないので、件数を読むと 0 になります。

</details>

### Q2. 一覧と未読取を別々に記録するには、どの順番で調べますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-classify-values -->

読取端末の一覧は配列、未読取は `null` です。残りの値には `typeof` の結果を使います。

- A. typeof で先に分類し、object は同じ種類にする
- B. null を先に分け、配列には typeof の結果を使う
- C. null と配列を先に分け、残りに typeof を使う

<details>
<summary>解答</summary>

**C** — null と配列を個別に拾うと区別できます。typeof だけでは両方とも object です。null だけを先に分けると、配列は object に入ります。

</details>

### Q3. 文字列の棚札だけを表示すると、何を表示しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-unknown-elements -->

`readonly unknown[]` の候補 `[8, "S2", null, "S9"]` を順に読み、`typeof tag === "string"` のときだけ表示します。

- A. S2 と S9
- B. S2 と null
- C. 8 と S9

<details>
<summary>解答</summary>

**A** — S2 と S9 が文字列です。null は null 値で、8 は数値なので、どちらも表示の分岐に入りません。

</details>

### Q4. 空の一覧の先頭は、数値を使う分岐に入りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-preserve-element-unknown -->

`Array.isArray` が `true` だったので、一覧の先頭を `const first: unknown = value[0]` で読みます。

- A. 入る。先頭が空なら数値の 0 が入る
- B. 入る。配列の判定で要素も数値になる
- C. 入らない。先頭を読むと undefined になる

<details>
<summary>解答</summary>

**C** — 配列の判定が true でも要素があるとは限りません。空の一覧の先頭は undefined です。数値の 0 に置き換わることもありません。

</details>
