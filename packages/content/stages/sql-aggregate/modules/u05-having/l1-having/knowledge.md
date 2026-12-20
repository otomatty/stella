---
sourceRefs: [SRC-pg18-group, SRC-pg18-from]
---

## 知識問題

### Q1. 取り消した注文を売上に含めないとき、状態を調べるのはいつですか。
<!-- kind: single; skills: sql-aggregate-having; topic: t1-start -->

- A. 顧客別の金額だけになった後
- B. 注文を合計する前
- C. 並べ終わった後

<details>
<summary>解答</summary>

**B** — 各注文の状態があるうちに調べます。

</details>

### Q2. 合計が5,000円以上の人を選ぶ条件はどれですか。
<!-- kind: single; skills: sql-aggregate-having; topic: t2-apply -->

- A. WHERE SUM(yen) >= 5000
- B. WHERE yen >= 5000
- C. HAVING SUM(yen) >= 5000

<details>
<summary>解答</summary>

**C** — 集計してから合計を判定します。

</details>

### Q3. 3,000円を2回購入した人は顧客別の合計6,000円以上に入りますか。
<!-- kind: single; skills: sql-aggregate-having; topic: t2-apply -->

- A. 入る
- B. 1回目だけ入る
- C. 入らない

<details>
<summary>解答</summary>

**A** — 2回を合わせるとちょうど6,000円です。

</details>

### Q4. 1件3,000円以上を先に残すと、2,000円を3回買った人はどうなりますか。
<!-- kind: single; skills: sql-aggregate-having; topic: t1-start -->

- A. 6,000円で残る
- B. 2,000円で残る
- C. 集計に残らない

<details>
<summary>解答</summary>

**C** — 3件とも1件ずつの条件を満たしません。

</details>

### Q5. 承認済み1件、申請中2件の部署に承認済み2件以上の条件を適用するとどうなりますか。
<!-- kind: single; skills: sql-aggregate-having; topic: t2-apply -->

- A. 部署は出ない
- B. 3件で出る
- C. 2件で出る

<details>
<summary>解答</summary>

**A** — 承認済みは1件なので件数の条件を満たしません。

</details>
