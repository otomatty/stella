---
sourceRefs: [SRC-pg18-aggs, SRC-pg18-group, SRC-pg18-comparison]
---

## 知識問題

### Q1. 受付済み2行と保留1行から受付済みに絞ってCOUNT(*)を取るといくつですか。
<!-- kind: single; skills: sql-aggregate-count; topic: t1-start -->

- A. 2
- B. 1
- C. 3

<details>
<summary>解答</summary>

**A** — 先に保留の行を除いてから数えます。

</details>

### Q2. 誰もいない表を一つにまとめて数えると何が返りますか。
<!-- kind: single; skills: sql-aggregate-count; topic: t1-start -->

- A. 見出しだけで0行
- B. NULLという値の1行
- C. 0という値の1行

<details>
<summary>解答</summary>

**C** — 件数が0という結果を1行で返せます。

</details>

### Q3. 割引額が0、100、NULLです。COUNT(割引額)の値はどれですか。
<!-- kind: single; skills: sql-aggregate-count; topic: t2-apply -->

- A. 2
- B. 1
- C. 3

<details>
<summary>解答</summary>

**A** — 0も金額として登録された値です。

</details>

### Q4. 4件のうち紹介番号が2件だけNULLです。COUNT(*)とCOUNT(ref_no)で全件数と紹介番号ありの件数を同時に求めるとき、どの行を使いますか。
<!-- kind: single; skills: sql-aggregate-count; topic: t2-apply -->

- A. 紹介番号がない2行
- B. 絞り込む前の全4行
- C. 紹介番号がある2行

<details>
<summary>解答</summary>

**B** — 対象を先に減らすと全件数を失います。

</details>

### Q5. 登録された番号が9、9、9のときCOUNT(ref_no)は何件ですか。
<!-- kind: single; skills: sql-aggregate-count; topic: t2-apply -->

- A. 1件
- B. 3件
- C. 9件

<details>
<summary>解答</summary>

**B** — 値の種類ではなく、値のある行を1件ずつ数えます。

</details>
