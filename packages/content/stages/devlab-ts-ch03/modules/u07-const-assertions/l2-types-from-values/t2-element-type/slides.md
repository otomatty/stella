---
sourceRefs: [SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-tips-generates-type-of-element-from-array, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-literal-types]
id: 7-2-2
title: 配列の要素から型を作る
takeaway: "(typeof SHELVES)[number] で、定数の配列の要素を候補にした型を作れます。"
introduces: ["インデックスアクセス型"]
requires: ["typeof 型演算子","as const","ユニオン型","リテラル型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-2 配列の要素から型を作る

<!-- ノート: 棚の候補を並べた配列から、棚一つを表す型を作ります。その型を、案内を作る関数の引数に使います。 -->

---

# 配列に書いた候補を引数の型にも使う

棚の候補はすでに配列に書いてあります。関数の引数にも、配列と同じ候補だけを受け取る型を使いたいところです。

<!-- ノート: 関数でも絵本と図鑑だけを受け付けるなら、配列と同じ候補が必要です。型にも候補を手で並べると、一覧を変えたときに食い違うおそれがあります。 -->

---

# 覚えること

(typeof SHELVES)[number] で、定数の配列の要素を候補にした型を作れます。

<!-- ノート: 型のあとに角かっこでキーの型を書く方法を、インデックスアクセス型と呼びます。配列の型のあとに、角かっこで number を書くと、要素の型を参照できます。 -->

---

# 棚一覧の候補から案内文を作る

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 配列の要素の候補を型にする
type Shelf = (typeof SHELVES)[number];
// 候補を受け取って棚の案内を作る
function shelfNotice(shelf: Shelf): string {
  // 候補の文字列を表示用に整える
  return shelf + "の棚";
}
// 定義された候補を渡す
console.log(shelfNotice("図鑑"));
// => "図鑑の棚"
```

<!-- ノート: typeof で SHELVES の型を参照し、その要素の型を Shelf にしています。候補は絵本か図鑑なので、shelfNotice に図鑑を渡せます。関数は末尾に「の棚」を付けて、図鑑の棚という案内を返します。 -->

---

# 配列にない「雑誌」を棚の型に入れると

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 要素から候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 配列にない候補を指定する
const selectedShelf: Shelf = "雑誌";
// エラー: Type '"雑誌"' is not assignable to type '"図鑑" | "絵本"'.
```

候補の追加は定数の配列に行います。

- [サバイバルTypeScript: インデックスアクセス型](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)
- [サバイバルTypeScript: typeof型演算子](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)
- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)

説明とコード例は教材用に作成しています。

<!-- ノート: Shelf の候補は絵本と図鑑なので、雑誌を代入するとエラーになります。既存の棚を選ぶなら、どちらかの文字列に直します。雑誌も候補にするなら、元の定数の配列へ追加します。 -->

---

<!-- _class: summary -->
# まとめ

(typeof SHELVES)[number] で、定数の配列の要素を候補にした型を作れます。

<!-- ノート: SHELVES の型のあとに角かっこで number を書くと、配列の要素を候補にした型を作れます。 -->
