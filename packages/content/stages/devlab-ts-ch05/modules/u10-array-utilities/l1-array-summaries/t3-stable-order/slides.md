---
sourceRefs: [SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-map-20261203, SRC-mdn-js-comparison-20261119]
id: 10-1-3
title: 同順位の元の順を保つ
takeaway: "冊数を比べて差が 0 の記録は、安定ソートによって元の受付順に並びます。"
introduces: [安定ソート]
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-1-3 同順位の元の順を保つ

<!-- ノート: 受付順に届いた返却記録を、返却冊数が多い順に見ます。 -->

---

# 同じ冊数の二つの受付を並べる

児童と郷土の棚はどちらも 4 冊です。
最多は雑誌の棚の 6 冊で、児童と郷土の間に受け付けました。

<!-- ノート: 雑誌を先頭に移したあと、同じ冊数だった二つの記録はどちらが先になるでしょうか。 -->

---

# 覚えること

冊数を比べて差が 0 の記録は、安定ソートによって元の受付順に並びます。

同順位の要素の元の順を保つ並べ替えを、安定ソートと呼びます。

<!-- ノート: 比較結果が 0 なら、二つの要素に順番の差を付けません。元の並びで児童が郷土より先なので、並べ替えた結果でも先です。 -->

---

# コピーの上で冊数の差を比べる

```ts
type ReturnLog = { shelfCode: string; returnedCopies: number };
function orderReturns(logs: readonly ReturnLog[]): ReturnLog[] {
  return [...logs].sort((a, b) => b.returnedCopies - a.returnedCopies);
}
const logs = [
  { shelfCode: "児童", returnedCopies: 4 },
  { shelfCode: "雑誌", returnedCopies: 6 },
  { shelfCode: "郷土", returnedCopies: 4 },
];
const ordered = orderReturns(logs); // コピーを冊数の多い順に並べる
console.log(ordered.map((log) => log.shelfCode)); // => ["雑誌", "児童", "郷土"]
console.log(logs.map((log) => log.shelfCode)); // => ["児童", "雑誌", "郷土"]
```

<!-- ノート: b の冊数から a の冊数を引きます。a の方が多ければ負の値になり、a が前になります。sort を呼ぶのはコピーした配列です。 -->

---

# 同数の二つは児童、郷土の順

| 配列 | 棚札の並び |
| --- | --- |
| `logs` | 児童 → 雑誌 → 郷土 |
| `orderReturns(logs)` の各棚札 | 雑誌 → 児童 → 郷土 |

並べ替え後に `map` のコールバックの第 2 引数を受け取ると、0 から始まる位置を使えます。

参考資料は[MDN の sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)、[サバイバルTypeScriptの配列操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)、[MDN の map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)です。説明とコード例は教材用に作成しています。

<!-- ノート: 児童と郷土を比べた差は 4 引く 4 で 0 です。順位の表示に使うなら、並べ替えたあとの位置に 1 を足します。 -->

---

<!-- _class: summary -->
# まとめ

冊数を比べて差が 0 の記録は、安定ソートによって元の受付順に並びます。

<!-- ノート: 冊数を比べて差が 0 の記録は、安定ソートによって元の受付順に並びます。 -->
