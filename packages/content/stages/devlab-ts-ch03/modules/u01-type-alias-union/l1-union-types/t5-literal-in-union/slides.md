---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-union, SRC-mdn-js-strict-equality, SRC-mdn-js-number-tofixed, SRC-typescriptbook-values-types-variables-string]
id: 1-1-5
title: 決まった値と比べて分ける
takeaway: "特定の値を === で確かめて返すと、そのあとは残りの候補として扱えます。"
introduces: []
requires: ["ユニオン型","リテラル型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-5 決まった値と比べて分ける

<!-- ノート: 蔵書のページ数を表示します。数え終えていない本には、数値の代わりに未調査という値が入っています。 -->

---

# 未調査のページ数を数値と分ける

蔵書のページ数には、数え終えていない記録もあります。分かっている冊子だけ、ページ数を使って表示を作ります。

<!-- ノート: 96という数値なら、ページ数として表示できます。未調査という文字列も混ざるので、すべてに数値の操作を使うことはできません。 -->

---

# 覚えること

特定の値を === で確かめて返すと、そのあとは残りの候補として扱えます。

<!-- ノート: 型の候補は、特定の値と比べることでも絞れます。未調査かどうかを確かめれば、一致しない側には数値だけが残ります。 -->

---

# 調査済みのページ数に単位を付ける

```ts
// ページ数の未調査を型に含める
type PageCount = number | "未調査";
// 調査済みのときだけ数値の操作を使う
const pageCaption = (pages: PageCount): string =>
  pages === "未調査" ? pages : `${pages.toFixed(0)}ページ`;
// 両方の場合を表示する
console.log(pageCaption(96), pageCaption("未調査"));
// => "96ページ" "未調査"
```

<!-- ノート: 条件演算子で、pages が未調査と一致するかを確かめます。一致した側では、その文字列を返します。一致しない側では toFixed を使うので、96は96ページという表示になります。 -->

---

# 閲覧階の候補にない4は入れられない

```ts
// 数値のリテラル型も候補にできる
type ReadingFloor = 1 | 2 | 3;
// 候補に含まれない階は入れられない
const readingFloor: ReadingFloor = 4;
// エラー: Type '4' is not assignable to type 'ReadingFloor'.
```

数値のリテラル型 `1 | 2 | 3` も、並べた値だけを受け付けます。`number` と書いた場合と違い、4は含まれません。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: ReadingFloor が受け取れる値は、1、2、3のいずれかです。4は数値でも候補にないため、型のエラーになります。指定する階を、候補にある値に直します。 -->

---

<!-- _class: summary -->
# まとめ

特定の値を === で確かめて返すと、そのあとは残りの候補として扱えます。

<!-- ノート: 特定の値と等しいかを確かめて返すと、そのあとは残りの候補として扱えます。 -->

