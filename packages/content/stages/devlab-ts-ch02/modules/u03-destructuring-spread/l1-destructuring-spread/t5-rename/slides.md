---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects]
id: 3-1-5
title: 取り出すときに名前を付け替える
takeaway: "分割代入でコロンの後ろに名前を書くと、その名前の変数に取り出せます。"
introduces: []
requires: ["分割代入"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-5 取り出すときに名前を付け替える

<!-- ノート: 町の図書室で、棚に貼る札の文字に本の題名を使います。 -->

---

# 札の文字として題名を使いたい

```ts
// 題名、ページ数、棚の記号を持つ本の型
type Book = { title: string; pages: number; shelf: string };
// 札に載せる本を用意する
const book: Book = { title: "海の図鑑", pages: 240, shelf: "A-3" };
```

本の題名は `title` プロパティにあります。
札に使う文字は、`label` という変数名で扱いたい場面です。

<!-- ノート: 本のプロパティ名は title のまま使います。そこから取り出す値には、札の文字だと分かる label という名前を付けたいところです。 -->

---

# 覚えること

分割代入でコロンの後ろに名前を書くと、その名前の変数に取り出せます。

<!-- ノート: コロンの左に取り出すプロパティ名、右に新しい変数名を書きます。この位置で右に書くのは型ではありません。 -->

---

# title の値を label に取り出す

```ts
// 題名を label という名前の変数に取り出す
const { title: label } = book;
// 札に使う文字を表示する
console.log(label);
// => "海の図鑑"
```

`title` はプロパティ名、`label` は作られる変数名です。
`label` の型は、`title` の値と同じ `string` です。

<!-- ノート: book.title の値を、label に取り出しています。label は文字列の海の図鑑です。本のプロパティの名前を書き換える操作ではありません。 -->

---

# title という変数は作られない

先ほど作った変数は `label` です。`title` という変数は作られていません。

```ts
// 作られていない変数を表示しようとして、エラーを確かめる
console.log(title);
// エラー: Cannot find name 'title'.
```

参考資料は[サバイバルTypeScript: オブジェクトの分割代入](https://typescriptbook.jp/reference/values-types-variables/object/destructuring-assignment-from-objects)です。説明とコード例は教材用に作成しています。

<!-- ノート: label は使えますが、title という変数はありません。エラーは title という名前が見つからないことを知らせています。分割代入のコロンの右に書いた名前で使います。 -->

---

<!-- _class: summary -->
# まとめ

分割代入でコロンの後ろに名前を書くと、その名前の変数に取り出せます。

<!-- ノート: 分割代入でコロンの後ろに名前を書くと、その名前の変数に取り出せます。 -->
