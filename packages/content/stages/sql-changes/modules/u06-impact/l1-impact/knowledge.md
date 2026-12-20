---
sourceRefs: [SRC-pg18-update, SRC-pg18-aggs, SRC-pg18-group, SRC-pg18-ranks, SRC-pg18-window, SRC-pg18-cte]
---

## 知識問題

### Q1. 訂正後の合計が想定どおりです。どの人に影響したかを確かめる方法はどれですか。
<!-- kind: single; skills: sql-changes-impact; topic: t1-start -->

- A. 全体の合計だけを見る
- B. 番号ごとに変更前後の件数を比べる
- C. 一番大きい金額だけを見る

<details>
<summary>解答</summary>

**B** — 同じ金額の別人を取り消しても合計は一致します。

</details>

### Q2. 取り消すと有効な取引がなくなる人を0件で報告したい場合、どこから始めますか。
<!-- kind: single; skills: sql-changes-impact; topic: t1-start -->

- A. 取消だけの記録
- B. 有効な取引だけ
- C. 全員の登録表

<details>
<summary>解答</summary>

**C** — 取引のない人も残す必要があります。

</details>

### Q3. 4月が600円、5月が400円なら5月の前月差はどれですか。
<!-- kind: single; skills: sql-changes-impact; topic: t2-apply -->

- A. −200円
- B. 400円
- C. 200円

<details>
<summary>解答</summary>

**A** — 当月から前月を引きます。

</details>

### Q4. 4月の売上を300円減らし、5月の売上は変わりません。5月の前月差の値はどう変わりますか。
<!-- kind: single; skills: sql-changes-impact; topic: t2-apply -->

- A. 300円減る
- B. 変わらない
- C. 300円増える

<details>
<summary>解答</summary>

**C** — 引く金額が300円小さくなります。

</details>

### Q5. 同じ訂正を2回実行しました。期待する履歴の追加数は合計何件ですか。
<!-- kind: single; skills: sql-changes-impact; topic: t1-start -->

- A. 1件
- B. 2件
- C. 0件

<details>
<summary>解答</summary>

**A** — 実際に変更があった1回だけを残します。

</details>
