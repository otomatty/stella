---
sourceRefs: [SRC-mdn-js-array-find-20261205, SRC-mdn-js-array-splice-20261206, SRC-mdn-js-array-filter]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 2 回の返却を記録すると、棚 A3 の行はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-update-or-add -->

空の `ReturnBatch` に `record("A3", 2)`、`record("A3", 3)` の順で記録します。

- A. A3 の行が 2 件あり、2 冊と 3 冊になる
- B. A3 の行が 1 件あり、合計 5 冊になる
- C. A3 の行が 1 件あり、合計 3 冊になる

<details>
<summary>解答</summary>

**B** — 1 回目は A3 の行が無いので 2 冊の行を追加します。2 回目はその行を見つけ、冊数に 3 を足します。行の追加や 3 冊への置き換えは行いません。

</details>

### Q2. 添字 1 から 1 件を取り除くと、splice 自体は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-splice-one -->

`HoldSlipTray` の `slipCodes` が `["R4", "R2", "R7"]` のときに、`this.slipCodes.splice(1, 1)` を実行します。

- A. 残った控えの配列 `["R4", "R7"]`
- B. 取り除いた控えの文字列 `"R2"`
- C. 取り除いた控えの配列 `["R2"]`

<details>
<summary>解答</summary>

**C** — splice は取り除いた控えを配列に入れて返します。元の配列には R4 と R7 が残ります。文字列の R2 を返すには、取り除いた配列の添字 0 を読みます。

</details>

### Q3. 控え番号 12 を回収したあとに印を調べると、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-read-and-mark -->

`ReturnSlipDesk` で `collectSlip(12)` を呼びます。初めは未回収の控えを検索し、見つけた行の `collected` に `true` を代入します。その後で `isCollected(12)` を呼びます。

- A. 受け取り済みを示す `true`
- B. 未回収を示す `false`
- C. 値が無いことを示す `undefined`

<details>
<summary>解答</summary>

**A** — 検索で見つけたオブジェクトは配列の中の控えそのものです。代入した true が次の検索でも読めるので、最初の false は残りません。番号 12 の控えは検索で見つかります。

</details>

### Q4. 30 分の時点では、どの利用記録が残りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t4-expire-records -->

定員 2 件の `DeskPasses` に、期限が 30 分と 45 分の利用記録があります。`acceptAt(30)` は `pass.expiresAt > now` で記録を残します。

- A. どちらの記録も残り、空きは無い
- B. 45 分の記録が残り、1 件分空く
- C. 30 分の記録が残り、1 件分空く

<details>
<summary>解答</summary>

**B** — 30 分は現在時刻と同じなので除きます。45 分は 30 分より後なので残ります。残り 1 件を定員 2 件と比べると、1 件分の空きがあります。

</details>
