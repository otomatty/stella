---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-functions-type-guard-functions, SRC-mdn-js-array-some, SRC-mdn-js-in-operator-20261204, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `row` にはどんな値が入りますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-key-array -->

`const book = { id: 7, title: "月の本", author: "山田", pages: 320 };` があります。`const SHOWN: readonly (keyof Book)[] = ["author", "title"];` と書き、`const row = SHOWN.map((key) => book[key]);` を実行します。

- A. `["月の本", "山田"]`
- B. `["山田", "月の本"]`
- C. `["author", "title"]`

<details>
<summary>解答</summary>

**B** — `map` は `SHOWN` の項目名を順に受け取り、`book[key]` でその項目の値を読みます。値は項目名と同じ順に並ぶので、`author` の `"山田"`、`title` の `"月の本"` の順です。

</details>

### Q2. 真の分岐で `text` はどんな型として扱われますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-key-guard -->

`function isBookKey(text: string): text is keyof Book { … }` があります。`function readField(text: string) { if (isBookKey(text)) { … } }` の `if` の中で `text` を使います。

- A. `string` のまま
- B. `keyof Book`
- C. `boolean`

<details>
<summary>解答</summary>

**B** — 戻り値の型を `text is keyof Book` と書いた関数が `true` を返す分岐では、`text` は `keyof Book` として扱われます。そのため `book[text]` と読めます。A のままだと `book[text]` はエラーになります。

</details>

### Q3. コンパイルエラーになる呼び出しはどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-number-key -->

`function gap(a: Book, b: Book, key: "id" | "pages"): number { return a[key] - b[key]; }` があります。`moon` と `hill` は `Book` の値です。

- A. `gap(moon, hill, "pages")`
- B. `gap(moon, hill, "id")`
- C. `gap(moon, hill, "title")`

<details>
<summary>解答</summary>

**C** — `key` に渡せるのは、数値の項目名の `"id"` と `"pages"` だけです。`"title"` は文字列の項目で引き算できないので、引数の型で止められます。`key: keyof Book` のままだと、関数の中の `a[key] - b[key]` がエラーになります。

</details>
