---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object]
id: 3-1-3
title: 後ろに書いたものが優先される
takeaway: "同じ名前のプロパティは、後ろに書いた値が残ります。"
introduces: []
requires: ["スプレッド構文"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-3 後ろに書いたものが優先される

<!-- ノート: 町の図書室に、本のページ数と棚の記号を直す連絡が届きました。 -->

---

# 修正の内容もオブジェクトで届いた

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 修正前の本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 届いた修正の内容を用意する
const fix = { pages: 320, shelf: "B-1" };
```

`pages` と `shelf` は、両方のオブジェクトにあります。
二つを重ねると、どちらの値が残るでしょうか。

<!-- ノート: book のページ数は 240、棚は A-3 です。fix には 320 と B-1 が入っています。題名の修正は届いていません。 -->

---

# 覚えること

同じ名前のプロパティは、後ろに書いた値が残ります。

<!-- ノート: スプレッド構文を二つ書くと、左から順にプロパティを写します。同じ名前があれば、後ろのオブジェクトから写した値に上書きされます。 -->

---

# 修正の内容を後ろに書く

```ts
// 本を写してから、修正の内容を重ねる
const revised = { ...book, ...fix };
// 題名を表示する
console.log(revised.title);
// => "海の図鑑"
// 修正後のページ数を表示する
console.log(revised.pages);
// => 320
// 修正後の棚の記号を表示する
console.log(revised.shelf);
// => "B-1"
```

<!-- ノート: pages と shelf は、後ろに書いた fix の値になります。fix に title はないので、book から写した海の図鑑がそのまま残ります。 -->

---

# 順番を逆にして確かめる

```ts
// 修正の内容を写してから、元の本を重ねる
const reversed = { ...fix, ...book };
// 題名を表示する
console.log(reversed.title);
// => "海の図鑑"
// 後ろの本から写したページ数を表示する
console.log(reversed.pages);
// => 240
// 後ろの本から写した棚の記号を表示する
console.log(reversed.shelf);
// => "A-3"
```

参考資料は[サバイバルTypeScript: オブジェクトのスプレッド構文](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 順番を逆にすると、pages と shelf は book の値で上書きされます。この例では、三つのプロパティの値がすべて元の本と同じになります。 -->

---

<!-- _class: summary -->
# まとめ

同じ名前のプロパティは、後ろに書いた値が残ります。

<!-- ノート: 同じ名前のプロパティは、後ろに書いた値が残ります。 -->
