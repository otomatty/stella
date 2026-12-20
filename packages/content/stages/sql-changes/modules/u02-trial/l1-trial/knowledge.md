---
sourceRefs: [SRC-pg18-insert, SRC-pg18-syntax, SRC-pg18-trans]
---

## 知識問題

### Q1. ラベル007をそのまま保存したいとき、文字列の列に渡すものはどれですか。
<!-- kind: single; skills: sql-changes-trial; topic: t1-start -->

- A. '007'
- B. 007を数値で書く
- C. 7

<details>
<summary>解答</summary>

**A** — 文字列なら先頭の0を残せます。

</details>

### Q2. INSERTで列名を二つ並べました。値はどのように対応しますか。
<!-- kind: single; skills: sql-changes-trial; topic: t1-start -->

- A. 値の大きい順
- B. 列名の辞書順
- C. 列名を書いた順

<details>
<summary>解答</summary>

**C** — 同じ位置の列と値を組にします。

</details>

### Q3. 試した登録を確定せず取り消す命令はどれですか。
<!-- kind: single; skills: sql-changes-trial; topic: t2-apply -->

- A. ROLLBACK
- B. COMMIT
- C. SELECT

<details>
<summary>解答</summary>

**A** — 未確定の一連の変更が元に戻ります。

</details>

### Q4. 取り消す前に同じ接続で登録を検索するとどうなりますか。
<!-- kind: single; skills: sql-changes-trial; topic: t2-apply -->

- A. 別の表に現れる
- B. 追加した行を確認できる
- C. 必ず0件になる

<details>
<summary>解答</summary>

**B** — 自分が加えた未確定の行を読めます。

</details>

### Q5. 確定した登録に対し後からROLLBACKだけを実行しました。登録はどうなりますか。
<!-- kind: single; skills: sql-changes-trial; topic: t3-check -->

- A. 必ず元に戻る
- B. そのまま残る
- C. 2件になる

<details>
<summary>解答</summary>

**B** — すでに確定が終わった変更は対象になりません。

</details>
