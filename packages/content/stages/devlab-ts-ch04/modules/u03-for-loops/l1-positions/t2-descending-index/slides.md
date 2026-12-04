---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-array-length-20261204, SRC-mdn-js-for-20261204]
id: 3-1-2
title: 末尾から前へたどる
takeaway: "新しい返却記録から読むには、最後の添字から始めて 0 まで 1 ずつ戻ります。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-2 末尾から前へたどる

<!-- ノート: 町の図書室で、返却記録を新しいものから確認します。 -->

---

# 返却のたびに末尾へ記録を足す

返却番号は古いものから配列に並んでいます。
最近の返却を確認するときは、最後に届いた番号を先に表示します。

<!-- ノート: 最初の返却は先頭にあり、最新の返却は末尾にあります。 -->

---

# 覚えること

新しい返却記録から読むには、最後の添字から始めて 0 まで 1 ずつ戻ります。

<!-- ノート: 要素が 3 件なら添字は 0、1、2 です。最後の添字は length から 1 を引いた値です。 -->

---

# 添字を 1 ずつ戻して記録を追加する

```ts
function recentReturns(records: readonly number[]): number[] {
  const recent: number[] = [];
  for (let i = records.length - 1; i >= 0; i--) {
    const record = records[i];
    // 番号が取れたら表示用の配列に足す
    if (record !== undefined) {
      recent.push(record);
    }
  }
  return recent;
}
const records = [2, 5, 8];
console.log(recentReturns(records)); // => [8, 5, 2]
```

<!-- ノート: i が 0 のときにも本体を実行します。最後に追加するのは、先頭にあった古い返却番号の 2 です。 -->

---

# 記録が無い日は 1 回も実行しない

3 件なら添字は `2 → 1 → 0` の順です。
0 件なら最初の添字は `-1` で、`i >= 0` を満たしません。

参考資料は[サバイバルTypeScript: 配列の型 (how-to-loop-an-array)](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空の記録を渡すと、読み出しも追加も行わず、空の配列を返します。 -->

---

<!-- _class: summary -->
# まとめ

新しい返却記録から読むには、最後の添字から始めて 0 まで 1 ずつ戻ります。

<!-- ノート: 末尾の添字、0 を含む条件、1 ずつ減らす更新式を組にします。 -->
