---
sourceRefs: [SRC-pg18-aggs, SRC-pg18-cast, SRC-pg18-group, SRC-pg18-ranks, SRC-pg18-window, SRC-pg18-cte]
---

## 知識問題

### Q1. 同じ人が別の有効予約で2回出席しました。月全体の実人数は何人ですか。
<!-- kind: single; skills: sql-practice-attendance; topic: t1-start -->

- A. 1人
- B. 2人
- C. 0人

<details>
<summary>解答</summary>

**A** — 受講者番号を一度だけ数えます。

</details>

### Q2. 出席、欠席、出席の順に1件の予約が修正されました。最終的な延べ出席数は何件ですか。
<!-- kind: single; skills: sql-practice-attendance; topic: t1-start -->

- A. 3件
- B. 1件
- C. 2件

<details>
<summary>解答</summary>

**B** — 最後の1件の状態だけを使います。

</details>

### Q3. 同姓同名で受講者番号が異なる2人が出席しました。実人数は何人ですか。
<!-- kind: single; skills: sql-practice-attendance; topic: t1-start -->

- A. 1人
- B. 2人
- C. 0人

<details>
<summary>解答</summary>

**B** — 別の人を名前でまとめないようにします。

</details>

### Q4. 4月に1人が2回、5月に別の1人が1回参加しました。5月の実人数の前月差はどれですか。
<!-- kind: single; skills: sql-practice-attendance; topic: t2-apply -->

- A. 1人
- B. −1人
- C. 0人

<details>
<summary>解答</summary>

**C** — 1人から1人なので人数の変化は0です。

</details>

### Q5. 6月0人で7月が2人です。7月の前月差はいくつですか。
<!-- kind: single; skills: sql-practice-attendance; topic: t2-apply -->

- A. 2人
- B. 5月との差
- C. NULL

<details>
<summary>解答</summary>

**A** — 6月の0人と比べられます。

</details>
