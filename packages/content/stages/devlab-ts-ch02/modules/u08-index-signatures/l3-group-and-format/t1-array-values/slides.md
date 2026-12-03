---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescript-handbook-index-signatures-20261203, SRC-mdn-js-nullish-coalescing-20261203]
id: 8-3-1
title: 値に配列を持たせる
takeaway: "インデックスシグネチャの値の型には、配列の型も書けます。"
introduces: []
requires: ["インデックスシグネチャ", "string[]", "スプレッド構文", "??"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-1 値に配列を持たせる

<!-- ノート: 町の図書室で、在庫の本を棚ごとの題名の一覧にまとめます。 -->

---

# 一つの棚に複数の題名がある

```ts
// 棚をキー、題名の配列を値に持つオブジェクトを用意する
const byShelf: { [shelf: string]: string[] } = { A: ["海の図鑑", "森の手紙"] };
// A 棚の題名の配列を表示する
console.log(byShelf["A"]);
// => ["海の図鑑", "森の手紙"]
```

<!-- ノート: A 棚には海の図鑑と森の手紙があります。棚をキーにすると、一つのキーに複数の題名を持たせる必要があります。 -->

---

# 覚えること

インデックスシグネチャの値の型には、配列の型も書けます。

<!-- ノート: 棚のキーは string、題名の一覧は string[] なので、値の型に string[] と書きます。一つのキーに題名の配列を入れられます。 -->

---

# 棚ごとに題名の配列を作る

```ts
// 棚をキー、題名の配列を値に持つ空のオブジェクトを用意する
const byShelf: { [shelf: string]: string[] } = {};
// A 棚に二冊の題名を入れる
byShelf["A"] = ["海の図鑑", "森の手紙"];
// B 棚に一冊の題名を入れる
byShelf["B"] = ["星の地図"];
// 棚ごとの題名の配列を表示する
console.log(byShelf);
// => { A: ["海の図鑑", "森の手紙"], B: ["星の地図"] }
```

<!-- ノート: 空のオブジェクトに、棚ごとの題名の配列を入れています。A には二冊、B には一冊の題名があります。本の一覧から棚ごとにまとめる関数全体は、まとめで確認できます。 -->

---

# 配列がまだない棚もある

```ts
// まだ棚がないオブジェクトを用意する
const byShelf: { [shelf: string]: string[] } = {};
// 未登録の A 棚を読み取った結果を表示する
console.log(byShelf["A"]);
// => undefined
// 配列がなければ空の配列を補って表示する
console.log(byShelf["A"] ?? []);
// => []
```

参考資料は[サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)です。説明とコード例は教材用に作成しています。

<!-- ノート: まだ A 棚を登録していないので、読み取った値は undefined です。二つの疑問符で空の配列を補うと、配列として扱えます。 -->

---

<!-- _class: summary -->
# まとめ

インデックスシグネチャの値の型には、配列の型も書けます。

<!-- ノート: インデックスシグネチャの値の型には、配列の型も書けます。 -->
