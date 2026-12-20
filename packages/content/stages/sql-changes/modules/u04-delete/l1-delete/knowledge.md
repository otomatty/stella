---
sourceRefs: [SRC-pg18-update, SRC-pg18-returning, SRC-pg18-from, SRC-pg18-delete, SRC-pg18-constraints, SRC-pg18-trans]
---

## 知識問題

### Q1. 取消後も元の予約番号で問い合わせを受けます。どの操作が合いますか。
<!-- kind: single; skills: sql-changes-delete; topic: t1-start -->

- A. 元の行を残して状態を変える
- B. 予約表を空にする
- C. 別の人の番号に変える

<details>
<summary>解答</summary>

**A** — 番号と取消状態を保って調べられます。

</details>

### Q2. 取消済みの行が残る表で利用中の席を集計します。どの予約を数えますか。
<!-- kind: single; skills: sql-changes-delete; topic: t1-start -->

- A. 取消だけ
- B. 有効な予約
- C. すべての予約

<details>
<summary>解答</summary>

**B** — 履歴には現在使わない席もあります。

</details>

### Q3. 仮登録31の削除で行の条件に使うものはどれですか。
<!-- kind: single; skills: sql-changes-delete; topic: t2-apply -->

- A. 仮状態だけ
- B. 承認済みの番号と仮状態
- C. 同じ日の全記録

<details>
<summary>解答</summary>

**B** — 指定された行がまだ廃棄可能かを確かめます。

</details>

### Q4. ほかの表から参照されている行を消す前に何を調べますか。
<!-- kind: single; skills: sql-changes-delete; topic: t2-apply -->

- A. 最後の検索時刻だけ
- B. 列の表示色
- C. 参照と削除時の動作

<details>
<summary>解答</summary>

**C** — 拒否や連動削除などの影響がありえます。

</details>

### Q5. 削除の試行後に同じまとまりでROLLBACKしました。元の行はどうなりますか。
<!-- kind: single; skills: sql-changes-delete; topic: t2-apply -->

- A. 残る
- B. 同じ行が二つになる
- C. 確定して消える

<details>
<summary>解答</summary>

**A** — 未確定の削除が取り消されます。

</details>
