---
sourceRefs: [SRC-typescriptlang-handbook-interfaces-20261206, SRC-typescriptbook-object-oriented-interface-implementing-interfaces]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. SeatLocation 型に入れられる値はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-interface -->

`SeatLocation` は `roomCode: string` を持つインターフェースです。

- A. `{ roomCode: 2 }`
- B. `{ roomCode: "R2" }`
- C. `{ seatCode: "R2" }`

<details>
<summary>解答</summary>

**B** — `roomCode` という名前の項目に文字列 `"R2"` が入っています。数値の `2` は型が合わず、`seatCode` を持つだけでは `roomCode` が不足します。

</details>

### Q2. implements が確かめるのはどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-implements -->

`class ReadingBooth implements SeatLocation` と書きます。`SeatLocation` には `roomCode: string` が必要です。

- A. 公開の `roomCode` が文字列型か
- B. 公開の `roomCode` が必ず `"R2"` か
- C. クラスの名前が `SeatLocation` か

<details>
<summary>解答</summary>

**A** — `implements` は、読み取れる `roomCode` があり、その型が合うかを確かめます。具体的な部屋コードの値やクラス名は別に決められます。

</details>

### Q3. LoanPolicy の宣言から分かるのはどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-method-signature -->

`LoanPolicy` に `dueDay(checkoutDay: number): number;` と書いています。

- A. 貸出日を数値で受け取り、期日を文字列で返す
- B. 貸出日を数値で受け取り、常に 14 日後を返す
- C. 貸出日を数値で受け取り、期日を数値で返す

<details>
<summary>解答</summary>

**C** — かっこの中の `number` は引数の型です。かっこの後ろの `number` は戻り値の型です。何日を足すかはクラスのメソッド本体で決めます。

</details>

### Q4. 配列の要素の順に期日を求めると、どの結果になりますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t4-mixed-implementations -->

`readonly LoanPolicy[]` に `StandardLoan`、`ShortLoan` の順で値を入れます。貸出日は 3 です。通常貸出は 14 日後、短期貸出は 3 日後を返します。

- A. `[17, 6]` が返る
- B. `[6, 17]` が返る
- C. `[17, 17]` が返る

<details>
<summary>解答</summary>

**A** — 最初に `StandardLoan` が `3 + 14` を計算し、次に `ShortLoan` が `3 + 3` を計算します。結果は元の配列と同じ順に並びます。

</details>
