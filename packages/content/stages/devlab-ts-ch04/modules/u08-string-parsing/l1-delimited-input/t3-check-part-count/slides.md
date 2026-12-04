---
sourceRefs: [SRC-mdn-js-string-split-20261203, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-destructuring-20261204]
id: 8-1-3
title: 欄の数を確かめる
takeaway: "分割した欄の数と値を確かめ、必要な欄がそろったときに組にします。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-3 欄の数を確かめる

<!-- ノート: 町の図書室で、書架の場所を室、列、段の三つに分けて読みます。 -->

---

# 書架の場所は三つの欄で表す

書架の場所 `東/A/2` は、東の部屋の A 列、2 段目です。
短い記録や、余分な欄が入った記録が届くこともあります。

<!-- ノート: 三つの値を検索に渡す前に、記録の欄を確かめます。 -->

---

# 覚えること

分割した欄の数と値を確かめ、必要な欄がそろったときに組にします。

`split("/")` で分け、`length` が 3 かを調べます。課題の型設定では、分割代入で受ける値には既定値を指定し、`undefined` になった欄を空文字列として確認します。

<!-- ノート: 欄の数をコードで確かめても、TypeScript は分割代入した各値の型から自動で undefined を取り除きません。 -->

---

# 三つの値を固定長の組にする

```ts
function readRack(text: string): [string, string, string] | string {
  const parts = text.split("/");
  const [room = "", row = "", tier = ""] = parts;
  if (parts.length !== 3) {
    return "欄数エラー";
  }
  if (room === "" || row === "" || tier === "") {
    return "空欄あり";
  }
  // 値が入った三つの欄を組にする。
  return [room, row, tier];
}
const address = "東/A/2";
console.log(readRack(address)); // => ["東","A","2"]
```

<!-- ノート: 欄が三つあることを確かめ、次に値を一つずつ見ます。この例では空文字列も受け付けません。 -->

---

# 残りの欄を別の配列で受け取る

```ts
const address = "東/A/2/予備";
// 最初の三つより後ろを rest に集める。
const [, , , ...rest] = address.split("/");
console.log(rest); // => ["予備"]
```

`rest.length > 0` なら余分な欄があります。不足は最初の三つの値を調べます。

参考資料は[String.prototype.split()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)、[サバイバルTypeScript の タプル (destructuring-assignment-from-array)](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 長さで三つか調べる方法と、余った欄と不足した欄を調べる方法があります。東、A、2 のあとにある予備は rest に入ります。 -->

---

<!-- _class: summary -->
# まとめ

分割した欄の数と値を確かめ、必要な欄がそろったときに組にします。

<!-- ノート: 分割した欄の数と値を確かめ、必要な欄がそろったときに組にします。 -->
