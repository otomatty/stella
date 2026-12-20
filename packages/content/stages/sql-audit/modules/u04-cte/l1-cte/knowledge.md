---
sourceRefs: [SRC-pg18-cte, SRC-pg18-group, SRC-pg18-from, SRC-pg18-aggs]
---

## 知識問題

### Q1. WITHで作った名前を利用できる範囲はどこですか。
<!-- kind: single; skills: sql-audit-cte; topic: t1-start -->

- A. その後のすべての接続
- B. そのSQL文の中
- C. データベースを消すまで

<details>
<summary>解答</summary>

**B** — その文の中で途中結果を参照します。

</details>

### Q2. 途中結果が正しいか確認するにはどうしますか。
<!-- kind: single; skills: sql-audit-cte; topic: t1-start -->

- A. すべての行を消す
- B. 名前だけ変える
- C. 最後に途中結果の番号と値を返す

<details>
<summary>解答</summary>

**C** — 最後の問い合わせを替えて中身を確認できます。

</details>

### Q3. 200円と300円の2明細に申請ごと50円を加えるといくらですか。
<!-- kind: single; skills: sql-audit-cte; topic: t2-apply -->

- A. 550円
- B. 500円
- C. 600円

<details>
<summary>解答</summary>

**A** — 明細の合計に1回だけ加えます。

</details>

### Q4. 申請単位で1行にするためにまとめる列はどれですか。
<!-- kind: single; skills: sql-audit-cte; topic: t2-apply -->

- A. 明細番号
- B. 手数料だけ
- C. 申請番号

<details>
<summary>解答</summary>

**C** — 同じ申請の内訳を集めます。

</details>

### Q5. 明細なしの申請も残す場合、左側に向く表はどれですか。
<!-- kind: single; skills: sql-audit-cte; topic: t2-apply -->

- A. 申請表
- B. 明細だけの集計表
- C. 明細番号一覧

<details>
<summary>解答</summary>

**A** — 残す申請の全行を持っている表を起点にします。

</details>
