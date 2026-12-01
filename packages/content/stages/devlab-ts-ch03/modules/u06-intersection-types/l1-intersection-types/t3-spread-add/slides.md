---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-shorthand-property-names]
id: 6-1-3
title: スプレッドでプロパティを足して返す
takeaway: "{ ...book, shelf } は、元の本の情報に棚を足した新しい値になります。"
introduces: []
requires: ["インターセクション型","&"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-3 スプレッドでプロパティを足して返す

<!-- ノート: 題名だけを登録していた本に、棚の記号を追加します。元の本を残しながら、案内用の新しい値を作ります。 -->

---

# 登録した題名を残して棚を足す

題名を登録した本に、あとから棚が決まりました。受付時の本を残しながら、棚のある本を作りたい場面です。

<!-- ノート: 受付時の記録には題名がありますが、まだ棚がありません。その記録を直接変えずに、棚も分かる本の情報を用意する必要があります。 -->

---

# 覚えること

{ ...book, shelf } は、元の本の情報に棚を足した新しい値になります。

<!-- ノート: スプレッド構文で元の本のプロパティを写し、そのあとに shelf を足します。新しいオブジェクトが、題名と棚の両方の条件を満たします。 -->

---

# 本の情報を写して棚を付け足す

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名を残し、棚を足した本を返す
function shelveBook(book: Titled, shelf: string): Titled & Shelved {
  // スプレッドのあとに棚を書く
  return { ...book, shelf };
}
// 新しい本の棚を確認する
console.log(shelveBook({ title: "海の図鑑" }, "A-3").shelf);
// => "A-3"
```

<!-- ノート: return の行では book の前に点を三つ書いて、題名を写しています。続けて shelf を書くと、引数で受け取った棚も入ります。新しい値の shelf を読むため、表示は A-3 です。 -->

---

# 棚を足さず元の本を返すと

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 棚を作らず元の本だけを返そうとする
function unchangedBook(book: Titled): Titled & Shelved {
  return book;
  // エラー: Type 'Titled' is not assignable to type 'Titled & Shelved'.
  // Property 'shelf' is missing in type 'Titled' but required in type 'Shelved'.
}
```

戻り値に型を書いても、元の本へ `shelf` は追加されません。

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)

説明とコード例は教材用に作成しています。

<!-- ノート: book をそのまま返すと、題名しかない値が戻ります。戻り値に型を書いても、棚のプロパティは増えません。book をスプレッドで写し、shelf を足した値を返します。 -->

---

<!-- _class: summary -->
# まとめ

{ ...book, shelf } は、元の本の情報に棚を足した新しい値になります。

<!-- ノート: book をスプレッドで写して shelf を足すと、棚の情報を持つ新しい本の値になります。 -->
