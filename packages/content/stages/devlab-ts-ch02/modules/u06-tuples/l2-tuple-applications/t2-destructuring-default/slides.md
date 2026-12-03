---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-mdn-js-string-split-20261203, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-tuple, SRC-mdn-js-destructuring-20261203, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess]
id: 6-2-2
title: 取り出せないときの値を決める
takeaway: "分割代入の変数に = で既定値を書くと、要素が無いときにその値が入ります。"
introduces: ["既定値"]
requires: ["split", "分割代入", "タプル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-2 取り出せないときの値を決める

<!-- ノート: 町の図書室の棚のラベルには、段の番号が書かれていないものもあります。 -->

---

# 二つ取り出せるとは限らない

`"A-3"` を分けると二つですが、`"A"` を分けると一つです。
`const [shelf, level] = label.split("-");` で取り出すと、
課題の設定では両方の型が `string | undefined` になります。

<!-- ノート: split の結果は string[] です。タプルと違い、型には個数が決まっていません。要素がないときも、棚と段を文字列の組として返したい場面です。 -->

---

# 覚えること

分割代入の変数に = で既定値を書くと、要素が無いときにその値が入ります。

<!-- ノート: 取り出した値が undefined のときに使う値を、既定値と呼びます。変数の名前の後ろにイコールと値を書きます。今回は、棚と段に「なし」という文字列を用意します。 -->

---

# 要素がなければ「なし」にする

```ts
// 棚のラベルから、棚と段の組を返す関数
function parseLabel(label: string): [string, string] {
  // 要素がなければ「なし」を入れて取り出す
  const [shelf = "なし", level = "なし"] = label.split("-");
  // 二つの文字列を組にして返す
  return [shelf, level];
}
// 棚と段がある場合を表示する
console.log(parseLabel("A-3"));
// => ["A", "3"]
// 段がない場合を表示する
console.log(parseLabel("A"));
// => ["A", "なし"]
```

<!-- ノート: shelf と level の型は、どちらも string になります。A-3 では両方の要素があるので、その値を使います。A では二つ目がないため、level にだけ既定値が入ります。 -->

---

# 既定値を外すと

先ほどの `parseLabel` から、既定値を外します。

```ts
// 同じ戻り値の型で、既定値のない場合を確かめる関数
function parseLabel(label: string): [string, string] {
  // 要素がない可能性を残したまま取り出す
  const [shelf, level] = label.split("-");
  // 両方の要素で、undefined を返す可能性がエラーになる
  return [shelf, level];
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

参考資料は[サバイバルTypeScript: 配列の分割代入](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 課題では strict と noUncheckedIndexedAccess が有効です。表示したエラーは shelf と level のそれぞれに出ます。戻り値には二つの文字列が必要ですが、どちらも undefined の可能性が残っています。 -->

---

<!-- _class: summary -->
# まとめ

分割代入の変数に = で既定値を書くと、要素が無いときにその値が入ります。

<!-- ノート: 分割代入の変数に = で既定値を書くと、要素が無いときにその値が入ります。 -->
