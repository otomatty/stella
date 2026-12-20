---
sourceRefs: [SRC-pg18-from, SRC-pg18-group, SRC-pg18-aggs]
---

## 知識問題

### Q1. 該当なしの顧客も含める報告で、まず結果の行数を何と比べますか。
<!-- kind: single; skills: sql-join-customers; topic: t1-start -->

- A. 商品数
- B. 対象注文の件数
- C. 登録顧客の人数

<details>
<summary>解答</summary>

**C** — 1人1行ずつ残ることを確認します。

</details>

### Q2. 顧客ごとの件数が2、1、0、0です。対象の注文一覧は何行のはずですか。
<!-- kind: single; skills: sql-join-customers; topic: t1-start -->

- A. 3行
- B. 2行
- C. 4行

<details>
<summary>解答</summary>

**A** — 1注文が1人にだけ対応するため合計は3行です。

</details>

### Q3. 2,000円の支払い3回で合計6,000円以上の特典はどうなりますか。
<!-- kind: single; skills: sql-join-customers; topic: t2-apply -->

- A. すべて対象外になる
- B. 最後の1件しか使えない
- C. 対象になる

<details>
<summary>解答</summary>

**C** — 合計を見るので3回を足します。

</details>

### Q4. 1回3,000円以上から合計6,000円以上に置き換えました。以前の1回の条件はどうしますか。
<!-- kind: single; skills: sql-join-customers; topic: t2-apply -->

- A. 外す
- B. 残す
- C. 6,000円に上げて残す

<details>
<summary>解答</summary>

**A** — 少額の支払いも新しい合計の対象です。

</details>

### Q5. 同名の2人を1人にまとめても総額が合う場合に誤りを見つける方法はどれですか。
<!-- kind: single; skills: sql-join-customers; topic: t1-start -->

- A. 名前順だけにする
- B. 番号と人数を照合する
- C. 金額だけを再度足す

<details>
<summary>解答</summary>

**B** — 合計金額が同じでも顧客の行が失われています。

</details>
