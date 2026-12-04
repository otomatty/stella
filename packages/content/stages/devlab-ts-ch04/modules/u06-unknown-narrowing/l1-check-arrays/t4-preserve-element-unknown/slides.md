---
sourceRefs: [SRC-mdn-js-array-isarray-20261204, SRC-typescriptbook-statements-unknown, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-addition-assignment-20261203, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-typeof, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-array-array-literal]
id: 6-1-4
title: 配列の中身の確認を続ける
takeaway: "Array.isArray で配列だと分かったら、readonly unknown[] で受け直し、要素の型も確かめます。"
introduces: []
requires: [unknown, Array.isArray]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-4 配列の中身の確認を続ける

<!-- ノート: 図書室で、返却端末から届いた記録を一つずつ確かめます。 -->

---

# 一覧でも中身の形はさまざま

返却端末から届く一覧には、返却した冊数や係員のメモが混ざります。合計には、冊数として届いた数値を使います。

<!-- ノート: 返却記録の受け取り口では、一覧の形も冊数の型も確認していません。 -->

---

# 覚えること

Array.isArray で配列だと分かったら、readonly unknown[] で受け直し、要素の型も確かめます。

<!-- ノート: Array.isArray が確認するのは配列かどうかです。読み取り専用の unknown の配列に入れると、一つずつ確かめてから使えます。 -->

---

# 数値の要素だけを足す

```ts
function tallyReturns(value: unknown): number {
  if (!Array.isArray(value)) {
    return 0;
  }
  const entries: readonly unknown[] = value;
  let total = 0;
  for (const entry of entries) {
    if (typeof entry === "number") {
      total += entry; // 数値と確かめた要素だけを足す
    }
  }
  return total;
}
console.log(tallyReturns([2, "4", 5])); // => 7
```

<!-- ノート: 先に配列以外を除きます。entries では各要素を unknown として読みます。2 と 5 は加え、文字列の 4 は飛ばすので、合計は 7 です。 -->

---

# 位置を指定して読むときも確かめる

```ts
function firstReturn(value: unknown): string {
  if (!Array.isArray(value)) {
    return "なし";
  }
  const first: unknown = value[0];
  if (typeof first === "number") {
    return `${first}冊`; // 数値を冊数の表示に使う
  }
  return "なし";
}
console.log(firstReturn([7])); // => 7冊
console.log(firstReturn([])); // => なし
```

参考資料は[MDN の「Array.isArray()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)、[サバイバルTypeScriptの「unknown型」](https://typescriptbook.jp/reference/statements/unknown)、[サバイバルTypeScriptの「読み取り専用の配列」](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)、[サバイバルTypeScriptの「制御フロー分析と型ガードによる型の絞り込み」](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[サバイバルTypeScriptの「for-of文」](https://typescriptbook.jp/reference/statements/for-of)、[サバイバルTypeScriptの「配列要素へのアクセス」](https://typescriptbook.jp/reference/values-types-variables/array/how-to-access-elements-in-an-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 先頭だけを使う場合は、取り出した一つに unknown と書けます。空の配列で先頭を読むと undefined なので、数値を表示する分岐には入りません。 -->

---

<!-- _class: summary -->
# まとめ

Array.isArray で配列だと分かったら、readonly unknown[] で受け直し、要素の型も確かめます。

<!-- ノート: Array.isArray で配列だと分かったら、readonly unknown[] で受け直し、要素の型も確かめます。 -->
