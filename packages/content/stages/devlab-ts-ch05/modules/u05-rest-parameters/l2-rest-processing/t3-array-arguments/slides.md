---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-array-push, SRC-typescriptbook-statements-for-of, SRC-mdn-js-return-20261119, SRC-mdn-js-rest-parameters-20261205]
id: 5-2-3
title: 配列を何個でも受け取る
takeaway: "残余引数の要素型を配列にすると、閲覧室ごとの棚札の配列を必要な数だけ受け取れます。"
introduces: []
requires: [残余引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-3 配列を何個でも受け取る

<!-- ノート: 部屋ごとに管理している棚札を、一枚の点検一覧にまとめます。 -->

---

# 棚札は部屋ごとに一つの配列に入っている

美術室の棚札は A と D、児童室の棚札は C です。部屋ごとの記録を順に読み、点検一覧を作ります。

<!-- ノート: 担当する部屋の数は変わります。一回の呼び出しで、部屋ごとの配列を順に渡したい場面です。 -->

---

# 覚えること

残余引数の要素型を配列にすると、閲覧室ごとの棚札の配列を必要な数だけ受け取れます。

`(readonly string[])[]` の外側の配列には、棚札の配列が部屋ごとに一つずつ入ります。

<!-- ノート: 外側の要素を一つ読むと、一部屋分の readonly string[] が得られます。読み取り専用なので、その部屋の棚札は書き換えず、一覧用の配列に追加します。 -->

---

# 配列を一部屋ずつ取り出す

```ts
function collectShelves(...rooms: (readonly string[])[]): string[] {
  const marks: string[] = [];
  for (const room of rooms) {
    marks.push(...room); // 一部屋分の棚札を順に追加する
  }
  return marks;
}
const art = ["A", "D"];
const kids = ["C"];
console.log(collectShelves(art, kids)); // => ["A", "D", "C"]
console.log(collectShelves()); // => []
```

<!-- ノート: この呼び出しでは、部屋ごとの配列を一つの引数として渡します。ループの中では各部屋の配列を広げ、棚札だけを一覧に足します。 -->

---

# 外側の配列と内側の配列を読む

| 呼び出し | 関数内の `rooms` | 戻り値 |
| --- | --- | --- |
| `collectShelves(art, kids)` | `[["A", "D"], ["C"]]` | `["A", "D", "C"]` |
| `collectShelves()` | `[]` | `[]` |

参考資料は[サバイバルTypeScriptの「残余引数」](https://typescriptbook.jp/reference/functions/rest-parameters)、[「読み取り専用の配列」](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)、[MDN の「push()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 外側の要素数は部屋の数です。内側の要素数は部屋ごとの棚札の数です。残余引数の宣言に書くドットと、push の呼び出しに書くドットを見比べます。 -->

---

<!-- _class: summary -->
# まとめ

残余引数の要素型を配列にすると、閲覧室ごとの棚札の配列を必要な数だけ受け取れます。

<!-- ノート: 残余引数の要素型を配列にすると、閲覧室ごとの棚札の配列を必要な数だけ受け取れます。 -->
