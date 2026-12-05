---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-statements-for-of, SRC-mdn-js-nullish-coalescing-assignment-20261205, SRC-mdn-js-object-entries-20261203, SRC-mdn-js-division-20261205, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-functions-pass-by-value, SRC-mdn-js-return-20261119, SRC-mdn-js-array-map-20261203]
id: 10-1-5
title: キーごとに平均を求める
takeaway: "棚札ごとに冊数の合計と記録件数を持ち、その棚の合計を件数で割って平均を出します。"
introduces: []
requires: [??=]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-1-5 キーごとに平均を求める

<!-- ノート: 棚ごとに、1 回の返却で平均何冊が戻ったかを調べます。 -->

---

# 棚 B に 3 冊と 8 冊が戻る

受付順に棚 B が 3 冊、棚 A が 2 冊、棚 B が 8 冊です。
棚 B の 1 回あたりの冊数を出すには、どの件数を使うでしょうか。

<!-- ノート: 全体で 3 回の受付がありました。そのうち棚 B の受付は 2 回です。 -->

---

# 覚えること

棚札ごとに冊数の合計と記録件数を持ち、その棚の合計を件数で割って平均を出します。

<!-- ノート: 同じ棚札を読むたびに、その棚の合計へ冊数を足し、件数を 1 増やします。 -->

---

# 同じ棚札の合計と件数を更新する

```ts
type Tally = { total: number; count: number };
const meanTally = (tally: Tally): number => tally.total / tally.count;
const logs = [
  { shelfCode: "B", returnedCopies: 3 },
  { shelfCode: "A", returnedCopies: 2 },
  { shelfCode: "B", returnedCopies: 8 },
];
const tallies: { [shelf: string]: Tally } = {};
for (const { shelfCode, returnedCopies } of logs) {
  const tally = (tallies[shelfCode] ??= { total: 0, count: 0 });
  tally.total += returnedCopies; // 同じ棚の合計を更新する
  tally.count += 1;
}
console.log(Object.entries(tallies).map(([key, t]) => [key, meanTally(t)]));
```

<!-- ノート: 集計の集計は棚ごとに持ちます。初回だけ合計と件数を 0 にし、最後に棚札と集計の組を Object.entries で読みます。 -->

---

# 棚 B は 11 冊を 2 件で割る

| 棚札 | 冊数の合計 | 記録件数 | 平均 |
| --- | --- | --- | --- |
| B | 11 | 2 | 5.5 |
| A | 2 | 1 | 2 |

表示結果は `[["B", 5.5], ["A", 2]]` です。

参考資料は[サバイバルTypeScriptのインデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)、[MDN の Object.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)です。説明とコード例は教材用に作成しています。

<!-- ノート: 棚 B は 3 足す 8 が 11 です。B の件数 2 で割ると 5.5 です。記録のない棚の箱は作らないので、0 件で割る棚はありません。丸めを指定されたら、平均を出したあとにその桁数にそろえます。 -->

---

<!-- _class: summary -->
# まとめ

棚札ごとに冊数の合計と記録件数を持ち、その棚の合計を件数で割って平均を出します。

<!-- ノート: 棚札ごとに冊数の合計と記録件数を持ち、その棚の合計を件数で割って平均を出します。 -->
