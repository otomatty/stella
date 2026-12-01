---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-type-alias]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 引数の型が Titled & Shelved の関数について、正しい説明はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-intersection -->

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名と棚の両方を使って案内する
function bookLocation(book: Titled & Shelved): string {
  // 必要な情報を一つの文字列にする
  return book.title + " / " + book.shelf;
}
// 両方を持つ本を渡す
console.log(bookLocation({ title: "海の図鑑", shelf: "A-3" }));
// => "海の図鑑 / A-3"
```

- A. title か shelf の片方があれば渡せる
- B. title と shelf の両方が必要になる
- C. 呼び出すと足りないプロパティが自動で増える

<details>
<summary>解答</summary>

**B** — インターセクション型は両方の型の条件を満たす値を受け取ります。型注釈が値を補うことはありません。

</details>

### Q2. 戻り値が Titled & Shelved の関数で、両方を文字列で受け取っています。返せる形はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-build-intersection -->

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名と棚から案内用の本を作る
function catalogBook(title: string, shelf: string): Titled & Shelved {
  // 両方のプロパティをそろえて返す
  return { title, shelf };
}
// 作った本の棚を確認する
console.log(catalogBook("海の図鑑", "A-3").shelf);
// => "A-3"
```

- A. { title }
- B. { shelf }
- C. { title, shelf }

<details>
<summary>解答</summary>

**C** — title と shelf を両方そろえます。片方だけでは戻り値の型を満たしません。

</details>

### Q3. { ...book, shelf } を返す処理について、正しい説明はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-spread-add -->

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名を残し、棚を足した本を返す
function shelveBook(book: Titled, shelf: string): Titled & Shelved {
  // スプレッドのあとに棚を書く
  return { ...book, shelf };
}
// 新しい本の棚を確認する
console.log(shelveBook({ title: "海の図鑑" }, "A-3").shelf);
// => "A-3"
```

- A. 元の book に shelf を書き込む
- B. book の情報を写した新しいオブジェクトに shelf を足す
- C. book の情報をすべて削除する

<details>
<summary>解答</summary>

**B** — スプレッドで写した情報と棚を持つ、新しいオブジェクトを返します。元の book は変更しません。

</details>

### Q4. Titled & Shelved & Paged の値について、正しい説明はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-three-types -->

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// ページ数を持つ型
type Paged = { pages: number };
// 三つの情報から本を作る
function registerVolume(title: string, shelf: string, pages: number): Titled & Shelved & Paged {
  // 三つの型の条件をそろえる
  return { title, shelf, pages };
}
// 登録したページ数を確認する
console.log(registerVolume("海の図鑑", "A-3", 240).pages);
// => 240
```

- A. 三つの型のうち好きな一つを満たせばよい
- B. 二つだけ満たせばよい
- C. 三つすべての型を満たす必要がある

<details>
<summary>解答</summary>

**C** — & を増やしても意味は同じです。つないだ型の条件をすべて満たします。

</details>

### Q5. 各要素に title と shelf が必要な読み取り専用配列の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-intersection-array -->

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 各要素の題名と棚を案内文にする
function catalogLines(books: readonly (Titled & Shelved)[]): string[] {
  // 各本が両方の情報を持つ
  return books.map((book) => book.title + " / " + book.shelf);
}
// 一冊の案内を表示する
console.log(catalogLines([{ title: "海の図鑑", shelf: "A-3" }]).join("、"));
// => "海の図鑑 / A-3"
```

- A. readonly (Titled & Shelved)[]
- B. Titled & Shelved[]
- C. readonly (Titled | Shelved)[]

<details>
<summary>解答</summary>

**A** — かっこの中が一つの要素の型です。| にすると片方の情報だけを持つ要素も許してしまいます。

</details>

### Q6. type ShelvedBook = Titled & Shelved & { pages: number }; の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t6-name-intersection -->

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 三つの条件を満たす型に名前を付ける
type ShelvedBook = Titled & Shelved & { pages: number };
// 同じ型の本を受け取り、棚だけ変えた本を返す
function relocateBook(book: ShelvedBook, shelf: string): ShelvedBook {
  // ほかの情報は元の本から写す
  return { ...book, shelf };
}
// 移動後の棚を確認する
console.log(relocateBook({ title: "海の図鑑", shelf: "A-3", pages: 240 }, "B-2").shelf);
// => "B-2"
```

- A. pages だけを持つ値の型になる
- B. title・shelf・pages を持つ条件に名前が付く
- C. 名前を付けると title と shelf が不要になる

<details>
<summary>解答</summary>

**B** — type は型の別名を作ります。& でつないだ条件はそのまま残ります。

</details>

### Q7. 型を & でつなぐ書き方を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-intersection -->

- A. ユニオン型
- B. インターセクション型
- C. タプル

<details>
<summary>解答</summary>

**B** — 「型を & でつなぐ書き方」をインターセクション型と呼びます。ユニオン型の `|` がどちらかの型を表すのに対し、`&` ではどちらの条件も必要です。

</details>
