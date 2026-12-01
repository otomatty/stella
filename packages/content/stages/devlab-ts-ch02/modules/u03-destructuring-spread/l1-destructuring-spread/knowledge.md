---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-functions-destructuring-assignment-parameters]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-object-destructuring -->

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 案内する本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 題名とページ数を変数に取り出す
const { title, pages } = book;
// 取り出した値で案内文を表示する
console.log(`${title}は${pages}ページです`);
```

- A. `"海の図鑑は240ページです"`
- B. `"titleはpagesページです"`
- C. `"海の図鑑はA-3ページです"`

<details>
<summary>解答</summary>

**A** — `title` には `book.title` の `"海の図鑑"`、`pages` には `book.pages` の `240` が入ります。その値をテンプレートリテラルに埋め込んでいます。

</details>

### Q2. 次のコードは、元の本のページ数として `320` を表示します。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t2-object-spread -->

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 修正前の本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 本のプロパティを写し、ページ数だけを直す
const revised = { ...book, pages: 320 };
// 元の本のページ数を表示する
console.log(book.pages);
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 表示されるのは `240` です。`320` になるのは、新しく作った `revised.pages` です。元の `book.pages` は変わりません。

</details>

### Q3. 次のコードが表示する文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-spread-order -->

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 修正前の本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 届いた修正の内容を用意する
const fix = { pages: 320, shelf: "B-1" };
// 修正の内容を写してから、元の本を重ねる
const reversed = { ...fix, ...book };
// ページ数と棚の記号を表示する
console.log(`${reversed.pages}ページ・${reversed.shelf}`);
```

- A. `"320ページ・B-1"`
- B. `"320ページ・A-3"`
- C. `"240ページ・A-3"`

<details>
<summary>解答</summary>

**C** — `pages` と `shelf` は両方のオブジェクトにあります。後ろに書いた `book` の値で上書きされるので、`240` と `"A-3"` が残ります。

</details>

### Q4. 次のコードが表示する文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-parameter-destructuring -->

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 案内する本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 引数の位置で、題名とページ数を取り出す関数
function formatBook({ title, pages }: Book): string {
  // 受け取った値で案内文を作る
  return `${title}は${pages}ページです`;
}
// 本を一つ渡して、案内文を表示する
console.log(formatBook(book));
```

- A. `"海の図鑑はundefinedページです"`
- B. `"海の図鑑は240ページです"`
- C. `"A-3は240ページです"`

<details>
<summary>解答</summary>

**B** — `formatBook(book)` が渡した本から、引数の位置で `title` と `pages` を取り出します。関数の中の二つの値は `"海の図鑑"` と `240` です。

</details>

### Q5. 次のコードの `label` の型と、表示される値の組み合わせはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-rename -->

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 札に載せる本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 題名を label という名前の変数に取り出す
const { title: label } = book;
// 札に使う文字を表示する
console.log(label);
```

- A. 型は `Book`、値は本全体のオブジェクト
- B. 型は `string`、値は `"title"`
- C. 型は `string`、値は `"海の図鑑"`

<details>
<summary>解答</summary>

**C** — コロンの右の `label` は、新しい変数の名前です。文字列の `title` プロパティから値を取り出すので、型は `string`、値は `"海の図鑑"` です。

</details>

### Q6. 波かっこにプロパティ名を並べ、同じ名前の変数へ値を取り出す書き方を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-object-destructuring -->

- A. 分割代入
- B. スプレッド構文
- C. 省略記法

<details>
<summary>解答</summary>

**A** — 分割代入は「プロパティと同じ名前の変数に値を取り出します」。スプレッド構文はプロパティを写し、省略記法はオブジェクトを作るときに同じ名前を 1 回だけ書きます。

</details>

### Q7. オブジェクトリテラルで使うスプレッド構文の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-object-spread -->

- A. プロパティと同じ名前の変数に値を取り出す書き方です。
- B. プロパティ名と変数名が同じとき、名前を 1 回だけ書く形です。
- C. 三つのドットを付けてプロパティを写す書き方です。

<details>
<summary>解答</summary>

**C** — スプレッド構文は「三つのドットを付けてプロパティを写す書き方」です。A は分割代入、B は省略記法の説明です。

</details>
