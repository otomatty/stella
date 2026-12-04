---
sourceRefs: [SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-json-parse-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 棚札の形に合う組はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-regex-boundaries -->

棚札を `/^A\d$/` で調べます。三つの入力は `"A9"`、`"BA9"`、`"A90"` です。

- A. `"A9"` だけ
- B. `"A9"` と `"BA9"`
- C. `"A9"` と `"A90"`

<details>
<summary>解答</summary>

**A** — `"A9"` は先頭の A と数字 1 桁で末尾に達します。`"BA9"` は先頭が B です。`"A90"` では 9 のあとに 0 が残ります。

</details>

### Q2. 返却番号として受け付ける組はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-regex-quantity -->

返却番号の形を `/^R-?\d+$/` で調べます。

- A. `"R"` と `"R-3"`
- B. `"R3"` と `"R-26"`
- C. `"R-3"` と `"R--26"`

<details>
<summary>解答</summary>

**B** — `"R3"` と `"R-26"` はハイフンが 0 個か 1 個で、数字が 1 桁以上です。`"R"` は数字が 0 桁です。`"R--26"` はハイフンが 2 個あります。

</details>

### Q3. 蔵書を読み込む関数が例外を投げたとき、どの案内を返しますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t3-catch-failure -->

`try` には `return readCatalog(ready);`、`catch` には `return "窓口へ";` と書いています。

- A. `try` にある蔵書の案内
- B. `try` と `catch` の両方の案内
- C. `catch` にある「窓口へ」

<details>
<summary>解答</summary>

**C** — `readCatalog(ready)` が例外を投げると、`try` の `return` は値を受け取れません。実行は `catch` に移り、そこから「窓口へ」を返します。

</details>

### Q4. 棚の情報に閉じ角かっこが無いと、どこへ進みますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-read-json -->

`readShelf` は `try` の中で `JSON.parse(text)` を呼びます。入力は `'["D",2'` です。

- A. `catch` に進み、読取不可を返す
- B. `try` の次の行に進み、読取済みを返す
- C. `try` の次の行に進み、空の配列を返す

<details>
<summary>解答</summary>

**A** — 入力の末尾に `]` が無いため JSON の文法に合いません。`JSON.parse` が例外を投げるので、読み取り成功の行には進まず、配列も得られません。

</details>
