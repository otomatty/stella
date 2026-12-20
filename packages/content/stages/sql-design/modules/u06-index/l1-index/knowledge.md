---
sourceRefs: [SRC-pg18-index, SRC-pg18-createindex, SRC-pg18-multicol, SRC-pg18-plan, SRC-pg18-order]
---

## 知識問題

### Q1. 顧客番号を一つ決めて日付順によく探します。索引の先頭に向く列はどれですか。
<!-- kind: single; skills: sql-design-index; topic: t1-start -->

- A. 内部メモ
- B. 顧客番号
- C. 商品説明の長さ

<details>
<summary>解答</summary>

**B** — まず顧客を絞る検索に合わせます。

</details>

### Q2. 索引を増やすと増える負担はどれですか。
<!-- kind: single; skills: sql-design-index; topic: t1-start -->

- A. 検索結果の金額
- B. 保存場所と更新時の手間
- C. 必ず行数が2倍になる

<details>
<summary>解答</summary>

**B** — 索引のデータも保持して更新します。

</details>

### Q3. Seq Scanと書かれていました。どの方法ですか。
<!-- kind: single; skills: sql-design-index; topic: t2-apply -->

- A. 必ず表を変更する
- B. 必ず索引だけを見る
- C. 表を順に調べる

<details>
<summary>解答</summary>

**C** — 表を順に読む計画を示します。

</details>

### Q4. 少ない行の表で索引が選ばれなかったとき、考えられる理由はどれですか。
<!-- kind: single; skills: sql-design-index; topic: t2-apply -->

- A. 全体を読む方が安いと見積もられた
- B. 索引を作ると必ず全行削除される
- C. 検索結果が必ず壊れた

<details>
<summary>解答</summary>

**A** — 表の規模や対象の割合で計画は変わります。

</details>

### Q5. 計画のcostをどう読みますか。
<!-- kind: single; skills: sql-design-index; topic: t2-apply -->

- A. 実行した秒数そのもの
- B. 返った金額
- C. 処理の見積もり

<details>
<summary>解答</summary>

**C** — 複数の計画を比較するための値です。

</details>
