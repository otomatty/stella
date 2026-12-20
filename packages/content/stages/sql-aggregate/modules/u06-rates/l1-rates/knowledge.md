---
sourceRefs: [SRC-pg18-cond, SRC-pg18-aggs, SRC-pg18-numeric]
---

## 知識問題

### Q1. 3件中2件に対し1、残りに0を返す式をCOUNTで数えるといくつですか。
<!-- kind: single; skills: sql-aggregate-rates; topic: t1-start -->

- A. 3
- B. 2
- C. 1

<details>
<summary>解答</summary>

**A** — 0も値として数えます。

</details>

### Q2. 全件と完了分の割合を出す前に完了だけを残すと何が起きますか。
<!-- kind: single; skills: sql-aggregate-rates; topic: t1-start -->

- A. 何も変わらない
- B. 未完了が分母から消える
- C. 未完了が分子に入る

<details>
<summary>解答</summary>

**B** — 元の全体の件数を保って数え分けます。

</details>

### Q3. 3件中2件の百分率を小数第1位まで求めた値はどれですか。
<!-- kind: single; skills: sql-aggregate-rates; topic: t2-apply -->

- A. 66.6
- B. 66.7
- C. 0.7

<details>
<summary>解答</summary>

**B** — 100倍してから小数第2位を四捨五入します。

</details>

### Q4. 0件中0件の割合を未定とする場合に使う分母はどれですか。
<!-- kind: single; skills: sql-aggregate-rates; topic: t2-apply -->

- A. COUNT(*) + 1
- B. COALESCE(COUNT(*), 1)
- C. NULLIF(COUNT(*), 0)

<details>
<summary>解答</summary>

**C** — ちょうど0のときだけ分母をNULLにします。

</details>

### Q5. 申請が5件で承認0件です。承認率はどうなりますか。
<!-- kind: single; skills: sql-aggregate-rates; topic: t2-apply -->

- A. 0%
- B. 100%
- C. NULL

<details>
<summary>解答</summary>

**A** — 分母は5件なので割合が決まります。

</details>
