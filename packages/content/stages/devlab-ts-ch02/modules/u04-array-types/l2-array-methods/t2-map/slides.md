---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array]
id: 4-2-2
title: すべての要素を変える
takeaway: "map は、要素を 1 つずつ変えた新しい配列を作ります。"
introduces: ["map"]
requires: ["アロー関数", "要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-2 すべての要素を変える

<!-- ノート: 町の図書室では、貸出 1 冊につき 10 ポイントが付きます。 -->

---

# 日ごとのポイントを並べたい

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
```

冊数の記録を残したまま、日ごとのポイントの配列を作りたい場面です。

<!-- ノート: 1 日目は 12 冊、2 日目は 8 冊、3 日目は 15 冊です。それぞれの冊数からポイントを計算し、同じ順番に並べたいと考えています。 -->

---

# 覚えること

map は、要素を 1 つずつ変えた新しい配列を作ります。

<!-- ノート: map は、配列の要素を一つずつ、渡された関数に渡します。関数から返ってきた値を同じ順番に並べ、新しい配列として返します。 -->

---

# 冊数をポイントに変える

```ts
// 貸出冊数を受け取って、日ごとのポイントを返す関数
function toPoints(counts: readonly number[]): number[] {
  // 各日の冊数に 10 を掛けた新しい配列を返す
  return counts.map((count) => count * 10);
}
// 3 日間のポイントを表示する
console.log(toPoints([12, 8, 15]));
// => [120, 80, 150]
```

`count` の型は要素の型から `number` と分かるので、型注釈を省けます。

<!-- ノート: map にアロー関数を直接渡しています。引数の型注釈を省いても、丸かっこは残して count と書きます。戻り値は新しく作った配列なので、ここでは readonly を付けず number の配列型で返します。 -->

---

# 元の配列と要素の数を確かめる

先ほどの `counts` を `toPoints` に渡します。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 貸出冊数を受け取って、日ごとのポイントを返す関数
function toPoints(counts: readonly number[]): number[] {
  // 各日の冊数に 10 を掛けた新しい配列を返す
  return counts.map((count) => count * 10);
}
// ポイントの配列を受け取る
const points = toPoints(counts);
// 元の貸出冊数を表示する
console.log(counts);
// => [12, 8, 15]
// ポイントの配列の要素の数を表示する
console.log(points.length);
// => 3
```

参考資料は[サバイバルTypeScript: 配列をループする方法](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)、[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 元の counts は 12、8、15 のままです。新しい points にも、元と同じ 3 つの要素があります。一つの冊数から一つのポイントを作っています。 -->

---

<!-- _class: summary -->
# まとめ

map は、要素を 1 つずつ変えた新しい配列を作ります。

<!-- ノート: map は、要素を 1 つずつ変えた新しい配列を作ります。 -->
