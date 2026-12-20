---
sourceRefs: [SRC-pg18-cond, SRC-pg18-logical, SRC-pg18-comparison]
---

## 知識問題

### Q1. 先に100以上、次に200以上を調べるCASEに250を渡します。どの枝が選ばれますか。
<!-- kind: single; skills: sql-lists-display; topic: t1-start -->

- A. 両方の枝
- B. 200以上の枝
- C. 100以上の枝

<details>
<summary>解答</summary>

**C** — 最初に成立した条件で値が決まります。

</details>

### Q2. COALESCE(NULL, 0, 5) の結果はどれですか。
<!-- kind: single; skills: sql-lists-display; topic: t2-apply -->

- A. 0
- B. NULL
- C. 5

<details>
<summary>解答</summary>

**A** — 0は有効な値なのでそこで止まります。

</details>

### Q3. 在庫がNULLなら未確認、0なら品切れです。未確認を判定する条件はどれですか。
<!-- kind: single; skills: sql-lists-display; topic: t1-start -->

- A. qty = 0
- B. qty = NULL
- C. qty IS NULL

<details>
<summary>解答</summary>

**C** — NULLの判定にはIS NULLを使います。

</details>

### Q4. 空文字を COALESCE(note, 'なし') に渡すとどうなりますか。
<!-- kind: single; skills: sql-lists-display; topic: t2-apply -->

- A. 空文字のまま
- B. なしと表示
- C. 処理が止まる

<details>
<summary>解答</summary>

**A** — 空文字はNULLとは異なります。

</details>

### Q5. CASEでどの条件にも合わない場合の値を書く場所はどこですか。
<!-- kind: single; skills: sql-lists-display; topic: t1-start -->

- A. FROM
- B. ELSE
- C. WHEN

<details>
<summary>解答</summary>

**B** — ELSEに最後の候補を書きます。

</details>
