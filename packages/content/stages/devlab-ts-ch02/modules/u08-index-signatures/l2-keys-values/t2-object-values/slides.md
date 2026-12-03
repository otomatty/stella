---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-object-values-20261203, SRC-mdn-js-object-keys-20261203]
id: 8-2-2
title: 値の一覧を取り出す
takeaway: "Object.values は、オブジェクトの値を並べた配列を返します。"
introduces: ["Object.values"]
requires: ["インデックスシグネチャ", "要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-2 値の一覧を取り出す

<!-- ノート: 町の図書室で、在庫が 0 冊の題名がいくつあるかを数えます。 -->

---

# 今度は冊数だけを見たい

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
```

調べたいのは、在庫が 0 冊の題名の数です。
題名そのものは、数えるためには使いません。

<!-- ノート: 2 冊、0 冊、5 冊という値のうち、0 のものを数えます。キーの一覧を取り出すだけでは、冊数は分かりません。 -->

---

# 覚えること

Object.values は、オブジェクトの値を並べた配列を返します。

<!-- ノート: Object.values に stock を渡すと、2、0、5 を並べた配列になります。この在庫の値は数値なので、返される型は number[] です。for-of で数値を一つずつ見られます。 -->

---

# 0 冊の題名を数える

```ts
// 在庫が 0 冊の題名の数を返す関数
function countSoldOut(stock: { [title: string]: number }): number {
  // 数えた題名の数を 0 から始める
  let emptyTitles = 0;
  // 冊数を一つずつ取り出す
  for (const count of Object.values(stock)) {
    // 0 冊のときだけ数える
    if (count === 0) {
      // 該当する題名の数を 1 増やす
      emptyTitles += 1;
    }
  }
  // 数えた結果を返す
  return emptyTitles;
}
```

<!-- ノート: 2 では増やさず、0 で一つ増やし、5 では増やしません。冊数を足しているのではなく、0 冊に当たる題名の数を増やしています。 -->

---

# 取り出した配列と数えた結果を確かめる

```ts
// 先ほどの在庫から値だけを取り出して表示する
console.log(Object.values(stock));
// => [2, 0, 5]
// 在庫が 0 冊の題名の数を表示する
console.log(countSoldOut(stock));
// => 1
```

参考資料は[サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 配列には冊数だけが入っています。その三つを調べると、0 は一つなので結果は 1 です。値だけを使う処理では、題名を取り出す必要がありません。 -->

---

<!-- _class: summary -->
# まとめ

Object.values は、オブジェクトの値を並べた配列を返します。

<!-- ノート: Object.values は、オブジェクトの値を並べた配列を返します。 -->
