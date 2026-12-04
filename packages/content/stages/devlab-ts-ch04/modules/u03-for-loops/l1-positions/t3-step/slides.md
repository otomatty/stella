---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-mdn-js-addition-assignment-20261203, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-array-length-20261204, SRC-mdn-js-for-20261204]
id: 3-1-3
title: 一定の間隔で進む
takeaway: "棚を 3 つおきに点検するには、for 文の更新式で添字に 3 を足します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-3 一定の間隔で進む

<!-- ノート: 町の図書室で、長い棚の列から一定の間隔で点検する棚を選びます。 -->

---

# 先頭から等間隔に棚を選ぶ

棚ごとに空いている場所の数が並んでいます。
先頭の棚と、そこから 3 つずつ進んだ先の棚を点検します。

<!-- ノート: 今回は先頭から始めます。途中の棚 2 つを飛ばして次の点検先に移ります。 -->

---

# 覚えること

棚を 3 つおきに点検するには、for 文の更新式で添字に 3 を足します。

<!-- ノート: shelfIndex += 3 は、いまの添字に 3 を足した結果を、同じ変数に入れる式です。 -->

---

# 点検のたびに添字を 3 進める

```ts
function sampleShelves(shelves: readonly number[]): number[] {
  const checked: number[] = [];
  for (let shelfIndex = 0; shelfIndex < shelves.length; shelfIndex += 3) {
    const free = shelves[shelfIndex];
    if (free !== undefined) {
      checked.push(free);
    }
  }
  return checked;
}
const shelves = [5, 1, 7, 4, 2, 8, 6];
console.log(sampleShelves(shelves)); // => [5, 4, 6]
```

<!-- ノート: 本体で棚の空きの数を読み、反復の最後に 3 を足します。次の反復に入る前に shelfIndex が length より小さいか確かめます。 -->

---

# 最後の点検位置を確かめる

棚は 7 つなので、添字の範囲は `0〜6` です。
添字 `0 → 3 → 6` の棚を点検します。次の添字は 9 なので終了します。

参考資料は[サバイバルTypeScript: 配列の型 (how-to-loop-an-array)](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)、[Addition assignment (+=)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 間隔を数えるための変数を増やさず、添字そのものを 3 つ先に移します。 -->

---

<!-- _class: summary -->
# まとめ

棚を 3 つおきに点検するには、for 文の更新式で添字に 3 を足します。

<!-- ノート: 見る間隔を変えるときは、更新式で添字に足す数を変えます。 -->
