---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-mdn-js-array-length-20261204, SRC-mdn-js-array-every-20261203, SRC-mdn-js-array-some, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-for-of, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-division-assignment-20261204, SRC-mdn-js-rest-parameters-20261205, SRC-mdn-js-division-20261205, SRC-mdn-js-for-of-20261205]
id: 5-2-1
title: 引数が 0 個のときの結果を決める
takeaway: "冊数の記録が空なら先に 0 を返し、記録があるときだけ合計を件数で割ります。"
introduces: []
requires: [残余引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-1 引数が 0 個のときの結果を決める

<!-- ノート: 町の図書室で、日ごとの貸出冊数から平均を出します。 -->

---

# 記録がまだない日にも平均欄を表示する

2 冊と 4 冊の記録なら平均は 3 冊です。記録がないときは、この欄に 0 冊を出すことにします。

<!-- ノート: 記録がないと件数は 0 です。記録があるときと同じ式で計算すると、0 を 0 で割ることになります。 -->

---

# 覚えること

冊数の記録が空なら先に 0 を返し、記録があるときだけ合計を件数で割ります。

`counts.length === 0` で空かを確かめます。

<!-- ノート: 空の場合はそこで関数を終えると、件数が 0 のときに割り算まで進みません。 -->

---

# 空ならその場で 0 を返す

```ts
function meanLoans(...counts: number[]): number {
  if (counts.length === 0) {
    return 0; // 記録がなければ計算をここで終える
  }
  let sum = 0;
  for (const count of counts) {
    sum += count;
  }
  return sum / counts.length;
}
console.log(meanLoans()); // => 0
console.log(meanLoans(2, 4)); // => 3
```

<!-- ノート: 引数なしでは最初の return で終わります。2 と 4 を渡すと if の中を通らず、合計 6 を件数 2 で割ります。 -->

---

# 空の配列を判定に使った場合も確かめる

```ts
const counts: number[] = [];
const hadLoans = (count: number): boolean => count > 0;
console.log(counts.every(hadLoans)); // => true
console.log(counts.some(hadLoans)); // => false
```

`every` は条件から外れる記録がないので `true`、`some` は条件を満たす記録が一つもないので `false` を返します。

参考資料は[MDN の配列の「length」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)、[「every()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every)、[「some()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/some)です。説明とコード例は教材用に作成しています。

<!-- ノート: ここでは貸出があった日の判定です。どちらも空の配列では各要素の判定を実行しません。空のときに欲しい結果を、処理の仕様から決めます。 -->

---

<!-- _class: summary -->
# まとめ

冊数の記録が空なら先に 0 を返し、記録があるときだけ合計を件数で割ります。

<!-- ノート: 冊数の記録が空なら先に 0 を返し、記録があるときだけ合計を件数で割ります。 -->
