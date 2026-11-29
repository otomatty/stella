---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object]
id: 3-1-2
title: 一部だけ変えたコピーを作る
takeaway: "スプレッド構文で写したあとにプロパティを書くと、その値だけを変えたコピーになります。"
introduces: ["スプレッド構文"]
requires: ["オブジェクトリテラル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-2 一部だけ変えたコピーを作る

<!-- ノート: 町の図書室で本のページ数を数え直したところ、320 ページあると分かりました。 -->

---

# 元の本を残してページ数を直したい

q02 では、プロパティを一つずつ写して新しい本を作りました。

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 修正前の本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
// 題名と棚を写し、ページ数だけを直す
const revised = { title: book.title, pages: 320, shelf: book.shelf };
```

プロパティが増えると、写す部分も長くなります。

<!-- ノート: 元の book は残したまま、ページ数だけを直した本が欲しい場面です。変えない title と shelf も、一つずつ書いて写しています。 -->

---

# 覚えること

スプレッド構文で写したあとにプロパティを書くと、その値だけを変えたコピーになります。

<!-- ノート: オブジェクトリテラルの中で、三つのドットを付けてプロパティを写す書き方がスプレッド構文です。この本では title、pages、shelf が写ります。そのあとで pages を指定します。 -->

---

# 写したあとにページ数を書く

先ほどの `revised` を作る行を書き換えます。

```ts
// 本のプロパティを写し、ページ数だけを直す
const revised = { ...book, pages: 320 };
// 修正した本のページ数を表示する
console.log(revised.pages);
// => 320
```

`...book` が本のプロパティをすべて写し、そのあとに書いた `pages` が `320` になります。

<!-- ノート: 三つのプロパティを写したあとで、pages の値を 320 にしています。元の book のプロパティへ代入する行はありません。 -->

---

# 元の本とコピーを確かめる

```ts
// 元の本のページ数を表示する
console.log(book.pages);
// => 240
// 新しい本のページ数を表示する
console.log(revised.pages);
// => 320
// 題名が元の本と同じか確かめる
console.log(revised.title === book.title);
// => true
// 棚の記号が元の本と同じか確かめる
console.log(revised.shelf === book.shelf);
// => true
```

参考資料は[サバイバルTypeScript: オブジェクトのスプレッド構文](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: book.pages は 240 のままです。revised.pages は 320 になり、題名の海の図鑑と棚の A-3 は元と同じ値です。 -->

---

<!-- _class: summary -->
# まとめ

スプレッド構文で写したあとにプロパティを書くと、その値だけを変えたコピーになります。

<!-- ノート: スプレッド構文で写したあとにプロパティを書くと、その値だけを変えたコピーになります。 -->
