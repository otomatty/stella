---
sourceRefs: [SRC-mdn-js-array-sort-20261203, SRC-mdn-js-array-slice-20261203, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-map-20261203]
id: 10-2-1
title: 並べ替えた先頭を切り出す
takeaway: "返却冊数の多い 2 件を取るには、コピーを並べ替えてから slice(0, 2) を使います。"
introduces: []
requires: [安定ソート]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-2-1 並べ替えた先頭を切り出す

<!-- ノート: 閉館前に、返却が多かった棚から二つを選んで整理します。 -->

---

# 受付順の先頭は冊数順の先頭と違う

返却は児童 2 冊、郷土 7 冊、雑誌 4 冊の順に届きます。
冊数が多い二つの棚を選ぶと、どの記録が残るでしょうか。

<!-- ノート: 受付順の最初の二つには児童が入ります。整理したいのは冊数の多い二つです。 -->

---

# 覚えること

返却冊数の多い 2 件を取るには、コピーを並べ替えてから slice(0, 2) を使います。

<!-- ノート: 並べ替えた配列で、位置 0 から、位置 2 の手前まで取ります。 -->

---

# 冊数順にしてから先頭を取る

```ts
type ReturnLog = { shelfCode: string; returnedCopies: number };
function firstReturns(logs: readonly ReturnLog[]): ReturnLog[] {
  const ordered = [...logs].sort((a, b) => b.returnedCopies - a.returnedCopies);
  return ordered.slice(0, 2); // 位置 0 と 1 を取り出す
}
const logs = [
  { shelfCode: "児童", returnedCopies: 2 },
  { shelfCode: "郷土", returnedCopies: 7 },
  { shelfCode: "雑誌", returnedCopies: 4 },
];
console.log(firstReturns(logs).map((log) => log.shelfCode)); // => ["郷土", "雑誌"]
```

<!-- ノート: 郷土、雑誌、児童の順に並ぶので、最初の二つは郷土と雑誌です。slice は終わりに指定した位置の要素を含めません。 -->

---

# 位置 2 の児童は含まれない

| 位置 | 冊数順の棚札 | 結果に入るか |
| --- | --- | --- |
| 0 | 郷土 | 入る |
| 1 | 雑誌 | 入る |
| 2 | 児童 | 入らない |

並べ替えに使う配列を先にコピーするので、受付順の記録もあとで使えます。

参考資料は[MDN の sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)、[MDN の slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)、[サバイバルTypeScriptの配列操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 冊数が等しい記録には安定ソートが効きます。先頭から切り出す範囲の境目でも、同じ冊数なら受付が先だった記録を先に取れます。 -->

---

<!-- _class: summary -->
# まとめ

返却冊数の多い 2 件を取るには、コピーを並べ替えてから slice(0, 2) を使います。

<!-- ノート: 返却冊数の多い 2 件を取るには、コピーを並べ替えてから slice(0, 2) を使います。 -->
