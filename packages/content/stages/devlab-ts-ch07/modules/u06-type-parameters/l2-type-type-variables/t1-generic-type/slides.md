---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptlang-handbook-object-types-20261205]
id: 6-2-1
title: 型にも型変数を付ける
takeaway: "型にも型変数を付けると、山かっこに書いた型が中身の型になります。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 6-2-1 型にも型変数を付ける

<!-- ノート: 町の図書室の受付には、預かり箱があります。本を入れる日も、貸出日数のカードを入れる日もあります。 -->

---

# 預かり箱に入れる物

受付の預かり箱に、本を入れる日があります。
貸出日数のカードを入れる日もあります。
どちらも同じ形の箱として作りたい場面です。

<!-- ノート: 箱の形は同じで、入れる物だけが違います。入れる物の型を、箱の型に決めさせられるかどうかが、この動画の問いです。 -->

---

# 覚えること

型にも型変数を付けると、山かっこに書いた型が中身の型になります。

関数だけでなく、型の名前にも `<T>` を付けられます。

<!-- ノート: 型エイリアスにも型変数を付けられます。使うときに山かっこの中へ書いた型が、型変数に入ります。 -->

---

# 型に型変数 T を付ける

```ts
type Book = { id: number; title: string };
type Pouch<T> = { contents: T };
const book: Book = { id: 1, title: "星の庭" };
const bookPouch: Pouch<Book> = { contents: book };
const daysPouch: Pouch<number> = { contents: 14 };
const found: Book = bookPouch.contents; // Book を読める
const count: number = daysPouch.contents; // number を読める
```

<!-- ノート: Pouch の後ろの T が型変数の宣言で、contents の型にも同じ T を書きます。Pouch に Book を渡すと contents は Book、number を渡すと contents は number になります。 -->

---

# 山かっこの型が contents の型になる

| 箱の型 | `contents` の型 | 入れる物 |
| --- | --- | --- |
| `Pouch<Book>` | `Book` | 本 |
| `Pouch<number>` | `number` | 貸出日数 |

参考資料は[サバイバルTypeScript「型変数（ジェネリクス）」](https://typescriptbook.jp/reference/generics)と[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)です。説明とコード例は教材用に作成しています。

<!-- ノート: 箱の形は同じで、山かっこの中の型だけが替わります。型を渡さずに Pouch とだけ書くことはできません。 -->

---

<!-- _class: summary -->
# まとめ

型にも型変数を付けると、山かっこに書いた型が中身の型になります。

<!-- ノート: 型にも型変数を付けると、山かっこに書いた型が中身の型になります。 -->
