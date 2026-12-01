---
sourceRefs: [SRC-typescriptbook-values-types-variables-string]
---
## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `"TypeScript".slice(-3)` の結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t1-slice -->

- A. `"ipt"`
- B. `"Typ"`
- C. `"Script"`

<details>
<summary>解答</summary>

**A** — 後ろから三文字目を始まりにして、末尾まで取り出します。

</details>

### Q2. `"ORD-001".indexOf("/")` は何を返しますか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t7-index-of -->

- A. `0`
- B. `-1`
- C. `false`

<details>
<summary>解答</summary>

**B** — 見つからないときは -1 です。0 は先頭で見つかった位置です。

</details>

### Q3. `"B203".charAt(9)` は空の文字列を返します。
<!-- kind: boolean; skills: devlab-ts-ch01; topic: t1-slice -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — その位置に文字がないとき、charAt は空の文字列を返します。

</details>

### Q4. `"A-1-B-2"` の置き換えについて、正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t9-regex-replace, t6-replace-all -->

- A. `.replaceAll("-", "/")` は `"A/1/B/2"` を返す
- B. `.replaceAll("-", "")` は `"A1B2"` を返す
- C. `.replace(/[0-9]/g, "")` は `"A--B-"` を返す
- D. `.replace(/[0-9]/g, "")` は `"A--B-2"` を返す

<details>
<summary>解答</summary>

**A, B, C** — `replaceAll` に文字列を渡すと、決まった文字をすべて置き換えます。`[0-9]` は半角数字のどれか一文字を表し、`g` を付けると当てはまる文字をすべて置き換えます。

</details>

### Q5. `"  Sales-01  ".trim().toLowerCase().startsWith("sales-")` の結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t2-starts-with, t5-trim -->

- A. `true`
- B. `false`
- C. `"sales-01"`

<details>
<summary>解答</summary>

**A** — 前後の空白を取り、小文字にそろえてから、先頭が一致するかを調べます。

</details>

### Q6. 正規表現の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t9-regex-replace -->

- A. 値を埋め込める文字列の書き方です。
- B. 探したい文字の形です。
- C. 文字の位置を表す番号です。

<details>
<summary>解答</summary>

**B** — 正規表現は探したい文字の形です。A はテンプレートリテラル、C は添字の説明です。

</details>
