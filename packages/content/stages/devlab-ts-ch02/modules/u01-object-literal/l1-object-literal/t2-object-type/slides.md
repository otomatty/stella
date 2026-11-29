---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-functions-function-parameters]
id: 1-1-2
title: オブジェクトの型を引数に書く
takeaway: "オブジェクトの型は、波かっこの中にプロパティ名と型を並べて書きます。"
introduces: ["オブジェクトの型"]
requires: ["オブジェクト"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-2 オブジェクトの型を引数に書く

<!-- ノート: 町の図書室で、本の題名とページ数を案内文に表示します。 -->

---

# 本を関数に渡したい

案内文を作る関数には、題名とページ数の両方が必要です。
ページ数を渡し忘れていないか、実行する前に確かめたい場面です。

<!-- ノート: 本を渡して、海の図鑑は 240 ページです、という案内文を作ります。題名しか渡されなかった場合にも、そのまま処理を進めてよいでしょうか。 -->

---

# 覚えること

オブジェクトの型は、波かっこの中にプロパティ名と型を並べて書きます。

<!-- ノート: オブジェクトの型は、必要なプロパティと、それぞれの値の型を表します。title は string、pages は number と書きます。型の中では、プロパティをセミコロンで区切ります。 -->

---

# 引数に本の型を書く

```ts
// 本を受け取って、題名とページ数の案内文を返す関数
function formatBook(book: { title: string; pages: number }): string {
  // 本の二つの値を案内文に埋め込んで返す
  return `${book.title}は${book.pages}ページです`;
}
// 題名とページ数を渡して、案内文を表示する
console.log(formatBook({ title: "海の図鑑", pages: 240 }));
// => "海の図鑑は240ページです"
```

<!-- ノート: 引数 book のコロンの後ろに、オブジェクトの型を書きます。呼び出しでは、型に書いた二つのプロパティを持つ本を渡しています。値を書く側はカンマ、型を書く側はセミコロンです。 -->

---

# ページ数を渡し忘れると

先ほどの `formatBook` に、題名だけを渡します。

```ts
// ページ数のない本を渡して、型のエラーを確かめる
formatBook({ title: "海の図鑑" });
// エラー: Argument of type '{ title: string; }' is not assignable to parameter of type '{ title: string; pages: number; }'.
// Property 'pages' is missing in type '{ title: string; }' but required in type '{ title: string; pages: number; }'.
```

参考資料は[サバイバルTypeScript: オブジェクトの型注釈](https://typescriptbook.jp/reference/values-types-variables/object/type-annotation-of-objects)です。説明とコード例は教材用に作成しています。

<!-- ノート: エラーの詳細には、pages がないのに型では必要だと書かれています。引数の型に書いたプロパティが欠けると、TypeScript が呼び出しの誤りを知らせます。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトの型は、波かっこの中にプロパティ名と型を並べて書きます。

<!-- ノート: オブジェクトの型は、波かっこの中にプロパティ名と型を並べて書きます。 -->
