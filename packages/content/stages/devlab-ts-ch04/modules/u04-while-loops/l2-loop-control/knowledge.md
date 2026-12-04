---
sourceRefs: [SRC-mdn-js-while-20261204, SRC-mdn-js-continue-20261204, SRC-mdn-js-break-20261204, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-do-while-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 取消の次にある記録を読めるようにするには、どこで添字を進めますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-continue -->

`while` の本体で貸出記録を読み、取消のときは `continue` で集計を飛ばします。

- A. 記録を読んだあと、取消か調べる前
- B. 貸出の件数を増やしたあとの行
- C. ループを抜けて件数を表示する前

<details>
<summary>解答</summary>

**A** — 記録を読んだあと、`continue` に届く前に次の位置を保存します。集計したあとだと取消の回に更新を通りません。ループの外では繰り返し中の位置を進められません。

</details>

### Q2. 最初の空席を見つけて break すると、次にどの行へ進みますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-loop-break -->

席番号をループ内で保存し、表示は `while` の直後に書いています。

- A. 次の席に添字を進める行
- B. 保存した席番号を表示する行
- C. 次の空席を探す while の条件

<details>
<summary>解答</summary>

**B** — `break` で `while` が終了し、直後にある表示の行で保存済みの席番号を使います。添字は進まず、条件も再評価しません。

</details>

### Q3. 部屋ごとの集計を 0 から始めるには、どこで checked に 0 を入れますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-nested-while -->

外側の `while` で部屋を選び、内側の `while` でその部屋の棚を数えます。

- A. 全部屋を選び始める前に 1 回
- B. 棚を 1 本数えるたびに 1 回
- C. 部屋を選んだ直後に 1 回

<details>
<summary>解答</summary>

**C** — 外側の本体の中で、内側の `while` に入る前に 0 にします。全部屋の前に一度だけでは前の部屋の結果が残ります。毎回の棚の処理で 0 にすると、同じ部屋の件数が積み上がりません。

</details>

### Q4. 条件が最初から false になるとき、do-while の本体は何回実行されますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-do-while -->

本体で点検を記録し、続けるかどうかを条件で調べます。

- A. 最初の 1 回だけ実行する
- B. 一度も実行しない
- C. 最初と次の 2 回を実行する

<details>
<summary>解答</summary>

**A** — 本体を実行してから条件を調べるので、最初の点検は記録されます。0 回になるのは本体より前に条件を調べて止まる場合です。2 回目に進むには最初の判定が `true` になる必要があります。

</details>
