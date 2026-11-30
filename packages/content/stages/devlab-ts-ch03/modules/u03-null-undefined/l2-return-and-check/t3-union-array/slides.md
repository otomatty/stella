---
sourceRefs: [SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-array-filter, SRC-mdn-js-array-join]
id: 3-2-3
title: 無いかもしれない要素の配列を書く
takeaway: "ユニオン型をかっこで囲んで [] を付けると、要素ごとに候補の型を持つ配列になります。"
introduces: []
requires: ["ユニオン型","null","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-3 無いかもしれない要素の配列を書く

<!-- ノート: 蔵書の題名を、読み取り専用の配列で扱います。題名が入っていない要素を除き、一覧の表示を作ります。 -->

---

# 題名がない要素も一覧に含まれる

蔵書の題名を一覧にすると、まだ題名がない要素も並びます。配列全体は存在し、一部の要素に値がありません。

<!-- ノート: 配列の二番目には、題名の代わりに undefined が入っています。文字列だけを要素にする型では、この記録を配列に入れられません。 -->

---

# 覚えること

ユニオン型をかっこで囲んで [] を付けると、要素ごとに候補の型を持つ配列になります。

<!-- ノート: 一つの要素が取り得る型をユニオン型で書き、丸かっこで囲みます。その外側に角かっこを付けると、各要素がその候補を持つ配列になります。 -->

---

# 未入力を除いて題名をつなぐ

```ts
// 各要素が文字列かundefinedの配列
const catalogTitles: readonly (string | undefined)[] = ["海の本", undefined, "森の本"];
// undefinedでない要素を新しい配列に残す
const listedTitles = catalogTitles.filter((title) => title !== undefined);
// 残した題名を表示する
console.log(listedTitles.join("、"));
// => "海の本、森の本"
```

<!-- ノート: catalogTitles の二番目の要素は undefined です。filter で undefined ではない要素を残すと、二つの題名が残ります。join で読点を挟んでつなぎ、海の本、森の本と表示します。 -->

---

# 文字列だけの配列に未入力を入れると

```ts
// この型は文字列の要素しか持てない
const catalogTitles: readonly string[] = ["海の本", undefined];
// エラー: Type 'undefined' is not assignable to type 'string'.
```

`readonly string[] | undefined` は、配列そのものが無い場合を表します。要素に不在を入れたい今回の型とは違います。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)
- [サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

<!-- ノート: この配列の型は、要素を string だけに限定しています。二番目の undefined がその型に合わないため、エラーになります。要素の型を文字列か undefined にして、丸かっこで囲みます。 -->

---

<!-- _class: summary -->
# まとめ

ユニオン型をかっこで囲んで [] を付けると、要素ごとに候補の型を持つ配列になります。

<!-- ノート: ユニオン型を丸かっこで囲み、その後ろに角かっこを付けます。各要素が候補の型を持つ配列になります。 -->

