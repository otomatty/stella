---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-functions-function-declaration]
id: 1-1-3
title: オブジェクトを作って返す
takeaway: "オブジェクトを返す関数は、戻り値の型にオブジェクトの型を書きます。"
introduces: []
requires: ["オブジェクト", "オブジェクトの型", "オブジェクトリテラル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-3 オブジェクトを作って返す

<!-- ノート: 町の図書室で、入力された題名とページ数から本の情報を作ります。 -->

---

# 入力された値を一緒に返したい

題名とページ数を関数で受け取ります。
呼び出した側へ、どちらの値も返すにはどう書くでしょうか。

<!-- ノート: 題名は海の図鑑、ページ数は 240 と入力されました。呼び出した側でも、この二つを同じ本の情報として使います。 -->

---

# 覚えること

オブジェクトを返す関数は、戻り値の型にオブジェクトの型を書きます。

<!-- ノート: 引数を囲む丸かっこの後ろに、コロンとオブジェクトの型を書きます。返す本には、文字列の title と数値の pages が必要です。 -->

---

# 本のオブジェクトを返す

```ts
// 題名とページ数を受け取って、本を返す関数
function buildBook(title: string, pages: number): { title: string; pages: number } {
  // 引数の値を、本のプロパティに入れて返す
  return { title: title, pages: pages };
}
```

<!-- ノート: 戻り値の型の波かっこには、それぞれのプロパティの型を書きます。return の波かっこには、実際に返す値を書きます。title コロン title の左はプロパティ名、右は引数の値です。 -->

---

# 返ってきた本を確かめる

```ts
// 関数が返した本を受け取る
const book = buildBook("海の図鑑", 240);
// 返ってきた本の題名を表示する
console.log(book.title);
// => "海の図鑑"
// 返ってきた本のページ数を表示する
console.log(book.pages);
// => 240
```

参考資料は[サバイバルTypeScript: オブジェクトの型注釈](https://typescriptbook.jp/reference/values-types-variables/object/type-annotation-of-objects)です。説明とコード例は教材用に作成しています。

<!-- ノート: buildBook が返した値を book に入れます。返ってきたのはオブジェクトなので、ドットで題名とページ数を取り出せます。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトを返す関数は、戻り値の型にオブジェクトの型を書きます。

<!-- ノート: オブジェクトを返す関数は、戻り値の型にオブジェクトの型を書きます。 -->
