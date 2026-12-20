---
sourceRefs: [SRC-pg18-from, SRC-pg18-logical, SRC-pg18-comparison]
---

## 知識問題

### Q1. 全顧客と支払済みの注文を載せます。注文の状態をどこで判定しますか。
<!-- kind: single; skills: sql-join-placement; topic: t1-start -->

- A. ORDER BYだけ
- B. 結合後のWHEREだけ
- C. LEFT JOINのON

<details>
<summary>解答</summary>

**C** — 支払いがなくても顧客を残すためです。

</details>

### Q2. 取消の注文だけがある人に対し、支払済みだけを対応させると右側の番号はどうなりますか。
<!-- kind: single; skills: sql-join-placement; topic: t1-start -->

- A. NULLになる
- B. 顧客が必ず消える
- C. 取消の番号になる

<details>
<summary>解答</summary>

**A** — 対応条件に合わないので、左側だけが残ります。

</details>

### Q3. 在籍者だけを対象にするとき、左側の在籍条件をONだけに書くと何が起こりますか。
<!-- kind: single; skills: sql-join-placement; topic: t2-apply -->

- A. 退会者だけ残る
- B. 在籍者が消える
- C. 退会者も残る

<details>
<summary>解答</summary>

**C** — 左側の行は条件に合わなくても残ります。

</details>

### Q4. 結合後に右の状態が入場の行か、右の番号がNULLの行だけを残しました。予約だけの会員が消える理由はどれですか。
<!-- kind: single; skills: sql-join-placement; topic: t1-start -->

- A. 結合した予約には番号がある
- B. 予約の番号がNULLだから
- C. 会員番号が重複しているから

<details>
<summary>解答</summary>

**A** — 予約が一度結び付くと空の行は別に作られません。

</details>

### Q5. 全会員から在籍者に絞り、さらに来場がなくても残します。どの列を結合後に調べますか。
<!-- kind: single; skills: sql-join-placement; topic: t2-apply -->

- A. 来場の受付番号
- B. 会員の在籍区分
- C. 来場の入場時刻

<details>
<summary>解答</summary>

**B** — 在籍の情報は来場がなくても会員表にあります。

</details>
