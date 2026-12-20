---
sourceRefs: [SRC-pg18-from, SRC-pg18-columns, SRC-pg18-comparison, SRC-pg18-logical]
---

## 知識問題

### Q1. 会計担当が、支払済み注文の番号と商品代金だけを依頼しました。判定だけに使う項目は何ですか。
<!-- kind: single; skills: sql-filter-target; topic: t1-start -->

- A. 状態
- B. 注文番号
- C. 商品代金

<details>
<summary>解答</summary>

**A** — 支払済みかどうかは状態で判定し、結果は2列です。

</details>

### Q2. 3,000円以上の支払済みが必要です。支払済み2,999円、支払済み3,000円、取消5,000円では何行返りますか。
<!-- kind: single; skills: sql-filter-target; topic: t2-apply -->

- A. 3行
- B. 1行
- C. 2行

<details>
<summary>解答</summary>

**B** — 金額と状態が両方合うのは中央だけです。

</details>

### Q3. 同じ人が3,000円の注文を2件出しました。1注文1行の一覧なら何行ですか。
<!-- kind: single; skills: sql-filter-target; topic: t2-apply -->

- A. 1行
- B. 2行
- C. 0行

<details>
<summary>解答</summary>

**B** — 顧客と金額が同じでも注文番号は異なります。

</details>

### Q4. 注文時の商品代金を調べるには、どの記録から始めますか。
<!-- kind: single; skills: sql-filter-target; topic: t1-start -->

- A. 納品の表
- B. 返品の表
- C. 受注の表

<details>
<summary>解答</summary>

**C** — 納品を分けた場合でも受注の表は1注文1行です。

</details>

### Q5. 結果の件数だけは予定どおりです。対象の入れ替わりに気づくには何を確かめますか。
<!-- kind: single; skills: sql-filter-target; topic: t2-apply -->

- A. 残った注文番号の組
- B. 実行にかかった時間
- C. 見出しの文字数

<details>
<summary>解答</summary>

**A** — 1件が漏れて別の1件が混ざると、件数だけでは違いに気づけません。

</details>
