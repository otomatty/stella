---
sourceRefs: [SRC-pg18-from, SRC-pg18-order, SRC-pg18-aggs, SRC-pg18-cast]
---

## 知識問題

### Q1. 注文8に明細が3行あります。結んだ直後に注文8の金額は何回現れますか。
<!-- kind: single; skills: sql-join-double; topic: t1-start -->

- A. 1回
- B. 0回
- C. 3回

<details>
<summary>解答</summary>

**C** — 各明細に注文の金額が付きます。

</details>

### Q2. 同じ金額の別注文がある場合、金額の種類だけを足すとどうなりますか。
<!-- kind: single; skills: sql-join-double; topic: t1-start -->

- A. 別注文の金額も消える
- B. 正しい総額になる
- C. 注文番号も足される

<details>
<summary>解答</summary>

**A** — 金額と注文番号は違う役割です。

</details>

### Q3. 注文番号が8、8、9と並ぶ3明細で注文は何件ですか。
<!-- kind: single; skills: sql-join-double; topic: t2-apply -->

- A. 1件
- B. 2件
- C. 3件

<details>
<summary>解答</summary>

**B** — 注文番号の種類は8と9です。

</details>

### Q4. 数量2の明細を同じ単価で数量1の2行に分けました。増える数はどれですか。
<!-- kind: single; skills: sql-join-double; topic: t2-apply -->

- A. 商品の点数
- B. 明細行数
- C. 注文数

<details>
<summary>解答</summary>

**B** — 数量の合計も注文番号も変わりません。

</details>

### Q5. 明細の申請がない出張も1回と数えます。出張に明細を付けた後に何を数えますか。
<!-- kind: single; skills: sql-join-double; topic: t2-apply -->

- A. 結合後の全行
- B. 明細番号だけ
- C. 異なる出張番号

<details>
<summary>解答</summary>

**C** — 出張番号なら明細がなくても残り、明細が複数でも一度です。

</details>
