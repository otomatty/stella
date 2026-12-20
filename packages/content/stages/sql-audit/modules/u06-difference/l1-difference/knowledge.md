---
sourceRefs: [SRC-pg18-from, SRC-pg18-aggs, SRC-pg18-group, SRC-pg18-cte, SRC-pg18-sets]
---

## 知識問題

### Q1. 3,000円の注文が明細と結んで2行になりました。余分な金額はいくらですか。
<!-- kind: single; skills: sql-audit-difference; topic: t1-start -->

- A. 3,000円
- B. 0円
- C. 6,000円

<details>
<summary>解答</summary>

**A** — 2回足したうち1回分が余計です。

</details>

### Q2. 13,500円の報告に余分な3,000円が1回だけあります。正しい値はどれですか。
<!-- kind: single; skills: sql-audit-difference; topic: t1-start -->

- A. 7,500円
- B. 16,500円
- C. 10,500円

<details>
<summary>解答</summary>

**C** — 余分な1回分を引きます。実際のSQLでは重複の原因を直します。

</details>

### Q3. 合計が同じでも注文同士の入れ替わりを調べたいとき、何を照合しますか。
<!-- kind: single; skills: sql-audit-difference; topic: t2-apply -->

- A. 注文番号と金額の組
- B. 金額の合計だけ
- C. 列の数だけ

<details>
<summary>解答</summary>

**A** — 番号単位の差が合計で消える場合があります。

</details>

### Q4. 注文から明細集計を引いて差が0行でした。明細側だけの行を探すにはどうしますか。
<!-- kind: single; skills: sql-audit-difference; topic: t2-apply -->

- A. 並び順だけを逆にする
- B. 左右を逆にして差を取る
- C. 同じ向きでもう一度実行する

<details>
<summary>解答</summary>

**B** — 片側だけの行は調べる向きによって分かれます。

</details>

### Q5. 誤った合計が明細の追加で再発しないか確かめる入力はどれですか。
<!-- kind: single; skills: sql-audit-difference; topic: t1-start -->

- A. 注文番号をすべて同じにする
- B. 同じ単価で数量を分けて明細を増やす
- C. 全表を空にするだけ

<details>
<summary>解答</summary>

**B** — 点数と実際の金額を保ち、明細行数だけを変えます。

</details>
