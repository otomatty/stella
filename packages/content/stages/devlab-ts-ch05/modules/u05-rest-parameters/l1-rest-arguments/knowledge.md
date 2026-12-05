---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptlang-handbook-functions-20261205]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 引数を渡さないと、`marks` には何が入りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-rest-array -->

`shelfMarks(...marks: string[])` を `shelfMarks()` と呼び出します。

- A. 空文字列の `""`
- B. 空配列の `[]`
- C. 値がないことを示す `undefined`

<details>
<summary>解答</summary>

**B** — 残余引数に集まる値が 0 個なので、`marks` は空配列です。型が `string[]` なので、A の空文字列は配列全体の値になりません。C の `undefined` も入りません。

</details>

### Q2. 閲覧室コードだけを渡すと、棚番号はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-first-required -->

`shelfNotice` は `roomCode: string` に続いて `...shelfNos: number[]` を受け取ります。`shelfNotice("西")` と呼び出します。

- A. `shelfNos` に `[]` が入る
- B. `shelfNos` に `["西"]` が入る
- C. 棚番号が足りず型エラーになる

<details>
<summary>解答</summary>

**A** — 閲覧室コードを受け取ったあと、残りの引数は 0 個です。B の `西` は先頭の `roomCode` に入ります。棚番号は 0 個でもよいので、C の型エラーにはなりません。

</details>

### Q3. 保存した棚 2 と棚 5 を一つずつ渡す呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-spread-call -->

`const nos = [2, 5];` があります。`shelfNotice` の先頭には閲覧室コードを渡します。

- A. `shelfNotice("西", nos)`
- B. `shelfNotice(...nos)`
- C. `shelfNotice("西", ...nos)`

<details>
<summary>解答</summary>

**C** — A は数値の位置に配列を一つ渡そうとします。B は最初に文字列の閲覧室コードを渡していません。C は `nos` の中の 2 と 5 を順に渡します。

</details>

### Q4. 棚番号を省いた並びのうち、型に合うのはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-rest-tuple -->

引数の並びを `[string, ...number[]]` で表します。

- A. `[]`
- B. `["西"]`
- C. `[2]`

<details>
<summary>解答</summary>

**B** — A には先頭の値がありません。B は先頭に文字列があり、残りの数値を省けます。C の先頭は数値なので、`string` の位置に入りません。

</details>
