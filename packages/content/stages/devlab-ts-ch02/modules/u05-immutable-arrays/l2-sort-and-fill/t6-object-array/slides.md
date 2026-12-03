---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-mdn-js-array-sort-20261203, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
id: 5-2-6
title: オブジェクトの配列を並べ替える
takeaway: "オブジェクトの配列は、比較関数でプロパティを比べて並べ替えます。"
introduces: []
requires: ["比較関数","sort","読み取り専用の配列","型エイリアス"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-6 オブジェクトの配列を並べ替える

<!-- ノート: 町の図書室で、返却棚の本をページ数の少ない順に案内します。 -->

---

# 薄い本から探せる一覧にしたい

本の情報には、題名とページ数が入っています。
題名ではなく、ページ数の少ない本から表示したい場面です。
本全体を並べ替えるとき、どの値を比べればよいでしょうか。

<!-- ノート: 海の図鑑は240ページ、星の地図は120ページ、森の手紙は180ページです。題名とページ数の組を保ちながら、ページ数で順番を決めます。 -->

---

# 覚えること

オブジェクトの配列は、比較関数でプロパティを比べて並べ替えます。

<!-- ノート: 引数が readonly Book[] なら、配列の各要素は Book です。比較関数の a と b も本なので、それぞれの pages を取り出して引きます。配列をコピーしてから並べ替えれば、元の本の並びは残ります。 -->

---

# ページ数を比べる関数を書く

```ts
// 題名とページ数を持つ本の型を定義する
type Book = { title: string; pages: number };
// 読み取り専用の本の配列を受け取る関数
function sortByPages(books: readonly Book[]): Book[] {
  // コピーを作り、ページ数の少ない順に並べ替えて返す
  return [...books].sort((a, b) => a.pages - b.pages);
}
```

<!-- ノート: a と b は数値ではなく Book です。a.pages と b.pages は number なので、前に使った数値の比較と同じように引き算できます。返す配列の型は Book[] です。 -->

---

# 題名の並びで結果を確かめる

```ts
// 返却順に本の一覧を用意する
const books: readonly Book[] = [
  // 最初に返ってきた本
  { title: "海の図鑑", pages: 240 },
  // 二番目に返ってきた本
  { title: "星の地図", pages: 120 },
  // 三番目に返ってきた本
  { title: "森の手紙", pages: 180 },
];
// ページ数で並べ替えた結果を題名だけで表示する
console.log(sortByPages(books).map((book) => book.title));
// => ["星の地図", "森の手紙", "海の図鑑"]
// 元の返却順を題名だけで表示する
console.log(books.map((book) => book.title));
// => ["海の図鑑", "星の地図", "森の手紙"]
```

参考資料は[サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 120ページ、180ページ、240ページの順に並びます。map は結果を見やすくするために題名を取り出しています。この処理は本のプロパティを書き換えず、コピーした配列の順番だけを変えています。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトの配列は、比較関数でプロパティを比べて並べ替えます。

<!-- ノート: オブジェクトの配列は、比較関数でプロパティを比べて並べ替えます。 -->
