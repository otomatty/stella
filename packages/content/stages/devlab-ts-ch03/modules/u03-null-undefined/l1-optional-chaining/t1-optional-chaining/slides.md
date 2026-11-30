---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptlang-handbook-everyday-types-20261130, SRC-mdn-js-string-length-20261130, SRC-typescriptbook-values-types-variables-string]
id: 3-1-1
title: 無いかもしれない値のプロパティを読む
takeaway: "?. でプロパティを読むと、値が undefined のときは読み取りを止めて undefined になります。"
introduces: ["?.","オプショナルチェーン"]
requires: ["ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-1 無いかもしれない値のプロパティを読む

<!-- ノート: 入力途中の蔵書について、題名の文字数を表示します。まだ題名を入れていない記録も扱います。 -->

---

# 題名が未入力でも文字数を表示する

蔵書の入力途中には、題名がまだない記録もあります。題名の文字数を表示するとき、未入力の記録も扱う必要があります。

<!-- ノート: 題名がある記録なら、length で文字数を読めます。未入力の記録では題名が undefined なので、同じ読み方はできません。 -->

---

# 覚えること

?. でプロパティを読むと、値が undefined のときは読み取りを止めて undefined になります。

<!-- ノート: 疑問符とドットを続ける書き方を、オプショナルチェーンと呼びます。値が undefined なら、プロパティを読まずに undefined になります。代わりに0を使うには、疑問符を二つ続けた記号の右に0を書きます。 -->

---

# 題名の文字数を数え、未入力なら0にする

```ts
// 題名が未入力の場合も受け取る
function titleWidth(bookTitle: string | undefined): number {
  // 題名があれば文字数を読み、なければ0を使う
  return bookTitle?.length ?? 0;
}
// 入力済みと未入力を確かめる
console.log(titleWidth("海の本"), titleWidth(undefined));
// => 3 0
```

<!-- ノート: 海の本を渡すと、length の値を読んで3を返します。undefined を渡すと読み取りが止まり、結果も undefined になります。その場合は、後ろに書いた0が使われます。 -->

---

# 未入力かもしれない題名の長さを読むと

```ts
// 未入力かもしれない題名を受け取る
function titleWidth(bookTitle: string | undefined): number {
  // 直接読むと、題名がない場合を扱えない
  return bookTitle.length;
  // エラー: 'bookTitle' is possibly 'undefined'.
}
```

`bookTitle.length` は常に題名がある前提です。`?.` を使うと、値が無い場合にその読み取りを行わずに済みます。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)
- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)

<!-- ノート: bookTitle には undefined の可能性があるため、直接 length を読めません。ドットの前に疑問符を付けると、題名がない場合の読み取りを止められます。戻り値を数値にそろえるため、さらに代わりの0を指定します。 -->

---

<!-- _class: summary -->
# まとめ

?. でプロパティを読むと、値が undefined のときは読み取りを止めて undefined になります。

<!-- ノート: 値が undefined なら、オプショナルチェーンはプロパティの読み取りを止めます。その結果も undefined です。 -->
