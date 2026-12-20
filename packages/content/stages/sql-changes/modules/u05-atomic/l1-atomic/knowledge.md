---
sourceRefs: [SRC-pg18-cte, SRC-pg18-returning, SRC-pg18-insert, SRC-pg18-trans, SRC-pg18-isolation, SRC-pg18-constraints, SRC-pg18-update]
---

## 知識問題

### Q1. 更新が0行のとき履歴も0行にするには何を登録元にしますか。
<!-- kind: single; skills: sql-changes-atomic; topic: t1-start -->

- A. 実際の変更行
- B. 貸出表の全行
- C. 固定の番号1件

<details>
<summary>解答</summary>

**A** — 変更に応じた件数がそのまま渡ります。

</details>

### Q2. WITH内の変更結果を外側に渡すには何が必要ですか。
<!-- kind: single; skills: sql-changes-atomic; topic: t1-start -->

- A. 行を並べるだけ
- B. 同じ番号を手で書き直す
- C. RETURNINGで必要な列を返す

<details>
<summary>解答</summary>

**C** — 変更が返した行が途中の表になります。

</details>

### Q3. 更新後、履歴の登録に失敗しました。同じまとまりの未確定の変更はどうしますか。
<!-- kind: single; skills: sql-changes-atomic; topic: t2-apply -->

- A. 全体を取り消して状態を確認する
- B. 更新だけを先に残す
- C. 履歴を無視する

<details>
<summary>解答</summary>

**A** — 片方だけでは事実を追えなくなります。

</details>

### Q4. 更新だけを先に確定すると、後の登録が失敗したときに何が困りますか。
<!-- kind: single; skills: sql-changes-atomic; topic: t2-apply -->

- A. 履歴が自動で補われる
- B. その取り消しでは更新まで戻せない
- C. 更新が必ず2回行われる

<details>
<summary>解答</summary>

**B** — 先に確定した部分は別に残ります。

</details>

### Q5. 担当者2人が同じ貸出を返却し、先の人が確定しました。もう1人が貸出中を条件にしたときの変更件数は何件ですか。
<!-- kind: single; skills: sql-changes-atomic; topic: t3-check -->

- A. 1件
- B. 0件
- C. 2件

<details>
<summary>解答</summary>

**B** — 先に状態が変わっているためです。

</details>
