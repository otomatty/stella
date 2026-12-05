---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-mdn-js-array-length-20261204, SRC-mdn-js-array-every-20261203, SRC-mdn-js-array-some, SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-disjunction-20261204, SRC-mdn-js-regexp-quantifier-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 記録がないとき、件数で割る前にどこへ進みますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-empty-input -->

`meanLoans()` を呼びます。合計を計算する前に `counts.length === 0` を調べています。

- A. 合計を件数で割って `NaN` を返す
- B. 条件を満たした分岐で `0` を返す
- C. ループ内で最初の記録の値を返す

<details>
<summary>解答</summary>

**B** — A の割り算には進みません。B の分岐で、空の配列の長さが 0 だと確かめて関数を終えます。C のループにも進みません。

</details>

### Q2. 空の記録に対して `every` と `some` は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-empty-input -->

`counts` は空の配列です。条件には `hadLoans` を渡します。

- A. `every` は `true`、`some` は `false`
- B. どちらも `false`
- C. `every` は `false`、`some` は `true`

<details>
<summary>解答</summary>

**A** — A のとおり、条件から外れる要素がないので `every` は `true` です。B のように両方が同じ値にはなりません。条件に合う要素が一つもないので、`some` は C の `true` ではなく `false` です。

</details>

### Q3. 席番号を追加したあと、`waitingCount` には何が入りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-push-length -->

`waiting` は `[4]`、`newSeats` は `[7, 9]` です。`waiting.push(...newSeats)` の戻り値を `waitingCount` に入れます。

- A. 追加した件数の `2`
- B. 追加後の配列 `[4, 7, 9]`
- C. 追加後の件数の `3`

<details>
<summary>解答</summary>

**C** — A の 2 は新たに増えた件数です。B の配列は `waiting` に残ります。C の 3 が、更新後の配列の長さとして返ります。

</details>

### Q4. 関数の中で、`rooms` の要素を一つ読むと何が得られますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-array-arguments -->

`collectShelves` は `...rooms: (readonly string[])[]` と宣言しています。

- A. 棚札一つの文字列
- B. 一部屋分の読み取り専用の配列
- C. 全室分をつないだ文字列

<details>
<summary>解答</summary>

**B** — A の棚札を得るには、内側の配列から値を読みます。B のように、外側の配列の 1 要素は部屋ごとの配列です。C のように文字列へつなぐ処理は型の宣言にはありません。

</details>

### Q5. 両端の飾りを消したあと、どんな棚札が残りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-trim-delimiters -->

`trimMark("--児童-閲覧--")` は、先頭か末尾に続くハイフンを空文字列に置き換えます。

- A. `児童-閲覧`
- B. `児童閲覧`
- C. `児童-閲覧--`

<details>
<summary>解答</summary>

**A** — A のように両端が消え、内側は残ります。B は内側のハイフンまで消した場合の結果です。C は先頭だけを消した場合の結果で、`g` を付けた例では末尾も置き換えます。

</details>
