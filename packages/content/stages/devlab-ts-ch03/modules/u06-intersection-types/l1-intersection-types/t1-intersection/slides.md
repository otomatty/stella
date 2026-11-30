---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-object-object-literal]
id: 6-1-1
title: & で 2 つの型を合わせる
takeaway: "Titled & Shelved は両方の型を満たすので、title と shelf を読めます。"
introduces: ["インターセクション型","&"]
requires: ["ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-1 & で 2 つの型を合わせる

<!-- ノート: 図書室で、本の題名と棚の場所を一緒に案内します。二つの情報を持つ型を合わせて使います。 -->

---

# 題名と棚の両方で本を案内する

図書室の案内には、本の題名と置いてある棚が必要です。題名だけを受け取る関数では、棚の場所を案内できません。

<!-- ノート: 海の図鑑を探す人には、題名だけでなく棚の記号も伝えます。題名しか持たない型では、関数の中から棚を読めません。 -->

---

# 覚えること

Titled & Shelved は両方の型を満たすので、title と shelf を読めます。

<!-- ノート: 型をアンパサンドでつなぐ書き方を、インターセクション型と呼びます。つないだ型の条件を両方満たすので、それぞれのプロパティを使えます。 -->

---

# 本の題名と棚を一行の案内にする

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名と棚の両方を使って案内する
function bookLocation(book: Titled & Shelved): string {
  // 必要な情報を一つの文字列にする
  return book.title + " / " + book.shelf;
}
// 両方を持つ本を渡す
console.log(bookLocation({ title: "海の図鑑", shelf: "A-3" }));
// => "海の図鑑 / A-3"
```

<!-- ノート: 引数の型には、題名を持つ型と棚を持つ型を合わせて書いています。return の行で title と shelf を読み、間に区切りを入れます。海の図鑑と A-3 を渡すと、その二つが一つの案内文になります。 -->

---

# 題名しか保証されない本から棚を読むと

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名しか持たない引数から棚を読もうとする
function shelfOfBook(book: Titled): string {
  return book.shelf;
  // エラー: Property 'shelf' does not exist on type 'Titled'.
}
```

`Titled` だけでは `shelf` の存在を保証できません。

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)

説明とコード例は教材用に作成しています。

<!-- ノート: 引数は Titled なので、shelf があるとは限りません。棚を読む行で、そのプロパティがないというエラーになります。引数の型を Titled と Shelved のインターセクション型に直します。 -->

---

<!-- _class: summary -->
# まとめ

Titled & Shelved は両方の型を満たすので、title と shelf を読めます。

<!-- ノート: Titled と Shelved のインターセクション型では、title と shelf の両方を読めます。 -->
