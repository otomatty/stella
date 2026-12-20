---
sourceRefs: [SRC-pg18-query, SRC-pg18-trans, SRC-pg18-logical, SRC-pg18-aggs, SRC-pg18-isolation]
---

## 知識問題

### Q1. 1件の訂正依頼が届きました。最初に確認するものはどれですか。
<!-- kind: single; skills: sql-changes-precheck; topic: t1-start -->

- A. 接続先と承認済みの対象番号
- B. 全件を変更する速さ
- C. 表の行数だけ

<details>
<summary>解答</summary>

**A** — 別の環境や別の人の記録を変更しないよう確認します。

</details>

### Q2. 同じ人に貸出中の本が2冊あります。指定の1冊を返却するときに使う番号はどれですか。
<!-- kind: single; skills: sql-changes-precheck; topic: t1-start -->

- A. 著者番号だけ
- B. 承認された貸出番号
- C. 会員番号だけ

<details>
<summary>解答</summary>

**B** — 1回の貸出を特定します。

</details>

### Q3. 1件の依頼で候補が2件ありました。次の行動はどれですか。
<!-- kind: single; skills: sql-changes-precheck; topic: t2-apply -->

- A. 先頭だけ変更する
- B. 保留して対象を照合する
- C. 2件とも変更する

<details>
<summary>解答</summary>

**B** — どちらを変更すべきか確かめる必要があります。

</details>

### Q4. 対象が0件のとき、まずどう調べますか。
<!-- kind: single; skills: sql-changes-precheck; topic: t2-apply -->

- A. 新しい番号を発行する
- B. 条件を外して全件変更する
- C. 番号で現在の状態を読み直す

<details>
<summary>解答</summary>

**C** — すでに変更済みか、番号が違うかを調べます。

</details>

### Q5. 事前に1件と確認しても変更時に元の状態を再確認する理由はどれですか。
<!-- kind: single; skills: sql-changes-precheck; topic: t2-apply -->

- A. 別の担当者が先に変更する場合がある
- B. 金額が必ず増える
- C. 番号が自動的に消える

<details>
<summary>解答</summary>

**A** — 検索後も状態が変わる可能性があります。

</details>
