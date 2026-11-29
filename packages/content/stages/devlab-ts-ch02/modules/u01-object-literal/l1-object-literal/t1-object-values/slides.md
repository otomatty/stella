---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-values-types-variables-object-properties-of-objects]
id: 1-1-1
title: オブジェクトで値をまとめる
takeaway: "オブジェクトにまとめた値は、ドットとプロパティ名で取り出します。"
introduces: ["オブジェクト", "オブジェクトリテラル"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-1 オブジェクトで値をまとめる

<!-- ノート: 町の図書室で、本の題名とページ数を記録します。 -->

---

# どの本のページ数か

```ts
// 本の題名を用意する
const title = "海の図鑑";
// 本のページ数を用意する
const pages = 240;
```

別々の変数では、本が増えると題名とページ数の対応を追いにくくなります。

<!-- ノート: 海の図鑑という題名と、240 というページ数を別々に持っています。本が増えると、どの題名とページ数が組なのかを確かめる必要があります。 -->

---

# 覚えること

オブジェクトにまとめた値は、ドットとプロパティ名で取り出します。

<!-- ノート: 名前を付けた値をまとめて持つものを、オブジェクトと呼びます。波かっこの中にプロパティ名と値を書く形が、オブジェクトリテラルです。 -->

---

# 本の情報を一つにまとめる

```ts
// 題名とページ数を持つ本を用意する
const book = { title: "海の図鑑", pages: 240 };
// 本の題名を表示する
console.log(book.title);
// => "海の図鑑"
// 本のページ数を表示する
console.log(book.pages);
// => 240
```

<!-- ノート: title の値は海の図鑑、pages の値は 240 です。プロパティ名と値はコロンで結び、プロパティ同士はカンマで区切ります。book の後ろにドットと名前を書くと、その値を取り出せます。 -->

---

# 取り出した値を確かめる

`book.title` は文字列の `"海の図鑑"`、`book.pages` は数値の `240` です。
ドットの後ろには、取り出すプロパティの名前を書きます。

参考資料は[サバイバルTypeScript: オブジェクトの型注釈](https://typescriptbook.jp/reference/values-types-variables/object/type-annotation-of-objects)です。説明とコード例は教材用に作成しています。

<!-- ノート: 題名を取り出すときは title、ページ数を取り出すときは pages を書きます。どちらも同じ book に入っている値です。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトにまとめた値は、ドットとプロパティ名で取り出します。

<!-- ノート: オブジェクトにまとめた値は、ドットとプロパティ名で取り出します。 -->
