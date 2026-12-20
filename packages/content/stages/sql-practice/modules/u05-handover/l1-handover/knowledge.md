---
sourceRefs: [SRC-pg18-from, SRC-pg18-group, SRC-pg18-aggs, SRC-pg18-window, SRC-pg18-ranks, SRC-pg18-dates]
---

## 知識問題

### Q1. 集合研修だけに変えるときに絞る対象はどれですか。
<!-- kind: single; skills: sql-practice-handover; topic: t1-start -->

- A. 出席者だけを減らす
- B. 定員も予約も同じ開催回にそろえる
- C. 定員だけを減らす

<details>
<summary>解答</summary>

**B** — 分ける単位を合わせないと空席もずれます。

</details>

### Q2. 会場Aの出席が全形式の2件から集合だけの1件になりました。開催回12だけがオンラインです。理由はどれですか。
<!-- kind: single; skills: sql-practice-handover; topic: t1-start -->

- A. 会場Aを丸ごと外した
- B. 同じ人をすべて削除した
- C. 12の出席分が対象から外れた

<details>
<summary>解答</summary>

**C** — 除いた開催回とその出席の対応を説明できます。

</details>

### Q3. 今週受け付けて翌週に解決した記録を、受付週の最新状態として数えます。対象を決める日付はどれですか。
<!-- kind: single; skills: sql-practice-handover; topic: t2-apply -->

- A. 受付日
- B. 報告書の印刷日
- C. 最後の変更日

<details>
<summary>解答</summary>

**A** — 最新状態と集計の対象期間は別の基準です。

</details>

### Q4. 解決の後に再開した問い合わせの最新状態はどれですか。
<!-- kind: single; skills: sql-practice-handover; topic: t2-apply -->

- A. 解決
- B. 両方
- C. 再開

<details>
<summary>解答</summary>

**C** — 解決に絞る前に、最後の状態を確かめます。

</details>

### Q5. 全窓口を載せる週報で受付がない窓口をどうしますか。
<!-- kind: single; skills: sql-practice-handover; topic: t2-apply -->

- A. 0件として残す
- B. 窓口ごと削る
- C. 1件と数える

<details>
<summary>解答</summary>

**A** — 対応する受付がないことも報告の一部です。

</details>
