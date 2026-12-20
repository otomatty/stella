---
sourceRefs: [SRC-pg18-constraints, SRC-pg18-ddl, SRC-pg18-comparison]
---

## 知識問題

### Q1. 存在しない棚番号を指す行を拒む制約はどれですか。
<!-- kind: single; skills: sql-design-constraints; topic: t1-start -->

- A. 並べ替え
- B. 外部キー
- C. 金額のCHECKだけ

<details>
<summary>解答</summary>

**B** — 参照先の番号に対応する行を必要とします。

</details>

### Q2. 同じ棚の同じ位置だけを重複不可にするにはどの指定が適切ですか。
<!-- kind: single; skills: sql-design-constraints; topic: t1-start -->

- A. UNIQUE (pos)
- B. UNIQUE (shelf_id, pos)
- C. UNIQUE (shelf_id)

<details>
<summary>解答</summary>

**B** — 組が重なるときだけ拒みます。

</details>

### Q3. CHECK (qty > 0)だけで防ぎきれない値はどれですか。
<!-- kind: single; skills: sql-design-constraints; topic: t2-apply -->

- A. −1
- B. 0
- C. NULL

<details>
<summary>解答</summary>

**C** — 未入力の比較は不明になるので必須条件を足します。

</details>

### Q4. 数量1以上と必須条件を合わせた列に登録できる値はどれですか。
<!-- kind: single; skills: sql-design-constraints; topic: t2-apply -->

- A. 1
- B. NULL
- C. 0

<details>
<summary>解答</summary>

**A** — 1は境界を含む正しい値です。

</details>

### Q5. 利用番号が違っても同じ棚と位置を使えないようにします。利用番号の主キーだけで足りますか。
<!-- kind: single; skills: sql-design-constraints; topic: t1-start -->

- A. 主キーだけで足りる
- B. 位置を任意入力にすれば足りる
- C. 足りないので組にも一意の条件を付ける

<details>
<summary>解答</summary>

**C** — 異なる利用番号が同じ場所を指す場合があるためです。

</details>
