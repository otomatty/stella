---
sourceRefs: [SRC-pg18-table, SRC-pg18-query]
---

## 知識問題

### Q1. 倉庫から「注文の内容を見たい」と頼まれました。最初に開く表はどれですか。
<!-- kind: single; skills: sql-table; topic: t1-database -->

- A. 従業員を記録した表
- B. 受注を記録した表
- C. 倉庫を記録した表

<details>
<summary>解答</summary>

**B** — 注文を受けた記録が並ぶ受注の表を開きます。

</details>

### Q2. 次の表で、注文番号103の商品代金はいくらですか。
<!-- kind: single; skills: sql-table; topic: t2-cell -->

| 注文番号 | 顧客番号 | 商品代金 |
| --- | --- | --- |
| 102 | 1 | 3000 |
| 103 | 2 | 4500 |

- A. 2円
- B. 3,000円
- C. 4,500円

<details>
<summary>解答</summary>

**C** — 注文番号103の行を横にたどり、商品代金の列にある4500を読みます。

</details>

### Q3. 注文表に見出しが1行あり、その下に注文の記録が4行あります。記録は何件ですか。
<!-- kind: single; skills: sql-table; topic: t2-cell -->

- A. 4件
- B. 5件
- C. 3件

<details>
<summary>解答</summary>

**A** — 見出しは列の名前です。見出しを除く4行が注文です。

</details>

### Q4. 次のSQLが読む表の名前はどれですか。
<!-- kind: single; skills: sql-run; topic: t3-run -->

```sql
SELECT order_id FROM orders;
```

- A. order_id
- B. orders
- C. SELECT

<details>
<summary>解答</summary>

**B** — `FROM` の直後にある `orders` が表名です。

</details>

### Q5. 注文が5件ある表から、次のSQLで商品代金を取り出します。見出しを除く結果はどれですか。
<!-- kind: single; skills: sql-run; topic: t3-run -->

```sql
SELECT amount FROM orders;
```

- A. 1行5列
- B. 5行2列
- C. 5行1列

<details>
<summary>解答</summary>

**C** — 1件につき金額が1つずつ返るので、5行1列です。

</details>
