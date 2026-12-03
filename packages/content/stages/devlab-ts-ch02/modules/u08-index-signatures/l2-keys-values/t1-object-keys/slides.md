---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-mdn-js-property-accessors, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-object-keys-20261203, SRC-mdn-js-array-literals-20261203, SRC-mdn-js-array-join]
id: 8-2-1
title: キーの一覧を取り出す
takeaway: "Object.keys は、オブジェクトのキーを並べた配列を返します。"
introduces: ["Object.keys"]
requires: ["インデックスシグネチャ", "string[]"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-1 キーの一覧を取り出す

<!-- ノート: 町の図書室で、扱っている本の題名を案内の一行にまとめます。 -->

---

# 題名を一つずつ書き直したくない

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
```

在庫の題名を「海の図鑑、星の地図、森の手紙」と表示したい場面です。
冊数は案内に入れません。

<!-- ノート: 案内文のために題名をもう一度手で並べると、本が増えたときに書き直す場所が増えます。在庫に書かれた題名を使いたいところです。 -->

---

# 覚えること

Object.keys は、オブジェクトのキーを並べた配列を返します。

<!-- ノート: Object は大文字の O で始めます。stock.keys ではなく、Object.keys の丸かっこの中に stock を渡します。返される配列の型は string[] です。 -->

---

# 題名の配列を取り出す

```ts
// 先ほどの在庫から、キーを並べた配列を受け取る
const titles: string[] = Object.keys(stock);
// 取り出した題名を表示する
console.log(titles);
// => ["海の図鑑", "星の地図", "森の手紙"]
```

<!-- ノート: この在庫では海の図鑑、星の地図、森の手紙の順になります。値の 2、0、5 は入りません。配列なので、これまでに使った配列のメソッドを続けて呼べます。 -->

---

# 配列を案内の一行につなぐ

```ts
// キーの配列を読点でつないで表示する
console.log(Object.keys(stock).join("、"));
// => "海の図鑑、星の地図、森の手紙"
```

参考資料は[サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: Object.keys の結果を join に渡しています。題名と題名の間に読点が入り、一つの文字列になります。0 冊の星の地図もキーとして登録されているので、案内に含まれます。 -->

---

<!-- _class: summary -->
# まとめ

Object.keys は、オブジェクトのキーを並べた配列を返します。

<!-- ノート: Object.keys は、オブジェクトのキーを並べた配列を返します。 -->
