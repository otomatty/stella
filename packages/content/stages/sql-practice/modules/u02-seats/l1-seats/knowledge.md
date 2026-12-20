---
sourceRefs: [SRC-pg18-from, SRC-pg18-aggs, SRC-pg18-group, SRC-pg18-window, SRC-pg18-ranks, SRC-pg18-cte, SRC-pg18-cond, SRC-pg18-numeric]
---

## 知識問題

### Q1. 定員3人、有効2件のうち1人欠席です。空席は何席ですか。
<!-- kind: single; skills: sql-practice-seats; topic: t1-start -->

- A. 2席
- B. 1席
- C. 3席

<details>
<summary>解答</summary>

**B** — 欠席でも有効予約は席を使っています。

</details>

### Q2. 定員2人でキャンセルしかない回の空席は何席ですか。
<!-- kind: single; skills: sql-practice-seats; topic: t1-start -->

- A. 1席
- B. 0席
- C. 2席

<details>
<summary>解答</summary>

**C** — 有効予約は0件です。

</details>

### Q3. 同じ時刻に履歴番号7で出席、8で欠席がありました。採用する結果はどれですか。
<!-- kind: single; skills: sql-practice-seats; topic: t2-apply -->

- A. 欠席
- B. 両方
- C. 出席

<details>
<summary>解答</summary>

**A** — 同時刻では番号の大きい記録が新しい決まりです。

</details>

### Q4. 有効2件で1人、有効1件で1人の出席です。同じ会場の参加率はいくらですか。
<!-- kind: single; skills: sql-practice-seats; topic: t3-check -->

- A. 75.0%
- B. 50.0%
- C. 66.7%

<details>
<summary>解答</summary>

**C** — 分子が2、分母が3で、最後に丸めます。

</details>

### Q5. 有効予約が0件の会場の参加率はどれですか。
<!-- kind: single; skills: sql-practice-seats; topic: t3-check -->

- A. NULL
- B. 0%
- C. 100%

<details>
<summary>解答</summary>

**A** — 分母がないので割合は決まりません。

</details>
