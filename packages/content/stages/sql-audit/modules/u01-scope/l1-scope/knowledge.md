---
sourceRefs: [SRC-pg18-dates, SRC-pg18-time, SRC-pg18-from, SRC-pg18-columns, SRC-pg18-aggs, SRC-pg18-group]
---

## 知識問題

### Q1. 3月に申し込み、4月に入金、5月に利用しました。4月入金分の対象ですか。
<!-- kind: single; skills: sql-audit-scope; topic: t1-start -->

- A. 対象外
- B. 対象
- C. 金額次第

<details>
<summary>解答</summary>

**B** — 合意した基準の入金が4月です。

</details>

### Q2. 4月の売上とだけ書かれた依頼でまず確認することはどれですか。
<!-- kind: single; skills: sql-audit-scope; topic: t1-start -->

- A. 結果を何秒で出すかだけ
- B. 表の文字の色
- C. どの日付を基準にするか

<details>
<summary>解答</summary>

**C** — 日付の選択で同じ取引の扱いが変わります。

</details>

### Q3. 900円の商品に送料100円です。送料を除く報告額はいくらですか。
<!-- kind: single; skills: sql-audit-scope; topic: t2-apply -->

- A. 900円
- B. 800円
- C. 1,000円

<details>
<summary>解答</summary>

**A** — 商品代金そのものを出します。

</details>

### Q4. 顧客ごとに1行の報告に不要なものはどれですか。
<!-- kind: single; skills: sql-audit-scope; topic: t2-apply -->

- A. 顧客を区別する番号
- B. 依頼された合計額
- C. 担当者の私的なメモ

<details>
<summary>解答</summary>

**C** — 受け渡し先が必要とする列だけを選びます。

</details>

### Q5. キャンセル後の注文を含めるか不明です。どのように扱いますか。
<!-- kind: single; skills: sql-audit-scope; topic: t2-apply -->

- A. 除外する状態と判定時点を確認する
- B. すべて含めて確定する
- C. 自動で半額にする

<details>
<summary>解答</summary>

**A** — 支払った履歴があることと現在の状態は別です。

</details>
