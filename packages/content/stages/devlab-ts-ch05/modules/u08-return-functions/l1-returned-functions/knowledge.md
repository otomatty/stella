---
sourceRefs: [SRC-typescriptbook-functions-function-is-a-value, SRC-typescriptbook-functions-function-type-declaration, SRC-mdn-js-closures-20261205]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 棚番号を渡すのは、どの呼び出しですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-function-result -->

`const stamp = makeShelfStamp();` で、棚札を作る関数を受け取ります。

- A. 最初の `makeShelfStamp()`
- B. 受け取ったあとの `stamp(3)`
- C. どちらの呼び出しにも渡す

<details>
<summary>解答</summary>

**B** — 棚番号 3 は `stamp(3)` に渡します。`makeShelfStamp()` は引数を受け取らず、棚札を作る関数を返します。そのため番号を二度渡す必要はありません。

</details>

### Q2. `west(8)` で「西」はどこから来ますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-capture-argument -->

`const west = makeShelfStamp("西");` のあとで `west(8)` を呼びます。

- A. `makeShelfStamp` に渡した引数
- B. `west` にあとから渡した引数
- C. `west` に付けた変数の名前

<details>
<summary>解答</summary>

**A** — 「西」は、外側の引数 `wing` に入っています。`west` に渡した 8 は棚番号で、変数名は文字列の組み立てに使われません。

</details>

### Q3. 同じ発行関数を 2 回呼ぶと、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-keep-state -->

`makeSeatIssuer()` で一度だけ発行関数を作りました。外側の `nextSeat` の初期値は 10 です。

- A. 11、11
- B. 10、11
- C. 11、12

<details>
<summary>解答</summary>

**C** — 毎回 `nextSeat` を増やしてから返します。初めから更新するので 10 は返さず、更新した値を次回も使うので 11 が二度続くこともありません。

</details>

### Q4. 東で 2 回発行したあと、西の最初の番号は何ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-separate-state -->

東と西の発行関数は、それぞれ別の `makeSeatIssuer()` の呼び出しで作ります。

- A. 東の最初と同じ 11
- B. 東の最後と同じ 12
- C. 東の続きになる 13

<details>
<summary>解答</summary>

**A** — 西は独自の `nextSeat` を 10 から進めるので 11 です。東で最後に出した 12 も、東の次の 13 も、西の発行には使いません。

</details>
