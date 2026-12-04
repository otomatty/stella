---
sourceRefs: [SRC-mdn-api-url-constructor-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-api-url-hostname-20261204, SRC-mdn-js-decodeuricomponent-20261204, SRC-typescriptbook-statements-unknown, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-trim-20261119, SRC-typescriptbook-builtin-api-error, SRC-mdn-js-string-function]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 二つのリンクを基準 URL なしで読んだ結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-hostname -->

開室時間のリンクは `"https://books.test:8443/hours"` と `"/hours"` です。それぞれ `new URL(text)` で読み、読めた側は `hostname` を取り出します。

- A. 前者は `"books.test:8443"`、後者は例外
- B. 前者は `"books.test"`、後者は例外
- C. 前者は `"books.test"`、後者は `"hours"`

<details>
<summary>解答</summary>

**B** — 前者は単独で読み取れます。`hostname` にポート番号は入りません。後者は基準 URL が必要なので、読み取る段階で例外が出ます。

</details>

### Q2. 書名の二つの部分を表示すると、結果はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-decode-component -->

`titleLabel` は `decodeURIComponent` で文字を戻し、例外が出ると「書名不明」を返します。入力は `"Sea%20Bird"` と `"Sea%2"` です。

- A. 前者は `"Sea%20Bird"`、後者は「書名不明」
- B. 前者は `"Sea Bird"`、後者は `"Sea"`
- C. 前者は `"Sea Bird"`、後者は「書名不明」

<details>
<summary>解答</summary>

**C** — 前者の `%20` は半角の空白に戻ります。後者は `%` のあとに必要な 2 桁がそろわないため、部分的な書名も返さずに `catch` へ進みます。

</details>

### Q3. 通知の前後の空白を取り除く処理はどこで書けますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-unknown -->

通知の変数 `value` は `unknown` 型です。`if (typeof value === "string")` で型を調べます。

- A. 条件が成り立つ波かっこの内側
- B. 条件を調べる直前の行
- C. 条件が成り立たない `else` の内側

<details>
<summary>解答</summary>

**A** — 条件が成り立つ側では `value` が文字列だと分かるので、`value.trim()` を書けます。条件の前では型が分からず、`else` は文字列の確認が成り立たなかった側です。

</details>

### Q4. 端末の点検記録と係員への表示には、どのプロパティを使いますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t6-error-name -->

この課題の `catch (problem)` では `instanceof Error` で確認します。種類の名前を点検記録に、理由の説明を係員への表示に使います。

- A. 確認後に `message` を記録し、`name` を表示する
- B. 確認後に `name` を記録し、`message` を表示する
- C. 確認前に `name` を記録し、確認後に `message` を表示する

<details>
<summary>解答</summary>

**B** — 確認後に種類の名前を `name`、理由の説明を `message` から読めます。二つを逆にすると用途が入れ替わります。確認前の `problem` は `unknown` 型です。

</details>
