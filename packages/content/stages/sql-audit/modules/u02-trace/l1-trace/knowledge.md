---
sourceRefs: [SRC-pg18-from, SRC-pg18-group, SRC-pg18-order, SRC-pg18-aggs]
---

## 知識問題

### Q1. 集計結果の異常を調べる最初の一覧に必要な列はどれですか。
<!-- kind: single; skills: sql-audit-trace; topic: t1-start -->

- A. 対象の番号と金額
- B. 合計だけ
- C. 担当の名前だけ

<details>
<summary>解答</summary>

**A** — どの行が含まれたかを金額と合わせて確認します。

</details>

### Q2. 対象の基準額が700円で結合前から900円でした。どこから調べますか。
<!-- kind: single; skills: sql-audit-trace; topic: t1-start -->

- A. 表示する別名だけ
- B. 最初の表と対象条件
- C. 最後の並べ替えだけ

<details>
<summary>解答</summary>

**B** — すでに金額が変わった段階に戻ります。

</details>

### Q3. 300円の申請が2行、400円の申請が1行になりました。元の各1件との差額はいくらですか。
<!-- kind: single; skills: sql-audit-trace; topic: t2-apply -->

- A. 400円
- B. 300円
- C. 700円

<details>
<summary>解答</summary>

**B** — 余分な1行は300円です。

</details>

### Q4. 元の件数と結合後の行数が同じです。まだ起こりうる問題はどれですか。
<!-- kind: single; skills: sql-audit-trace; topic: t2-apply -->

- A. 金額が必ず同じ
- B. すべての番号が必ず同じ
- C. 1件が消え別の1件が2行になった

<details>
<summary>解答</summary>

**C** — 増えた分と減った分が相殺されることがあります。

</details>

### Q5. どの結合が原因かを確かめやすい方法はどれですか。
<!-- kind: single; skills: sql-audit-trace; topic: t2-apply -->

- A. 1表ずつ足して番号を比べる
- B. 最後に1行だけ見る
- C. すべての条件を同時に変える

<details>
<summary>解答</summary>

**A** — 差の生まれた場所を一つずつ切り分けられます。

</details>
