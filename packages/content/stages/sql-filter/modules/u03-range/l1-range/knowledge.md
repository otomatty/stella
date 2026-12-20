---
sourceRefs: [SRC-pg18-logical, SRC-pg18-from, SRC-pg18-comparison]
---

## 知識問題

### Q1. 支払済みで在庫1以上という依頼です。対象はどれですか。
<!-- kind: single; skills: sql-filter-range; topic: t1-start -->

- A. 未払いで在庫2
- B. 支払済みで在庫1
- C. 支払済みで在庫0

<details>
<summary>解答</summary>

**B** — 両方に丸が付くのは在庫1の支払済みだけです。

</details>

### Q2. 10以上20未満の範囲に含まれるのはどれですか。
<!-- kind: single; skills: sql-filter-range; topic: t2-apply -->

- A. 9
- B. 20
- C. 10

<details>
<summary>解答</summary>

**C** — 下限は含み上限は含みません。

</details>

### Q3. 3,000円以上5,000円未満を表す組み合わせはどれですか。
<!-- kind: single; skills: sql-filter-range; topic: t2-apply -->

- A. amount >= 3000 AND amount < 5000
- B. amount >= 3000 AND amount <= 5000
- C. amount > 3000 AND amount < 5000

<details>
<summary>解答</summary>

**A** — 下限に等号を付け、上限には付けません。

</details>

### Q4. ANDで条件を一つ増やすと、同じ表から返る行数はどうなりますか。
<!-- kind: single; skills: sql-filter-range; topic: t1-start -->

- A. 必ず増える
- B. 必ず1件になる
- C. 減るか同じ

<details>
<summary>解答</summary>

**C** — 元の条件を満たす行のうち、新しい条件にも合う行だけを残します。

</details>

### Q5. 10未満、10以上20未満、20以上の3区分です。20を数える回数は何回ですか。
<!-- kind: single; skills: sql-filter-range; topic: t2-apply -->

- A. 1回
- B. 2回
- C. 0回

<details>
<summary>解答</summary>

**A** — 20以上の区分だけが20を含みます。

</details>
