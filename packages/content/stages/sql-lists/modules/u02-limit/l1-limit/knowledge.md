---
sourceRefs: [SRC-pg18-limit, SRC-pg18-order]
---

## 知識問題

### Q1. 対象が2件しかなく、最大5件を指定しました。何行返りますか。
<!-- kind: single; skills: sql-lists-limit; topic: t1-start -->

- A. 0行
- B. 5行
- C. 2行

<details>
<summary>解答</summary>

**C** — 指定は上限なので、ある行だけを返します。

</details>

### Q2. 高得点順、同点なら番号順です。90点の5番、80点の3番、80点の1番から上位2件を選びます。
<!-- kind: single; skills: sql-lists-limit; topic: t2-apply -->

- A. 5番と1番
- B. 1番と3番
- C. 5番と3番

<details>
<summary>解答</summary>

**A** — 先頭は90点の5番、次に同点のうち番号が小さい1番が続きます。

</details>

### Q3. 先頭3件を毎回同じにしたいとき、指定が必要なのはどれですか。
<!-- kind: single; skills: sql-lists-limit; topic: t1-start -->

- A. 列名の文字数
- B. 表を作った日
- C. 最後まで決まる行順

<details>
<summary>解答</summary>

**C** — 先頭にどの行が来るかを一意に決める必要があります。

</details>

### Q4. 3位と同じ点の人も全員必要です。3件までとするだけで足りますか。
<!-- kind: single; skills: sql-lists-limit; topic: t2-apply -->

- A. 同点の人が漏れうる
- B. 必ず全員が入る
- C. 同点が自動で1行になる

<details>
<summary>解答</summary>

**A** — 行数を限定しても同点の条件は加味されません。

</details>

### Q5. 未払いの中で最高額の1件が必要です。全注文の最高額が支払済みでも調べられる進め方はどれですか。
<!-- kind: single; skills: sql-lists-limit; topic: t1-start -->

- A. 全件の番号順で先頭を取る
- B. 未払いを選んで金額順の先頭を取る
- C. 全件の先頭だけ取って状態を見る

<details>
<summary>解答</summary>

**B** — 候補を絞った結果から上位を選びます。

</details>
