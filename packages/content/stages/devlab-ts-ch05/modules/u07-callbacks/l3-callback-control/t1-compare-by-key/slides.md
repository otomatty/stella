---
sourceRefs: [SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-logical-not-20261119, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array]
id: 7-3-1
title: 渡された基準で並べ替える
takeaway: "配列をコピーし、コールバック関数で求めた数値の差を比較に使って小さい順に並べ替えます。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-3-1 渡された基準で並べ替える

<!-- ノート: 町の図書室で、作業員が窓口に近い棚から回ります。 -->

---

# 登録順を残したまま巡回順を作る

棚札の登録順は「奥」「窓」「入口」です。作業用の一覧だけを、窓口に近い順に作りたい場面です。

<!-- ノート: 奥の棚は窓口から 8 m、窓と入口の棚はどちらも 2 m です。元の棚札の一覧には登録順を残します。 -->

---

# 覚えること

配列をコピーし、コールバック関数で求めた数値の差を比較に使って小さい順に並べ替えます。

<!-- ノート: sort は呼び出した配列を書き換えるので、先にコピーを作ります。比較する二つの札を距離に変え、最初の札の距離から次の札の距離を引きます。 -->

---

# コピーした棚札を距離の小さい順に並べる

```ts
function nearDesk(
  shelves: readonly string[],
  distanceFromDesk: (shelf: string) => number,
): string[] {
  return [...shelves].sort(
    (a, b): number => distanceFromDesk(a) - distanceFromDesk(b), // 距離の差
  );
}
const shelves = ["奥", "窓", "入口"];
const dist = (shelf: string): number => shelf === "奥" ? 8 : 2;
console.log(nearDesk(shelves, dist)); // => ["窓","入口","奥"]
console.log(shelves); // => ["奥","窓","入口"]
```

<!-- ノート: 比較関数は、二つの棚札を受け取って差を返します。差が 0 の窓と入口は、元の並びのままです。 -->

---

# 比較の結果の符号を読む

| 比較の結果 | 二つの札の順番 |
| --- | --- |
| 負の値 | 最初の札が先 |
| 正の値 | 二つ目の札が先 |
| 0 | 元の相対的な順番を保つ |

条件に合う要素を除く場合は、並べ替えず、前に学んだ選別を `if (!判定(要素))` に変えて使えます。

参考資料は[Array.prototype.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)、[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[Logical NOT (!)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: sort は必要に応じて同じ札を何度も比較します。距離を返す処理は、同じ札に対して同じ値を返すようにします。 -->

---

<!-- _class: summary -->
# まとめ

配列をコピーし、コールバック関数で求めた数値の差を比較に使って小さい順に並べ替えます。

<!-- ノート: 配列をコピーし、コールバック関数で求めた数値の差を比較に使って小さい順に並べ替えます。 -->
