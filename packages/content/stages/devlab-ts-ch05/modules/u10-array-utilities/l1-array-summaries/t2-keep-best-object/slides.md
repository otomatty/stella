---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-api-console-log-20261205, SRC-mdn-js-let-20261205]
id: 10-1-2
title: 比較で選んだオブジェクトを残す
takeaway: "冊数が最大の棚札をあとで読めるように、比較で選んだ返却記録を丸ごと残します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-1-2 比較で選んだオブジェクトを残す

<!-- ノート: 返却が多かった棚を調べて、整理する棚を決めます。 -->

---

# 最多の冊数から棚を知りたい

最多が 5 冊だと分かりました。
棚に向かうには、その 5 冊を受け付けた棚の札も必要です。

<!-- ノート: 一度選んだ記録から、冊数と棚札の両方を読めるようにします。 -->

---

# 覚えること

冊数が最大の棚札をあとで読めるように、比較で選んだ返却記録を丸ごと残します。

<!-- ノート: 冊数は選ぶ基準です。選ぶたびに、棚札も持っている記録を変数に入れます。 -->

---

# 冊数を比べて記録を入れ替える

```ts
type ReturnLog = { shelfCode: string; returnedCopies: number };
function busiest(logs: readonly ReturnLog[]): ReturnLog | undefined {
  let best: ReturnLog | undefined;
  for (const log of logs) {
    if (best === undefined || log.returnedCopies > best.returnedCopies) {
      best = log; // 冊数を比べて記録全体を残す
    }
  }
  return best;
}
const kids = { shelfCode: "児童", returnedCopies: 2 };
const local = { shelfCode: "郷土", returnedCopies: 5 };
console.log(busiest([kids, local])?.shelfCode); // => "郷土"
console.log(busiest([])); // => undefined
```

<!-- ノート: 最初は候補がないので児童の記録を入れます。次に 5 が 2 より大きいと分かり、郷土の記録に入れ替えます。 -->

---

# 同数なら先に選んだ記録が残る

| 場面 | 候補の扱い |
| --- | --- |
| まだ候補がない | 最初の記録を入れる |
| 次の冊数が多い | 次の記録に入れ替える |
| 冊数が等しい | 先に選んだ記録を保つ |
| 入力が空 | `undefined` を返す |

`?.shelfCode` は、見つかった記録から棚札を読みます。

参考資料は[サバイバルTypeScriptの for-of 文](https://typescriptbook.jp/reference/statements/for-of)、[MDN の比較演算子](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#comparison_operators)です。説明とコード例は教材用に作成しています。

<!-- ノート: 大きいかを調べるので、同じ冊数では候補が変わりません。空なら記録が選ばれず、棚札を読もうとしてもオプショナルチェーンの結果は undefined になります。 -->

---

<!-- _class: summary -->
# まとめ

冊数が最大の棚札をあとで読めるように、比較で選んだ返却記録を丸ごと残します。

<!-- ノート: 冊数が最大の棚札をあとで読めるように、比較で選んだ返却記録を丸ごと残します。 -->
