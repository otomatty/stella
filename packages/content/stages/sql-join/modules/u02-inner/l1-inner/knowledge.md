---
sourceRefs: [SRC-pg18-from, SRC-pg18-query, SRC-pg18-order]
---

## 知識問題

### Q1. ONで指定するものはどれですか。
<!-- kind: single; skills: sql-join-inner; topic: t1-start -->

- A. 結果の先頭何行か
- B. どの行同士を組にするか
- C. 表示する列の数

<details>
<summary>解答</summary>

**B** — 左右の行の対応条件を書きます。

</details>

### Q2. 来場2件が1人の会員に一致します。会員の主キーで内部結合した結果は何行ですか。
<!-- kind: single; skills: sql-join-inner; topic: t1-start -->

- A. 1行
- B. 2行
- C. 4行

<details>
<summary>解答</summary>

**B** — 左右が一致する組が2通りあります。

</details>

### Q3. 注文が一つもない人を注文表と内部結合すると、その人は何行ですか。
<!-- kind: single; skills: sql-join-inner; topic: t1-start -->

- A. 注文表の全行
- B. 1行
- C. 0行

<details>
<summary>解答</summary>

**C** — 一致する注文がないためです。

</details>

### Q4. 二つの表に同名のid列があります。会員表の別名がmのとき、会員表のidをどう書きますか。
<!-- kind: single; skills: sql-join-inner; topic: t2-apply -->

- A. m.id
- B. id.m
- C. idだけ

<details>
<summary>解答</summary>

**A** — 所属を左側に書きます。

</details>

### Q5. 注文番号と顧客番号で値が同じになることがあります。顧客名を付けるときに照合する列はどれですか。
<!-- kind: single; skills: sql-join-inner; topic: t2-apply -->

- A. 注文番号と顧客の顧客番号
- B. 注文番号と顧客名
- C. 注文の顧客番号と顧客の顧客番号

<details>
<summary>解答</summary>

**C** — 同じ役割の番号を選びます。

</details>
