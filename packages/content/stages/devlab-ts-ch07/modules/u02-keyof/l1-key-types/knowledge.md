---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-values-types-variables-union]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `BookKey` に代入できない値はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-keyof -->

`type Book = { id: number; title: string; author: string; pages: number };` と `type BookKey = keyof Book;` を書きました。`const key: BookKey = …` に値を代入します。

- A. `"author"`
- B. `"pages"`
- C. `"isbn"`

<details>
<summary>解答</summary>

**C** — `BookKey` は `"id" | "title" | "author" | "pages"` のユニオン型です。`Book` にない `"isbn"` はエラーになります。

</details>

### Q2. `readField(book, "pages")` の戻り値の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-read-by-key -->

`function readField(book: Book, key: keyof Book): Book[keyof Book] { return book[key]; }` があります。`Book` は `{ id: number; title: string; author: string; pages: number }` です。

- A. `number`
- B. `string | number`
- C. `string`

<details>
<summary>解答</summary>

**B** — `Book[keyof Book]` は、四つの項目の値の型を集めたユニオン型です。`"pages"` を渡しても、戻り値の型は `string | number` のままで、`number` だけの変数にはそのまま入れられません。

</details>
