---
sourceRefs: [SRC-pg18-columns, SRC-pg18-syntax, SRC-pg18-query]
---

## 知識問題

### Q1. 品名 `name` と販売価格 `price` を別々の列で取り出すには、何で区切りますか。
<!-- kind: single; skills: sql-select-list; topic: t1-lists -->

- A. 半角のカンマ
- B. 半角の空白
- C. 文末のセミコロン

<details>
<summary>解答</summary>

**A** — 列名を半角のカンマで区切って並べます。

</details>

### Q2. このSQLの結果で、一番左の列はどれですか。
<!-- kind: single; skills: sql-columns; topic: t2-order -->

```sql
SELECT amount, order_id FROM orders;
```

- A. order_id
- B. orders
- C. amount

<details>
<summary>解答</summary>

**C** — `SELECT` の後に `amount` を最初に書いたので、金額が左に出ます。

</details>

### Q3. 受付番号11の担当は森、12の担当は林です。次の結果に含まれる組はどれですか。
<!-- kind: single; skills: sql-select-list; topic: t1-lists -->

```sql
SELECT ticket_no, staff FROM morning;
```

- A. 11と林
- B. 12と林
- C. 12と森

<details>
<summary>解答</summary>

**B** — 選んだ列の値は元の行の組み合わせのままです。

</details>

### Q4. 取引先向けの一覧に商品名と販売価格だけを出します。内部用の列が増えても出力を変えない書き方はどれですか。
<!-- kind: single; skills: sql-select-list; topic: t3-scope -->

商品表 `products` の列は、商品名 `name`、販売価格 `price`、仕入価格 `cost` です。

- A. `SELECT * FROM products;`
- B. `SELECT name, cost FROM products;`
- C. `SELECT name, price FROM products;`

<details>
<summary>解答</summary>

**C** — 必要な `name` と `price` だけを指定します。`*` は追加された列も返します。

</details>

### Q5. 左から並べる列を入れ替えると、結果の行数も変わります。
<!-- kind: boolean; skills: sql-columns; topic: t2-order -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 選んだ列の順を変えても、元の表の各行が引き続き1件ずつ返ります。

</details>
