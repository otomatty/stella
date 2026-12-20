---
sourceRefs: [SRC-pg18-constraints, SRC-pg18-table, SRC-pg18-from]
---

## 知識問題

### Q1. 顧客名が同じ2人の注文を見分けるには、まず何を確かめますか。
<!-- kind: single; skills: sql-join-keys; topic: t1-start -->

- A. 注文の金額
- B. 名前の長さ
- C. 顧客を指す番号

<details>
<summary>解答</summary>

**C** — 人を識別する番号で対応をたどります。

</details>

### Q2. 表の主キーにできる列の性質はどれですか。
<!-- kind: single; skills: sql-join-keys; topic: t1-start -->

- A. すべての行で値があり重ならない
- B. 空の値が多い
- C. 同じ値を何度も使える

<details>
<summary>解答</summary>

**A** — 主キーは各行を一意に指す必要があります。

</details>

### Q3. 会員1人が3回来場したとき、来場1回が1行なら来場表でその会員番号は何回現れますか。
<!-- kind: single; skills: sql-join-keys; topic: t2-apply -->

- A. 1回
- B. 0回
- C. 3回

<details>
<summary>解答</summary>

**C** — 1人から3件の記録をたどれます。

</details>

### Q4. FROM visits AS vと書いたとき、v.visit_idはどの列ですか。
<!-- kind: single; skills: sql-join-keys; topic: t2-apply -->

- A. 来場表の来場番号
- B. 会員表の会員番号
- C. 結果の行番号

<details>
<summary>解答</summary>

**A** — 表の別名の後に列名を書きます。

</details>

### Q5. 出荷番号が顧客番号と偶然一致しました。関係を確認する材料はどれですか。
<!-- kind: single; skills: sql-join-keys; topic: t1-start -->

- A. 行の位置
- B. 各列の意味と参照先
- C. 番号の桁数だけ

<details>
<summary>解答</summary>

**B** — 意味の違う番号が同じ値になることはあります。

</details>
