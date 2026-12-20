---
sourceRefs: [SRC-pg18-sets, SRC-pg18-selectcmd]
---

## 知識問題

### Q1. 午前に2行、午後に3行あり1行が同じ値です。UNION ALLの結果は何行ですか。
<!-- kind: single; skills: sql-audit-compare; topic: t1-start -->

- A. 5行
- B. 4行
- C. 1行

<details>
<summary>解答</summary>

**A** — すべての行をそのままつなぎます。

</details>

### Q2. 二つの一覧を縦に合わせるとき、対応する列はどう決まりますか。
<!-- kind: single; skills: sql-audit-compare; topic: t1-start -->

- A. 金額の大小
- B. 左からの位置
- C. 列名が同じかだけ

<details>
<summary>解答</summary>

**B** — 意味と型を同じ位置にそろえます。

</details>

### Q3. 予定が4、4、9で実績が4、7です。予定から実績をEXCEPTで引くと何が残りますか。
<!-- kind: single; skills: sql-audit-compare; topic: t2-apply -->

- A. 4と9
- B. 9だけ
- C. 7だけ

<details>
<summary>解答</summary>

**B** — 重複を消してから左にしかない値を残します。

</details>

### Q4. 予定が4、4、9で実績が4、7です。予定から実績をEXCEPT ALLで引くと何が残りますか。
<!-- kind: single; skills: sql-audit-compare; topic: t2-apply -->

- A. 7だけ
- B. 9だけ
- C. 4と9

<details>
<summary>解答</summary>

**C** — 実績の4が1件なので予定の4が1件余ります。

</details>

### Q5. 余計に入った実績を見つけるにはどちらを左側にしますか。
<!-- kind: single; skills: sql-audit-compare; topic: t2-apply -->

- A. 実績
- B. 常に小さい表
- C. 予定

<details>
<summary>解答</summary>

**A** — 左にあって右にない行を探すためです。

</details>
