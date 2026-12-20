---
sourceRefs: [SRC-pg18-comparison, SRC-pg18-logical]
---

## 知識問題

### Q1. 未確認の数量だけを探す条件はどれですか。
<!-- kind: single; skills: sql-filter-nulls; topic: t1-start -->

- A. qty = NULL
- B. qty IS NULL
- C. qty = 0

<details>
<summary>解答</summary>

**B** — 未登録の判定にはIS NULLを使います。

</details>

### Q2. 文字列の欄がNULL、空文字、青の3行です。IS NOT NULL で残る行数はいくつですか。
<!-- kind: single; skills: sql-filter-nulls; topic: t2-apply -->

- A. 3行
- B. 1行
- C. 2行

<details>
<summary>解答</summary>

**C** — 空文字と青はどちらも値を持ちます。

</details>

### Q3. 在庫調査を終え、1個もなかった棚に入れる数量はどれですか。
<!-- kind: single; skills: sql-filter-nulls; topic: t1-start -->

- A. 数値の0
- B. 文字の未確認
- C. NULL

<details>
<summary>解答</summary>

**A** — 調査済みであることを0で表す取り決めです。

</details>

### Q4. 数量がNULLの行を qty <> 0 で探した場合、どうなりますか。
<!-- kind: single; skills: sql-filter-nulls; topic: t2-apply -->

- A. 0ではないので残る
- B. 必ずエラーになる
- C. 真にならず外れる

<details>
<summary>解答</summary>

**C** — 数量が分からないため0と異なるとも判定できません。

</details>

### Q5. 支払日が未登録の行と、金額が0円の行をすべて残します。どの条件なら両方を拾えますか。
<!-- kind: single; skills: sql-filter-nulls; topic: t2-apply -->

- A. paid_on IS NULL OR amount = 0
- B. paid_on IS NULL AND amount = 0
- C. paid_on IS NOT NULL OR amount = 0

<details>
<summary>解答</summary>

**A** — どちらか一方が成り立てば対象です。

</details>
