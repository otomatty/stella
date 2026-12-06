---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-mdn-js-comparison-20261119, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-subtraction-assignment-20261204, SRC-mdn-api-console-log-20261205]
id: 10-2-4
title: 1 回の走査で集計を進める
takeaway: "返却記録を一つ読むたびに、合計冊数と最多の棚の記録を同じループで更新します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-2-4 1 回の走査で集計を進める

<!-- ノート: 閉館時に、返却の合計と、最多の棚を一緒に報告します。 -->

---

# 一つの受付で二つの情報が分かる

児童 2 冊、郷土 5 冊が返されました。
受付ごとに、今日の合計と最多の棚を控えます。

<!-- ノート: 郷土の記録から 5 冊を合計へ足せます。同じ 5 冊を、これまでの最多との比較にも使えます。 -->

---

# 覚えること

返却記録を一つ読むたびに、合計冊数と最多の棚の記録を同じループで更新します。

<!-- ノート: 合計は毎回足します。最多の記録は、まだ候補がないか、冊数が多くなったときに入れ替えます。 -->

---

# 合計と候補を同じ for-of で更新する

```ts
const logs = [
  { shelfCode: "児童", returnedCopies: 2 },
  { shelfCode: "郷土", returnedCopies: 5 },
];
let totalCopies = 0;
let busiestShelf: { shelfCode: string; returnedCopies: number } | undefined;
for (const log of logs) {
  totalCopies += log.returnedCopies; // 合計は毎回増やす
  if (!busiestShelf || log.returnedCopies > busiestShelf.returnedCopies) {
    busiestShelf = log;
  }
}
console.log(totalCopies); // => 7
console.log(busiestShelf?.shelfCode); // => "郷土"
```

<!-- ノート: 児童の記録で合計は 2、最多は児童です。郷土の記録で合計は 7 になり、5 が 2 より多いので最多を郷土に変えます。 -->

---

# 二つの集計が受付ごとに進む

| 読み終えた記録 | 合計冊数 | 最多の棚 |
| --- | --- | --- |
| まだなし | 0 | `undefined` |
| 児童 2 冊 | 2 | 児童 |
| 郷土 5 冊 | 7 | 郷土 |

平均を表示する場合は、ループのあとで件数を確認してから計算します。

参考資料は[サバイバルTypeScriptの for-of 文](https://typescriptbook.jp/reference/statements/for-of)、[MDN の比較演算子](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#comparison_operators)です。説明とコード例は教材用に作成しています。

<!-- ノート: 受付が 0 件なら候補は undefined のままです。平均は記録がある場合にだけ割り算し、表示を小数第 1 位までにそろえるなら toFixed(1) を使います。 -->

---

<!-- _class: summary -->
# まとめ

返却記録を一つ読むたびに、合計冊数と最多の棚の記録を同じループで更新します。

<!-- ノート: 返却記録を一つ読むたびに、合計冊数と最多の棚の記録を同じループで更新します。 -->
