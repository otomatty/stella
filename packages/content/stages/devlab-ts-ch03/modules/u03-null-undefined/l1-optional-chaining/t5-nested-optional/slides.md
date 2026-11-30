---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptlang-handbook-everyday-types-20261130]
id: 3-1-5
title: 入れ子のプロパティを ?. でたどる
takeaway: "入れ子をたどる途中に無いかもしれない値があれば、その値の直後に ?. を置きます。"
introduces: []
requires: ["?.","オプショナルチェーン","null"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-5 入れ子のプロパティを ?. でたどる

<!-- ノート: 入荷した本の情報から、棚の名前を取り出します。棚がまだ決まっていない本には、未配架と表示します。 -->

---

# 棚が未定の本から棚名を読もうとすると

入荷した本には、棚がまだ決まっていないものがあります。棚の記録がある本だけ、その中の名前を読みます。

<!-- ノート: 本の記録はあっても、その中の shelf は省かれていることがあります。本があるというだけでは、棚の名前まで読めるとは限りません。 -->

---

# 覚えること

入れ子をたどる途中に無いかもしれない値があれば、その値の直後に ?. を置きます。

<!-- ノート: 入れ子では、どの値がない可能性を持つかを型で確かめます。この型では shelf を省けるので、shelf の直後に疑問符とドットを置きます。 -->

---

# 棚があれば名前、なければ未配架を返す

```ts
// 棚の記録を省ける蔵書の型
type CatalogBook = { shelf?: { name: string } };
// 棚がなければ未配架と表示する
const shelfCaption = (book: CatalogBook): string => book.shelf?.name ?? "未配架";
// 棚の有無で表示を確かめる
console.log(shelfCaption({}), shelfCaption({ shelf: { name: "図鑑" } }));
// => "未配架" "図鑑"
```

<!-- ノート: 最初の呼び出しには shelf がないため、名前を読まずに未配架を返します。次の呼び出しには棚の記録があり、その name は図鑑です。棚があるときだけ、内側の名前を取り出しています。 -->

---

# 本の有無だけ調べて棚の名前を読むと

```ts
// 棚の記録を省ける蔵書の型
type CatalogBook = { shelf?: { name: string } };
// 外側に?.を置いてもshelfの不在は扱えない
const shelfCaption = (book: CatalogBook): string => book?.shelf.name;
// エラー: 'book.shelf' is possibly 'undefined'.
```

`book?.` は `book` の有無を確かめます。この型で確かめたいのは `shelf` なので、`book.shelf?.name` にします。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)
- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)

<!-- ノート: book の直後に疑問符を置いても、内側の shelf の不在は扱えません。省けるのは shelf なので、疑問符を shelf の直後へ移します。戻り値を文字列にそろえるには、棚がない場合の表示も補います。 -->

---

<!-- _class: summary -->
# まとめ

入れ子をたどる途中に無いかもしれない値があれば、その値の直後に ?. を置きます。

<!-- ノート: 入れ子をたどる途中に無いかもしれない値があれば、その値の直後に疑問符とドットを置きます。 -->

