---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-return-20261119, SRC-mdn-js-array-entries-20261204, SRC-typescriptbook-statements-for-of]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 使える席が一つでもあるかを調べるとき、何番まで判定しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-stop-early -->

候補は `[4, 8, 11]` で、8 番だけ使えるとします。

- A. 4 番まで判定する
- B. 8 番まで判定する
- C. 11 番まで判定する

<details>
<summary>解答</summary>

**B** — 4 番は使えないため次に進みます。8 番が使えると分かった時点で true を返すので、11 番は調べません。

</details>

### Q2. 最初に一致した要素の日数は何ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-first-match -->

記録は `[5, 16, 20]` で、14 日を超える日数を先頭から探します。

- A. 最初に一致した位置の `1`
- B. 最初に一致した日数の `16`
- C. 最後に一致した日数の `20`

<details>
<summary>解答</summary>

**B** — 5 日の次の 16 日で一致し、日数を返して関数が終わります。1 は添字で、20 日の判定には進みません。

</details>

### Q3. 2 回目に渡す引数の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-accumulate -->

開館時間の記録は `[3, 4]`、初期値は 0 で、コールバック関数は二つの値を足します。

- A. `mergeHours(0, 4)`
- B. `mergeHours(3, 4)`
- C. `mergeHours(4, 3)`

<details>
<summary>解答</summary>

**B** — 第一引数は 1 回目で更新した合計の 3 です。第二引数には、今回読んだ記録の 4 を渡します。

</details>

### Q4. 印字の関数に渡る日付は何日ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-chain-calls -->

`stampDay(extendDay(10))` で、`extendDay` は受け取った日付に 2 を足します。

- A. 延長前の 10 日
- B. 1 回延長した 12 日
- C. 2 回延長した 14 日

<details>
<summary>解答</summary>

**B** — 内側の extendDay が 12 を返し、それを stampDay に渡します。この式で呼ぶ延長処理は 1 回です。

</details>

### Q5. 幅が最大の資料として、どの番号が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-score-by-callback -->

資料番号は `[24, 18, 31]` の順です。必要な幅は順に 2、4、4 cm で、幅が大きくなったときだけ候補を更新します。

- A. 最初に読んだ 24 番
- B. 最初に幅 4 になった 18 番
- C. 最後に幅 4 になった 31 番

<details>
<summary>解答</summary>

**B** — 18 番の幅 4 は、それまでの最大の 2 より大きいので候補になります。31 番は同じ幅なので、18 番を残します。

</details>
