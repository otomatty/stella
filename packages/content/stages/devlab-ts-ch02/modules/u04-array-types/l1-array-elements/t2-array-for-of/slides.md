---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-mdn-js-addition-assignment-20261203]
id: 4-1-2
title: 配列の要素を順に取り出す
takeaway: "for-of は、配列の要素を先頭から 1 つずつ取り出します。"
introduces: ["要素"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-2 配列の要素を順に取り出す

<!-- ノート: 町の図書室で、3 日間に貸し出した本の冊数を合計します。 -->

---

# 3 日間で何冊貸し出したか

貸出冊数は、1 日目が 12 冊、2 日目が 8 冊、3 日目が 15 冊です。
配列に記録した冊数を、順に足して合計を求めたい場面です。

<!-- ノート: 3 日分の貸出冊数を配列に記録しています。日ごとの冊数は分かっていますが、3 日間の合計はまだ求めていません。 -->

---

# 覚えること

for-of は、配列の要素を先頭から 1 つずつ取り出します。

<!-- ノート: 配列に並んだ値の 1 つ 1 つを、要素と呼びます。01章では for-of で文字列の文字を 1 つずつ取り出しました。配列を渡すと、先頭から要素を取り出します。 -->

---

# 取り出した冊数を合計に足す

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 合計を 0 から始める
let total = 0;
// 貸出冊数を先頭から 1 つずつ取り出す
for (const count of counts) {
  // 取り出した冊数を合計に足す
  total += count;
}
// 3 日間の合計を表示する
console.log(total);
// => 35
```

<!-- ノート: counts は number[] の配列です。count には、くり返すたびに次の要素が入ります。取り出した冊数を total に足し、くり返しが終わったあとで合計を表示します。 -->

---

# count と total の変化を確かめる

`total` は `0` から始まります。

| 何回目 | 取り出した `count` | 足したあとの `total` |
| --- | --- | --- |
| 1 回目 | 12 | 12 |
| 2 回目 | 8 | 20 |
| 3 回目 | 15 | 35 |

参考資料は[サバイバルTypeScript: 配列をループする方法](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: count は 12、8、15 の順です。total は最初の 12 を足すと 12、次の 8 を足すと 20、最後の 15 を足すと 35 になります。すべての要素を取り出すと、くり返しが終わります。 -->

---

<!-- _class: summary -->
# まとめ

for-of は、配列の要素を先頭から 1 つずつ取り出します。

<!-- ノート: for-of は、配列の要素を先頭から 1 つずつ取り出します。 -->
