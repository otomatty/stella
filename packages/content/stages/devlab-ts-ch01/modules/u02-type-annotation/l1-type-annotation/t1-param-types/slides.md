---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-annotation, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-any, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-number]
id: 2-1-1
title: 引数に型を書く
progressRevision: 2
takeaway: "引数の名前の後ろに、コロンと型を書きます。"
introduces: []
requires: ["関数", "引数", "型注釈", "string", "number", "戻り値", "return", "テンプレートリテラル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 引数に型を書く

<!-- ノート: この動画では、引数に型を書く方法を学びます。 -->

---

# 受付で名前を受け取る

受付の案内文を作るには、名前を関数に渡します。渡せる値の種類は、どこに書けばよいでしょうか。

<!-- ノート: 駐車場に、車がやってきました。 区画の印で、どちらに止められるかが分かります。 -->

---

# 覚えること

引数の名前の後ろに、コロンと型を書きます。

<!-- ノート: かっこの中に、引数の名前と型を書きます。 string は、文字列を受け取るという型注釈です。 -->

---

# 引数に型を書く

```ts
// 名前を受け取って、歓迎の文を返す関数
function welcome(name: string) {
  // 受け取った名前を歓迎の文に埋め込んで返す
  return `ようこそ、${name}！`;
}
```

<!-- ノート: 受付で名前を受け取り、歓迎の文を作りましょう。渡す「ミオ」は文字列です。引数に名前が入り、その名前を文の中に埋め込みます。名前に合った歓迎の文ができました。 -->

---

# 型を付け忘れると

この課題の設定では、型を書かずに引数を宣言すると、引数が暗黙に `any`（どんな種類の値も許す型）になってエラーが出ます。

参考資料は[サバイバルTypeScript: 型注釈 (type-annotation)](https://typescriptbook.jp/reference/values-types-variables/type-annotation)です。コード例は教材用に作成しています。

<!-- ノート: この課題の設定では、型を書かずに引数を宣言すると、引数が暗黙に `any`（どんな種類の値も許す型）になってエラーが出ます。 -->

---

<!-- _class: summary -->
# まとめ

引数の名前の後ろに、コロンと型を書きます。

<!-- ノート: 引数の名前の後ろに、コロンと型を書きます。 -->
