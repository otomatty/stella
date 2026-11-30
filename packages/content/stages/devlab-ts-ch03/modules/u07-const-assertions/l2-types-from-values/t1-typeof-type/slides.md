---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptlang-handbook-typeof-types-20261201, SRC-mdn-js-typeof, SRC-typescriptbook-values-types-variables-type-alias]
id: 7-2-1
title: 定数の型を型の位置で参照する
takeaway: "型を書く位置の typeof SHELVES は、定数 SHELVES の型を参照します。"
introduces: ["typeof 型演算子"]
requires: ["as const","typeof"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-1 定数の型を型の位置で参照する

<!-- ノート: 棚の定数が持つ型を、表示用の変数にも使います。値から型を参照する typeof の書き方を確かめます。 -->

---

# 棚の定数と型を別々に直したくない

棚の定数と同じ型を、別の変数にも使いたい場面です。定数の内容と同じ型を手で書くと、変更時に直し忘れるかもしれません。

<!-- ノート: 棚の並びを定数と型の二か所に書くと、変更時に片方を直し忘れがちです。定数の内容に合う型を、そのまま参照できると助かります。 -->

---

# 覚えること

型を書く位置の typeof SHELVES は、定数 SHELVES の型を参照します。

<!-- ノート: 型を書く位置の typeof は、値が持つ型を参照します。実行時の typeof のように、型の名前を文字列で返す処理ではありません。 -->

---

# 棚一覧と同じ型で表示用の値を受け取る

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 定数と同じ型に名前を付ける
type Shelves = typeof SHELVES;
// 同じ型の変数で定数を受け取る
const displayShelves: Shelves = SHELVES;
// 実行時の typeof は配列に対して object を返す
console.log(displayShelves[0], typeof SHELVES);
// => "絵本" "object"
```

<!-- ノート: type の行では、SHELVES の型に Shelves という別名を付けています。その型の displayShelves に定数を入れ、先頭の絵本を表示します。同じ表示の行にある typeof は実行時の操作で、配列には object を返します。 -->

---

# 棚一覧の型名を表示しようとすると

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 定数の型を参照する
type Shelves = typeof SHELVES;
// 値の位置で型名を使おうとする
console.log(Shelves);
// エラー: 'Shelves' only refers to a type, but is being used as a value here.
```

`Shelves` は型名なので表示できません。

- [サバイバルTypeScript: typeof型演算子](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)
- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)

説明とコード例は教材用に作成しています。

<!-- ノート: Shelves は型の別名で、実行時の値ではないため表示できません。棚の内容を表示するなら、値の入っている定数を使います。この例では、大文字の SHELVES を console.log に渡します。 -->

---

<!-- _class: summary -->
# まとめ

型を書く位置の typeof SHELVES は、定数 SHELVES の型を参照します。

<!-- ノート: 型を書く位置の typeof SHELVES は、定数 SHELVES の型を参照します。 -->
