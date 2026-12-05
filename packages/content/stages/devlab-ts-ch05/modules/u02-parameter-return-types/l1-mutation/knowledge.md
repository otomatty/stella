---
sourceRefs: [SRC-typescriptbook-functions-pass-by-value, SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-array-length-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 関数を呼んだあと、受付の座席一覧には何が残りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-shared-array -->

`seats` が `[5]` のときに `markSeatUsed(seats)` を呼びます。関数は引数の配列に `push(12)` を実行します。

- A. 最初の番号だけの `[5]`
- B. 二つの番号が並ぶ `[5, 12]`
- C. あとから足した番号だけの `[12]`

<details>
<summary>解答</summary>

**B** — `push` は同じ配列の末尾に 12 を追加します。5 は消えず、呼び出し元からは二つの番号を読めます。

</details>

### Q2. 題名を読むだけの引数にはどの型を書きますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-readonly-input -->

`recordReturns(ids, books)` では、窓口番号は記録します。題名の一覧では文字列を読む操作だけを許します。

- A. `string[]`
- B. `readonly number[]`
- C. `readonly string[]`

<details>
<summary>解答</summary>

**C** — `readonly string[]` は文字列の読み取り専用配列です。`string[]` では書き込みもでき、`readonly number[]` の要素は数値です。

</details>

### Q3. 長さに 0 を入れたあと、受付から読む待ち一覧はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-clear-length -->

`queue` が `[7, 15]` のときに `closeQueue(queue)` を呼びます。関数は引数の配列の `length` に 0 を代入します。

- A. 二つの要素が消えて `[]` になる
- B. 二つの要素の値が `[0, 0]` になる
- C. 二つの要素が残って `[7, 15]` のまま

<details>
<summary>解答</summary>

**A** — `length` を 0 にすると、元の配列の要素がすべて取り除かれます。各要素に 0 を入れる操作ではなく、呼び出し元にも変更が見えます。

</details>

### Q4. 延長の受付後、呼び出し元から読む残り回数はいくつですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-shared-object -->

`record` は `{ renewalsLeft: 2 }` です。`useRenewal(record)` は受け取ったオブジェクトの `renewalsLeft` を 1 減らします。

- A. 初めに入っていた 2 回
- B. 今回の延長を引いた 1 回
- C. 初めの回数に 1 を足した 3 回

<details>
<summary>解答</summary>

**B** — 引数と呼び出し元は同じオブジェクトを指しています。そのプロパティから 1 を引いて書き戻すと、受付からも 1 回と読めます。

</details>
