---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-release-notes-5-5-20261205, SRC-mdn-js-typeof, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-array-iterative-methods-20261205, SRC-mdn-js-array-filter]
id: 9-2-1
title: 絞った要素型で配列を返す
takeaway: "filter に型述語を持つ関数を渡すと、残した要素の型も絞り込まれます。"
introduces: []
requires: [型述語, 型ガード関数, コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-2-1 絞った要素型で配列を返す

<!-- ノート: 町の図書室で、読み取った値の中から棚番号だけを取り出します。 -->

---

# 混ざった入力から棚番号だけを残したい

入力には、棚番号の数値と文字の棚札が混ざっています。
受け取った一覧の中から、計算に使える数値だけを取り出します。

<!-- ノート: 一覧全体を確認したときは、一つでも型が違えば受け付けませんでした。ここでは数値の項目だけを残します。 -->

---

# 覚えること

filter に型述語を持つ関数を渡すと、残した要素の型も絞り込まれます。

<!-- ノート: filter に型述語を持つ関数を渡すと、残した要素の型も絞り込まれます。 -->

---

# filter の判定に型述語を書く

```ts
function shelfNos(values: readonly unknown[]): number[] {
  return values.filter(
    (value): value is number => typeof value === "number",
  ); // true になった要素だけを数値の配列にする
}
const scanned = [4, "西", undefined, 0];
console.log(shelfNos(scanned)); // => [4, 0]
console.log(shelfNos(["西"])); // => []
```

<!-- ノート: filter はコールバック関数を要素ごとに呼び、true の要素だけを集めます。コールバックの戻り値に value is number と書いているので、filter の結果も number の配列です。0 は number なので残ります。 -->

---

# 残した要素を数値として使う

| 呼び出し | 残る要素 | 結果の型 |
| --- | --- | --- |
| `shelfNos(scanned)` | `[4, 0]` | `number[]` |
| `shelfNos(["西"])` | `[]` | `number[]` |

名前を付けた型ガード関数も、`filter` にそのまま渡せます。

参考資料は[サバイバルTypeScriptの「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[TypeScript 5.5の「Inferred Type Predicates」](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html#inferred-type-predicates)です。説明とコード例は教材用に作成しています。

<!-- ノート: 数値か undefined の配列からは、undefined と厳密に比べて数値を残せます。オブジェクトの形を判定する関数も渡せます。その形の件数が要るなら、絞った配列の length を読みます。単純な判定では TypeScript が型述語を推論することもありますが、この課題では型述語を明記します。 -->

---

<!-- _class: summary -->
# まとめ

filter に型述語を持つ関数を渡すと、残した要素の型も絞り込まれます。

<!-- ノート: filter に型述語を持つ関数を渡すと、残した要素の型も絞り込まれます。 -->
