---
sourceRefs: [SRC-pg18-alter, SRC-pg18-ddl, SRC-pg18-constraints, SRC-pg18-update, SRC-pg18-trans]
---

## 知識問題

### Q1. 既定値を付けて新しい列を加えたとき、この例の既存行の区分はどれですか。
<!-- kind: single; skills: sql-design-migration; topic: t1-start -->

- A. 空文字
- B. すべて削除される
- C. 未分類

<details>
<summary>解答</summary>

**C** — 追加時の既定値が既存行にも適用されます。

</details>

### Q2. 列に既定値を設定した後、登録時にその列を省くと何が使われますか。
<!-- kind: single; skills: sql-design-migration; topic: t1-start -->

- A. 既定値
- B. 直前の行の値
- C. 毎回エラー

<details>
<summary>解答</summary>

**A** — 値の指定がないときに補います。

</details>

### Q3. 未入力のある既存列を必須にする前に行うことはどれですか。
<!-- kind: single; skills: sql-design-migration; topic: t2-apply -->

- A. 列名だけを変える
- B. 対象を調べて正しい値を補う
- C. 必ず全行を消す

<details>
<summary>解答</summary>

**B** — NULLが残っていると必須条件を付けられません。

</details>

### Q4. 移行の前後で元の記録を保てたか調べるには何を見ますか。
<!-- kind: single; skills: sql-design-migration; topic: t2-apply -->

- A. 新しい列の名前だけ
- B. 元の番号と値と件数
- C. 表の名前の長さ

<details>
<summary>解答</summary>

**B** — 同じ件数でも別の行に変わる可能性があります。

</details>

### Q5. もともとNULLの行がある列に後からSET DEFAULTだけを実行すると、その行はどうなりますか。
<!-- kind: single; skills: sql-design-migration; topic: t1-start -->

- A. 行が消える
- B. 自動で既定値に変わる
- C. NULLのまま

<details>
<summary>解答</summary>

**C** — 以後の登録と既存行の補完は別です。

</details>
