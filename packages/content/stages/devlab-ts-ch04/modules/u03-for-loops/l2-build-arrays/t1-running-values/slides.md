---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-mdn-js-subtraction-assignment-20261204, SRC-mdn-js-array-push, SRC-mdn-js-return-20261119]
id: 3-2-1
title: 更新のたびに途中の値を残す
takeaway: "購入費を反映するたびに、その時点の残り予算を配列に追加します。"
introduces: []
requires: ["-="]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-1 更新のたびに途中の値を残す

<!-- ノート: 町の図書室で、本を注文するたびに残り予算を記録します。 -->

---

# 注文ごとの残り予算を確認する

図書室に 9 千円の購入予算があります。
注文が 1 件済むたびに、その時点であといくら使えるかを残します。

<!-- ノート: 最後の残額だけを見ても、途中で残っていた予算は分かりません。 -->

---

# 覚えること

購入費を反映するたびに、その時点の残り予算を配列に追加します。

<!-- ノート: 1 回の反復で残額を更新し、すぐにその残額を保存します。金額の単位は千円です。 -->

---

# 引いた直後に残額を保存する

```ts
function budgetTrail(costs: readonly number[]): number[] {
  const balances: number[] = [];
  let remaining = 9;
  for (const cost of costs) {
    // 先に購入費を引く
    remaining -= cost;
    balances.push(remaining);
  }
  return balances;
}
const costs = [2, 4, 1];
console.log(budgetTrail(costs)); // => [7, 3, 2]
```

<!-- ノート: 最初の注文は 2 千円です。9 から 2 を引いた 7 を追加します。次の注文では、更新済みの 7 から 4 を引きます。 -->

---

# 各注文のあとの値が並ぶ

| 購入費（千円） | 更新後の残額（千円） |
| --- | --- |
| 2 | 7 |
| 4 | 3 |
| 1 | 2 |

参考資料は[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)、[減算代入演算子 (-=)](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 購入費を引く前に保存すると、最初に 9 が入ります。注文後の履歴が欲しいので、更新してから追加します。 -->

---

<!-- _class: summary -->
# まとめ

購入費を反映するたびに、その時点の残り予算を配列に追加します。

<!-- ノート: 履歴に残したい時点に合わせて、値の更新と配列への追加を並べます。 -->
