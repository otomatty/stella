---
sourceRefs: [SRC-pg18-order]
---

## 知識問題

### Q1. 数量5、2、8を昇順に並べたものはどれですか。
<!-- kind: single; skills: sql-lists-sort; topic: t1-start -->

- A. 8、5、2
- B. 5、2、8
- C. 2、5、8

<details>
<summary>解答</summary>

**C** — 昇順は小さいものから並びます。

</details>

### Q2. 注文8と7は同額です。同額なら番号の小さい順という依頼で先に出るのはどちらですか。
<!-- kind: single; skills: sql-lists-sort; topic: t2-apply -->

- A. 7
- B. 8
- C. 決められない

<details>
<summary>解答</summary>

**A** — 第2の条件が番号の昇順なので7が先です。

</details>

### Q3. 行順の指定がないSQLを繰り返します。どの説明が正しいですか。
<!-- kind: single; skills: sql-lists-sort; topic: t1-start -->

- A. 番号順が保証される
- B. 順序の保証はない
- C. 登録順が保証される

<details>
<summary>解答</summary>

**B** — 同じに見える場合も、明示していない順序は保証されません。

</details>

### Q4. 金額の高い順、同額なら番号の小さい順の指定はどれですか。
<!-- kind: single; skills: sql-lists-sort; topic: t2-apply -->

- A. amount ASC, id DESC
- B. amount DESC, id ASC
- C. id ASC, amount DESC

<details>
<summary>解答</summary>

**B** — 先に比較する金額を先頭に書きます。

</details>

### Q5. 金額順で番号だけを返すとき、SELECTの後に必要な列は何ですか。
<!-- kind: single; skills: sql-lists-sort; topic: t1-start -->

- A. 金額と番号の両方
- B. 金額だけ
- C. 番号だけ

<details>
<summary>解答</summary>

**C** — 通常の検索では並べるためだけに金額を使えます。

</details>
