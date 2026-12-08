---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-object-keys-20261203, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array]
id: 5-1-4
title: キーの順を自分で持つ
takeaway: "Object.keys の要素は文字列なので、ジャンルの順は Genre の配列 GENRES に自分で書きます。"
introduces: []
requires: [Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 5-1-4 キーの順を自分で持つ

<!-- ノート: 町の図書室の配架予定を、ジャンルの決まった順に 1 つずつ見ていきます。 -->

---

# ジャンルの順に配架予定を見る

配架予定には、絵本・小説・案内書の三つの棚があり、棚ごとに本の題名が入っています。
この予定を、ジャンルの決まった順に 1 つずつ見ていきたいと思います。

<!-- ノート: ジャンルの型のまま順に取り出す書き方を考えます。 -->

---

# 覚えること

`Object.keys` が返すのは文字列の配列なので、`plan[key]` と読めません。
ジャンルの順は、`readonly Genre[]` の配列 `GENRES` に自分で書きます。

<!-- ノート: Object.keys の要素は string です。Genre の 3 つとは限りません。 -->

---

# Object.keys の要素は文字列

```ts
type Genre = "picture" | "novel" | "guide";
type ShelfPlan = Record<Genre, string[]>;
const plan: ShelfPlan = {
  picture: ["雨の日", "くま"], novel: ["月の本"],
  guide: ["地図", "川", "森"],
};
for (const key of Object.keys(plan)) {
  console.log(plan[key].length); // key は string なので、コンパイルエラーになる
}
```

<!-- ノート: key の型は string です。plan のキーは 3 つのジャンルだけなので、string では読めません。 -->

---

# ジャンルの配列を自分で用意する

```ts
const GENRES: readonly Genre[] =
  ["picture", "novel", "guide"];
for (const genre of GENRES) {
  console.log(plan[genre].length);
}
// => 2
// => 1
// => 3
```

<!-- ノート: 前のスライドの Genre と plan を使います。genre は Genre の型なので、plan[genre] と読めます。 -->

---

<!-- _class: summary -->
# まとめ

Object.keys の要素は文字列なので、ジャンルの順は Genre の配列 GENRES に自分で書きます。

<!-- ノート: GENRES の要素は Genre の型なので、plan[genre] が読めます。 -->
