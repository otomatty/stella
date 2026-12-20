---
sourceRefs: [SRC-pg18-aggs, SRC-pg18-group, SRC-pg18-dates, SRC-pg18-from]
---

## 知識問題

### Q1. 2人が合計3回買いました。1回1行の表で件数を確かめる対象はどれですか。
<!-- kind: single; skills: sql-aggregate-report; topic: t1-start -->

- A. 対象の3行
- B. 異なる金額
- C. 異なる顧客番号

<details>
<summary>解答</summary>

**A** — 注文に対応する行をすべて数えます。

</details>

### Q2. 同額の別注文が2件あるとき、代金にどう加えますか。
<!-- kind: single; skills: sql-aggregate-report; topic: t1-start -->

- A. 一方だけを足す
- B. 平均して足す
- C. 両方を足す

<details>
<summary>解答</summary>

**C** — 同じ値でも支払いは別々です。

</details>

### Q3. 4月の利用報告で4月申込、5月利用の記録をどうしますか。
<!-- kind: single; skills: sql-aggregate-report; topic: t2-apply -->

- A. 除く
- B. 含める
- C. 金額だけ含める

<details>
<summary>解答</summary>

**A** — 基準は利用日です。

</details>

### Q4. 2本の報告で総額が一致しました。対象の違いをさらに見つけるには何を見ますか。
<!-- kind: single; skills: sql-aggregate-report; topic: t2-apply -->

- A. 合計欄の位置
- B. 元の注文番号の一覧
- C. 報告の列幅

<details>
<summary>解答</summary>

**B** — 同じ金額でも別の注文があるためです。

</details>

### Q5. 結果が2件、3人です。1注文は1人だけに属します。最初に疑うべきことはどれですか。
<!-- kind: single; skills: sql-aggregate-report; topic: t1-start -->

- A. 同じ人が複数回買った
- B. 件数と人数で対象が違う
- C. 全員が同額を買った

<details>
<summary>解答</summary>

**B** — 同じ対象なら購入者数が注文件数を超えることはありません。

</details>
