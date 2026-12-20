---
sourceRefs: [SRC-pg18-time, SRC-pg18-dates, SRC-pg18-cast, SRC-pg18-group]
---

## 知識問題

### Q1. 協定世界時で3月31日15時は日本時間でいつですか。
<!-- kind: single; skills: sql-analysis-months; topic: t1-start -->

- A. 3月31日15時
- B. 4月1日0時
- C. 3月31日6時

<details>
<summary>解答</summary>

**B** — 9時間進めると翌日になります。

</details>

### Q2. 時点を表す列から日本の日付を得るとき、先にすることは何ですか。
<!-- kind: single; skills: sql-analysis-months; topic: t1-start -->

- A. 日付にしてから時間を足す
- B. 日本の時刻に直す
- C. 年を取り除く

<details>
<summary>解答</summary>

**B** — 日付だけにすると時差の計算に使う時刻が失われます。

</details>

### Q3. 2026年4月30日を月の初めの日付にそろえた値はどれですか。
<!-- kind: single; skills: sql-analysis-months; topic: t2-apply -->

- A. 2026年4月30日
- B. 2026年5月1日
- C. 2026年4月1日

<details>
<summary>解答</summary>

**C** — 月の中の最初の瞬間にそろえて日付を取り出します。

</details>

### Q4. 2年分のデータで月番号だけをまとめると何が起こりますか。
<!-- kind: single; skills: sql-analysis-months; topic: t2-apply -->

- A. 異なる年の同じ月が混ざる
- B. 日ごとに分かれる
- C. 必ず24行になる

<details>
<summary>解答</summary>

**A** — 年を含めた年月を使います。

</details>

### Q5. 日本の4月分を抽出してから月ごとにまとめます。両方で合わせるものはどれですか。
<!-- kind: single; skills: sql-analysis-months; topic: t1-start -->

- A. 金額の大きさ
- B. 結果の文字数
- C. 時刻を解釈する地域

<details>
<summary>解答</summary>

**C** — 抽出の境界と月を決める境界をそろえます。

</details>
