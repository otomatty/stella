---
sourceRefs: [SRC-mdn-js-regexp-disjunction-20261204, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-exec-20261204, SRC-mdn-js-regexp-capturing-group-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-string-slice, SRC-mdn-js-number-20261119, SRC-mdn-js-trim-20261119, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-number-parseint-20261204]
---


## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 候補を含む照合から数字をどう取り出しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-regex-alternatives, t2-capture-parts -->

`/^(紙|電子)券(\d+)$/.exec("電子券8")` で、照合に成功したとします。

- A. 添字 0 を読み、`電子券8` を受け取る
- B. 添字 1 を読み、`電子` を受け取る
- C. 添字 2 を読み、`8` を受け取る

<details>
<summary>解答</summary>

**C** — 添字 0 は一致全体です。最初の括弧は紙か電子に一致し、結果が添字 1 に入ります。数字に一致するのは二つ目の括弧で、結果は添字 2 です。

</details>

### Q2. 返却通知の区分と番号を分けると何が残りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-trailing-unit -->

`text` に `18R` を入れ、区分に `text.slice(-1)`、番号に `text.slice(0, -1)` を使います。

- A. 区分は `R`、番号は `18`
- B. 区分は `8`、番号は `1`
- C. 区分は `R`、番号は `18R`

<details>
<summary>解答</summary>

**A** — 末尾の 1 文字を切り出すと R です。開始を 0、終了を -1 にした切り出しは末尾の直前までなので、番号は 18 になります。

</details>

### Q3. 臨時の資料番号として受け付ける入力はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-fixed-width -->

`/^T\d{4}$/` で入力全体を調べます。

- A. `T087`
- B. `T0087`
- C. `T00870`

<details>
<summary>解答</summary>

**B** — A の数字は 3 桁です。B は 0 を含めてちょうど 4 桁です。C は 5 桁あり、指定した回数より多くなります。

</details>

### Q4. 照合を通った区画番号をどの値に変換しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t5-hexadecimal -->

棚バーコード `S1B` の形を確かめてから、`1B` を切り出して `Number.parseInt(code, 16)` に渡します。

- A. `1`
- B. `17`
- C. `27`

<details>
<summary>解答</summary>

**C** — `B` は 11 です。16 進表記では左の 1 が 16 を表すので、16 と 11 を足して 27 になります。

</details>
