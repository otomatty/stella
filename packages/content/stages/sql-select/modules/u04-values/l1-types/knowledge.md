---
sourceRefs: [SRC-pg18-types, SRC-pg18-table, SRC-pg18-columns, SRC-pg18-query]
---

## 知識問題

### Q1. 列に保存できる値の種類を示すものは何ですか。
<!-- kind: single; skills: sql-values; topic: t1-type -->

- A. 列の位置
- B. 列の型
- C. 行の数

<details>
<summary>解答</summary>

**B** — 型は数値、文字列、日付など、値の種類を表します。

</details>

### Q2. 販売価格を金額として扱うために選ぶ列はどれですか。
<!-- kind: single; skills: sql-values; topic: t1-type -->

- A. 商品コード（文字列）
- B. 入荷日（日付）
- C. 販売価格（数値）

<details>
<summary>解答</summary>

**C** — 計算する金額は数値の列から取得します。

</details>

### Q3. 棚に貼った `007` と同じ形のコードが必要です。どの列を出しますか。
<!-- kind: single; skills: sql-values; topic: t2-code -->

| id | shelf_code | price |
| --- | --- | --- |
| 7 | 007 | 700 |

- A. shelf_code
- B. id
- C. price

<details>
<summary>解答</summary>

**A** — 棚コードの文字列には先頭の0があります。数値の管理番号は7です。

</details>

### Q4. 下の表から `title` だけを全件取り出します。何行になりますか。
<!-- kind: single; skills: sql-identity; topic: t3-identity -->

| loan_id | title |
| --- | --- |
| 81 | 海の地図 |
| 82 | 海の地図 |

- A. 1行
- B. 2行
- C. 3行

<details>
<summary>解答</summary>

**B** — 貸出IDの違う2件があり、どちらも同じ書名で返ります。

</details>

### Q5. 本の番号は `book_id`、貸出日は `lent_on`、返却日は `returned_on` です。いつ貸し出したかを本ごとに調べる依頼に合う列の組はどれですか。
<!-- kind: single; skills: sql-identity; topic: t3-identity -->

- A. `book_id, returned_on`
- B. `lent_on, returned_on`
- C. `book_id, lent_on`

<details>
<summary>解答</summary>

**C** — 本を区別する `book_id` と、求められた貸出日を組にします。

</details>
