---
sourceRefs: [SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-type-reuse-utility-types-record]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `totalBy(books, (book) => book.pages)` の `book` は何の型になりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-callback-item -->

`function totalBy<T>(items: readonly T[], fn: (item: T) => number): number` を宣言します。`books` は `Book[]` 型です。

- A. `Book`
- B. `T`
- C. `unknown`

<details>
<summary>解答</summary>

**A** — `books` から `T` が `Book` に決まり、`fn` の引数 `item` も同じ `T` なので、`book` は `Book` として `pages` を読めます。320 ページと 250 ページの本なら、合計は 570 です。

</details>

### Q2. `replaceById(books, 2, { pages: 400 })` で、`pages` だけを渡せるのはなぜですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-id-constraint -->

`function replaceById<T extends { id: number }>(items: readonly T[], id: number, patch: Partial<T>): T[]` を宣言します。`books` は `id`・`title`・`pages` を持つ `Book[]` 型です。

- A. `patch` の型が `Partial<T>` で、`Book` の項目をすべて省略できるから
- B. `T extends { id: number }` と書いたので、`id` 以外は省略できるから
- C. `patch` に型を書かない場合は、どんな値でも渡せるから

<details>
<summary>解答</summary>

**A** — `Partial<Book>` は全項目が省略可能な型です。`id` の制約は、`item.id` を読むためのものです。

</details>

### Q3. `valueOr(book.author, "不明")` が返す値の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-union-constraint -->

`function valueOr<T extends string | number>(value: T | undefined, fallback: T): T` を宣言します。`book.author` は `string | undefined` 型の項目です。

- A. `string | number`
- B. `string`
- C. `undefined`

<details>
<summary>解答</summary>

**B** — `book.author` から `T` が `string` に決まるので、戻り値も `string` です。`book.pages` が `number | undefined` なら、`valueOr(book.pages, 0)` は `number` になります。

</details>
