---
sourceRefs: [SRC-typescriptbook-statements-unknown, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-for-of, SRC-mdn-js-typeof, SRC-mdn-js-comparison-20261119]
id: 6-1-3
title: 要素ごとに型を確認する
takeaway: "readonly unknown[] の要素は、一つずつ型を確かめてから使います。"
introduces: []
requires: [unknown, void, in 演算子]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-3 要素ごとに型を確認する

<!-- ノート: 図書室の棚札候補から、文字列で届いたものだけを表示します。 -->

---

# 棚札候補の中に別の値が混ざる

棚札の候補は一覧で届きます。途中には棚の段数や、未入力を示す `null` が混ざることがあります。

<!-- ノート: 一覧の順番を保ったまま、棚札として使える候補を表示します。 -->

---

# 覚えること

readonly unknown[] の要素は、一つずつ型を確かめてから使います。

<!-- ノート: readonly unknown[] は、要素の型が unknown の読み取り専用配列です。この引数から要素を読み取れます。配列への追加や上書きは型検査で止まります。 -->

---

# 文字列の棚札だけ表示する

```ts
function showShelfTags(tags: readonly unknown[]): void {
  for (const tag of tags) {
    if (typeof tag === "string") {
      console.log(tag); // 文字列と確かめた棚札だけを表示
    }
  }
}
const shelfTags = ["S4", 6, "S8", null];
showShelfTags(shelfTags); // => S4、次の行に S8
```

<!-- ノート: for-of で先頭から一つずつ読みます。S4 と S8 は文字列なので表示します。6 と null では if の中に入らず、次の要素へ進みます。 -->

---

# 取り出した値の型を別に調べる

棚札の候補は、配列から取り出したあとに `typeof` で確認します。

第 5 単元で蔵書情報を調べたときも同じ順番でした。オブジェクトを確認し、`in` でキーが見つかったら、そのプロパティの値も `typeof` で確認します。

参考資料は[サバイバルTypeScriptの「unknown型」](https://typescriptbook.jp/reference/statements/unknown)、[サバイバルTypeScriptの「読み取り専用の配列」](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)、[サバイバルTypeScriptの「制御フロー分析と型ガードによる型の絞り込み」](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[サバイバルTypeScriptの「for-of文」](https://typescriptbook.jp/reference/statements/for-of)です。説明とコード例は教材用に作成しています。

<!-- ノート: 取り出せることと、文字列として使えることを順に調べます。配列の要素でも、オブジェクトから読んだプロパティでも同じです。 -->

---

<!-- _class: summary -->
# まとめ

readonly unknown[] の要素は、一つずつ型を確かめてから使います。

<!-- ノート: readonly unknown[] の要素は、一つずつ型を確かめてから使います。 -->
