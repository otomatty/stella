---
sourceRefs: [SRC-pg18-from, SRC-pg18-dates, SRC-pg18-group, SRC-pg18-cond, SRC-pg18-aggs]
---

## 知識問題

### Q1. 5月と7月にだけ取引があります。取引を月別に集計するだけで何行ですか。
<!-- kind: single; skills: sql-analysis-empty; topic: t1-start -->

- A. 3行
- B. 7行
- C. 2行

<details>
<summary>解答</summary>

**C** — 取引のない6月のグループはありません。

</details>

### Q2. 4月から7月まで月初を1行ずつ持つ一覧は何行ですか。
<!-- kind: single; skills: sql-analysis-empty; topic: t1-start -->

- A. 4行
- B. 3行
- C. 7行

<details>
<summary>解答</summary>

**A** — 4月、5月、6月、7月です。

</details>

### Q3. 取引0件の月も残すときに左に置く表はどれですか。
<!-- kind: single; skills: sql-analysis-empty; topic: t2-apply -->

- A. 取引のある顧客だけ
- B. 必要な月の一覧
- C. 取引だけの集計

<details>
<summary>解答</summary>

**B** — 全月を含んでいる表を使います。

</details>

### Q4. 月の表に6月があり、集計には6月がありません。右側の合計が最初に持つ値はどれですか。
<!-- kind: single; skills: sql-analysis-empty; topic: t2-apply -->

- A. 0
- B. NULL
- C. 前月の金額

<details>
<summary>解答</summary>

**B** — 一致する月がないので右側の列はNULLです。

</details>

### Q5. 月ごとの報告で6月が2行になりました。最初に何を調べますか。
<!-- kind: single; skills: sql-analysis-empty; topic: t2-apply -->

- A. 結果の列の別名
- B. 金額の表示単位
- C. 左右の表が本当に1か月1行か

<details>
<summary>解答</summary>

**C** — 月が重複していれば結び付く組も増えます。

</details>
