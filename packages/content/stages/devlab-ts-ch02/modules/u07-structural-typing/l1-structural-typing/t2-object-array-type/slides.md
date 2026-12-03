---
sourceRefs: [SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 7-1-2
title: オブジェクトの配列の型
takeaway: "オブジェクトの型の後ろに [] を付けると、その形のオブジェクトの配列の型になります。"
introduces: []
requires: ["オブジェクトの型", "読み取り専用の配列", "構造的型付け"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-2 オブジェクトの配列の型

<!-- ノート: 町の図書室で、本と雑誌の一覧から、200 ページ以上のものを数えます。 -->

---

# 本と雑誌を一緒に数えたい

```ts
// 本は、題名とページ数と著者を持つ
type Book = { title: string; pages: number; author: string };
// 雑誌は、題名とページ数と号数を持つ
type Magazine = { title: string; pages: number; issue: number };
// 240 ページの本を用意する
const book: Book = { title: "海の図鑑", pages: 240, author: "山田" };
// 80 ページの雑誌を用意する
const magazine: Magazine = { title: "月刊 星空", pages: 80, issue: 12 };
```

`[book, magazine]` から、200 ページ以上のものが何冊あるかを調べます。
この一覧を受け取る引数には、どんな型を書けばよいでしょうか。

<!-- ノート: 本と雑誌を、一つの配列に入れて渡したい場面です。冊数を調べるにはページ数を使います。著者や号数は使いません。 -->

---

# 覚えること

オブジェクトの型の後ろに [] を付けると、その形のオブジェクトの配列の型になります。

1. 要素の型は `{ pages: number }` です。
2. 配列の型は `{ pages: number }[]` です。
3. 書き換えずに受け取る型は `readonly { pages: number }[]` です。

<!-- ノート: 必要なプロパティを波かっこの中に書き、その後ろに角かっこを付けます。さらに前に readonly を付けると、関数の中で要素を足したり入れ替えたりしない配列として受け取れます。 -->

---

# ページ数を使って冊数を調べる

```ts
// ページ数を持つものの配列を受け取る関数
function countThick(items: readonly { pages: number }[]): number {
  // 200 ページ以上のものを残し、その冊数を返す
  return items.filter((item) => item.pages >= 200).length;
}
// 本と雑誌を一緒に渡して、冊数を表示する
console.log(countThick([book, magazine]));
// => 1
```

配列の要素も、1 つずつ必要な形を持つか確かめられます。

<!-- ノート: 本も雑誌も、数値の pages を持つので渡せます。filter で残るのは 240 ページの本だけです。その配列の length は 1 なので、1 が返ります。 -->

---

# ページ数のない要素が混ざると

先ほどの `countThick` に、本と閲覧席の配列を渡します。

```ts
// 閲覧席は、席の番号を持つ
type Seat = { seatNumber: number };
// 3 番の閲覧席を用意する
const seat: Seat = { seatNumber: 3 };
// ページ数のない要素を混ぜて、型のエラーを確かめる
countThick([book, seat]);
// エラー: Property 'pages' is missing in type 'Seat' but required in type '{ pages: number; }'.
```

参考資料は[サバイバルTypeScript: TypeScriptと構造的型付け](https://typescriptbook.jp/reference/values-types-variables/structural-subtyping)です。説明とコード例は教材用に作成しています。

<!-- ノート: book は必要な形を持っていますが、seat には pages がありません。一つでも必要な形を持たない要素があると、この配列は渡せません。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトの型の後ろに [] を付けると、その形のオブジェクトの配列の型になります。

<!-- ノート: オブジェクトの型の後ろに [] を付けると、その形のオブジェクトの配列の型になります。 -->
