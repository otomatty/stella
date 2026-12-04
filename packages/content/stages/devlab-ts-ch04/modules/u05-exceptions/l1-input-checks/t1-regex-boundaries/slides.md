---
sourceRefs: [SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204]
id: 5-1-1
title: 文字列全体を照合する
takeaway: "棚札が A と数字 1 桁だけでできているかは、^ と $ で両端を指定して調べます。"
introduces: [アンカー]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-1 文字列全体を照合する

<!-- ノート: 町の図書室で、端末に入力された棚札の形を確かめます。 -->

---

# 棚札には決まった形がある

A 区画の棚札は A のあとに半角数字が 1 桁続きます。
「A4」は受け付けますが、「XA4」や「A42」は別の形です。

<!-- ノート: 棚札を読み取るときは、前や後ろに余計な文字が付いていないかも確認します。 -->

---

# 覚えること

棚札が A と数字 1 桁だけでできているかは、^ と $ で両端を指定して調べます。

正規表現は、照合する文字の並びを記号で表したものです。
この例では、照合する形を `/…/` の内側に書きます。
`^` は入力の先頭、`$` は末尾を指定するアンカー（照合する位置を指定する記号）です。
`A` は文字の A、`\d` は半角数字 1 桁に一致します。

<!-- ノート: この例の二つのアンカーは、照合の開始と終了を入力の両端に固定します。 -->

---

# 棚札を両端まで確かめる

```ts
function fitsShelfTag(text: string): boolean {
  return /^A\d$/.test(text); // 入力が棚札の形に合うか調べる
}
console.log(fitsShelfTag("A4")); // => true
console.log(fitsShelfTag("XA4")); // => false
console.log(fitsShelfTag("A42")); // => false
```

<!-- ノート: test は一致する箇所があれば true を返します。両端を指定したので、入力全体が A と数字 1 桁でできているときだけ一致します。 -->

---

# 先頭と末尾の指定を外すと結果が変わる

| 入力 | `/A\d/` | `/^A\d$/` |
| --- | --- | --- |
| `"A4"` | true | true |
| `"XA4"` | true | false |
| `"A42"` | true | false |

参考資料は[サバイバルTypeScript: 発展問題 正規表現（RegExp） (regexp)](https://typescriptbook.jp/reference/builtin-api/regexp)、[Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)、[Input boundary assertion: ^, $](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)です。説明とコード例は教材用に作成しています。

<!-- ノート: 両端の指定がなければ、どの入力も中に A4 を含むので一致します。先頭の指定は前に X が付く入力を、末尾の指定はあとに数字が続く入力を除きます。 -->

---

<!-- _class: summary -->
# まとめ

棚札が A と数字 1 桁だけでできているかは、^ と $ で両端を指定して調べます。

<!-- ノート: 棚札が A と数字 1 桁だけでできているかは、^ と $ で両端を指定して調べます。 -->
