---
sourceRefs: [SRC-pg18-dates, SRC-pg18-from, SRC-pg18-columns, SRC-pg18-order]
---

## 知識問題

### Q1. 3月申込、4月開催、有効の予約です。4月開催分の名簿に入りますか。
<!-- kind: single; skills: sql-practice-roster; topic: t1-start -->

- A. 入る
- B. 申込番号次第
- C. 入らない

<details>
<summary>解答</summary>

**A** — 対象は開催日で決めます。

</details>

### Q2. 4月申込、5月1日開催の有効予約はどうしますか。
<!-- kind: single; skills: sql-practice-roster; topic: t1-start -->

- A. 4月分に含める
- B. 両方の月に入れる
- C. 4月開催分から除く

<details>
<summary>解答</summary>

**C** — 5月1日は4月の範囲外です。

</details>

### Q3. 同姓同名の人の申込みを特定する方法はどれですか。
<!-- kind: single; skills: sql-practice-roster; topic: t2-apply -->

- A. 予約番号を調べる
- B. 名前だけでまとめる
- C. 会場の広さを調べる

<details>
<summary>解答</summary>

**A** — 予約番号なら1件に決まります。

</details>

### Q4. 1人が異なる2回の研修に予約しました。どちらも有効なら当日の名簿には合わせて何行必要ですか。
<!-- kind: single; skills: sql-practice-roster; topic: t2-apply -->

- A. 0行
- B. 2行
- C. 1行

<details>
<summary>解答</summary>

**B** — 受付は開催回ごとに行います。

</details>

### Q5. 受付に渡す列の指定に内部メモがありません。どうしますか。
<!-- kind: single; skills: sql-practice-roster; topic: t2-apply -->

- A. メモを含む全列を出す
- B. 指定された列だけを選ぶ
- C. メモを先頭に置く

<details>
<summary>解答</summary>

**B** — 必要な範囲で受け渡します。

</details>
