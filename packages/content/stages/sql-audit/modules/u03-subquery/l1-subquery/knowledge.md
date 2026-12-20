---
sourceRefs: [SRC-pg18-sub, SRC-pg18-cast, SRC-pg18-aggs, SRC-pg18-from]
---

## 知識問題

### Q1. 100、200、300の全体平均を超える値はどれですか。
<!-- kind: single; skills: sql-audit-subquery; topic: t1-start -->

- A. 300だけ
- B. 100だけ
- C. 200と300

<details>
<summary>解答</summary>

**A** — 平均200と同じ行は含めません。

</details>

### Q2. 一つの金額として比較する内側の結果が2行です。どうなりますか。
<!-- kind: single; skills: sql-audit-subquery; topic: t1-start -->

- A. 先頭が必ず採用される
- B. 自動で足される
- C. エラーになる

<details>
<summary>解答</summary>

**C** — 比較する値を一つに決める必要があります。

</details>

### Q3. 1件の申請に3枚の添付があります。申請をEXISTSで選ぶとその申請は何行ですか。
<!-- kind: single; skills: sql-audit-subquery; topic: t2-apply -->

- A. 1行
- B. 3行
- C. 0行

<details>
<summary>解答</summary>

**A** — 添付の存在だけで申請を選びます。

</details>

### Q4. 未購入の人を検索したいときに確かめるものはどれですか。
<!-- kind: single; skills: sql-audit-subquery; topic: t2-apply -->

- A. 氏名の重複
- B. その人の購入記録が存在しないこと
- C. 全員の購入金額の平均

<details>
<summary>解答</summary>

**B** — 本人を指す注文を一つずつ探します。

</details>

### Q5. 会員と来場の番号を関連付けずにEXISTSで来場を調べました。全体で1件あればどうなりますか。
<!-- kind: single; skills: sql-audit-subquery; topic: t2-apply -->

- A. 来場した1人だけ残る
- B. 全会員が残る
- C. だれも残らない

<details>
<summary>解答</summary>

**B** — どの会員についても同じ1件が見つかります。

</details>
