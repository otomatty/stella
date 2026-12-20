---
sourceRefs: [SRC-pg18-constraints, SRC-pg18-from, SRC-pg18-numeric, SRC-pg18-aggs, SRC-pg18-group]
---

## 知識問題

### Q1. 注文1件に商品が複数入り、同じ商品が複数の注文に入ります。間に置く記録はどれですか。
<!-- kind: single; skills: sql-join-lines; topic: t1-start -->

- A. 顧客の名前だけ
- B. 注文明細
- C. 商品の現在価格だけ

<details>
<summary>解答</summary>

**B** — 明細は注文と商品の双方を指します。

</details>

### Q2. 注文ごとに明細番号が1から始まります。1行を見分ける組はどれですか。
<!-- kind: single; skills: sql-join-lines; topic: t1-start -->

- A. 明細番号だけ
- B. 注文番号と明細番号
- C. 商品名と単価

<details>
<summary>解答</summary>

**B** — 別の注文にも明細番号1があります。

</details>

### Q3. 単価200円で数量3の明細1行の金額はいくらですか。
<!-- kind: single; skills: sql-join-lines; topic: t2-apply -->

- A. 203円
- B. 200円
- C. 600円

<details>
<summary>解答</summary>

**C** — 1点の価格に点数を掛けます。

</details>

### Q4. 数量2と4の明細2行を合計した販売点数はどれですか。
<!-- kind: single; skills: sql-join-lines; topic: t2-apply -->

- A. 6点
- B. 4点
- C. 2点

<details>
<summary>解答</summary>

**A** — 点数を求めるときは数量を足します。

</details>

### Q5. 昨日の売上を価格改定後に再現するとき、どの単価を使いますか。
<!-- kind: single; skills: sql-join-lines; topic: t2-apply -->

- A. 商品表の現在価格
- B. 今月の最高価格
- C. 昨日の購入時の単価

<details>
<summary>解答</summary>

**C** — 購入時に合意した金額を明細から読みます。

</details>
