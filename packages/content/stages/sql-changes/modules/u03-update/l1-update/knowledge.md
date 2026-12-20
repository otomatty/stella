---
sourceRefs: [SRC-pg18-update, SRC-pg18-trans, SRC-pg18-returning, SRC-pg18-isolation]
---

## 知識問題

### Q1. 変更する値を書く場所はどこですか。
<!-- kind: single; skills: sql-changes-update; topic: t1-start -->

- A. FROMだけ
- B. SET
- C. RETURNINGだけ

<details>
<summary>解答</summary>

**B** — 代入したい列と値をSETに書きます。

</details>

### Q2. UPDATEで行の条件を一切書かなかったときの対象はどれですか。
<!-- kind: single; skills: sql-changes-update; topic: t1-start -->

- A. 0行
- B. 先頭の1行
- C. すべての行

<details>
<summary>解答</summary>

**C** — 行を絞る条件がないためです。

</details>

### Q3. 貸出中だけを返却済みにし、同じ条件でもう一度実行したとき何行が返りますか。
<!-- kind: single; skills: sql-changes-update; topic: t2-apply -->

- A. 0行
- B. 2行
- C. 1行

<details>
<summary>解答</summary>

**A** — すでに貸出中という条件を満たしません。

</details>

### Q4. RETURNINGで返った状態が表すものはどれですか。通常の更新で新しい列値を指定しています。
<!-- kind: single; skills: sql-changes-update; topic: t2-apply -->

- A. 全行の以前の状態
- B. 別の人の状態
- C. 更新した行の新しい状態

<details>
<summary>解答</summary>

**C** — 実際に変更された行の値を取り出します。

</details>

### Q5. 事前確認と更新の間に別の担当者が確定しました。上書きを避ける条件はどれですか。
<!-- kind: single; skills: sql-changes-update; topic: t2-apply -->

- A. 番号と変更前の状態
- B. 番号だけ
- C. 金額の大きい順

<details>
<summary>解答</summary>

**A** — 元の状態が変わっていれば更新を見送れます。

</details>
