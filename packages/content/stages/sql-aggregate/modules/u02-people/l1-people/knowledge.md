---
sourceRefs: [SRC-pg18-query, SRC-pg18-columns, SRC-pg18-aggs, SRC-pg18-cast]
---

## 知識問題

### Q1. 同じ名前の2人が来店したとき、人数を確かめるために残す列はどれですか。
<!-- kind: single; skills: sql-aggregate-people; topic: t1-start -->

- A. 来店日
- B. 会員番号
- C. 名前だけ

<details>
<summary>解答</summary>

**B** — 同日や同名でも会員ごとに番号が違います。

</details>

### Q2. 会員番号1、1、2の来場を、来場番号と会員番号の組で重複を除くとどうなりますか。来場番号は毎回違います。
<!-- kind: single; skills: sql-aggregate-people; topic: t1-start -->

- A. 1行残る
- B. 2行残る
- C. 3行残る

<details>
<summary>解答</summary>

**C** — 組の片方が違うため、別々の行です。

</details>

### Q3. 購入者番号が4、9、4、NULLのとき、番号の分かる購入者は何人ですか。
<!-- kind: single; skills: sql-aggregate-people; topic: t2-apply -->

- A. 2人
- B. 4人
- C. 3人

<details>
<summary>解答</summary>

**A** — 4と9を一度ずつ数えます。

</details>

### Q4. 全員が同じ商品を買ったとき、COUNT(DISTINCT 商品番号)で分かるものは何ですか。
<!-- kind: single; skills: sql-aggregate-people; topic: t2-apply -->

- A. 購入者数
- B. 販売した点数
- C. 売れた商品の種類数

<details>
<summary>解答</summary>

**C** — 異なる商品の番号を数えています。

</details>

### Q5. 月ごとに1人ずつ来場し、両月とも同じ会員でした。2か月全体の実人数は何人ですか。
<!-- kind: single; skills: sql-aggregate-people; topic: t2-apply -->

- A. 1人
- B. 2人
- C. 0人

<details>
<summary>解答</summary>

**A** — 両月の記録を合わせ、会員番号の重なりを取り除きます。

</details>
