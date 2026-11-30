---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-string, SRC-typescriptlang-handbook-everyday-types-20261130]
id: 2-1-1
title: 決まった文字列だけを受け取る
takeaway: "リテラル型のユニオンを引数に使うと、候補にある文字列だけを受け取れます。"
introduces: []
requires: ["ユニオン型","リテラル型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 決まった文字列だけを受け取る

<!-- ノート: 図書室の棚に合わせて、案内の文字列を作ります。使える棚の呼び名は、絵本、図鑑、小説の三つです。 -->

---

# 棚にない呼び名を渡さないようにする

図書室の棚は、絵本・図鑑・小説の3種類です。棚の案内に、登録されていない呼び名を渡さないようにします。

<!-- ノート: 引数を string にすると、雑誌のような棚にない呼び名も渡せてしまいます。案内を作る前に、登録した呼び名かを確かめたいところです。 -->

---

# 覚えること

リテラル型のユニオンを引数に使うと、候補にある文字列だけを受け取れます。

<!-- ノート: 棚の呼び名をリテラル型で並べ、Shelf と名付けます。引数にこの型を書くと、呼び出すときに候補のどれかを渡す必要があります。 -->

---

# 「図鑑はこちら」と棚を案内する

```ts
// 登録している棚の呼び名を並べる
type Shelf = "絵本" | "図鑑" | "小説";
// 候補の棚だけで案内を作る
const shelfSign = (shelf: Shelf): string => `${shelf}はこちら`;
// 候補にある棚を渡す
console.log(shelfSign("図鑑"));
// => "図鑑はこちら"
```

<!-- ノート: Shelf には、三つの棚の呼び名を並べています。shelfSign に図鑑を渡すと、候補に含まれるので型の検査を通ります。関数は、図鑑はこちらという案内を返します。 -->

---

# 棚の候補にない「雑誌」は渡せない

```ts
// 登録している棚の型
type Shelf = "絵本" | "図鑑" | "小説";
// 型の候補から案内を作る
const shelfSign = (shelf: Shelf): string => `${shelf}はこちら`;
// 候補にない呼び名を渡す
console.log(shelfSign("雑誌"));
// エラー: Argument of type '"雑誌"' is not assignable to parameter of type 'Shelf'.
```

文字列であっても、`Shelf` に挙げていない値は渡せません。文字列全体と、候補だけの型を区別します。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: 雑誌は文字列ですが、Shelf に並べた三つの候補にはありません。そのため、shelfSign に渡すところで型のエラーになります。図鑑など、登録してある棚の呼び名を渡します。 -->

---

<!-- _class: summary -->
# まとめ

リテラル型のユニオンを引数に使うと、候補にある文字列だけを受け取れます。

<!-- ノート: リテラル型のユニオンを引数に使うと、候補にある文字列だけを受け取れます。 -->

