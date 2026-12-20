---
sourceRefs: [SRC-pg18-group, SRC-pg18-from]
---

## 知識問題

### Q1. 部署が1、2、1の3件を部署ごとに集計すると何行ですか。
<!-- kind: single; skills: sql-aggregate-groups; topic: t1-start -->

- A. 2行
- B. 3行
- C. 1行

<details>
<summary>解答</summary>

**A** — 部署番号の種類は二つです。

</details>

### Q2. 部署別の合計を部署番号順で報告するのに必要な指定はどれですか。
<!-- kind: single; skills: sql-aggregate-groups; topic: t1-start -->

- A. GROUP BY dept_idだけ
- B. LIMIT 1
- C. ORDER BY dept_id

<details>
<summary>解答</summary>

**C** — 結果の順番は別に指定します。

</details>

### Q3. 顧客1が別々の日に2回注文しました。顧客番号と注文日ごとにまとめると顧客1は何行ですか。
<!-- kind: single; skills: sql-aggregate-groups; topic: t2-apply -->

- A. 2行
- B. 1行
- C. 0行

<details>
<summary>解答</summary>

**A** — 日が違うので組が二つあります。

</details>

### Q4. 部署ごとの最後の利用日を出す式はどれですか。
<!-- kind: single; skills: sql-aggregate-groups; topic: t2-apply -->

- A. COUNT(used_on)
- B. MAX(used_on)
- C. MIN(used_on)

<details>
<summary>解答</summary>

**B** — 一番遅い日が最大です。

</details>

### Q5. 0行の入力を部署番号でまとめた集計は何行ですか。
<!-- kind: single; skills: sql-aggregate-groups; topic: t1-start -->

- A. 件数0の1行
- B. 0行
- C. すべての部署の行

<details>
<summary>解答</summary>

**B** — 部署の値がないためグループは一つも生まれません。

</details>
