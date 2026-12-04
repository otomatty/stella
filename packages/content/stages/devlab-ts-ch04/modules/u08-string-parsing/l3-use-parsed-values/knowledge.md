---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-mdn-js-string-split-20261203, SRC-mdn-js-trim-20261119, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-regexp-character-escape-20261204, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-map-20261203, SRC-mdn-js-number-20261119, SRC-mdn-js-array-entries-20261204, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-statements-exception, SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-builtin-api-error]
---


## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示名の登録と分類番号の比較はどう行いますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-build-lookup, t3-compare-parts -->

棚の記録を `C>地図` と読みました。分類番号 `4/7` と `4/12` は、欄ごとに数値にして棚順を決めます。

- A. `C` に「地図」を登録し、`4/7` を先にする
- B. `C` に「地図」を登録し、`4/12` を先にする
- C. 「地図」に `C` を登録し、`4/7` を先にする

<details>
<summary>解答</summary>

**A** — 登録では棚番号 `C` がキーです。分類番号は最初の欄が同じなので、次の欄を数値として比べ、7 の方を先にします。

</details>

### Q2. 整理番号の区切りをドットに固定する式はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-escape-dot -->

`A.28` を受け付け、`A-28` は断ります。先頭の A と、末尾の数字 2 桁も照合します。

- A. `/^A.\d{2}$/`
- B. `/^A\.\d{2}$/`
- C. `/^A-\d{2}$/`

<details>
<summary>解答</summary>

**B** — A のドットはハイフンにも一致します。B のバックスラッシュ付きのドットはドットそのものに一致します。C はハイフンに一致します。

</details>

### Q3. 返却受付の入力から二つの欄を取る書き方はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-whitespace-separator -->

`text` には ` C  28 ` のように、前後や欄の間に空白が入っています。

- A. `text.split(" ")`
- B. `text.trim().split(" ")`
- C. `text.trim().split(/\s+/)`

<details>
<summary>解答</summary>

**C** — A は前後の空白も区切りにします。B は前後を除きますが、間の二つの空白は別々の区切りです。C の正規表現は、間の空白を一つの区切りとして扱います。

</details>

### Q4. 日数が読めて、受付で上限を超えたら何を返しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t5-return-outcome -->

`renew` は `try` の中で日数を読み、上限を超えると `RangeError("上限です")` を投げます。

- A. `{ done: false, notice: "上限です" }`
- B. `{ done: false, notice: "日数を確認" }`
- C. `{ done: true, notice: "延長2日" }`

<details>
<summary>解答</summary>

**A** — 受付で投げた例外は同じ `catch` に届きます。失敗なので `done` は `false`、案内は受付で設定した `上限です` になります。

</details>
