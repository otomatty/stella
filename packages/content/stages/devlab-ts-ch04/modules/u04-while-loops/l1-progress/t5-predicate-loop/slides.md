---
sourceRefs: [SRC-mdn-js-while-20261204, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-logical-or-20261119, SRC-mdn-js-return-20261119]
id: 4-1-5
title: 補助関数の判定で繰り返す
takeaway: "予約番号が使用中かを調べる関数を while の条件に使い、空き番号まで候補を進めます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-5 補助関数の判定で繰り返す

<!-- ノート: 町の図書室で、新しい予約に使える受付番号を探します。 -->

---

# 使用中の番号を順に通り過ぎる

予約番号 41 と 42 は使用中です。割り当てられる番号は、指定した開始番号から順に調べます。

<!-- ノート: 候補が一つ進むたびに、その番号が使用中かを調べ直す必要があります。 -->

---

# 覚えること

予約番号が使用中かを調べる関数を while の条件に使い、空き番号まで候補を進めます。

<!-- ノート: 補助関数は、ここでは使用中かを true または false で返す関数です。判定が true の間だけ、while の中で候補を 1 つ進めます。 -->

---

# 候補を変えるたびに使用中かを調べる

```ts
function isHoldUsed(id: number): boolean {
  return id === 41 || id === 42;
}
function nextHold(start: number): number {
  let candidate = start;
  while (isHoldUsed(candidate)) { // 今の候補を調べる
    candidate++;
  }
  return candidate;
}
console.log(nextHold(41)); // => 43
console.log(nextHold(44)); // => 44
```

<!-- ノート: nextHold は整数から検索を始めます。41 では true、42 でも true なので候補を進めます。43 では false になり、43 を返します。44 は最初から空いています。 -->

---

# 最初から空いている番号を渡す

`nextHold(44)` で、ループの本体は何回実行されますか？

- A. 最初の判定のあとに 1 回
- B. 使用中の番号と同じ 2 回
- C. 最初から空いているので 0 回

参考資料は[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは C です。A のように最初の 1 回が自動で実行される仕組みはありません。B の使用中の件数は繰り返す回数を決めません。C のとおり最初の判定が false なので、そのまま 44 を返します。 -->

---

<!-- _class: summary -->
# まとめ

予約番号が使用中かを調べる関数を while の条件に使い、空き番号まで候補を進めます。

<!-- ノート: 予約番号が使用中かを調べる関数を while の条件に使い、空き番号まで候補を進めます。 -->
