---
sourceRefs: [SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-array-isarray-20261204, SRC-mdn-js-json-parse-20261204, SRC-mdn-js-number-20261119, SRC-mdn-js-trim-20261119, SRC-mdn-js-number-isfinite-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 蔵書情報の候補になるのはどの値ですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-object-without-array -->

候補には `typeof value === "object"` と `value !== null` と `!Array.isArray(value)` の三つが必要です。

- A. 蔵書一覧を表す `[{}]`
- B. 未登録を表す `null`
- C. 棚の情報 `{ shelf: "M3" }`

<details>
<summary>解答</summary>

**C** — 棚の情報は三条件をすべて満たします。蔵書一覧は最後の条件で、null は二つ目の条件で外れます。

</details>

### Q2. 空白だけの日数をどの段階で外しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-normalize-number -->

入力欄にスペースだけが入っています。数値の 0 は延滞なしとして採用します。

- A. trim した結果が空なら、変換の前に外す
- B. Number で変換してから、0 ならすべて外す
- C. Number.isFinite で有限なら、そのまま採用する

<details>
<summary>解答</summary>

**A** — 変換前なら空白だけの入力と数値の 0 を区別できます。変換後に 0 を外すと有効な入力も外れます。有限性だけを見ると、空白から変わった 0 も採用されます。

</details>

### Q3. 延滞日数として採用するのはどの入力ですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-normalize-number -->

数値と、空白を除いて空でない文字列が候補です。最後に有限な数値かを確認します。

- A. 文字列の `"休"`
- B. 文字列の `" 5 "`
- C. 数値の `Infinity`

<details>
<summary>解答</summary>

**B** — 空白付きの 5 は有限な数値の 5 に変換できます。休を変換すると NaN です。Infinity は数値型ですが有限ではありません。

</details>
