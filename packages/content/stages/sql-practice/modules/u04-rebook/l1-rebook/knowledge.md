---
sourceRefs: [SRC-pg18-update, SRC-pg18-constraints, SRC-pg18-trans, SRC-pg18-returning, SRC-pg18-alter, SRC-pg18-aggs]
---

## 知識問題

### Q1. キャンセル後に同じ人が同じ開催回を予約しました。使う番号はどれですか。
<!-- kind: single; skills: sql-practice-rebook; topic: t1-start -->

- A. 元の予約番号
- B. 隣の人の予約番号
- C. 毎回新しい予約番号

<details>
<summary>解答</summary>

**A** — 受講者と開催回の組は1行に保ちます。

</details>

### Q2. 再予約の変更後、履歴の登録で失敗しました。期待される状態はどれですか。
<!-- kind: single; skills: sql-practice-rebook; topic: t1-start -->

- A. 有効で履歴なし
- B. 有効で履歴が2件
- C. キャンセルのままで空席も元どおり

<details>
<summary>解答</summary>

**C** — 変更と履歴を一緒に取り消します。

</details>

### Q3. 同じ再予約が続けて届きました。最初に成功した後の追加履歴は合計何件ですか。
<!-- kind: single; skills: sql-practice-rebook; topic: t1-start -->

- A. 1件
- B. 2件
- C. 0件

<details>
<summary>解答</summary>

**A** — キャンセルから戻った1回分です。

</details>

### Q4. 既存予約の区分が不明です。今回の仕様で補う値はどれですか。
<!-- kind: single; skills: sql-practice-rebook; topic: t2-apply -->

- A. 集合
- B. 未分類
- C. オンライン

<details>
<summary>解答</summary>

**B** — 根拠のない受付方法を入れません。

</details>

### Q5. 受付区分を足す前後で一致すべきものはどれですか。
<!-- kind: single; skills: sql-practice-rebook; topic: t2-apply -->

- A. 列の数
- B. 予約番号と状態と空席
- C. 列を省いたすべての値がNULL

<details>
<summary>解答</summary>

**B** — 変更対象は受付区分だけです。

</details>
