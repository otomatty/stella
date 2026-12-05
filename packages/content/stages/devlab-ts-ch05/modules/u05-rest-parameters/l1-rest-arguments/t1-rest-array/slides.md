---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-typescriptlang-handbook-functions-20261205, SRC-mdn-js-return-20261119, SRC-mdn-js-rest-parameters-20261205]
id: 5-1-1
title: 並んだ引数を配列で受ける
takeaway: "引数の名前の前に `...` を付けると、並べて渡された値を関数の中で配列として受け取れます。"
introduces: [残余引数]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-1 並んだ引数を配列で受ける

<!-- ノート: 町の図書室で、点検した棚の札を受付端末に記録します。 -->

---

# 点検した棚の数は日によって変わる

棚札は A や C です。点検した棚が 2 つの日も、まだ 1 つも点検していない日もあります。

<!-- ノート: 点検の記録を同じ関数で扱います。呼び出すときに棚札を必要なだけ並べられると便利です。 -->

---

# 覚えること

引数の名前の前に `...` を付けると、並べて渡された値を関数の中で配列として受け取れます。

`...marks: string[]` のように書く引数を、残余引数と呼びます。

<!-- ノート: スリードットは、ここから先の引数を一つの配列に集める印です。型には一つずつの値の型ではなく、集めた配列の型を書きます。 -->

---

# A と C を受け取る

```ts
function shelfMarks(...marks: string[]): string[] {
  return marks; // 集めた棚札を配列で返す
}
console.log(shelfMarks("A", "C")); // => ["A", "C"]
console.log(shelfMarks()); // => []
```

<!-- ノート: A と C を渡すと、marks の先頭に A、次に C が入ります。値を渡さないと marks は空の配列です。 -->

---

# 引数の個数と配列の中身を確かめる

| 呼び出し | `marks` の中身 |
| --- | --- |
| `shelfMarks("A", "C")` | `["A", "C"]` |
| `shelfMarks()` | `[]` |

参考資料は[サバイバルTypeScriptの「残余引数」](https://typescriptbook.jp/reference/functions/rest-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 関数の中では長さを調べたり、ループで棚札を一つずつ読んだりできます。 -->

---

<!-- _class: summary -->
# まとめ

引数の名前の前に `...` を付けると、並べて渡された値を関数の中で配列として受け取れます。

<!-- ノート: 引数の名前の前に `...` を付けると、並べて渡された値を関数の中で配列として受け取れます。 -->
