---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
id: 6-1-6
title: & でつないだ型に名前を付ける
takeaway: "type で交差した型に名前を付けると、同じ条件を引数や戻り値に使えます。"
introduces: []
requires: ["インターセクション型","&"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-6 & でつないだ型に名前を付ける

<!-- ノート: 本の案内や棚の移動で、同じ条件の型を使います。合わせた型に名前を付けて、引数と戻り値に使ってみます。 -->

---

# 同じ本の条件を何度も書きたくない

本の案内を作る関数と、棚を移す関数で同じ型を使います。三つの条件を何度も書くと、直す場所も増えてしまいます。

<!-- ノート: 題名、棚、ページ数の条件を関数ごとに書くと、同じ記述が続きます。条件を直すときにも、書いた場所を一つずつ探さなければなりません。 -->

---

# 覚えること

type で交差した型に名前を付けると、同じ条件を引数や戻り値に使えます。

<!-- ノート: type の右側に、アンパサンドでつないだ型を書いて名前を付けます。名前を使っても、元の型が要求するプロパティは変わりません。 -->

---

# 本の題名とページ数を残して棚を変える

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 三つの条件を満たす型に名前を付ける
type ShelvedBook = Titled & Shelved & { pages: number };
// 同じ型の本を受け取り、棚だけ変えた本を返す
function relocateBook(book: ShelvedBook, shelf: string): ShelvedBook {
  // ほかの情報は元の本から写す
  return { ...book, shelf };
}
// 移動後の棚を確認する
console.log(relocateBook({ title: "海の図鑑", shelf: "A-3", pages: 240 }, "B-2").shelf);
// => "B-2"
```

<!-- ノート: ShelvedBook は、題名と棚とページ数を持つ型の別名です。relocateBook はその型を受け取り、棚だけ変えた同じ型の値を返します。スプレッドのあとで棚を B-2 に変えるので、表示も B-2 です。 -->

---

# 本の型にない著者を読もうとすると

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 型名のないオブジェクト型も交差させる
type ShelvedBook = Titled & Shelved & { pages: number };
// 型に存在しない情報を読もうとする
function authorOfBook(book: ShelvedBook): string {
  return book.author;
  // エラー: Property 'author' does not exist on type 'ShelvedBook'.
}
```

別名は条件をまとめて指すためのものです。

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)
- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)

説明とコード例は教材用に作成しています。

<!-- ノート: ShelvedBook を作るどの型にも、author は定義されていません。名前を付けた型でも、存在しないプロパティは読めません。著者を読むには、その情報も型に定義する必要があります。 -->

---

<!-- _class: summary -->
# まとめ

type で交差した型に名前を付けると、同じ条件を引数や戻り値に使えます。

<!-- ノート: type で交差した型に名前を付けると、同じ条件を引数や戻り値に使えます。 -->
