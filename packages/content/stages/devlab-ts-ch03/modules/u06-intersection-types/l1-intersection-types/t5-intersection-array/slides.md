---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
id: 6-1-5
title: 合わせた型を配列の要素にする
takeaway: "readonly (Titled & Shelved)[] は、各要素が両方の型を満たす読み取り専用の配列です。"
introduces: []
requires: ["インターセクション型","&"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-5 合わせた型を配列の要素にする

<!-- ノート: 棚卸し用の本の一覧から、題名と棚を組にした案内を作ります。配列の要素にインターセクション型を使います。 -->

---

# 一覧のどの本にも題名と棚が必要

棚卸しでは、何冊もの本について題名と棚を見ます。配列の各要素に、両方の情報があると示したいところです。

<!-- ノート: 一覧の中に棚しか分からない本があると、題名入りの案内を作れません。どの要素を取り出しても、題名と棚の両方が読める必要があります。 -->

---

# 覚えること

readonly (Titled & Shelved)[] は、各要素が両方の型を満たす読み取り専用の配列です。

<!-- ノート: 合わせた型を丸かっこで囲み、そのあとに配列を表す角かっこを書きます。先頭に readonly を付けると、配列は読み取り専用になります。 -->

---

# 一覧の各本を題名と棚の案内にする

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 各要素の題名と棚を案内文にする
function catalogLines(books: readonly (Titled & Shelved)[]): string[] {
  // 各本が両方の情報を持つ
  return books.map((book) => book.title + " / " + book.shelf);
}
// 一冊の案内を表示する
console.log(catalogLines([{ title: "海の図鑑", shelf: "A-3" }]).join("、"));
// => "海の図鑑 / A-3"
```

<!-- ノート: map が取り出す book には、title と shelf の両方があります。二つをつないだ文字列を、案内の配列として返します。一冊だけ渡したこの例では、海の図鑑と A-3 の案内が表示されます。 -->

---

# 棚しか保証されない一覧から題名を読むと

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 棚しか保証しない配列を受け取る
function catalogTitles(books: readonly Shelved[]): string[] {
  return books.map((book) => book.title);
  // エラー: Property 'title' does not exist on type 'Shelved'.
}
```

配列の中にある値の条件は、要素の型で決まります。

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)

説明とコード例は教材用に作成しています。

<!-- ノート: 要素の型が Shelved だけなので、map の中で title を読めません。題名も使うなら、要素の型に Titled の条件を加えます。合わせた型全体を丸かっこで囲んで、配列の要素にします。 -->

---

<!-- _class: summary -->
# まとめ

readonly (Titled & Shelved)[] は、各要素が両方の型を満たす読み取り専用の配列です。

<!-- ノート: 各要素に Titled と Shelved の両方を指定し、readonly を付けると、読み取り専用の配列になります。 -->
