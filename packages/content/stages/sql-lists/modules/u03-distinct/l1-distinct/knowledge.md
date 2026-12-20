---
sourceRefs: [SRC-pg18-columns, SRC-pg18-selectcmd]
---

## 知識問題

### Q1. 市が松本、松本、高松の3件です。市だけを重複なしで返すと何行ですか。
<!-- kind: single; skills: sql-lists-distinct; topic: t1-start -->

- A. 3行
- B. 2行
- C. 1行

<details>
<summary>解答</summary>

**B** — 市名の種類は二つです。

</details>

### Q2. 同じ名前を持つ二人を保つには何を含めますか。
<!-- kind: single; skills: sql-lists-distinct; topic: t2-apply -->

- A. 同じ氏名だけ
- B. 会員番号
- C. 同じ部署だけ

<details>
<summary>解答</summary>

**B** — 人の識別に使える番号なら同名でも分けられます。

</details>

### Q3. 組が (1,赤)、(1,青)、(1,赤) です。2列を重複なしで返すと何行ですか。
<!-- kind: single; skills: sql-lists-distinct; topic: t1-start -->

- A. 1行
- B. 3行
- C. 2行

<details>
<summary>解答</summary>

**C** — 両方が同じ赤の組だけがまとまります。

</details>

### Q4. 同じ人が2件申し込みました。受付1件ごとの一覧に必要な番号はどれですか。
<!-- kind: single; skills: sql-lists-distinct; topic: t2-apply -->

- A. 異なる受付番号
- B. 同じ講座番号だけ
- C. 同じ会員番号だけ

<details>
<summary>解答</summary>

**A** — 受付を一つずつ照合するためには受付番号を残します。

</details>

### Q5. 同額の別注文も含めた金額一覧で、金額だけにDISTINCTを付けるとどうなりますか。
<!-- kind: single; skills: sql-lists-distinct; topic: t1-start -->

- A. 金額が合算される
- B. 番号順になる
- C. 同額の行が減る

<details>
<summary>解答</summary>

**C** — 同じ金額を一度にまとめるため元の件数を保てません。

</details>
