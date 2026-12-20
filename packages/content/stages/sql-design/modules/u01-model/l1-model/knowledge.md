---
sourceRefs: [SRC-pg18-table, SRC-pg18-constraints, SRC-pg18-from]
---

## 知識問題

### Q1. 会員1人が貸出0件でもよいことをこの図で示す記号はどれですか。
<!-- kind: single; skills: sql-design-model; topic: t1-start -->

- A. 貸出側の1だけ
- B. 貸出側の1..*
- C. 貸出側の0..*

<details>
<summary>解答</summary>

**C** — 0件から複数件まで許します。

</details>

### Q2. 注文と商品を結ぶ明細が持つ参照はどれですか。
<!-- kind: single; skills: sql-design-model; topic: t1-start -->

- A. 注文番号と商品番号
- B. 顧客名だけ
- C. 現在価格だけ

<details>
<summary>解答</summary>

**A** — どの注文にどの商品が入ったかをたどります。

</details>

### Q3. 商品名の誤記を一度の訂正で直したいとき、現在の商品名はどこに持ちますか。
<!-- kind: single; skills: sql-design-model; topic: t2-apply -->

- A. 顧客表
- B. 商品表
- C. 注文の全行

<details>
<summary>解答</summary>

**B** — 商品番号で決まる事実だからです。

</details>

### Q4. 値上げ後も過去の販売金額を出すために明細に残すものはどれですか。
<!-- kind: single; skills: sql-design-model; topic: t2-apply -->

- A. 翌月の予定価格
- B. 取引時の単価
- C. 現在価格だけ

<details>
<summary>解答</summary>

**B** — 取引のときの単価は商品番号だけでは決まりません。

</details>

### Q5. 明細から注文への外部キーだけで防げるものはどれですか。
<!-- kind: single; skills: sql-design-model; topic: t1-start -->

- A. 0円の商品すべて
- B. 明細0件の注文
- C. 存在しない注文番号を指す明細

<details>
<summary>解答</summary>

**C** — 参照する番号の存在は調べられますが、逆方向の最低件数は別の条件です。

</details>
