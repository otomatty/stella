---
sourceRefs: [SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-object-readonly-property]
id: 7-1-1
title: 配列に as const を付ける
takeaway: "配列リテラルに as const を付けると、各要素の値を保った読み取り専用のタプルになります。"
introduces: ["as const"]
requires: ["リテラル型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-1 配列に as const を付ける

<!-- ノート: 図書室の棚を、絵本、図鑑の順で定義します。配列に書いた値と順番を、型にも残す書き方を見ます。 -->

---

# 先頭の棚が絵本だと型にも残したい

図書室の棚を「絵本」「図鑑」の順で決めました。先頭が絵本だという情報を、型を調べたときにも確認したいところです。

<!-- ノート: 普通の文字列の配列では、あとから要素を別の文字列に変えられます。その型だけでは、先頭が必ず絵本だと示せません。 -->

---

# 覚えること

配列リテラルに as const を付けると、各要素の値を保った読み取り専用のタプルになります。

<!-- ノート: 配列リテラルのあとに as const を付けると、要素ごとの値が型に残ります。型検査では読み取り専用になり、要素の置き換えも制限されます。 -->

---

# 棚一覧の先頭を「絵本」の型で受け取る

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 先頭の型が文字列全体でなく「絵本」になっていることを確かめる
const firstShelf: "絵本" = SHELVES[0];
// 実際の値を表示する
console.log(firstShelf);
// => "絵本"
```

<!-- ノート: SHELVES の先頭を、絵本だけを受け取る firstShelf に入れています。as const によって先頭の型が絵本なので、この代入が通ります。表示される実際の値も、絵本です。 -->

---

# 読み取り専用の棚一覧に代入すると

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 同じ値であっても要素を書き換える代入はできない
SHELVES[0] = "絵本";
// エラー: Cannot assign to '0' because it is a read-only property.
```

`readonly` の要素には代入できません。

- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)

説明とコード例は教材用に作成しています。

<!-- ノート: 先頭の要素は読み取り専用なので、同じ絵本を代入してもエラーになります。読むだけなら、前の例のように要素を取り出します。この一覧を固定して使うなら、書き換えの代入を削除します。 -->

---

<!-- _class: summary -->
# まとめ

配列リテラルに as const を付けると、各要素の値を保った読み取り専用のタプルになります。

<!-- ノート: 配列リテラルに as const を付けると、各要素の値を保った読み取り専用のタプルになります。 -->
