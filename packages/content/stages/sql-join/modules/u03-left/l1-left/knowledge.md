---
sourceRefs: [SRC-pg18-from, SRC-pg18-aggs, SRC-pg18-cond]
---

## 知識問題

### Q1. 全会員を出すため、LEFT JOINの左側に置く表はどれですか。
<!-- kind: single; skills: sql-join-left; topic: t1-start -->

- A. 来場表
- B. 来場のある会員だけの表
- C. 会員表

<details>
<summary>解答</summary>

**C** — 対応がなくても残したいのは会員です。

</details>

### Q2. 会員9に来場がないとき、右側の来場番号はどれですか。
<!-- kind: single; skills: sql-join-left; topic: t1-start -->

- A. NULL
- B. 9
- C. 0

<details>
<summary>解答</summary>

**A** — 対応する行がない部分はNULLになります。

</details>

### Q3. 会員9が1行だけ残り、その来場番号はNULLです。COUNT(*)の値は何ですか。
<!-- kind: single; skills: sql-join-left; topic: t2-apply -->

- A. NULL
- B. 1
- C. 0

<details>
<summary>解答</summary>

**B** — 行そのものは残っています。

</details>

### Q4. 来場件数を確かめる列に向くのはどれですか。
<!-- kind: single; skills: sql-join-left; topic: t2-apply -->

- A. 入力が任意の感想
- B. 来場表の主キー
- C. 会員表の会員番号

<details>
<summary>解答</summary>

**B** — 本物の来場に必ず値があり、対応なしのときだけNULLです。

</details>

### Q5. 対応する金額がないとき、合計を0円にする方法はどれですか。
<!-- kind: single; skills: sql-join-left; topic: t2-apply -->

- A. 0件の人を除く
- B. 左側の会員番号を足す
- C. 合計のNULLを0に置き換える

<details>
<summary>解答</summary>

**C** — 人を残したまま表示する金額だけを補います。

</details>
