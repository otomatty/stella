---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-functions-rest-parameters]
id: 4-3-1
title: 配列を引数に広げて渡す
takeaway: "配列の前に ... を書くと、要素を 1 つずつの引数として渡せます。"
introduces: []
requires: ["スプレッド構文", "要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-3-1 配列を引数に広げて渡す

<!-- ノート: 町の図書室で、3 日間のうち最も多かった貸出冊数を調べます。 -->

---

# 貸出冊数が配列に入っている

3 日間の貸出冊数は、12 冊、8 冊、15 冊です。
`Math.max(12, 8, 15)` は、数を 1 つずつ引数に受け取ります。
配列に入った冊数を渡すには、どう書くでしょうか。

<!-- ノート: 01章で使った Math.max は、渡した数のうち最大の値を返します。今回は数が別々の引数ではなく、counts という配列に入っています。 -->

---

# 覚えること

配列の前に ... を書くと、要素を 1 つずつの引数として渡せます。

<!-- ノート: 配列名の前に、ドットを三つ書きます。q03 でオブジェクトのプロパティを写すときに使った、スプレッド構文と同じ記号です。ここでは、配列の要素を順に並べて引数として渡します。 -->

---

# 要素を一つずつの引数にする

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 配列の要素を引数に広げ、最も多かった冊数を表示する
console.log(Math.max(...counts));
// => 15
```

`Math.max(...counts)` は `Math.max(12, 8, 15)` と同じです。

<!-- ノート: counts の要素が、12、8、15 の順で別々の引数になります。その中で最も大きい数は 15 なので、15 が表示されます。 -->

---

# 配列をそのまま渡すと

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 配列を一つの引数として渡し、型のエラーを確かめる
console.log(Math.max(counts));
// エラー: Argument of type 'number[]' is not assignable to parameter of type 'number'.
```

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: Math.max が受け取る一つの引数の型は number です。counts 全体は number[] なので、そのままでは型が合いません。配列の前にドットを三つ書くと、数値の要素を一つずつ渡せます。 -->

---

<!-- _class: summary -->
# まとめ

配列の前に ... を書くと、要素を 1 つずつの引数として渡せます。

<!-- ノート: 配列の前に ... を書くと、要素を 1 つずつの引数として渡せます。 -->
