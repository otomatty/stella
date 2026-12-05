---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptlang-release-notes-5-5-20261205, SRC-typescriptbook-functions-assertion-functions, SRC-mdn-js-json-parse-20261204, SRC-mdn-js-array-isarray-20261204, SRC-mdn-js-array-every-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 棚番号を残した filter の結果はどの型になりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-filter-narrowed -->

`readonly unknown[]` に対して `filter` を呼び、`value is number` と書いた判定を渡します。

- A. 数値の配列である `number[]`
- B. 未確認の配列である `unknown[]`
- C. 一つの数値である `number`

<details>
<summary>解答</summary>

**A** — 型述語を渡したので、残る要素の型は `number` です。配列の各要素が確認済みになり、戻り値は配列のままです。

</details>

### Q2. 窓口番号の確認が正常に戻った直後、input の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-assertion-function -->

`input` は `unknown` で受け取ります。`requireDeskNo` は `asserts input is number` を宣言し、数値以外で例外を投げます。

- A. 入力時と同じ `unknown`
- B. 判定結果を表す `boolean`
- C. 確認済みの `number`

<details>
<summary>解答</summary>

**C** — 正常に戻ったときは `input` が `number` に絞られます。型は `unknown` のままではありません。関数は真偽値を返さず、失敗すると例外を投げます。

</details>

### Q3. 必要な項目がそろう desk を pickDesk に渡すと、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-checked-or-null -->

`pickDesk` は `isPickup(input) ? input : null` の結果を返します。

- A. 受け取った `desk` 自体
- B. `desk` をコピーした値
- C. 窓口がないことを示す `null`

<details>
<summary>解答</summary>

**A** — 判定は `true` なので `input` を返します。コピーは作りません。`null` を返すのは判定が `false` の場合です。

</details>

### Q4. isShelfUse の判定が true の側で、入力の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-literal-predicate -->

入力は `string` です。型述語が示す `ShelfUse` の候補は `"閲覧"` と `"貸出"` です。

- A. すべての文字列を表す `string`
- B. 二つの候補の `"閲覧" | "貸出"`
- C. 先に比べる候補の `"閲覧"`

<details>
<summary>解答</summary>

**B** — `true` なら、許可した二つの候補の型に絞られます。すべての文字列が残るわけではなく、先に比べる `"閲覧"` だけにも絞れません。

</details>

### Q5. readDesks("[{}]") は、どの段階で止まりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-validate-json-array -->

受取窓口の要素には、文字列の `pickupDesk` と真偽値の `ready` が必要です。

- A. `JSON.parse` が文字列を読む段階
- B. 読み取った値が配列かを調べる段階
- C. 配列に入った要素の形を調べる段階

<details>
<summary>解答</summary>

**C** — `"[{}]"` は JSON として読め、読み取った値は配列です。空のオブジェクトは必要な項目を持たないので、要素の判定で `false` になり、関数が例外を投げます。

</details>
