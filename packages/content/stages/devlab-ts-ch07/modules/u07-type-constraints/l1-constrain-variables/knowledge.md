---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-statements-unknown]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `a.length` を読むと、なぜコンパイルエラーになりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-has-length -->

`function pickLonger<T>(a: T, b: T): T` の中で `a.length >= b.length` と書きます。`T` には `extends` を付けていません。

- A. `T` に渡せる型は文字列だけなので、`length` の綴りが違うと判断される
- B. `T` にはどんな型でも渡せるので、`length` を持つとは限らない
- C. 戻り値の型が `T` なので、中で項目を読むことはできない

<details>
<summary>解答</summary>

**B** — `T` に `length` を持たない型が渡されることもあるため、`TS2339` になります。`T extends { length: number }` と書くと、`length` を持つ型に限られ、読めるようになります。

</details>

### Q2. `fieldOf(book, "pages")` が返す値の型は何ですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-key-of -->

`function fieldOf<T, K extends keyof T>(item: T, key: K): T[K]` を宣言します。`book` は `Book` 型で、`pages` は `number` の項目です。

- A. `Book`
- B. `"pages"`
- C. `number`

<details>
<summary>解答</summary>

**C** — `K` が `"pages"` になり、戻り値の `T[K]` は `Book["pages"]` の `number` です。`"title"` を渡せば `string` になります。`Book` にない `"isbn"` は、`keyof Book` に含まれないのでエラーです。

</details>

### Q3. `withShelf(book, "B2")` が返す値から読める項目はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-object-constraint -->

`function withShelf<T extends object>(item: T, shelf: string): T & { shelf: string }` を宣言します。`const book = { title: "月の本" };` として、`const tagged = withShelf(book, "B2");` と書きます。

- A. `title` だけ
- B. `shelf` だけ
- C. `title` と `shelf` の両方

<details>
<summary>解答</summary>

**C** — 戻り値の型は `T & { shelf: string }` なので、元の `title` と足した `shelf` の両方を読めます。`tagged.title` は `月の本`、`tagged.shelf` は `B2` です。

</details>

### Q4. `setField(book, "pages", "多い")` はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t4-value-by-key -->

`function setField<T, K extends keyof T>(item: T, key: K, value: T[K]): T` を宣言します。`book` は `Book` 型で、`pages` は `number` の項目です。

- A. `"多い"` が `pages` に入り、そのまま通る
- B. `pages` の型は `number` なので、型エラーになる
- C. `value` が `unknown` になるので、実行時に止まる

<details>
<summary>解答</summary>

**B** — `value` の型が `T[K]` で、`key` が `"pages"` なので `number` だけを受け取ります。`value: unknown` と書くと、文字列でも型検査を通ってしまいます。

</details>
