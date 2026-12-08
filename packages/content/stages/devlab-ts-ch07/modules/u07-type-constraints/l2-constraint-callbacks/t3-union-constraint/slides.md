---
sourceRefs: [SRC-typescriptbook-generics-type-parameter-constraint, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-generics, SRC-mdn-js-nullish-coalescing-20261203, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-type-reuse-utility-types-partial]
id: 7-2-3
title: ユニオンで制約する
takeaway: "T extends string | number と書くと、型引数を文字列か数値のどちらかに限れます。"
introduces: []
requires: [型変数, 型引数, 型引数の制約, Partial, Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 7-2-3 ユニオンで制約する

<!-- ノート: 町の図書室で、著者の欄が空なら「不明」、ページ数の欄が空なら 0 と、型に合った代わりの値を使う関数を作ります。 -->

---

# 空の欄に代わりの値を使いたい

著者の欄が空なら、"不明" を使います。
ページ数の欄が空なら、0 を使います。

渡せる型は、文字列か数値のどちらかです。

<!-- ノート: 同じ関数で、文字列の欄にも数値の欄にも使いたい場面です。 -->

---

# 覚えること

T extends string | number と書くと、型引数を文字列か数値のどちらかに限れます。

<!-- ノート: extends のあとに、ユニオン型を書きます。 -->

---

# extends のあとにユニオン型

```ts
function valueOr<T extends string | number>(
  value: T | undefined,
  fallback: T,
): T {
  return value ?? fallback;
}
```

value と fallback と戻り値は、同じ T です。

<!-- ノート: value が undefined のときは fallback を返します。型引数 T は、文字列か数値のどちらかです。 -->

---

# 型に合った値を返す

```ts
type Book = { title: string; author?: string; pages?: number };
const book: Book = { title: "月の本" };
const author = valueOr(book.author, "不明");
const pages = valueOr(book.pages, 0);
console.log(author, pages); // => 不明 0
```

author は string、pages は number です。

参考資料は[サバイバルTypeScript「型引数の制約」](https://typescriptbook.jp/reference/generics/type-parameter-constraint)、[同「ユニオン型」](https://typescriptbook.jp/reference/values-types-variables/union)です。説明とコード例は教材用に作成しています。

<!-- ノート: 渡した値から T が決まり、戻り値も同じ型になります。文字列にも数値にも、同じ関数を使えます。 -->

---

<!-- _class: summary -->
# まとめ

T extends string | number と書くと、型引数を文字列か数値のどちらかに限れます。

<!-- ノート: 文字列に限った K extends string は、Partial<Record<K, number>> のキーにも使えます。 -->
