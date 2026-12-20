---
sourceRefs: [SRC-pg18-comparison]
---

## 知識問題

### Q1. 3,000円以上で対象になる最小の整数金額はどれですか。
<!-- kind: single; skills: sql-filter-boundary; topic: t1-start -->

- A. 3000円
- B. 3001円
- C. 2999円

<details>
<summary>解答</summary>

**A** — 以上は3000円ちょうどを含みます。

</details>

### Q2. 在庫が5個未満の条件はどれですか。
<!-- kind: single; skills: sql-filter-boundary; topic: t2-apply -->

- A. qty <= 5
- B. qty > 5
- C. qty < 5

<details>
<summary>解答</summary>

**C** — 5は含まず、4以下の在庫が残ります。

</details>

### Q3. 9、10、11から10より大きい値を選んだ結果はどれですか。
<!-- kind: single; skills: sql-filter-boundary; topic: t2-apply -->

- A. 11だけ
- B. 10と11
- C. 9だけ

<details>
<summary>解答</summary>

**A** — 10を超えているのは11だけです。

</details>

### Q4. 重量が100以下なら受け付けます。100を含む条件はどれですか。
<!-- kind: single; skills: sql-filter-boundary; topic: t1-start -->

- A. weight > 100
- B. weight <= 100
- C. weight < 100

<details>
<summary>解答</summary>

**B** — 100以下では境界値も対象です。

</details>

### Q5. 以上を超過と書き間違えたとき、必ず差が出る入力はどれですか。
<!-- kind: single; skills: sql-filter-boundary; topic: t2-apply -->

- A. 基準より1大きい数
- B. 基準と同じ数
- C. 基準より1小さい数

<details>
<summary>解答</summary>

**B** — 等しい場合だけ判定が変わります。

</details>
