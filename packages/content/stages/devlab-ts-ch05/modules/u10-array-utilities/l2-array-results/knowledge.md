---
sourceRefs: [SRC-mdn-js-array-sort-20261203, SRC-mdn-js-array-slice-20261203, SRC-mdn-js-array-find-20261205, SRC-mdn-js-array-map-20261203, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-statements-for-of, SRC-mdn-js-object-entries-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 冊数順で先頭 2 件を取ると、どの棚が残りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t1-sorted-prefix -->

受付順に児童 2 冊、郷土 7 冊、雑誌 4 冊です。コピーを冊数の多い順に並べ替えてから `slice(0, 2)` を使います。

- A. 児童、郷土
- B. 郷土、雑誌
- C. 雑誌、児童

<details>
<summary>解答</summary>

**B** — 郷土、雑誌です。

- A. 児童と郷土は受付順の先頭 2 件です。
- B. 並べ替えたあとの位置 0 と 1 は郷土と雑誌です。
- C. 雑誌と児童は冊数順で位置 1 と 2 です。位置 2 は含みません。

</details>

### Q2. find で窓口 12 を探すと、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t2-find-first -->

窓口 8 の朝番、窓口 12 の昼番、窓口 12 の夕番の順です。`deskNo === 12` になる記録を探します。

- A. 窓口 12 の夕番の記録
- B. 窓口 12 の二つの記録
- C. 窓口 12 の昼番の記録

<details>
<summary>解答</summary>

**C** — 窓口 12 の昼番の記録です。

- A. 昼番の記録で条件を満たすので、夕番まで進みません。
- B. find は条件を満たした時点の一件を返します。
- C. 最初に窓口番号が 12 になるのは昼番の記録です。

</details>

### Q3. 窓口 12 の isOpen は、もとの一覧と新しい一覧でどうなりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t3-copy-one-record -->

もとの値は `true` です。`map` の中で窓口 12 にだけ `{ ...log, isOpen: false }` を返します。

- A. もとは true、新しい一覧は false
- B. もとは false、新しい一覧は false
- C. もとは true、新しい一覧は true

<details>
<summary>解答</summary>

**A** — もとは true、新しい一覧は falseです。

- A. コピーした記録にだけ false を設定します。
- B. もとの記録の isOpen へ代入していないので、もとは true のままです。
- C. コピーではあとから書いた false が優先されます。

</details>

### Q4. 郷土 5 冊の記録を読んだ直後、二つの集計はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t4-single-pass -->

児童 2 冊を読み終え、合計は 2 冊、最多は児童です。次の郷土 5 冊を同じループで処理します。

- A. 合計は 5 冊、最多は郷土
- B. 合計は 7 冊、最多は児童
- C. 合計は 7 冊、最多は郷土

<details>
<summary>解答</summary>

**C** — 合計は 7 冊、最多は郷土です。

- A. 合計には 5 冊を足すので、前に数えた 2 冊も含まれます。
- B. 5 冊は 2 冊より多いので、最多の候補も入れ替わります。
- C. 合計は 2 足す 5 になり、最多は今回の記録に替わります。

</details>

### Q5. 3 件の席に対して -1 件を指定すると、何件を切り出しますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t5-limit-count -->

下限を 0、上限を記録数にしてから `slice` に渡します。

- A. 先頭から 0 件
- B. 先頭から 2 件
- C. 先頭から 3 件

<details>
<summary>解答</summary>

**A** — 先頭から 0 件です。

- A. 負の指定を下限の 0 に収めてから切り出します。
- B. -1 をそのまま `slice` の終わりに渡すと 2 件になります。
- C. 3 は上限です。上限が使われるのは 3 以上を指定したときです。

</details>

### Q6. 部屋 1 の平均時間を出すには、どの値を使いますか？
<!-- kind: single; skills: devlab-ts-ch05; topic: t6-use-grouped-results -->

部屋 1 に 10 分と 20 分、部屋 2 に 6 分の記録があります。部屋ごとの配列を順に集計します。

- A. 部屋 1 の合計 30 分と全体の件数 3
- B. 部屋 1 の合計 30 分とその件数 2
- C. 全体の合計 36 分と部屋 1 の件数 2

<details>
<summary>解答</summary>

**B** — 部屋 1 の合計 30 分とその件数 2です。

- A. 全体の件数には部屋 2 も入っています。
- B. 同じ部屋の合計と件数を使うので 30 を 2 で割ります。
- C. 全体の合計には部屋 2 の 6 分が入っています。

</details>
