---
sourceRefs: [SRC-pg18-window, SRC-pg18-ranks, SRC-pg18-order]
---

## 知識問題

### Q1. 得点が90、90、70の3人にROW_NUMBERで連番を付けるとどうなりますか。
<!-- kind: single; skills: sql-analysis-rank; topic: t1-start -->

- A. 1、1、2
- B. 1、1、3
- C. 1、2、3

<details>
<summary>解答</summary>

**C** — 同点でも別々の番号になります。

</details>

### Q2. クラスごとに1から付け直す指定はどれですか。
<!-- kind: single; skills: sql-analysis-rank; topic: t1-start -->

- A. PARTITION BY class_id
- B. GROUP BY score
- C. LIMIT 1

<details>
<summary>解答</summary>

**A** — クラスを計算の区切りにします。

</details>

### Q3. 90、90、70を得点の高い順にRANKで計算した順位はどれですか。
<!-- kind: single; skills: sql-analysis-rank; topic: t2-apply -->

- A. 1、2、3
- B. 1、1、2
- C. 1、1、3

<details>
<summary>解答</summary>

**C** — 上に2人いるので次は3位です。

</details>

### Q4. 90、90、70を上位2種類の得点まで選ぶと何人ですか。
<!-- kind: single; skills: sql-analysis-rank; topic: t2-apply -->

- A. 3人
- B. 2人
- C. 1人

<details>
<summary>解答</summary>

**A** — DENSE_RANKなら70も2位です。

</details>

### Q5. 同点を同順位にしたい計算の並べ替えに、一意の受験番号を足すとどうなりますか。
<!-- kind: single; skills: sql-analysis-rank; topic: t2-apply -->

- A. 順位に影響しない
- B. 同点でも順位が分かれる
- C. 全員同じになる

<details>
<summary>解答</summary>

**B** — 並べ替えに使う値の組が違うと同順位になりません。

</details>
