---
sourceRefs: [SRC-typescriptbook-values-types-variables-intersection, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-values-types-variables-object-properties-of-objects]
id: 6-1-2
title: 合わせた型の値を作って返す
takeaway: "戻り値が Titled & Shelved なら、title と shelf をそろえたオブジェクトを返します。"
introduces: []
requires: ["インターセクション型","&"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-2 合わせた型の値を作って返す

<!-- ノート: 受付で入力した題名と棚の記号から、本の案内に使う値を作ります。戻り値に、両方の情報を持つ型を指定します。 -->

---

# 入力した題名と棚を一つにまとめる

受付で題名と棚の記号を別々に入力しました。本の案内に渡せる一つの値にまとめたいところです。

<!-- ノート: 題名と棚を別々に受け取っても、案内に渡すときには両方が必要です。片方を入れ忘れた値を返さないように、戻り値の型で確かめます。 -->

---

# 覚えること

戻り値が Titled & Shelved なら、title と shelf をそろえたオブジェクトを返します。

<!-- ノート: 戻り値にインターセクション型を書くと、返す値にも両方の条件が必要です。title と shelf を同じオブジェクトに入れます。 -->

---

# 題名と棚から本の記録を作る

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 題名と棚から案内用の本を作る
function catalogBook(title: string, shelf: string): Titled & Shelved {
  // 両方のプロパティをそろえて返す
  return { title, shelf };
}
// 作った本の棚を確認する
console.log(catalogBook("海の図鑑", "A-3").shelf);
// => "A-3"
```

<!-- ノート: catalogBook は、二つの引数を同じ名前のプロパティに入れて返します。return の行では省略記法を使っています。返された値の shelf を読むと、入力した A-3 が表示されます。 -->

---

# 本の記録に棚を入れ忘れると

```ts
// 題名を持つ型
type Titled = { title: string };
// 棚の記号を持つ型
type Shelved = { shelf: string };
// 棚のない本を返そうとする
function incompleteBook(title: string): Titled & Shelved {
  return { title };
  // エラー: Type '{ title: string; }' is not assignable to type 'Titled & Shelved'.
  // Property 'shelf' is missing in type '{ title: string; }' but required in type 'Shelved'.
}
```

題名はありますが、棚がありません。

- [サバイバルTypeScript: インターセクション型](https://typescriptbook.jp/reference/values-types-variables/intersection)

説明とコード例は教材用に作成しています。

<!-- ノート: 返しているオブジェクトには title しかありません。Shelved の条件に必要な shelf がないため、エラーになります。棚の値も受け取り、title と一緒に返すように直します。 -->

---

<!-- _class: summary -->
# まとめ

戻り値が Titled & Shelved なら、title と shelf をそろえたオブジェクトを返します。

<!-- ノート: 戻り値が Titled と Shelved のインターセクション型なら、題名と棚をそろえて返します。 -->
