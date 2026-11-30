---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-annotation, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-type-inference, SRC-typescriptlang-handbook-everyday-types-20261130]
id: 2-1-2
title: 戻り値に型を書く
progressRevision: 2
takeaway: "引数のかっこの後ろに、コロンと戻り値の型を書きます。"
introduces: []
requires: ["関数", "引数", "戻り値", "型注釈", "number", "string", "return", "掛け算", "テンプレートリテラル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 戻り値に型を書く

<!-- ノート: この動画では、戻り値に型を書く方法を学びます。 -->

---

# 税額を受け取る側

商品にかかる税額を別の処理で使います。関数がどんな種類の値を返すかは、どこを見れば分かるでしょうか。

<!-- ノート: 飲み物を選ぶために、ボタンを押します。 関数でも、何が出てくるかに注目しましょう。 -->

---

# 覚えること

引数のかっこの後ろに、コロンと戻り値の型を書きます。

<!-- ノート: 引数のかっこが終わる位置を見ましょう。 中で返す値は、この型にそろえましょう。 -->

---

# 戻り値に型を書く

```ts
// 税抜価格を受け取って、税額を返す関数
function tax(price: number): number {
  // 値段に税率を掛けて返す
  return price * 0.08;
}
```

<!-- ノート: 税額を求める関数を、呼び出してみましょう。商品の価格として、250 を渡します。価格に税率を掛けた結果は、20 です。税額は数値なので、戻り値の型に合いました。 -->

---

# 返す値と型をそろえる

戻り値の型を `number` にした関数から文字列を返そうとすると、型の確認でエラーになります。

参考資料は[サバイバルTypeScript: 型注釈 (type-annotation)](https://typescriptbook.jp/reference/values-types-variables/type-annotation)です。コード例は教材用に作成しています。

<!-- ノート: 戻り値の型を `number` にした関数から文字列を返そうとすると、型の確認でエラーになります。 -->

---

<!-- _class: summary -->
# まとめ

引数のかっこの後ろに、コロンと戻り値の型を書きます。

<!-- ノート: 引数のかっこの後ろに、コロンと戻り値の型を書きます。 -->
