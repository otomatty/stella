---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
id: 2-1-3
title: 値があるかを確かめる
takeaway: "値があるかどうかは、undefined と比べて確かめます。"
introduces: []
requires: ["オプションプロパティ"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-3 値があるかを確かめる

<!-- ノート: 町の図書室で、本が返ってきたかどうかに応じて案内文を作ります。 -->

---

# 日付の有無で文を変えたい

返した日があれば、「海の図鑑は12月5日に返却済みです」。
無ければ、「海の図鑑は貸出中です」。
記録に応じて、作る文を分けたい場面です。

<!-- ノート: 日付の代わりを入れるだけでなく、文の後半も変えます。返した日のある記録と、まだ無い記録を分けて扱います。 -->

---

# 覚えること

値があるかどうかは、undefined と比べて確かめます。

<!-- ノート: returnedOn が undefined と等しくないかを、if の条件に書きます。この条件が成り立つときは、返した日が文字列で入っています。 -->

---

# 日付がある場合の文を分ける

```ts
// 返した日が無くてもよい貸出の型を定義する
type Loan = { title: string; returnedOn?: string };
// 貸出の記録に応じた案内文を返す関数
function describeLoan(loan: Loan): string {
  // 返した日があるかを確かめる
  if (loan.returnedOn !== undefined) {
    // 日付があるときは、返却済みの文を返す
    return `${loan.title}は${loan.returnedOn}に返却済みです`;
  }
  // 日付が無いときは、貸出中の文を返す
  return `${loan.title}は貸出中です`;
}
```

<!-- ノート: if の中では、loan.returnedOn の型が string になります。undefined ではないと確かめたためです。日付が無いときは if の中に入らず、最後の return で貸出中の文を返します。 -->

---

# 二つの案内文を確かめる

```ts
// 日付のある記録から案内文を作る
console.log(describeLoan({ title: "海の図鑑", returnedOn: "12月5日" }));
// => "海の図鑑は12月5日に返却済みです"
// 日付のない記録から案内文を作る
console.log(describeLoan({ title: "海の図鑑" }));
// => "海の図鑑は貸出中です"
```

`=== undefined` と書けば、値が無いときを先に扱えます。

参考資料は[サバイバルTypeScript: オブジェクトの型のオプションプロパティ](https://typescriptbook.jp/reference/values-types-variables/object/optional-property)、[サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)です。説明とコード例は教材用に作成しています。

<!-- ノート: 題名は同じでも、返した日があるかどうかで文が変わります。比較する相手を undefined にすると、文字列の日付がある場合と無い場合を分けられます。 -->

---

<!-- _class: summary -->
# まとめ

値があるかどうかは、undefined と比べて確かめます。

<!-- ノート: 値があるかどうかは、undefined と比べて確かめます。 -->
