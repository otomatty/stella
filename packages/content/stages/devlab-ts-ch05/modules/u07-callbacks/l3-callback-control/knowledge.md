---
sourceRefs: [SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-if-else, SRC-mdn-js-return-20261119, SRC-mdn-js-for-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 窓口から同じ距離にある二つの札は、どちらが先ですか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-compare-by-key -->

棚札は「奥」「窓」「入口」の順で登録されています。「窓」と「入口」はどちらも 2 m です。

- A. 元の順が先の「窓」
- B. 元の順が後の「入口」
- C. 比較のたびに選ばれる札

<details>
<summary>解答</summary>

**A** — 差が 0 の札どうしでは、元の順番を保ちます。2 m の二つは奥の棚より先に移り、窓、入口の順で並びます。

</details>

### Q2. 雑誌の券を処理するとき、何回判定してどこに入れますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-partition -->

延長できる券は `renew` に、確認する券は `check` に入れます。雑誌の判定は false です。

- A. 1 回判定して check に入れる
- B. 1 回判定して renew に入れる
- C. 2 回判定して check に入れる

<details>
<summary>解答</summary>

**A** — if の条件で 1 回呼びます。false のときはそのまま else に入り、check に追加します。

</details>

### Q3. 点検用の関数を呼んだ時点で、記録には何が入っていますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-record-before-call -->

`seatCheck` は「点検開始」を記録の末尾に足してから、点検を行う関数を呼びます。記録は最初は空です。

- A. 空のままです
- B. 「点検開始」が入っています
- C. 点検結果の「使用可」が入っています

<details>
<summary>解答</summary>

**B** — 追加の行を先に実行してから点検を呼びます。「使用可」は点検が返す値です。

</details>

### Q4. 上限が 3 回で 2 回目に開いたとき、何番を渡しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-bounded-retry -->

試行番号は 1 から始め、開いたらその場で true を返します。

- A. 1、2 の順に渡す
- B. 1、2、3 の順に渡す
- C. 0、1、2 の順に渡す

<details>
<summary>解答</summary>

**A** — 1 回目は開かないので続きます。2 回目で開いて return するため、3 回目の呼び出しには進みません。

</details>
