---
sourceRefs: [SRC-typescriptbook-values-types-variables-bigint, SRC-mdn-js-bigint-constructor-20261204, SRC-typescriptbook-statements-exception, SRC-typescriptbook-functions-void-type, SRC-typescriptbook-builtin-api-error, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-unknown, SRC-mdn-js-json-parse-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 資料番号として `"6.2"` を渡すと、どの値が返りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-bigint-conversion -->

`archiveId` は `try` で `BigInt(text)` を返し、例外を受けたときは `null` を返します。

- A. 小数点以下を切った `6n`
- B. 変換に失敗したため `null`
- C. 文字列のままの `"6.2"`

<details>
<summary>解答</summary>

**B** — 小数点以下を切る処理はありません。整数に変換できない文字列に対して `BigInt` が例外を投げるので、`catch` が `null` を返します。入力の文字列を返す行はありません。

</details>

### Q2. 棚札の確認を通ると、次にどの処理が行われますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-void-validator -->

`void` を戻り値の型にした `checkShelfTag` を呼びます。この関数は条件を満たせば末尾まで進み、満たさなければ `Error` を投げます。

- A. 確認の呼び出しの次の行へ進む
- B. 確認から `true` が返るまで待つ
- C. 確認を呼び出した関数も終える

<details>
<summary>解答</summary>

**A** — 確認を通ると `checkShelfTag` が終了し、呼び出し元の次の行へ進みます。この関数は `true` を返しません。末尾に達して終わるのは `checkShelfTag` です。

</details>

### Q3. `instanceof RangeError` が `true` になるのはいつですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-range-error -->

閲覧席の番号が範囲外なら、受付の確認で `new RangeError("席は1〜6")` を投げます。呼び出し元で捕まえた値を調べます。

- A. 同じ文面の `Error` を受け取ったとき
- B. `"RangeError"` という文字列を受け取ったとき
- C. 座席の確認が投げた `RangeError` を受け取ったとき

<details>
<summary>解答</summary>

**C** — 文面が同じ `Error` に対する判定は `false` です。名前と同じ文字列に対する判定も `false` です。座席の確認が作った値は `RangeError` のインスタンスなので `true` になります。

</details>

### Q4. 蔵書情報から数値の日数を返せるのはどの入力ですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-non-null-object, t5-property-in, t6-validate-json-field -->

JSON の読み取り後、`null` 以外のオブジェクトであること、`loanDays` があること、値が数値であることを順に調べます。

- A. 日数を文字列で持つ `{"loanDays":"4"}`
- B. 日数を数値で持つ `{"loanDays":4}`
- C. 蔵書情報がないことを表す `null`

<details>
<summary>解答</summary>

**B** — `"4"` は文字列なので型を調べたところで外れます。数値の `4` は型の確認まで通ります。`null` はオブジェクトの確認で除かれるので、キーの有無を調べる行まで進みません。

</details>
