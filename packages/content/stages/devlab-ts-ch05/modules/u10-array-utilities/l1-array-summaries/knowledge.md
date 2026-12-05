---
sourceRefs: [SRC-mdn-js-array-map-20261203, SRC-typescriptbook-statements-for-of, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-values-types-variables-object-index-signature, SRC-mdn-js-object-entries-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 棚札だけの配列を作るには、map の中で何を返しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-project-field -->

返却記録には `shelfCode` と `returnedCopies` があり、受付順に配列に並んでいます。

- A. その記録の返却冊数
- B. その記録の棚札
- C. その記録全体

<details>
<summary>解答</summary>

**B** — その記録の棚札です。

- A. 冊数を返すと、冊数の配列ができます。
- B. 棚札を返すと、それが新しい配列の要素になります。
- C. 記録全体を返すと、棚札と冊数を両方持つ要素が並びます。

</details>

### Q2. 最多の冊数が同じとき、どの記録が残りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-keep-best-object -->

児童 5 冊、郷土 5 冊の順に読みます。最初の記録を候補に入れ、次の冊数が候補より大きい場合にだけ入れ替えます。

- A. 児童の棚の記録
- B. 郷土の棚の記録
- C. どちらの記録も残らない

<details>
<summary>解答</summary>

**A** — 児童の棚の記録です。

- A. 最初の児童を選び、次の 5 冊で候補を入れ替える条件は成立しません。
- B. 郷土を選び直すのは、児童の冊数より多い場合です。
- C. 最初の記録を入れた時点で候補は一つあります。

</details>

### Q3. 冊数が多い順にすると、棚札はどう並びますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-stable-order -->

受付順に児童 4 冊、雑誌 6 冊、郷土 4 冊です。コピーを `sort` し、冊数の差で比べます。

- A. 児童、雑誌、郷土
- B. 雑誌、郷土、児童
- C. 雑誌、児童、郷土

<details>
<summary>解答</summary>

**C** — 雑誌、児童、郷土です。

- A. 雑誌は 6 冊なので、並べ替えた配列では先頭に来ます。
- B. 4 冊同士を比べた差は 0 なので、郷土と児童の順は入れ替わりません。
- C. 雑誌が先頭に来て、同数の児童と郷土は元の受付順を保ちます。

</details>

### Q4. 部屋 21 の記録を集めた配列には何が入りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-group-records -->

受付順に部屋 21 の窓側、部屋 34 の入口側、部屋 21 の奥です。部屋番号をキーにして、記録を末尾へ足します。

- A. 窓側と入口側の記録
- B. 窓側と奥の記録
- C. 奥だけの記録

<details>
<summary>解答</summary>

**B** — 窓側と奥の記録です。

- A. 入口側の記録は部屋 34 の配列に入ります。
- B. 窓側と奥の部屋番号が同じなので、一つの配列に入ります。
- C. 部屋 21 の最初の記録も配列に残ります。

</details>

### Q5. 棚 B の合計をいくつで割りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-average-by-key -->

棚 B に 3 冊と 8 冊、棚 A に 2 冊が返されました。棚 B の冊数の合計は 11 冊です。

- A. 棚 B の記録件数の 2
- B. 全体の記録件数の 3
- C. 棚 B の合計冊数の 11

<details>
<summary>解答</summary>

**A** — 棚 B の記録件数の 2です。

- A. 棚 B の記録は 2 件なので、11 を 2 で割って 5.5 冊です。
- B. 3 件には別の棚の記録が含まれます。
- C. 11 は平均の分子に使う合計です。分母には件数を使います。

</details>
