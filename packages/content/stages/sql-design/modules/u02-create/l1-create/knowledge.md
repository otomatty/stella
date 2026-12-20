---
sourceRefs: [SRC-pg18-create, SRC-pg18-ddl, SRC-pg18-types, SRC-pg18-constraints]
---

## 知識問題

### Q1. 007の先頭の0を保存するコードに適した型はどれですか。
<!-- kind: single; skills: sql-design-create; topic: t1-start -->

- A. date
- B. integer
- C. text

<details>
<summary>解答</summary>

**C** — 数ではなく印字する文字として保存します。

</details>

### Q2. 1円単位で計算する料金が小さな整数の範囲なら、適した型はどれですか。
<!-- kind: single; skills: sql-design-create; topic: t1-start -->

- A. integer
- B. 時点を表す型
- C. date

<details>
<summary>解答</summary>

**A** — 整数同士で合計を求められます。

</details>

### Q3. 年、月、日だけで管理する開設日にはどの型が合いますか。
<!-- kind: single; skills: sql-design-create; topic: t1-start -->

- A. integerだけ
- B. 金額の型
- C. date

<details>
<summary>解答</summary>

**C** — 年月日の組として扱えます。

</details>

### Q4. 主キーが貸出番号と明細番号の組です。登録済みが7と1のとき追加できる組はどれですか。
<!-- kind: single; skills: sql-design-create; topic: t2-apply -->

- A. 8と1
- B. 7と1
- C. 7とNULL

<details>
<summary>解答</summary>

**A** — 組が違い、どちらにも値があります。

</details>

### Q5. 明細番号だけを主キーにした場合、別の注文の明細1を登録できない理由はどれですか。
<!-- kind: single; skills: sql-design-create; topic: t2-apply -->

- A. 単価が異なるから
- B. 表全体で1が重複する
- C. 商品が同じだから

<details>
<summary>解答</summary>

**B** — どの範囲で一意にするかを指定する必要があります。

</details>
