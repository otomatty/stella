---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-string]
id: 6-1-4
title: 3 つの型を合わせる
takeaway: "Titled & Shelved & Paged は、3 つの型の条件をすべて満たす値を表します。"
introduces: []
requires: ["インターセクション型","&"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-4 3 つの型を合わせる

<!-- ノート: 本の案内に、題名と棚に加えてページ数も載せます。三つの型を合わせて、一冊の本を表します。 -->

---

# 本の案内にページ数もそろえる

棚の案内にページ数も載せることになりました。題名・棚・ページ数を別々に定義した型から、本の型を組み立てます。

<!-- ノート: 題名と棚が分かるだけでは、ページ数の欄を埋められません。三つの情報をそろえた値を受け取れるように、型の条件を増やします。 -->

---

# 覚えること

Titled & Shelved & Paged は、3 つの型の条件をすべて満たす値を表します。

<!-- ノート: アンパサンドでつなぐ型は、二つに限りません。三つつなぐと、どれか一つではなく、すべての条件が必要になります。 -->

---

# 題名・棚・ページ数をそろえて登録する

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// ページ数を持つ型
type Paged = { pages: number };
// 三つの情報から本を作る
function registerVolume(title: string, shelf: string, pages: number): Titled & Shelved & Paged {
  // 三つの型の条件をそろえる
  return { title, shelf, pages };
}
// 登録したページ数を確認する
console.log(registerVolume("海の図鑑", "A-3", 240).pages);
// => 240
```

<!-- ノート: registerVolume は、題名と棚とページ数を受け取ります。return の行で三つのプロパティをそろえて返しています。pages に入るのは渡した数値なので、240 が表示されます。 -->

---

# ページ数を文字列で登録すると

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// ページ数を持つ型
type Paged = { pages: number };
// ページ数の値を文字列で渡してしまう
const volume: Titled & Shelved & Paged = { title: "海の図鑑", shelf: "A-3", pages: "240" };
// エラー: Type 'string' is not assignable to type 'number'.
```

プロパティの有無だけでなく、値の型もそれぞれの条件に合う必要があります。

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)

説明とコード例は教材用に作成しています。

<!-- ノート: pages には数値が必要ですが、引用符付きの 240 を渡しています。これは文字列なので、Paged の条件に合いません。引用符を外して、数値の 240 に直します。 -->

---

<!-- _class: summary -->
# まとめ

Titled & Shelved & Paged は、3 つの型の条件をすべて満たす値を表します。

<!-- ノート: Titled、Shelved、Paged をアンパサンドでつなぐと、三つの型の条件をすべて満たす値を表します。 -->
