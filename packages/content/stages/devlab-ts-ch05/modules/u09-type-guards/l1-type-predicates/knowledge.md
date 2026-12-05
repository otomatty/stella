---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptlang-release-notes-5-5-20261205, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-array-isarray-20261204, SRC-mdn-js-array-every-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 数値に 1 を足せると分かるのは、どの判定のあとですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-type-predicate -->

`input` の型は `unknown` です。`isNumericInput(input)` の戻り値の型注釈は `input is number` です。

- A. 判定が `false` の分岐に入ったとき
- B. 判定が `true` の分岐に入ったとき
- C. 判定する前に `unknown` で受け取ったとき

<details>
<summary>解答</summary>

**B** — `true` の分岐で `input` が `number` に絞られます。`false` の分岐には数値以外が残ります。`unknown` で受け取った直後は、まだ計算に使える型が分かりません。

</details>

### Q2. 数値の型ガードが false を返したとき、棚札の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-false-branch -->

`shelfMark` の宣言型は `number | string` です。`isNumericInput` は `typeof input === "number"` を返します。

- A. `number | string` のまま
- B. `number` に絞られる
- C. `string` に絞られる

<details>
<summary>解答</summary>

**C** — 偽の分岐では `number` が候補から外れます。残るのは `string` だけです。数値と文字列の両方が候補なのは、判定する前です。

</details>

### Q3. 数値かを判定する関数で、NaN も true にする理由は何ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-false-branch -->

`shelfMark` は `number | string` です。型述語が `input is number` のとき、偽の分岐にどんな値が来るかを考えます。

- A. `NaN` も `number` の値だから
- B. `NaN` は文字の棚札の値だから
- C. `NaN` は `undefined` の値だから

<details>
<summary>解答</summary>

**A** — `NaN` も `number` です。型の判定で除くと、偽の分岐に数値が来るのに、TypeScript はそこを `string` と扱います。`NaN` は文字列でも `undefined` でもありません。

</details>

### Q4. 棚の件数を調べる関数に空配列を渡すと何が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-array-predicate -->

`shelfCount` は数値の配列なら件数を返し、配列でない場合や、数値以外が混ざる場合は `null` を返します。

- A. 使えない一覧として `null`
- B. 空の一覧の件数として `0`
- C. 最初の件数として `1`

<details>
<summary>解答</summary>

**B** — 空配列には数値以外の要素がないので、`every` の結果は `true` です。有効な一覧として数えると 0 件です。`null` は形が合わないときに返し、1 件と数える要素はありません。

</details>

### Q5. 受取窓口のデータとして使えるのはどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-object-predicate -->

`pickupDesk` には文字列、`ready` には真偽値が必要です。

- A. `{ pickupDesk: "東口" }`
- B. `{ pickupDesk: "東口", ready: "済" }`
- C. `{ pickupDesk: "東口", ready: false }`

<details>
<summary>解答</summary>

**C** — `false` は真偽値なので、二つの項目が必要な型を満たします。窓口名だけでは項目が足りません。`"済"` を入れると、項目はそろっていても `ready` の型が合いません。

</details>
