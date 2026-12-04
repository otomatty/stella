---
sourceRefs: [SRC-mdn-js-string-indexof-20261130, SRC-mdn-js-string-slice, SRC-mdn-js-string-split-20261203, SRC-mdn-js-number-20261119, SRC-mdn-js-trim-20261119, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-statements-for-of, SRC-mdn-js-string-tolowercase, SRC-typescriptbook-statements-switch, SRC-typescriptbook-statements-switch-fallthrough, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-array-map-20261203, SRC-mdn-js-array-every-20261203]
---


## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 席番号とメモを分けた結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-first-separator -->

`6:棚:横` の最初のコロンを `indexOf(":")` で探し、その前後を `slice` で取り出します。

- A. `["6:棚","横"]`
- B. `["6","棚:横"]`
- C. `["6","棚","横"]`

<details>
<summary>解答</summary>

**B** — 最初のコロンの前は `6`、その次から末尾までは `棚:横` です。最後のコロンで分けると A の組になり、すべてのコロンで分けると C の三つになります。

</details>

### Q2. 空欄と有限でない値を両方断れる条件はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-check-number-parts -->

計測値の欄から前後の空白を除いた値を `field`、`Number(field)` の結果を `depth` とします。

- A. `field === "" && !Number.isFinite(depth)`
- B. `field === "" || Number.isFinite(depth)`
- C. `field === "" || !Number.isFinite(depth)`

<details>
<summary>解答</summary>

**C** — A では両方が同時に成立する場合しか断れません。B は有限な値まで断ります。C なら、空欄か有限でない値のどちらかで断れます。

</details>

### Q3. 余分な欄を見つける条件はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-check-part-count -->

`西/C/4/仮` を `/` で分け、`const [room, row, tier, ...rest] = parts;` で受け取りました。

- A. `rest.length > 0`
- B. `parts.length === 3`
- C. `tier === undefined`

<details>
<summary>解答</summary>

**A** — `rest` には三つの欄のあとにあった `仮` が入ります。B は欄がちょうど三つの場合、C は三つ目の欄がない場合に成り立ちます。

</details>

### Q4. 欄数と整数性を調べると、どの寸法が通りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-map-number -->

`x` で分割して `.map(Number)` で変換し、変換後の要素がちょうど三つあり、すべて整数かを確かめます。

- A. `6x2.5x3`
- B. `6x2x3`
- C. `6x2`

<details>
<summary>解答</summary>

**B** — A は二つ目の欄が小数です。B は 6、2、3 の三つの整数になります。C は整数ですが二つしかありません。

</details>
