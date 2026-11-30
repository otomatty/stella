---
sourceRefs: [SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-string-function, SRC-typescriptbook-values-types-variables-boolean]
id: 1-1-1
title: 文字列か数値を受け取る
takeaway: "引数の型を string | number にすると、文字列でも数値でも受け取れます。"
introduces: ["ユニオン型"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-1 文字列か数値を受け取る

<!-- ノート: 町の図書室で、会員番号を受付票に印刷します。数字だけの番号と、英字を含む番号を同じ関数で扱います。 -->

---

# 文字列の会員番号も数値の会員番号も印刷する

町の図書室には、数字だけの会員番号と、英字を含む会員番号があります。どちらも受付票に印刷したい場面です。

<!-- ノート: 28 は数値、R-8 は文字列として記録されています。引数を文字列だけにすると、数値の28をそのまま渡せません。 -->

---

# 覚えること

引数の型を string | number にすると、文字列でも数値でも受け取れます。

<!-- ノート: 複数の型を縦棒でつないだものを、ユニオン型と呼びます。string と number をつなぐと、文字列か数値のどちらかを受け取れます。二つの値を同時に受け取るという意味ではありません。 -->

---

# 二種類の会員番号を受付票にする

```ts
// どちらの会員番号も受付票の文字列にする
function memberTicket(memberCode: string | number): string {
  // 文字列にそろえて受付票の文を作る
  return `会員番号: ${String(memberCode)}`;
}
// 数値と文字列の両方を渡す
console.log(memberTicket(28), memberTicket("R-8"));
// => "会員番号: 28" "会員番号: R-8"
```

<!-- ノート: memberTicket に、数値の28と文字列のR-8を順に渡しています。関数の中では String で文字列にそろえ、会員番号という文字を付けます。どちらも受付票に使う文字列になりました。 -->

---

# 会員番号に真偽値は渡せない

```ts
// 文字列か数値の会員番号だけを受け取る
function memberTicket(memberCode: string | number): string {
  // 会員番号を文字列にする
  return `会員番号: ${String(memberCode)}`;
}
// 真偽値は受け取れる型に含まれない
console.log(memberTicket(true));
// エラー: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.
```

`|` で挙げていない `boolean` は渡せません。数値を渡しても引数自体が文字列になるわけではなく、`String()` の戻り値が文字列になります。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: true は真偽値なので、文字列と数値だけを受け取る引数には渡せません。ここには、28やR-8のような会員番号を渡します。 -->

---

<!-- _class: summary -->
# まとめ

引数の型を string | number にすると、文字列でも数値でも受け取れます。

<!-- ノート: 引数の型に string と number を縦棒でつなぐと、文字列でも数値でも受け取れます。 -->

