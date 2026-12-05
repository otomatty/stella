---
sourceRefs: [SRC-mdn-js-array-isarray-20261204, SRC-mdn-js-array-every-20261203, SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-unknown, SRC-mdn-js-logical-and-20261119, SRC-mdn-js-typeof, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-length-20261204, SRC-typescriptlang-release-notes-5-5-20261205]
id: 9-1-3
title: 要素を確認した配列に絞る
takeaway: "配列かどうかと各要素の型を順に確かめると、型述語で配列全体の型を絞れます。"
introduces: []
requires: [型述語, 型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-1-3 要素を確認した配列に絞る

<!-- ノート: 町の図書室で、取り置きに使う棚番号の一覧を別の端末から受け取ります。 -->

---

# 一覧に数値以外が混ざることがある

受け取った値は `unknown` です。
棚番号の一覧として使うには、配列かどうかと、中身がすべて数値かどうかの両方を確かめます。

<!-- ノート: 棚番号が 4 と 8 なら一覧として受け付けます。文字の棚札が混ざったら、一覧全体を受け付けません。 -->

---

# 覚えること

配列かどうかと各要素の型を順に確かめると、型述語で配列全体の型を絞れます。

<!-- ノート: 配列かどうかと各要素の型を順に確かめると、型述語で配列全体の型を絞れます。 -->

---

# すべての要素が数値なら棚の件数を返す

```ts
function isShelfList(input: unknown): input is number[] {
  return (
    Array.isArray(input) &&
    input.every((item: unknown): boolean => typeof item === "number")
  ); // 配列だったときだけ要素を調べる
}
function shelfCount(input: unknown): number | null {
  return isShelfList(input) ? input.length : null;
}
console.log(shelfCount([4, 8])); // => 2
console.log(shelfCount([4, "西"])); // => null
console.log(shelfCount("棚")); // => null
console.log(shelfCount([])); // => 0
```

<!-- ノート: Array.isArray で配列だと確認したあと、every が要素を一つずつ調べます。両方の判定が通れば input は number の配列になり、その件数を返せます。 -->

---

# 空の一覧と欠けた値を区別する

| 呼び出し | 結果 |
| --- | --- |
| `shelfCount([4, 8])` | 2 |
| `shelfCount([4, "西"])` | null |
| `shelfCount("棚")` | null |
| `shelfCount([])` | 0 |

空配列の `every` は、条件に反する要素がないので `true` です。
単体の値から `null` や `undefined` を除くときは、除きたい値と `!==` で比べます。

参考資料は[MDNの「Array.isArray()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)、[MDNの「Array.prototype.every()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every)、[サバイバルTypeScriptの「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: 0 件の一覧も有効です。単体の値で null や undefined を除きたいときは、除きたい値と !== で比べ、その残りを型述語に書けます。0 や空文字も値として残ります。 -->

---

<!-- _class: summary -->
# まとめ

配列かどうかと各要素の型を順に確かめると、型述語で配列全体の型を絞れます。

<!-- ノート: 配列かどうかと各要素の型を順に確かめると、型述語で配列全体の型を絞れます。 -->
