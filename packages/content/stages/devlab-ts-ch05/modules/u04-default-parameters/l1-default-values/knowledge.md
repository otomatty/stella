---
sourceRefs: [SRC-typescriptbook-functions-default-parameters, SRC-mdn-js-array-slice-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 窓口を指定せずに呼ぶと、どの案内が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-default-parameter -->

`showDesk` は `deskCode = "北"` と定義し、窓口名に「窓口へ」を付けて返します。`showDesk()` を呼びます。

- A. 「北窓口へ」が返る
- B. 「南窓口へ」が返る
- C. 「窓口へ」だけが返る

<details>
<summary>解答</summary>

**A** — 窓口を省略すると、引数の右に書いた「北」が入ります。「南窓口へ」を返すには「南」を渡します。省略しても窓口名は空になりません。

</details>

### Q2. 関数の中で日数を使うとき、days は何型ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-inferred-type -->

`loanLimit` は `days = 14` と定義しています。

- A. `string` 型
- B. `number` 型
- C. `undefined` 型

<details>
<summary>解答</summary>

**B** — 14 は数値なので、TypeScript は days を number 型と判断します。14 を文字列としては扱いません。省略した場合も、days に既定値の 14 が入ってから計算を始めます。

</details>

### Q3. 0 を指定したとき、何時が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-explicit-undefined -->

`openingHour` は `hour = 9` と定義し、`hour` の値を返します。`openingHour(0)` を呼びます。

- A. 既定値の 9 が返る
- B. `undefined` が返る
- C. 渡した値の 0 が返る

<details>
<summary>解答</summary>

**C** — 0 は指定した時刻として使われます。既定値の 9 が使われるのは、省略したときか undefined を渡したときです。どちらの場合も hour に数値が入り、その値が返ります。

</details>

### Q4. 閉室だけを 20 時に変えるには、どう呼びますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-multiple-defaults -->

`deskHours` は `opens = 9, closes = 18` と定義しています。開室はいつもの 9 時にします。

- A. `deskHours(undefined, 20)`
- B. `deskHours(20)`
- C. `deskHours(20, undefined)`

<details>
<summary>解答</summary>

**A** — 一つ目に undefined を渡すと開室は 9 時になり、二つ目の 20 が閉室時刻になります。一つ目に 20 を置く二つの呼び出しでは、開室が 20 時、閉室が既定の 18 時になります。

</details>

### Q5. 6 件ずつ並べた 2 ページ目は、どの添字から取り出しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-page-offset -->

予約番号の配列は添字 0 から始まり、ページ番号は 1 から数えます。

- A. 添字 0 から
- B. 添字 6 から
- C. 添字 12 から

<details>
<summary>解答</summary>

**B** — 2 ページ目の前にあるのは 1 ページ分なので、(2 - 1) × 6 で開始添字は 6 です。添字 0 は 1 ページ目、添字 12 は 3 ページ目の開始位置です。

</details>
