---
sourceRefs: [SRC-mdn-js-array-map-20261203, SRC-mdn-js-number-20261119, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-string-split-20261203, SRC-mdn-js-array-length-20261204, SRC-mdn-js-array-every-20261203, SRC-mdn-js-comparison-20261119, SRC-mdn-js-number-isfinite-20261204, SRC-mdn-js-math-floor-20261204, SRC-mdn-js-return-20261119]
id: 8-1-4
title: 分割した要素を数値に変える
takeaway: "分割した文字列を map(Number) で数値に変え、個数と整数性を確かめます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-4 分割した要素を数値に変える

<!-- ノート: 棚の寸法の記録から、幅、奥行き、高さを数値の列にそろえます。 -->

---

# 棚の寸法が一つの文字列で届く

棚の寸法 `8x4x6` は幅、奥行き、高さの順です。棚の寸法を比べるには、欄ごとの数値が要ります。

<!-- ノート: 区切ったあとの配列には、幅、奥行き、高さを表す文字列が入っています。 -->

---

# 覚えること

分割した文字列を map(Number) で数値に変え、個数と整数性を確かめます。

`map(Number)` は各要素を `Number` に渡し、戻った値を新しい配列に並べます。

<!-- ノート: Number にはこの変換で要素の文字列だけが使われます。個数や整数性は変換したあとに確かめます。 -->

---

# 数値の配列を作って確かめる

```ts
function readSize(text: string): number[] | string {
  const sizes = text.split("x").map(Number);
  if (sizes.length !== 3) {
    return "欄数エラー";
  }
  if (!sizes.every(Number.isInteger)) {
    return "整数のみ";
  }
  return sizes;
}
console.log(readSize("8x4x6")); // => [8,4,6]
console.log(readSize("8x4")); // => 欄数エラー
console.log(readSize("8x4x?")); // => 整数のみ
```

<!-- ノート: every はすべての要素で判定が成り立つかを確認します。疑問符の欄は NaN になり、整数の確認で止まります。 -->

---

# 変換と確認で分かること

| 入力 | 変換した配列 | 結果 |
| --- | --- | --- |
| `8x4x6` | `[8,4,6]` | `[8,4,6]` |
| `8x4` | `[8,4]` | 欄数エラー |
| `8x4x2.5` | `[8,4,2.5]` | 整数のみ |

この例で確かめるのは個数と整数性です。空欄は変換すると 0 になるので、空欄も断る入力では変換前に確かめます。

参考資料は[Array.prototype.map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)、[Number() constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number#return_value)です。説明とコード例は教材用に作成しています。

<!-- ノート: 数値に変える処理と、使える値か調べる処理を順に行います。小数は変換できますが、整数の確認で除かれます。 -->

---

<!-- _class: summary -->
# まとめ

分割した文字列を map(Number) で数値に変え、個数と整数性を確かめます。

<!-- ノート: 分割した文字列を map(Number) で数値に変え、個数と整数性を確かめます。 -->
