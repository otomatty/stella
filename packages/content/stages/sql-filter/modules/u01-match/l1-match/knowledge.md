---
sourceRefs: [SRC-pg18-from, SRC-pg18-comparison, SRC-pg18-syntax]
---

## 知識問題

### Q1. 発送表の sent が順に1、0、1なら、sent = 1 に当てはまるのは何行ですか。
<!-- kind: single; skills: sql-filter-match; topic: t1-start -->

- A. 2行
- B. 1行
- C. 3行

<details>
<summary>解答</summary>

**A** — 最初と最後の2行で値が1です。見出しは数えません。

</details>

### Q2. 状態の列 status と文字の値を比較する書き方はどれですか。
<!-- kind: single; skills: sql-filter-match; topic: t2-apply -->

- A. status = 完了
- B. status = '完了'
- C. status = "完了"

<details>
<summary>解答</summary>

**B** — 完了という値は一重引用符で囲みます。

</details>

### Q3. 番号と金額だけを返し、状態で行を選びます。状態の列を使う場所はどこですか。
<!-- kind: single; skills: sql-filter-match; topic: t1-start -->

- A. SELECTの列一覧だけ
- B. WHEREの条件
- C. FROMの表名

<details>
<summary>解答</summary>

**B** — 返す列と判定に使う列は別に選べます。

</details>

### Q4. 色が赤、青、緑の3件で、色が赤と異なることを表す条件はどれですか。
<!-- kind: single; skills: sql-filter-match; topic: t2-apply -->

- A. color = '青'
- B. color = '赤'
- C. color <> '赤'

<details>
<summary>解答</summary>

**C** — 異なる値は青と緑です。青だけでは緑を落とします。

</details>

### Q5. 該当する注文がない表から注文番号だけを取り出すと結果はどうなりますか。
<!-- kind: single; skills: sql-filter-match; topic: t1-start -->

- A. 1列で0行
- B. 0列で0行
- C. 1列で空欄1行

<details>
<summary>解答</summary>

**A** — 見出しは残り、対象の記録がないので行は返りません。

</details>
