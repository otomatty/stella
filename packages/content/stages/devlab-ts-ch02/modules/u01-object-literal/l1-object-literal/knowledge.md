---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-values-types-variables-type-alias]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-object-values -->

```ts
// 題名とページ数を持つ本を用意する
const book = { title: "海の図鑑", pages: 240 };
// 本のページ数を表示する
console.log(book.pages);
```

- A. 文字列の `"海の図鑑"`
- B. 数値の `240`
- C. 文字列の `"pages"`

<details>
<summary>解答</summary>

**B** — ドットの後ろの `pages` はプロパティ名です。そのプロパティの値である数値の `240` を取り出します。

</details>

### Q2. 次の関数を型のエラーなく呼び出せるのはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-object-type -->

```ts
// 本を受け取って、題名とページ数の案内文を返す関数
function formatBook(book: { title: string; pages: number }): string {
  // 本の二つの値を案内文に埋め込んで返す
  return `${book.title}は${book.pages}ページです`;
}
```

- A. `formatBook({ title: "海の図鑑" })`
- B. `formatBook({ title: "海の図鑑", pages: "240" })`
- C. `formatBook({ title: "海の図鑑", pages: 240 })`

<details>
<summary>解答</summary>

**C** — `title` は文字列、`pages` は数値で、両方が必要です。A は `pages` がなく、B は `pages` の値の型が合いません。

</details>

### Q3. 次のコードが最後に表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-return-object -->

```ts
// 題名とページ数を受け取って、本を返す関数
function buildBook(title: string, pages: number): { title: string; pages: number } {
  // 引数の値を、本のプロパティに入れて返す
  return { title: title, pages: pages };
}
// 関数が返した本を受け取る
const book = buildBook("海の図鑑", 240);
// 返ってきた本の題名を表示する
console.log(book.title);
```

- A. 文字列の `"海の図鑑"`
- B. 文字列の `"title"`
- C. 数値の `240`

<details>
<summary>解答</summary>

**A** — `return` の `title: title` は、引数 `title` の値を `title` プロパティに入れます。返ってきた本の `title` は `"海の図鑑"` です。

</details>

### Q4. 次の関数の戻り値は `{ title: "海の図鑑", pages: 240 }` です。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t4-shorthand -->

```ts
// 題名を name、ページ数を pages で受け取る関数
function buildBook(name: string, pages: number): { title: string; pages: number } {
  // 題名には name の値を入れ、pages だけ省略する
  return { title: name, pages };
}
// 本を作って表示する
console.log(buildBook("海の図鑑", 240));
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — `pages` は `pages: pages` の省略です。題名は引数名が `name` なので、`title: name` と書いて `title` プロパティに入れています。

</details>

### Q5. 次のコードの `book.pages` の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-type-alias -->

```ts
// 題名とページ数を持つ型に Book という名前を付ける
type Book = { title: string; pages: number };
// 戻り値の型を Book と書く
function buildBook(title: string, pages: number): Book {
  // 題名とページ数を持つ本を返す
  return { title, pages };
}
// 関数が返した本を受け取る
const book = buildBook("海の図鑑", 240);
// 本のページ数を表示する
console.log(book.pages);
```

- A. `Book`
- B. `string`
- C. `number`

<details>
<summary>解答</summary>

**C** — `Book` は本全体の型の名前です。定義の `pages: number` から、`book.pages` の型は `number` と分かります。

</details>

### Q6. オブジェクトとオブジェクトリテラルの説明として正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch02; topic: t1-object-values -->

- A. オブジェクトは、名前を付けた値をまとめて持つものです。
- B. オブジェクトは、型に名前を付けたものです。
- C. オブジェクトリテラルは、波かっこの中にプロパティ名と値を書く形です。
- D. オブジェクトリテラルは、プロパティ名と変数名が同じときに名前を 1 回だけ書く形です。

<details>
<summary>解答</summary>

**A, C** — オブジェクトは「名前を付けた値をまとめて持つもの」で、オブジェクトリテラルは「波かっこの中にプロパティ名と値を書く形」です。B は型エイリアス、D は省略記法の説明です。

</details>

### Q7. プロパティ名と変数名が同じとき、名前を 1 回だけ書く形を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-shorthand -->

- A. 型注釈
- B. 省略記法
- C. 型エイリアス

<details>
<summary>解答</summary>

**B** — 省略記法では「プロパティ名と変数名が同じなら、名前を 1 回だけ書けます」。型注釈は型を書くもので、型エイリアスは型に名前を付けたものです。

</details>

### Q8. 型エイリアスの説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-type-alias -->

- A. 型に名前を付けたものです。
- B. 名前を付けた値をまとめて持つものです。
- C. 値から変数の型を判断する仕組みです。

<details>
<summary>解答</summary>

**A** — 型エイリアスは「型に名前を付けたもの」です。B はオブジェクト、C は型推論の説明です。

</details>
