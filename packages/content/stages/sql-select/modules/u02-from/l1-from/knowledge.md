---
sourceRefs: [SRC-pg18-from, SRC-pg18-query, SRC-pg18-table, SRC-pg18-columns]
---

## 知識問題

### Q1. 返品の表は `returns`、出荷の表は `shipments` です。返品の注文番号を調べるとき、FROMの後ろに置くのはどれですか。
<!-- kind: single; skills: sql-from; topic: t1-source -->

- A. returns
- B. shipments
- C. order_id

<details>
<summary>解答</summary>

**A** — 何の記録を読むかを先に決めます。返品を記録しているのは `returns` です。

</details>

### Q2. `SELECT staff FROM morning;` で結果に出す列名はどれですか。
<!-- kind: single; skills: sql-from; topic: t1-source -->

- A. morning
- B. staff
- C. FROM

<details>
<summary>解答</summary>

**B** — `SELECT` の後の `staff` が列名です。`morning` は読む表です。

</details>

### Q3. 次のSQLは、どの受付番号を返しますか。
<!-- kind: single; skills: sql-compare; topic: t2-shared-name -->

午前の表 `morning` には11と12、午後の表 `afternoon` には21、22、23があります。

```sql
SELECT ticket_no FROM afternoon;
```

- A. 11と12
- B. 11から23の全番号
- C. 21と22と23

<details>
<summary>解答</summary>

**C** — 読む表は `afternoon` です。列名が同じでも `morning` の行は入りません。

</details>

### Q4. 注文は5件、返品は2件です。どちらにも注文番号の列があります。次の結果は何行ですか。
<!-- kind: single; skills: sql-compare; topic: t2-shared-name -->

```sql
SELECT order_id FROM returns;
```

- A. 2行
- B. 5行
- C. 7行

<details>
<summary>解答</summary>

**A** — `returns` は1行が1件の返品です。返品が2件なら2行返ります。

</details>

### Q5. 受付表から番号だけを検索すると、元の受付表から担当者の列が消えます。
<!-- kind: boolean; skills: sql-run; topic: t3-original -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 選んだ列が結果に表示されます。元の表の担当者は後からも読めます。

</details>
