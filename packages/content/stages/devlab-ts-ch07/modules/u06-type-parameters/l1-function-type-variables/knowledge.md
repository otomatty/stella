---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-statements-unknown, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-tuple]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 貸出袋から取り出した本の型は何になりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-identity -->

`function carry<T>(item: T): T { return item; }` を宣言し、`Book` 型の `book` を `const back = carry(book);` で貸出袋に入れて取り出します。

- A. `unknown`
- B. `Book`
- C. `T`

<details>
<summary>解答</summary>

**B** — 引数にも戻り値にも同じ `T` を書いたので、入れた `Book` が `T` に入り、戻り値の型も `Book` になります。`unknown` で受ける書き方だと戻り値が `unknown` になり、`title` を読めません。

</details>

### Q2. 会員番号の一覧の先頭を取り出すと、型は何になりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-array-element -->

`function headOf<T>(items: readonly T[]): T | undefined` に、`number[]` 型の `ids` を渡して `const firstId = headOf(ids);` と書きます。

- A. `number`
- B. `number | undefined`
- C. `Book | undefined`

<details>
<summary>解答</summary>

**B** — `number[]` を渡すと `T` が `number` になり、戻り値の `T | undefined` は `number | undefined` になります。一覧が空のときの `undefined` も、型に残ります。

</details>

### Q3. 本と「貸出中」の札を組にした値の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-two-variables -->

`function tag<A, B>(item: A, label: B): [A, B]` に、`Book` 型の `book` と文字列 `"貸出中"` を渡して `const tagged = tag(book, "貸出中");` と書きます。

- A. `[Book, Book]`
- B. `[Book, string]`
- C. `[string, string]`

<details>
<summary>解答</summary>

**B** — 型変数が `A` と `B` の 2 つあるので、`A` は `Book`、`B` は `string` と別々に決まります。型変数が `T` 1 つだと、2 つの引数が同じ型になってしまいます。

</details>
