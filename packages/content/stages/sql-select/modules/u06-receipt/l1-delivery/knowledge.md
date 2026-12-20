---
sourceRefs: [SRC-pg18-table, SRC-pg18-from, SRC-pg18-columns, SRC-pg18-types, SRC-pg18-query]
---

## 知識問題

### Q1. 「予約1件につき受付番号を一つ」という依頼では、どの表を選びますか。
<!-- kind: single; skills: sql-delivery; topic: t1-brief -->

- A. 1行が予約1件の表
- B. 1行が顧客1人の表
- C. 1行が商品1点の表

<details>
<summary>解答</summary>

**A** — 同じ顧客が複数回予約していても、予約の表なら各回の番号が残ります。

</details>

### Q2. 「日付を添えてください」とだけ頼まれました。予約日と受取日が別々にあるとき、何を確認しますか。
<!-- kind: single; skills: sql-delivery; topic: t1-brief -->

- A. 日付の列の文字数
- B. 同じ金額の有無
- C. どちらの日が必要か

<details>
<summary>解答</summary>

**C** — 同じ型の列でも使い道は異なります。どの日付を使うか依頼者に確認します。

</details>

### Q3. 棚コード、受取日の順で渡します。読み取る列の並びはどれですか。
<!-- kind: single; skills: sql-columns; topic: t2-deliver -->

`shelf_code` は棚コード、`pickup_date` は受取日、`memo` は社内のメモです。

- A. `pickup_date, shelf_code`
- B. `shelf_code, pickup_date`
- C. `shelf_code, memo, pickup_date`

<details>
<summary>解答</summary>

**B** — `shelf_code` が先、`pickup_date` が後です。依頼されていない `memo` は含めません。

</details>

### Q4. 注文が1件もない表から、注文番号と金額を全件取り出します。結果はどうなりますか。
<!-- kind: single; skills: sql-verify; topic: t3-check -->

- A. 2列で0行
- B. 0列で0行
- C. 2列で空の1行

<details>
<summary>解答</summary>

**A** — 記録がないので0行です。指定した列の名前は残ります。

</details>

### Q5. 同じ品名と金額の注文が2件あります。全件の品名と金額を渡すとき、同じ組が2行あれば必ず誤りです。
<!-- kind: boolean; skills: sql-verify; topic: t3-check -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 注文番号が違う別の注文でも、品名と金額が同じことがあります。元の表の件数と照らします。

</details>
