---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-values-types-variables-tuple]
id: 6-1-3
title: 型変数を 2 つ使う
takeaway: "型変数を A と B の 2 つ書くと、型の違う 2 つの値を、それぞれの型のまま組にして返せます。"
introduces: []
requires: [型変数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 6-1-3 型変数を 2 つ使う

<!-- ノート: 町の図書室で、本と、その本に付ける札を、1 組にして返す関数を書きます。 -->

---

# 本に貸出中の札を付ける

受付で本に「貸出中」の札を付け、本と札を 1 組にして返します。
本は本の型、札の文字は文字列の型のまま使いたい場面です。

<!-- ノート: 本と札は型が違います。どちらの型も残したまま、1 組にして返せるかが、この動画の問いです。 -->

---

# 覚えること

型変数を A と B の 2 つ書くと、型の違う 2 つの値を、それぞれの型のまま組にして返せます。

引数ごとに別の型変数で受け、戻り値のタプルに並べます。

<!-- ノート: 型変数は、山かっこの中にカンマで区切って書きます。名前は T でなくてもかまいません。 -->

---

# 型変数 A と B で受けて返す

```ts
type Book = { id: number; title: string };
function tag<A, B>(item: A, label: B): [A, B] {
  return [item, label]; // 本と札を組にする
}
const book: Book = { id: 1, title: "星の庭" };
const tagged = tag(book, "貸出中"); // A は Book、B は string
console.log(tagged[0].title); // => 星の庭
console.log(tagged[1]); // => 貸出中
```

<!-- ノート: item の型が A、label の型が B で、戻り値は A と B を並べたタプルです。本を渡すと A が Book に、札の文字を渡すと B が string になります。 -->

---

# 型変数が 1 つだと

| 書き方 | 本と文字列を渡せるか |
| --- | --- |
| `tag<T>(item: T, label: T)` | 渡せない (2 つが同じ型になる) |
| `tag<A, B>(item: A, label: B)` | 渡せる (別々の型になる) |

参考資料は[サバイバルTypeScript「型変数（ジェネリクス）」](https://typescriptbook.jp/reference/generics)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[同「タプル」](https://typescriptbook.jp/reference/values-types-variables/tuple)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型変数が T だけだと、item と label が同じ型 T になるので、本と文字列を別々の型として受けられません。 -->

---

<!-- _class: summary -->
# まとめ

型変数を A と B の 2 つ書くと、型の違う 2 つの値を、それぞれの型のまま組にして返せます。

<!-- ノート: 型変数を A と B の 2 つ書くと、型の違う 2 つの値を、それぞれの型のまま組にして返せます。 -->
