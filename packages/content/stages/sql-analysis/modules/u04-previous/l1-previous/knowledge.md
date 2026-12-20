---
sourceRefs: [SRC-pg18-ranks, SRC-pg18-window, SRC-pg18-cond, SRC-pg18-cast, SRC-pg18-aggs]
---

## 知識問題

### Q1. 月報の最初の月に、同じ報告内で比較できる前月はありますか。
<!-- kind: single; skills: sql-analysis-previous; topic: t1-start -->

- A. 翌月を前月にする
- B. ないので差はNULL
- C. 必ず0円との差を取る

<details>
<summary>解答</summary>

**B** — 先頭には参照する前の行がありません。

</details>

### Q2. 5月400円、7月500円の2行だけにLAGを使うと7月が参照するのはいつですか。
<!-- kind: single; skills: sql-analysis-previous; topic: t1-start -->

- A. 6月
- B. 5月
- C. 4月

<details>
<summary>解答</summary>

**B** — 直前の行を読むので欠けた月を先に補います。

</details>

### Q3. 6月0円、7月500円のとき7月の前月差はいくらですか。
<!-- kind: single; skills: sql-analysis-previous; topic: t1-start -->

- A. NULL
- B. 0円
- C. 500円

<details>
<summary>解答</summary>

**C** — 比較できる0円の月が存在します。

</details>

### Q4. 4月100円、5月0円、6月200円なら6月までの累計はどれですか。
<!-- kind: single; skills: sql-analysis-previous; topic: t2-apply -->

- A. 300円
- B. 100円
- C. 200円

<details>
<summary>解答</summary>

**A** — 先頭から現在の月を含めて足します。

</details>

### Q5. 期間累計の最後の値と照合すべきものはどれですか。
<!-- kind: single; skills: sql-analysis-previous; topic: t2-apply -->

- A. 最後の月の売上だけ
- B. 前月差の平均
- C. 同じ期間の合計

<details>
<summary>解答</summary>

**C** — すべての月が1回ずつ累計に入ります。

</details>
