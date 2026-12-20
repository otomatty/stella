---
sourceRefs: [SRC-pg18-columns, SRC-pg18-numeric, SRC-pg18-cast]
---

## 知識問題

### Q1. 単価120円の商品を3個買ったとき、金額を求める式はどれですか。
<!-- kind: single; skills: sql-lists-calculate; topic: t1-start -->

- A. 120 + 3
- B. 120 / 3
- C. 120 * 3

<details>
<summary>解答</summary>

**C** — 同じ単価が3個なので掛け算です。

</details>

### Q2. 整数5を整数2で割った式 5 / 2 の結果はどれですか。
<!-- kind: single; skills: sql-lists-calculate; topic: t2-apply -->

- A. 2
- B. 2.5
- C. 3

<details>
<summary>解答</summary>

**A** — 整数同士では小数部分が切り捨てられます。

</details>

### Q3. 5と2が整数です。2.5を得られる式はどれですか。
<!-- kind: single; skills: sql-lists-calculate; topic: t2-apply -->

- A. 5 / 2
- B. 5::numeric / 2
- C. (5 / 2)::numeric

<details>
<summary>解答</summary>

**B** — 一方を先に小数の使える型に変えます。

</details>

### Q4. ROUND(8.76, 1) の値はどれですか。
<!-- kind: single; skills: sql-lists-calculate; topic: t3-check -->

- A. 8.7
- B. 8.8
- C. 9

<details>
<summary>解答</summary>

**B** — 小数第2位の6で丸めて1桁残します。

</details>

### Q5. 金額と送料を合計した列の見出しを bill にする書き方はどれですか。
<!-- kind: single; skills: sql-lists-calculate; topic: t1-start -->

- A. bill AS amount + fee
- B. amount AS fee + bill
- C. amount + fee AS bill

<details>
<summary>解答</summary>

**C** — 計算式を書いた後に表示する列名を置きます。

</details>
