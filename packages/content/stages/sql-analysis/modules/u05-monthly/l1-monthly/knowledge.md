---
sourceRefs: [SRC-pg18-ranks, SRC-pg18-window, SRC-pg18-cte, SRC-pg18-aggs, SRC-pg18-group]
---

## 知識問題

### Q1. 3月にも取引があります。4月の差を未定にするには、計算の最初の月をいつにしますか。
<!-- kind: single; skills: sql-analysis-monthly; topic: t1-start -->

- A. 3月
- B. 5月
- C. 4月

<details>
<summary>解答</summary>

**C** — 報告の対象内で前の行を探します。

</details>

### Q2. 5月の差も4月と比べたいが5月だけを表示したいとき、どの順で作業しますか。
<!-- kind: single; skills: sql-analysis-monthly; topic: t1-start -->

- A. 4月を含めて差を計算してから5月を表示
- B. 5月だけにしてから差を計算
- C. 4月に0を代入する

<details>
<summary>解答</summary>

**A** — 差の計算時に4月の行が必要です。

</details>

### Q3. 4月から7月までで6月に取引なしです。月報は何行にしますか。
<!-- kind: single; skills: sql-analysis-monthly; topic: t2-apply -->

- A. 2行
- B. 4行
- C. 3行

<details>
<summary>解答</summary>

**B** — 0円の6月を含めます。

</details>

### Q4. 金額を報告する月報で順位を足しただけです。変わってはいけないものはどれですか。
<!-- kind: single; skills: sql-analysis-monthly; topic: t2-apply -->

- A. 各月の順位
- B. 月数と期間の合計
- C. 列の数

<details>
<summary>解答</summary>

**B** — 順位は各行に付け加える情報です。

</details>

### Q5. 上位2か月に絞った後の合計が期間全体より小さいとき、まず何を比べますか。
<!-- kind: single; skills: sql-analysis-monthly; topic: t2-apply -->

- A. 月名だけ
- B. 一番大きな月と最小の月
- C. 絞る直前の全月と元の全取引

<details>
<summary>解答</summary>

**C** — 同じ対象同士で検算します。

</details>
