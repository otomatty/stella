---
sourceRefs: [SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-object-excess-property-checking]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次の関数を型のエラーなく呼び出せるものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch02; topic: t1-shape-not-name -->

```ts
// 本は、題名とページ数と著者を持つ
type Book = { title: string; pages: number; author: string };
// 雑誌は、題名とページ数と号数を持つ
type Magazine = { title: string; pages: number; issue: number };
// 閲覧席は、席の番号を持つ
type Seat = { seatNumber: number };
// 棚に置く本を用意する
const book: Book = { title: "海の図鑑", pages: 240, author: "山田" };
// 棚に置く雑誌を用意する
const magazine: Magazine = { title: "月刊 星空", pages: 80, issue: 12 };
// 3 番の閲覧席を用意する
const seat: Seat = { seatNumber: 3 };
// 題名を受け取って、棚のラベルを返す関数
function shelfLabel(item: { title: string }): string {
  // 題名をかっこで囲んで返す
  return `【${item.title}】`;
}
```

- A. `shelfLabel(book)`
- B. `shelfLabel(magazine)`
- C. `shelfLabel(seat)`

<details>
<summary>解答</summary>

**A, B** — 本も雑誌も、文字列の `title` を持つので渡せます。閲覧席には `title` がないので、`shelfLabel(seat)` は型のエラーになります。

</details>

### Q2. 型のエラーになる呼び出しをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch02; topic: t2-object-array-type -->

```ts
// 本は、題名とページ数と著者を持つ
type Book = { title: string; pages: number; author: string };
// 雑誌は、題名とページ数と号数を持つ
type Magazine = { title: string; pages: number; issue: number };
// 閲覧席は、席の番号を持つ
type Seat = { seatNumber: number };
// 240 ページの本を用意する
const book: Book = { title: "海の図鑑", pages: 240, author: "山田" };
// 80 ページの雑誌を用意する
const magazine: Magazine = { title: "月刊 星空", pages: 80, issue: 12 };
// 3 番の閲覧席を用意する
const seat: Seat = { seatNumber: 3 };
// ページ数を持つものの配列を受け取る関数
function countThick(items: readonly { pages: number }[]): number {
  // 200 ページ以上のものを残し、その冊数を返す
  return items.filter((item) => item.pages >= 200).length;
}
```

- A. `countThick([book, magazine])`
- B. `countThick([book, seat])`
- C. `countThick([seat])`

<details>
<summary>解答</summary>

**B, C** — `seat` には `pages` がないので、`countThick([book, seat])` と `countThick([seat])` は型のエラーになります。`countThick([book, magazine])` はどちらの要素も数値の `pages` を持つので渡せて、`1` が返ります。

</details>

### Q3. 次のコードの `first` と `rest` の型の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-rest-elements -->

課題と同じく、`strict` と `noUncheckedIndexedAccess` が有効です。

```ts
// 返却された順に、本の題名を並べる
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
// 先頭の題名と、残りの題名の配列に分ける
const [first, ...rest] = titles;
```

- A. `first` は `string`、`rest` は `string`
- B. `first` は `string`、`rest` は `readonly string[]`
- C. `first` は `string | undefined`、`rest` は `string[]`

<details>
<summary>解答</summary>

**C** — `readonly string[]` は要素の個数を保証しません。先頭がない可能性があるため、`first` の型には `undefined` が含まれます。`rest` は残りの要素を受け取った配列です。

</details>

### Q4. 型のエラーになる呼び出しをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch02; topic: t4-excess-property -->

```ts
// 題名を受け取って、棚のラベルを返す関数
function shelfLabel(item: { title: string }): string {
  // 題名をかっこで囲んで返す
  return `【${item.title}】`;
}
// 題名とページ数を、変数に入れる
const picked = { title: "海の図鑑", pages: 240 };
```

- A. `shelfLabel({ title: "海の図鑑", pages: 240 })`
- B. `shelfLabel(picked)`
- C. `shelfLabel({ title: "海の図鑑" })`

<details>
<summary>解答</summary>

**A** — 直接書いたオブジェクトリテラルには余剰プロパティチェックが働き、引数の型にない `pages` が指摘されます。変数 `picked` を渡す `shelfLabel(picked)` は必要な `title: string` を持つので呼び出せます。`shelfLabel({ title: "海の図鑑" })` は型にあるプロパティだけなので呼び出せます。

</details>

### Q5. 構造的型付けの説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-shape-not-name -->

- A. `type` を使って、オブジェクトの型に別の名前を付ける仕組みです。
- B. 代入した値をもとに、変数の型を自動で判断する仕組みです。
- C. 型の名前ではなく、プロパティとその型で渡せるかを決める仕組みです。

<details>
<summary>解答</summary>

**C** — 構造的型付けは、型の名前ではなく、持っているプロパティとその型で渡せるかを決めます。`type` で名前を付けるのは型エイリアス、値から型を判断するのは型推論の説明です。

</details>

### Q6. 直接書いたオブジェクトリテラルに、型に無いプロパティがないかを確かめる追加の検査を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-excess-property -->

- A. 型推論
- B. 余剰プロパティチェック
- C. 構造的型付け

<details>
<summary>解答</summary>

**B** — 直接書いたオブジェクトリテラルには「余剰プロパティチェックという追加の検査が働きます」。型推論は値から型を判断し、構造的型付けは必要なプロパティとその型で渡せるかを決めます。

</details>
