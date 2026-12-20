---
sourceRefs: [SRC-pg18-limit, SRC-pg18-order, SRC-pg18-dates]
---

## 知識問題

### Q1. 全件を納品するSQLに試作のLIMIT 3が残っています。誤りを発見できる例はどれですか。
<!-- kind: single; skills: sql-lists-delivery; topic: t1-start -->

- A. 対象が2件
- B. 対象が0件
- C. 対象が4件

<details>
<summary>解答</summary>

**C** — 4件目が欠けて初めて差が出ます。

</details>

### Q2. 金額順の一覧で件数が合っています。日付条件の誤りを探すには何を確認しますか。
<!-- kind: single; skills: sql-lists-delivery; topic: t2-apply -->

- A. 月初と翌月初の番号
- B. 最初の金額だけ
- C. 列名の長さだけ

<details>
<summary>解答</summary>

**A** — 境界で入るべき行と外れるべき行を照合します。

</details>

### Q3. 103が4,500円、101と102が3,000円です。金額の高い順、同額なら番号順の並びはどれですか。
<!-- kind: single; skills: sql-lists-delivery; topic: t2-apply -->

- A. 103、102、101
- B. 103、101、102
- C. 101、102、103

<details>
<summary>解答</summary>

**B** — 先に金額を比べ、同額の2件だけ番号順にします。

</details>

### Q4. 全件の依頼で二つの注文の金額が同じです。何を残しますか。
<!-- kind: single; skills: sql-lists-delivery; topic: t1-start -->

- A. 金額1件だけ
- B. 両方の注文番号
- C. 番号の大きな1件だけ

<details>
<summary>解答</summary>

**B** — 金額が同じでも取引が別なので2件とも必要です。

</details>

### Q5. 出力は注文番号と代金だけです。期間の判定に使う支払日はどう扱いますか。
<!-- kind: single; skills: sql-lists-delivery; topic: t2-apply -->

- A. 注文日の列で代用する
- B. 必ず3列目に出す
- C. 条件にだけ使う

<details>
<summary>解答</summary>

**C** — 条件で使っても出力の列一覧から外せます。

</details>
