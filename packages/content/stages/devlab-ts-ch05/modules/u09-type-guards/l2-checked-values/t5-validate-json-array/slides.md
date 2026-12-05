---
sourceRefs: [SRC-mdn-js-json-parse-20261204, SRC-mdn-js-array-isarray-20261204, SRC-mdn-js-array-every-20261203, SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptbook-statements-unknown, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-logical-and-20261119, SRC-mdn-js-json-stringify-20261204, SRC-typescriptlang-release-notes-5-5-20261205, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-exception]
id: 9-2-5
title: JSON の要素判定に型ガードを使う
takeaway: "JSON から読んだ値を unknown で受け、配列の型ガードで全要素を確かめてから使います。"
introduces: []
requires: [型述語, 型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-2-5 JSON の要素判定に型ガードを使う

<!-- ノート: 町の図書室で、別の端末から届いた受取窓口の一覧を読み込みます。 -->

---

# 読める JSON でも必要な項目がそろうとは限らない

一覧は JSON の文字列で届きます。
JSON として読み込めても、配列とは限らず、窓口名や準備状況が欠けていることもあります。

<!-- ノート: 受取窓口の案内に渡す前に、配列であることと、その要素が一件ずつ必要な形を満たすことを確かめます。 -->

---

# 覚えること

JSON から読んだ値を unknown で受け、配列の型ガードで全要素を確かめてから使います。

<!-- ノート: JSON から読んだ値を unknown で受け、配列の型ガードで全要素を確かめてから使います。 -->

---

# 一件を調べる関数を配列の判定に使う

```ts
type Pickup = { pickupDesk: string; ready: boolean };
function isPickup(input: unknown): input is Pickup {
  return (
    typeof input === "object" && input !== null &&
    "pickupDesk" in input && typeof input.pickupDesk === "string" &&
    "ready" in input && typeof input.ready === "boolean"
  );
}
function isPickupList(input: unknown): input is Pickup[] {
  return Array.isArray(input) && input.every(isPickup); // 一件ずつ判定する
}
console.log(isPickupList([{}])); // => false
```

<!-- ノート: まず一件の項目を isPickup で確かめます。isPickupList では、配列と確認できたときだけ every に isPickup を渡します。次のコードはこの続きです。 -->

---

# JSON を読んでから受取窓口の一覧を確かめる

```ts
function readDesks(json: string): Pickup[] {
  const data: unknown = JSON.parse(json); // まだ形は分からない
  if (!isPickupList(data)) {
    throw new Error("窓口を確認");
  }
  return data; // ここでは Pickup[]
}
const json = JSON.stringify([{ pickupDesk: "東口", ready: true }]);
console.log(readDesks(json)[0]?.pickupDesk); // => 東口
console.log(readDesks("[]")); // => []
```

`readDesks("[{}]")` は形の確認で例外、`readDesks("[")` は読み取りで `SyntaxError` です。

参考資料はMDNの[「JSON.parse()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)、[「Array.isArray()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)、[「every()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every)と、サバイバルTypeScriptの[「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 前のコードに続けて書きます。文字列が JSON の書式に合わなければ、JSON.parse が例外を投げます。読み取れた場合は、unknown に入れた値を isPickupList で確かめます。判定が通った配列だけを返すので、先頭の要素があれば窓口名を取り出せます。 -->

---

<!-- _class: summary -->
# まとめ

JSON から読んだ値を unknown で受け、配列の型ガードで全要素を確かめてから使います。

<!-- ノート: JSON から読んだ値を unknown で受け、配列の型ガードで全要素を確かめてから使います。 -->
