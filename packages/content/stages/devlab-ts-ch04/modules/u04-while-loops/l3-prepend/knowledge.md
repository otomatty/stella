---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-while-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 予約台帳の札の順を残したまま優先予約を入れるには、何を変更しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-unshift -->

台帳から札をコピーして、今日の作業用の配列を作ってあります。

- A. 台帳の配列の先頭
- B. 作業用の配列の先頭
- C. 作業用の配列の末尾

<details>
<summary>解答</summary>

**B** — `unshift` を作業用の配列に使うと、その先頭へ追加できます。台帳の配列に使うと台帳の並びが変わります。末尾では優先予約が最後になります。

</details>

### Q2. 余りを 6、2 の順に取り出したとき、札の表記はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-remainder-digits -->

番号 22 を 8 で割ると商が 2、余りが 6 です。商の 2 をもう一度 8 で割ると余りが 2 です。

- A. 「62」
- B. 「6」
- C. 「26」

<details>
<summary>解答</summary>

**C** — 先に取り出した 6 は右端です。あとから取り出した 2 を前に足し、「26」にします。「62」は末尾に足した並びで、「6」では上の桁が抜けています。

</details>

### Q3. 棚の管理番号が 0 のとき、どの文字列を返しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-remainder-digits -->

桁を取り出す `while` は、残りが 0 より大きい間だけ実行します。

- A. 「0」
- B. 「00」
- C. 空文字列

<details>
<summary>解答</summary>

**A** — 0 は特別に「0」を返します。「00」とする桁の指定はありません。先に返さず、そのまま `while` を使うと一度も実行されず空文字列が残ります。

</details>
