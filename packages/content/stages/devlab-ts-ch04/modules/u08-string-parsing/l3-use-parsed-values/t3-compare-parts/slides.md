---
sourceRefs: [SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-map-20261203, SRC-mdn-js-number-20261119, SRC-mdn-js-string-split-20261203, SRC-mdn-js-array-entries-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-return-20261119, SRC-mdn-js-array-sort-20261203]
id: 8-3-3
title: 最初に異なる番号で順序を決める
takeaway: "分類番号を数値に変え、先頭から比べて値が初めて違う欄で順序を決めます。"
introduces: []
requires: ["entries"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-3 最初に異なる番号で順序を決める

<!-- ノート: 棚に資料を並べる順番を、分類番号の組で決めます。 -->

---

# 分類番号の途中で順序が決まる

棚には `2/9` と `2/10` の分類番号があります。
先頭はどちらも 2 です。次の欄の数字が小さい資料を先に置きます。

<!-- ノート: 区切った欄を数値として読み、同じ位置どうしを順に見ます。 -->

---

# 覚えること

分類番号を数値に変え、先頭から比べて値が初めて違う欄で順序を決めます。

等しければ次へ進み、値が違えば小さい方を先にします。最後まで同じ値なら、残りの欄があるかを確かめます。

<!-- ノート: たとえば最初の欄が違えば、その時点で順序が決まります。後ろの欄は順序を変えません。 -->

---

# 分類番号を数値にして同じ位置で比べる

```ts
function shelfOrder(left: number[], right: number[]): number {
  for (const [i, x] of left.entries()) {
    const y = right[i];
    if (y === undefined || x > y) {
      return 1;
    }
    if (x < y) { return -1; }
  }
  return left.length < right.length ? -1 : 0;
}
const a = "2/9".split("/").map(Number);
const b = "2/10".split("/").map(Number);
console.log(shelfOrder(a, b)); // => -1
```

<!-- ノート: 形と値を確認済みの分類番号を使います。最初の 2 は等しいので次に進み、9 が 10 より小さいところでマイナス 1 を返します。 -->

---

# 先に違いが出た欄でたどる

| 左 | 右 | 判定 |
| --- | --- | --- |
| `2/9` | `2/10` | 2 欄目の 9 が小さい → `-1` |
| `3/1` | `2/99` | 1 欄目の 3 が大きい → `1` |
| `2/9` | `2/9` | 全欄が同じ → `0` |
| `2/9` | `2` | 共通する欄は同じで、右が先に尽きる → `1` |

参考資料は[Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#comparison_operators)、[Array.prototype.map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初に違う値で順序が決まります。片方の欄が尽きるまで値がすべて同じ場合、この例では短い番号を先にします。 -->

---

<!-- _class: summary -->
# まとめ

分類番号を数値に変え、先頭から比べて値が初めて違う欄で順序を決めます。

<!-- ノート: 分類番号を数値に変え、先頭から比べて値が初めて違う欄で順序を決めます。 -->
