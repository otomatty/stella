---
sourceRefs: [SRC-pg18-logical, SRC-pg18-syntax]
---

## 知識問題

### Q1. 赤い品か在庫1の品を返します。赤くて在庫1の品1行は何行として返りますか。
<!-- kind: single; skills: sql-filter-choices; topic: t1-start -->

- A. 1行
- B. 2行
- C. 0行

<details>
<summary>解答</summary>

**A** — 判定は1行に対して一度です。

</details>

### Q2. A OR B AND C で先にまとまるのはどこですか。
<!-- kind: single; skills: sql-filter-choices; topic: t2-apply -->

- A. A AND C
- B. B AND C
- C. A OR B

<details>
<summary>解答</summary>

**B** — ANDはORより先にまとまります。

</details>

### Q3. 東店と西店の両方に営業中の条件をかける形はどれですか。
<!-- kind: single; skills: sql-filter-choices; topic: t2-apply -->

- A. 東 OR (西 AND 営業中)
- B. (東 OR 西) AND 営業中
- C. 東 AND 西 AND 営業中

<details>
<summary>解答</summary>

**B** — 地域を括弧で一つにしてから共通条件をかけます。

</details>

### Q4. 状態が確定です。NOT (下書き OR 取消) の判定はどうなりますか。
<!-- kind: single; skills: sql-filter-choices; topic: t3-check -->

- A. 2行になる
- B. 除かれる
- C. 残る

<details>
<summary>解答</summary>

**C** — 括弧の中は成り立たず、反転すると成り立ちます。

</details>

### Q5. 文具 OR 書籍 AND 在庫ありの誤りに気づける品はどれですか。
<!-- kind: single; skills: sql-filter-choices; topic: t2-apply -->

- A. 在庫のない文具
- B. 在庫のある文具
- C. 在庫のない書籍

<details>
<summary>解答</summary>

**A** — 在庫条件が書籍にしかかからず、品切れの文具が残ります。

</details>
