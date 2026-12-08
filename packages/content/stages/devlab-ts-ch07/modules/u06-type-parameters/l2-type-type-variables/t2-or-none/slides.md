---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptlang-handbook-object-types-20261205, SRC-mdn-js-nullish-coalescing-20261203, SRC-typescriptbook-tsconfig-strictnullchecks]
id: 6-2-2
title: ある型か null に名前を付ける
takeaway: "type OrNone<T> = T | null と書くと、ある型か null を表す型を、型引数を変えて何度も使えます。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 6-2-2 ある型か null に名前を付ける

<!-- ノート: 町の図書室の蔵書には、ページ数が分からない本があります。そのページ数を null で表します。 -->

---

# ページ数が分からない本

蔵書の本には、ページ数の分かる本と、分からない本があります。
分からない本のページ数は null で表し、読むときは代わりの 100 ページを使いたい場面です。

<!-- ノート: 数か null のどちらかを持つ値を、あちこちで同じ形に書きたいところです。 -->

---

# 覚えること

type OrNone<T> = T | null と書くと、ある型か null を表す型を、型引数を変えて何度も使えます。

OrNone に number を渡すと number | null に、string を渡すと string | null になります。

<!-- ノート: T は型変数です。OrNone<number> の number が型引数で、T の位置に入ります。 -->

---

# null のときに代わりの数を使う

```ts
type OrNone<T> = T | null;
function pagesOr(pages: OrNone<number>, fallback: number): number {
  return pages ?? fallback; // pages が null なら fallback を返す
}
console.log(pagesOr(320, 100)); // => 320
console.log(pagesOr(null, 100)); // => 100
```

<!-- ノート: 引数 pages の型は OrNone<number> で、number か null です。?? は、左が null のときに右の fallback を使います。 -->

---

# 型引数を変えて使う

| 書き方 | 展開した型 |
| --- | --- |
| `OrNone<number>` | `number \| null` |
| `OrNone<string>` | `string \| null` |

参考資料は[サバイバルTypeScript「ジェネリクス」](https://typescriptbook.jp/reference/generics)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)です。説明とコード例は教材用に作成しています。

<!-- ノート: 同じ OrNone に別の型を渡せば、別の型の「ある型か null」を作れます。 -->

---

<!-- _class: summary -->
# まとめ

type OrNone<T> = T | null と書くと、ある型か null を表す型を、型引数を変えて何度も使えます。

<!-- ノート: OrNone<number> は number | null、OrNone<string> は string | null です。 -->
