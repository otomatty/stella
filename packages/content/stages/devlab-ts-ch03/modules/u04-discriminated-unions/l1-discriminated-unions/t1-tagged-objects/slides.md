---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
id: 4-1-1
title: 種類ごとに形の違うオブジェクトの型
takeaway: "種類を表すリテラル型のプロパティを付け、形ごとに | でつなぎます。"
introduces: ["判別可能なユニオン型"]
requires: ["ユニオン型","リテラル型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-1 種類ごとに形の違うオブジェクトの型

<!-- ノート: 町の図書室で、本とDVDを同じ一覧に載せます。種類によって記録する情報が違うときの型を書きます。 -->

---

# 本とDVDでは記録する数が違う

町の図書室には、本とDVDがあります。
本にはページ数、DVDには再生時間を記録します。
どちらも受け取る関数の型を、どう書くでしょうか。

<!-- ノート: ページ数と再生時間を両方とも必須にすると、本にも再生時間が必要になります。それぞれに必要な情報だけを記録できる形を考えます。 -->

---

# 覚えること

種類を表すリテラル型のプロパティを付け、形ごとに | でつなぎます。

<!-- ノート: 種類を表すプロパティには、候補ごとに異なるリテラル型を書きます。この値で形を区別できる型を、判別可能なユニオン型と呼びます。 -->

---

# 形を二つ書いてつなぐ

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本の記録を作る
const bookItem: LibraryItem = { kind: "book", pages: 96 };
// DVDの記録を作る
const dvdItem: LibraryItem = { kind: "dvd", minutes: 40 };
// どちらにもある種類を表示する
console.log(bookItem.kind, dvdItem.kind);
// => "book" "dvd"
```

<!-- ノート: LibraryItem には、本の形とDVDの形を縦棒でつないで書いています。本には96ページ、DVDには40分を記録しています。最後にそれぞれの kind を読むと、book と dvd が表示されます。 -->

---

# 種類を確かめる前には読めない

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本かDVDか分からない引数からページ数を読む
function readPages(item: LibraryItem): number {
  // DVDには pages が無いため、型のエラーになる
  return item.pages;
  // エラー: Property 'pages' does not exist on type 'LibraryItem'.
  // Property 'pages' does not exist on type '{ kind: "dvd"; minutes: number; }'.
}
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)です。説明とコード例は教材用に作成しています。

<!-- ノート: 引数にはDVDも来るため、そのまま pages を読むと型のエラーになります。kind を調べて本だと分かった場所で、pages を読むように直します。 -->

---

<!-- _class: summary -->
# まとめ

種類を表すリテラル型のプロパティを付け、形ごとに | でつなぎます。

<!-- ノート: 種類を表すリテラル型のプロパティを付け、形ごとに縦棒でつなぎます。 -->
