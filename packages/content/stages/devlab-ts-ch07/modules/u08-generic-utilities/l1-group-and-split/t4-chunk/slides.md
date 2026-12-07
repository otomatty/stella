---
sourceRefs: [SRC-mdn-js-array-slice-20261203, SRC-mdn-js-for-20261204, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-mdn-js-array-push]
id: 8-1-4
title: 決まった個数ずつ区切る
takeaway: "添字 i を size ずつ進め、items.slice(i, i + size) で切り出すと、決まった冊数ずつの段に区切れます。"
introduces: []
requires: [型変数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 8-1-4 決まった個数ずつ区切る

<!-- ノート: 町の図書室で、七冊の本を三冊ずつの段に区切って棚に並べます。 -->

---

# 三冊ずつの段に並べる

本の一覧に 7 冊あります。
棚の一段には 3 冊まで並べられるので、3 冊・3 冊・1 冊の段に区切りたい場面です。

<!-- ノート: 最後の段は、残りの一冊だけになります。 -->

---

# 覚えること

添字 i を size ずつ進め、items.slice(i, i + size) で切り出すと、決まった冊数ずつの段に区切れます。

slice の終わりの位置は、切り出しに含まれません。

<!-- ノート: i が 0、3、6 と進み、そのたびに size 冊を切り出します。 -->

---

# 段に区切る関数

```ts
function rowsOf<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}
```

<!-- ノート: rows は T の配列を段として並べる配列なので、型は T の配列の配列です。 -->

---

# 7 冊を区切る

```ts
type Book = { id: number };
declare const books: Book[]; // id が 1〜7 の 7 冊
const shelf = rowsOf(books, 3);
console.log(shelf.map((row) => row.length)); // => [ 3, 3, 1 ]
```

参考資料は[MDN「Array.prototype.slice()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)、[MDN「for」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Statements/for)、[サバイバルTypeScript「配列の型注釈」](https://typescriptbook.jp/reference/values-types-variables/array/type-annotation-of-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: i が 0、3、6 のとき、slice が 3 冊、3 冊、残りの 1 冊を切り出します。 -->

---

<!-- _class: summary -->
# まとめ

添字 i を size ずつ進め、items.slice(i, i + size) で切り出すと、決まった冊数ずつの段に区切れます。

<!-- ノート: 添字 i を size ずつ進め、items.slice(i, i + size) で切り出すと、決まった冊数ずつの段に区切れます。 -->
