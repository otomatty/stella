---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 3-1-1
title: 条件に合う位置を覚える
takeaway: "空きが少ない棚を見つけるたびに、空きの数と棚の添字を覚え直します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-1 条件に合う位置を覚える

<!-- ノート: 町の図書室で、本を移す候補として空きが最も少ない棚を探します。 -->

---

# 空きの少ない棚を見に行く

棚ごとに空いている場所の数を記録しています。
職員がその棚を見に行けるように、記録の何番目かを調べます。

<!-- ノート: 空きが 2 か所という情報だけでは、見に行く棚が決まりません。添字は配列の先頭から 0、1、2 と数える位置です。 -->

---

# 覚えること

空きが少ない棚を見つけるたびに、空きの数と棚の添字を覚え直します。

<!-- ノート: 比較用の空きの数と、最後に返す位置を別々の変数に入れます。 -->

---

# 空きの数と添字を更新する

```ts
function fullestShelf(shelves: readonly number[]): number {
  let bestIndex = -1;
  let fewest: number | undefined;
  for (let i = 0; i < shelves.length; i++) {
    const spaces = shelves[i];
    if (spaces !== undefined && (fewest === undefined || spaces < fewest)) {
      fewest = spaces;
      bestIndex = i; // 棚の添字を記録する
    }
  }
  return bestIndex;
}
const shelves = [6, 2, 2, 4];
console.log(fullestShelf(shelves)); // => 1
```

<!-- ノート: 範囲内を回っていても、この課題の型設定では shelves[i] に undefined の可能性が残ります。数が取れた場合に、最初の候補か、いままでより空きが少ないかを確かめます。 -->

---

# 同じ空きの数では位置を保つ

| 読んだ添字 | 空きの数 | 記録した添字 |
| --- | --- | --- |
| 0 | 6 | 0 |
| 1 | 2 | 1 |
| 2 | 2 | 1 |
| 3 | 4 | 1 |

参考資料は[サバイバルTypeScript: 配列の型 (how-to-loop-an-array)](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)、[サバイバルTypeScript: 配列要素へのアクセス](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 添字 1 と 2 の空きは同じです。小さいときだけ更新するため、先に見つけた 1 を返します。空配列なら最初の値の -1 を返します。 -->

---

<!-- _class: summary -->
# まとめ

空きが少ない棚を見つけるたびに、空きの数と棚の添字を覚え直します。

<!-- ノート: 位置を返したいときは、比較に使う数と、その数を見つけた位置を一緒に記録します。 -->
