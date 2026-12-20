---
sourceRefs: [SRC-pg18-aggs, SRC-pg18-numeric, SRC-pg18-cond]
---

## 知識問題

### Q1. 200円、200円、500円の申請の総額はいくらですか。
<!-- kind: single; skills: sql-aggregate-amounts; topic: t1-start -->

- A. 900円
- B. 700円
- C. 500円

<details>
<summary>解答</summary>

**A** — 2件の200円を両方足します。

</details>

### Q2. 金額が100、NULL、300なら最小値はどれですか。
<!-- kind: single; skills: sql-aggregate-amounts; topic: t1-start -->

- A. NULL
- B. 100
- C. 0

<details>
<summary>解答</summary>

**B** — 入力済みの金額から最小を探します。

</details>

### Q3. 得点が60、0、NULLなら、入力済みの平均はどれですか。
<!-- kind: single; skills: sql-aggregate-amounts; topic: t2-apply -->

- A. 20
- B. 30
- C. 60

<details>
<summary>解答</summary>

**B** — 0点を含む2件で合計60を割ります。

</details>

### Q4. 条件を満たす行が一つもないとき、全体のSUMだけを出すと値は何ですか。
<!-- kind: single; skills: sql-aggregate-amounts; topic: t3-check -->

- A. 1
- B. 0
- C. NULL

<details>
<summary>解答</summary>

**C** — 足す値が一つもないので合計は未定です。

</details>

### Q5. 対象が0件でも合計を0と表示する式はどれですか。
<!-- kind: single; skills: sql-aggregate-amounts; topic: t3-check -->

- A. COALESCE(SUM(yen), 0)
- B. COUNT(yen) + SUM(yen)
- C. SUM(COALESCE(yen, 0))

<details>
<summary>解答</summary>

**A** — 集計した後のNULLを置き換えます。

</details>
