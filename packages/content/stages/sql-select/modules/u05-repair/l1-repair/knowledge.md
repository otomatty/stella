---
sourceRefs: [SRC-pg18-errors, SRC-pg18-syntax, SRC-pg18-from, SRC-pg18-columns, SRC-pg18-query]
---

## 知識問題

### Q1. この文は `FROM` 付近で `syntax error` になりました。受付番号だけを返すにはどこを直しますか。
<!-- kind: single; skills: sql-repair; topic: t1-read -->

```sql
SELECT ticket_no, FROM morning;
```

- A. 末尾の `;` を消す
- B. `FROM` の前のカンマを消す
- C. `ticket_no` を消す

<details>
<summary>解答</summary>

**B** — 列が一つなら区切るカンマはありません。直前に余分な記号がありました。

</details>

### Q2. `column "amont" does not exist` と出ました。表の説明と最初に比べるものはどれですか。
<!-- kind: single; skills: sql-repair; topic: t2-names -->

- A. 列名のつづり
- B. 行の並び順
- C. 金額の値

<details>
<summary>解答</summary>

**A** — `column` は列を指します。表にある列名を確認します。

</details>

### Q3. `relation "ordres" does not exist` と出ました。まずどこを確認しますか。
<!-- kind: single; skills: sql-repair; topic: t2-names -->

- A. 列の数
- B. 先頭の値
- C. 読む表の名前

<details>
<summary>解答</summary>

**C** — `FROM` の後の名前が表の名前と一致するかを確かめます。

</details>

### Q4. 下のSQLで返る列は何列ですか。
<!-- kind: single; skills: sql-verify; topic: t3-separator -->

```sql
SELECT ticket_no staff FROM morning;
```

- A. 2列
- B. 1列
- C. 3列

<details>
<summary>解答</summary>

**B** — カンマがないため `staff` は `ticket_no` の別名として読まれ、1列だけが返ります。

</details>

### Q5. 商品名と販売価格を渡すのに、SQLの実行は成功しても値が違いました。最初に何を比べますか。
<!-- kind: single; skills: sql-verify; topic: t4-mismatch -->

- A. 列名と元の商品の価格
- B. 課題の番号と保存時刻
- C. 表の名前の文字数

<details>
<summary>解答</summary>

**A** — 元の同じ商品の行を見て、仕入価格を選んでいないかなどを確認します。

</details>
