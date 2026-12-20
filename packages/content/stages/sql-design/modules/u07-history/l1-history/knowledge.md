---
sourceRefs: [SRC-pg18-constraints, SRC-pg18-from, SRC-pg18-aggs, SRC-pg18-sets, SRC-pg18-group]
---

## 知識問題

### Q1. 購入後に商品価格が変わりました。過去の報告の単価はどれですか。
<!-- kind: single; skills: sql-design-history; topic: t1-start -->

- A. 現在の価格
- B. 二つの平均
- C. 明細の購入時単価

<details>
<summary>解答</summary>

**C** — 購入時点の事実を使います。

</details>

### Q2. 過去の単価を記録しておらず現在価格しかありません。どう対応しますか。
<!-- kind: single; skills: sql-design-history; topic: t1-start -->

- A. 当時の根拠となる記録を確認する
- B. すべて現在価格にする
- C. 0円として確定する

<details>
<summary>解答</summary>

**A** — 現在価格だけでは過去を再現できません。

</details>

### Q3. 既存の明細が消えていないかを調べる差の向きはどれですか。
<!-- kind: single; skills: sql-design-history; topic: t2-apply -->

- A. 金額をすべて足すだけ
- B. 元の明細から移行後を引く
- C. 移行後から元だけを引く

<details>
<summary>解答</summary>

**B** — 元にだけ残る組を探します。

</details>

### Q4. 同じ注文の同じ明細番号を後から重ねられないようにする条件はどれですか。
<!-- kind: single; skills: sql-design-history; topic: t2-apply -->

- A. 金額をすべて一意にする
- B. 注文番号と明細番号の組を一意にする
- C. 数量をすべて同じにする

<details>
<summary>解答</summary>

**B** — 同一の明細を見分ける組に制約を付けます。

</details>

### Q5. 現在価格だけを変えたとき、変化があってはいけない数字はどれですか。
<!-- kind: single; skills: sql-design-history; topic: t1-start -->

- A. 今日からの見積額
- B. 商品表の現在価格
- C. 過去の月別売上

<details>
<summary>解答</summary>

**C** — 過去の取引単価は維持されます。

</details>
