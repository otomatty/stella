---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-typescriptlang-handbook-functions-20261205, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119, SRC-typescriptlang-handbook-object-types-20261205, SRC-mdn-js-rest-parameters-20261205]
id: 5-1-4
title: タプル型で残りの要素を表す
takeaway: "タプル型の末尾に `...number[]` を置くと、その位置から数値が 0 個以上並ぶ形を表せます。"
introduces: []
requires: [残余引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-4 タプル型で残りの要素を表す

<!-- ノート: 閲覧室の案内を作る関数に渡せる引数の並びを、型で確かめます。 -->

---

# 閲覧室コードのあとの棚番号は増減する

西の閲覧室と棚 2・5 を指定する場合も、閲覧室だけを指定する場合もあります。両方の並びを同じ型で表したい場面です。

<!-- ノート: どちらの並びでも、最初の値は文字列です。二番目以降の数値の個数は変わります。 -->

---

# 覚えること

タプル型の末尾に `...number[]` を置くと、その位置から数値が 0 個以上並ぶ形を表せます。

`[string, ...number[]]` の `string` は先頭の 1 個、`...number[]` は残りの数値の並びを表します。

<!-- ノート: タプル型は、並びのどの位置にどんな型の値が入るかを表します。残りが 0 個なら、先頭の文字列だけで型に合います。 -->

---

# 型に合う二つの並びを渡す

```ts
function shelfNotice(roomCode: string, ...shelfNos: number[]): string {
  return `${roomCode}${shelfNos.length}棚`; // 部屋と棚の数を表示する
}
const visit: [string, ...number[]] = ["西", 2, 5]; // 先頭は文字列
const room: [string, ...number[]] = ["西"]; // 残りは 0 個でもよい
console.log(shelfNotice(...visit)); // => 西2棚
console.log(shelfNotice(...room)); // => 西0棚
```

<!-- ノート: 変数の型を見れば、展開した一番目の値が閲覧室コードになると分かります。visit は二つの棚番号を渡し、room は閲覧室コードだけを渡します。 -->

---

# 型に合う並びを見分ける

| 値の並び | `[string, ...number[]]` に合うか |
| --- | --- |
| `["西", 2, 5]` | 合う |
| `["西"]` | 合う |
| `[]` | 先頭の文字列が足りない |
| `["西", "2"]` | 2 番目は数値が必要 |

テストにある引数の型も、先頭の型と残りの型に分けて読めます。

参考資料は[TypeScript Handbook の「Rest Parameters and Arguments」](https://www.typescriptlang.org/docs/handbook/2/functions.html)、[サバイバルTypeScriptの「残余引数」](https://typescriptbook.jp/reference/functions/rest-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: テストに同じ形のタプル型が出てきたら、何が必須で、二つ目以降に何を渡せるかを読み取ります。 -->

---

<!-- _class: summary -->
# まとめ

タプル型の末尾に `...number[]` を置くと、その位置から数値が 0 個以上並ぶ形を表せます。

<!-- ノート: タプル型の末尾に `...number[]` を置くと、その位置から数値が 0 個以上並ぶ形を表せます。 -->
