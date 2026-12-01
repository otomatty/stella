---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-annotation, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-boolean]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `shippingLabel(city: string, days: number): string` に合う呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t1-param-types -->

- A. `shippingLabel("京都", 2)`
- B. `shippingLabel(2, "京都")`
- C. `shippingLabel("京都", "2")`

<details>
<summary>解答</summary>

**A** — 最初が文字列、次が数値です。数と順番と型をそろえます。

</details>

### Q2. `"ORD-451".charAt(0)` の結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t5-first-char -->

- A. `"O"`
- B. `"R"`
- C. `"ORD"`

<details>
<summary>解答</summary>

**A** — `charAt` は丸かっこで指定した位置の文字を返します。添字は 0 から数えるので、0 番は先頭の一文字です。

</details>

### Q3. `"abc".length()` は文字数を返す正しい書き方です。
<!-- kind: boolean; skills: devlab-ts-ch01; topic: t7-length -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — length は値なので、かっこを付けません。"abc".length は 3 です。

</details>

### Q4. 次の結果のうち、正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t4-repeat, t8-upper-case -->

- A. `"◎".repeat(2)` は `"◎◎"`
- B. `"ab-7".toUpperCase()` は `"AB-7"`
- C. `(12000).toLocaleString("ja-JP")` は数値の `12000`
- D. `52 >= 48` は `true`

<details>
<summary>解答</summary>

**A, B, D** — repeat は繰り返し、toUpperCase は大文字化です。toLocaleString の結果は文字列の "12,000" です。52 は 48 以上なので、比べた結果は true です。

</details>

### Q5. `function hasStock(stock: number): boolean` の最後の `boolean` は何を表しますか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t2-return-type -->

- A. 引数の名前
- B. 戻り値の型
- C. 引数の数

<details>
<summary>解答</summary>

**B** — 閉じかっこの後ろに書く型は、返す値の種類です。

</details>

### Q6. 文字の位置を表す番号を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t5-first-char -->

- A. 添字
- B. 文字数
- C. 型注釈

<details>
<summary>解答</summary>

**A** — 文字の位置を表す番号を添字と呼びます。文字数は文字の数で、型注釈は値の種類をコードに書く印です。

</details>
