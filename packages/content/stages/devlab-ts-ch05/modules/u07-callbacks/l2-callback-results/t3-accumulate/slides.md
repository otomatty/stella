---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-for-of, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119]
id: 7-2-3
title: 前の結果を次の引数に渡す
takeaway: "初期値から始め、コールバック関数にここまでの結果と次の要素を渡して集計を更新します。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-3 前の結果を次の引数に渡す

<!-- ノート: 町の図書室で、複数日の開館時間をまとめます。 -->

---

# 日ごとの開館時間をまとめる

最初の日は 3 時間、次の日は 4 時間開館しました。記録が何日分に増えても、ここまでの合計をつないで計算したい場面です。

<!-- ノート: 記録が 0 件のときの結果も決めます。合計の場合は、加算を始める前の値を 0 にします。 -->

---

# 覚えること

初期値から始め、コールバック関数にここまでの結果と次の要素を渡して集計を更新します。

<!-- ノート: まずここまでの時間を初期値にします。mergeHours の第一引数には毎回その時点の合計を渡し、結果を同じ変数に入れ直します。 -->

---

# 初期値から開館時間を積み上げる

```ts
function openHours(
  days: readonly number[],
  mergeHours: (totalHours: number, hours: number) => number,
  initial: number,
): number {
  let totalHours = initial;
  for (const hours of days) {
    totalHours = mergeHours(totalHours, hours); // 次の回に渡す
  }
  return totalHours;
}
const add = (total: number, hours: number): number => total + hours;
console.log(openHours([3, 4], add, 0)); // => 7
console.log(openHours([], add, 0)); // => 0
```

<!-- ノート: 1 回目は 0 と 3 を足すので 3 です。2 回目には 3 と 4 を渡して 7 を得ます。合計が更新されるたびに、次に使う第一引数も変わります。 -->

---

# 更新した値を受け渡す

| 今回の呼び出し | 今回の結果 | 次の回に渡す値 |
| --- | --- | --- |
| `mergeHours(0, 3)` | 3 | 3 |
| `mergeHours(3, 4)` | 7 | 7 |

記録が空なら更新は 0 回で、初期値の 0 が返ります。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: この例は 3 時間と 4 時間を一つの値にまとめます。要素ごとの結果が必要なときは、各貸出日の印字と同じように、新しい配列へ一つずつ追加します。 -->

---

<!-- _class: summary -->
# まとめ

初期値から始め、コールバック関数にここまでの結果と次の要素を渡して集計を更新します。

<!-- ノート: 初期値から始め、コールバック関数にここまでの結果と次の要素を渡して集計を更新します。 -->
