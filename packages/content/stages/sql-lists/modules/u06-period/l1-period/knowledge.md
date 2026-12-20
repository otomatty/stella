---
sourceRefs: [SRC-pg18-dates, SRC-pg18-comparison, SRC-pg18-time]
---

## 知識問題

### Q1. 4月分の期間の終端に使う条件はどれですか。
<!-- kind: single; skills: sql-lists-period; topic: t1-start -->

- A. 5月1日の0時以下
- B. 5月1日より前
- C. 4月30日の0時以下

<details>
<summary>解答</summary>

**B** — 翌月初を除くと、4月末を含め5月初を含めません。

</details>

### Q2. 日本時間4月1日の午前0時を表すのはどれですか。
<!-- kind: single; skills: sql-lists-period; topic: t2-apply -->

- A. 4月1日00時の+00
- B. 4月1日00時の+09
- C. 4月1日09時の+09

<details>
<summary>解答</summary>

**B** — 日本時間の午前0時は時差を+09とした00時です。

</details>

### Q3. 3月注文、4月支払い、5月発送の注文は支払月の集計で何月に含めますか。
<!-- kind: single; skills: sql-lists-period; topic: t1-start -->

- A. 5月
- B. 3月
- C. 4月

<details>
<summary>解答</summary>

**C** — 依頼の基準が支払日なので4月です。

</details>

### Q4. 4月30日23時59分59.8秒は5月1日0時より前です。4月分に含めますか。
<!-- kind: single; skills: sql-lists-period; topic: t2-apply -->

- A. 含める
- B. 翌月にも入れる
- C. 除外する

<details>
<summary>解答</summary>

**A** — 翌月初未満なので秒の端数があっても4月です。

</details>

### Q5. 日本時間5月1日00時00分ちょうどの支払いは何月に数えますか。
<!-- kind: single; skills: sql-lists-period; topic: t2-apply -->

- A. 4月だけ
- B. 両月
- C. 5月だけ

<details>
<summary>解答</summary>

**C** — 4月末では上限を除き、5月は開始を含めます。

</details>
