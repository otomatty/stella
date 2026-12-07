---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-object-difference-among-object-and-object, SRC-typescriptbook-generics-type-variables, SRC-mdn-api-console-log-20261205]
id: 7-1-3
title: オブジェクトに限る
takeaway: "T extends object で型引数をオブジェクトに限り、戻り値の型を T & { shelf: string } と書くと、足した項目も読めます。"
introduces: []
requires: [型引数の制約]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-1-3 オブジェクトに限る

<!-- ノート: 町の図書室で、本の札に棚の項目を足した新しい札を作る関数を書きます。 -->

---

# 棚の項目を足したい

本の札には、書名だけが書いてあります。
この札に、棚の項目を足した新しい札を作ります。

<!-- ノート: どんなオブジェクトにも使える関数にしたい場面です。足した結果の型も、関数の型に書く必要があります。 -->

---

# 覚えること

T extends object で型引数をオブジェクトに限り、戻り値の型を T & { shelf: string } と書くと、足した項目も読めます。

<!-- ノート: 戻り値の型を T だけにすると、足した棚の項目が型に入りません。交差型で T と棚の項目をつなぎます。 -->

---

# 棚を足す関数

```ts
const book = { title: "月の本" };
function withShelf<T extends object>(
  item: T,
  shelf: string,
): T & { shelf: string } {
  return { ...item, shelf }; // item の項目に shelf を足す
}
```

<!-- ノート: T はオブジェクトに限ります。戻り値の型は、T と棚の項目の交差型です。 -->

---

# 書名も棚も読める

```ts
const tagged = withShelf(book, "B2");
console.log(tagged.title, tagged.shelf); // => 月の本 B2
```

| T に入る型 | 戻り値の型 |
| --- | --- |
| `{ title: string }` | `{ title: string } & { shelf: string }` |

参考資料は[サバイバルTypeScript「型引数の制約」](https://typescriptbook.jp/reference/generics/type-parameter-constraint)、[同「インターセクション型」](https://typescriptbook.jp/reference/values-types-variables/intersection)、[同「オブジェクトのスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: book を渡すと T は書名を持つ型になり、戻り値は書名と棚の両方を持ちます。 -->

---

<!-- _class: summary -->
# まとめ

T extends object で型引数をオブジェクトに限り、戻り値の型を T & { shelf: string } と書くと、足した項目も読めます。

<!-- ノート: 型引数をオブジェクトに限り、戻り値の型は T と棚の項目をつなぎます。 -->
