---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 貸出日数を入れた預かり箱から読める中身の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-generic-type -->

`type Pouch<T> = { contents: T };` を宣言し、`const daysPouch: Pouch<number> = { contents: 14 };` で貸出日数の箱を作ります。`daysPouch.contents` を読みます。

- A. `number`
- B. `Book`
- C. `T`

<details>
<summary>解答</summary>

**A** — 山かっこに書いた `number` が `T` に入るので、`contents` の型は `number` です。`Pouch<Book>` と書けば、同じ形の箱の `contents` は `Book` になります。

</details>

### Q2. `OrNone<string>` は、どの型と同じですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-or-none -->

`type OrNone<T> = T | null;` を宣言し、著者名が分からない本のために `OrNone<string>` を使います。

- A. `string`
- B. `string | null`
- C. `number | null`

<details>
<summary>解答</summary>

**B** — `T` の位置に型引数の `string` が入り、`string | null` に展開されます。`OrNone<number>` と書けば `number | null` です。

</details>
