---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-literal-types, SRC-mdn-js-array-reverse, SRC-mdn-js-array-push, SRC-typescriptbook-functions-function-parameters]
id: 7-2-4
title: 書き換えられる配列にして返す
takeaway: "[...SHELVES] でコピーすると、候補の型を保った書き換え可能な配列を返せます。"
introduces: []
requires: ["as const","typeof 型演算子","インデックスアクセス型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-4 書き換えられる配列にして返す

<!-- ノート: 棚の定数を元に、表示用の配列を作ります。読み取り専用の一覧から、編集できるコピーを返します。 -->

---

# 元の棚一覧を残して表示用だけ編集する

元の棚の一覧を残したまま、表示用の配列だけ編集したい場面です。定数をそのまま渡すと、読み取り専用の制限が残ります。

<!-- ノート: 表示用の配列には要素を足せるようにして、元の候補一覧は残したいところです。読み取り専用の定数をそのまま返すと、追加できるという条件に合いません。 -->

---

# 覚えること

[...SHELVES] でコピーすると、候補の型を保った書き換え可能な配列を返せます。

<!-- ノート: 配列のスプレッドで要素を写すと、新しい配列を作れます。コピーの要素は書き換えられますが、入れられる候補の型は保たれます。 -->

---

# 編集用に棚一覧のコピーを返す

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 書き換え可能なコピーを返す
function editableShelves(): Shelf[] {
  // 元の配列の要素を新しい配列へ写す
  return [...SHELVES];
}
// コピーした配列の内容を表示する
console.log(editableShelves().join("、"));
// => "絵本、図鑑"
```

<!-- ノート: editableShelves の return では、角かっこの中で SHELVES をスプレッドしています。二つの要素が新しい配列へ写されます。join で読点を挟んでつなぐと、絵本、図鑑の順に表示されます。 -->

---

# 読み取り専用の棚一覧をそのまま返すと

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 元の読み取り専用配列をそのまま返そうとする
function directShelves(): Shelf[] {
  return SHELVES;
  // エラー: The type 'readonly ["絵本", "図鑑"]' is 'readonly' and cannot be assigned to the mutable type '("図鑑" | "絵本")[]'.
}
```

呼び出し元は `Shelf[]` を受け取ると、要素の追加や置き換えができると考えます。

- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)
- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)
- [サバイバルTypeScript: インデックスアクセス型](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)

説明とコード例は教材用に作成しています。

<!-- ノート: 戻り値には書き換え可能な配列を指定していますが、SHELVES は読み取り専用です。そのまま返す行で、二つの型が合わないというエラーになります。スプレッドで作った新しい配列を返す形に直します。 -->

---

<!-- _class: summary -->
# まとめ

[...SHELVES] でコピーすると、候補の型を保った書き換え可能な配列を返せます。

<!-- ノート: SHELVES を配列のスプレッドでコピーすると、候補の型を保った書き換え可能な配列を返せます。 -->
