---
sourceRefs: [SRC-pg18-membership, SRC-pg18-logical, SRC-pg18-matching]
---

## 知識問題

### Q1. area IN ('東', '北') で残る値はどれですか。
<!-- kind: single; skills: sql-filter-patterns; topic: t1-start -->

- A. 北
- B. 南
- C. 東北

<details>
<summary>解答</summary>

**A** — 候補のどれかと値全体が一致する必要があります。

</details>

### Q2. 「本」で始まる名前だけを探すパターンはどれですか。
<!-- kind: single; skills: sql-filter-patterns; topic: t2-apply -->

- A. '%本'
- B. '%本%'
- C. '本%'

<details>
<summary>解答</summary>

**C** — 先頭に文字を置き、後ろだけを自由にします。

</details>

### Q3. パターン 'A_' に合うコードはどれですか。
<!-- kind: single; skills: sql-filter-patterns; topic: t2-apply -->

- A. A7
- B. A
- C. A12

<details>
<summary>解答</summary>

**A** — 下線はここでちょうど1文字に対応します。

</details>

### Q4. 名前が「海」だけの場合、LIKE '海%' でどうなりますか。
<!-- kind: single; skills: sql-filter-patterns; topic: t2-apply -->

- A. エラーになる
- B. 残る
- C. 除かれる

<details>
<summary>解答</summary>

**B** — %は0文字にも一致します。

</details>

### Q5. 東か西で、かつ発送済みの荷物が必要です。地域の候補全体に発送条件を加えるのはどの演算ですか。
<!-- kind: single; skills: sql-filter-patterns; topic: t1-start -->

- A. OR
- B. AND
- C. NOT

<details>
<summary>解答</summary>

**B** — 地域の候補に合うことと、発送済みの両方を求めます。

</details>
