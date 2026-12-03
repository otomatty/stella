---
sourceRefs: [SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-array-tuple-quick-reference-20261203, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
id: 6-2-3
title: アロー関数の戻り値に型を書く
takeaway: "アロー関数は、引数のかっこの後ろに戻り値の型を書けます。"
introduces: []
requires: ["アロー関数", "map", "タプル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-3 アロー関数の戻り値に型を書く

<!-- ノート: 町の図書室で背表紙のラベルの幅を決めるため、題名と文字数の一覧を作ります。 -->

---

# map で作った組の型を決めたい

`titles.map((title) => [title, title.length])` を
`rows` に入れると、型は `(string | number)[][]` になります。
これでは、一つ目が文字列、二つ目が数値と決まっていません。

<!-- ノート: 今回は貸出回数ではなく、題名の文字数を組にします。書いた値は二つでも、型の指定がないと、文字列か数値を要素に持つ配列の集まりとして扱われます。 -->

---

# 覚えること

アロー関数は、引数のかっこの後ろに戻り値の型を書けます。

<!-- ノート: title を囲む丸かっこの後ろ、矢印の前に、コロンとタプルの型を書きます。map に渡す関数が返す一組の型を、そこで決めます。 -->

---

# 一組の戻り値の型を書く

```ts
// 題名から、題名と文字数の組の配列を返す関数
function withLengths(titles: readonly string[]): [string, number][] {
  // 各アロー関数が返す組の型を指定して、一覧を作る
  const rows = titles.map((title): [string, number] => [title, title.length]);
  // タプルの配列になった一覧を返す
  return rows;
}
// 二冊の題名と文字数を表示する
console.log(withLengths(["海の図鑑", "川の音"]));
// => [["海の図鑑", 4], ["川の音", 3]]
```

<!-- ノート: rows の型は [string, number][] になります。角かっこの中が一組の型で、後ろの空の角かっこがその組の配列を表します。海の図鑑は四文字、川の音は三文字です。 -->

---

# アロー関数の型を外すと

先ほどの `withLengths` から、矢印の前の型だけを外します。

```ts
// タプルの配列を返す型は、そのまま残す
function withLengths(titles: readonly string[]): [string, number][] {
  // アロー関数の戻り値の型を指定せず、変数に入れる
  const rows = titles.map((title) => [title, title.length]);
  // 変数の型が戻り値の型に合わず、エラーになる
  return rows;
  // エラー: Type '(string | number)[][]' is not assignable to type '[string, number][]'.
  // Type '(string | number)[]' is not assignable to type '[string, number]'.
  // Target requires 2 element(s) but source may have fewer.
}
```

参考資料は[サバイバルTypeScript: タプル](https://typescriptbook.jp/reference/values-types-variables/tuple)です。説明とコード例は教材用に作成しています。

<!-- ノート: rows に入れた時点で、型は通常の配列の集まりに決まります。エラーの詳細には、二つの要素が必要なのに、それより少ない可能性があると書かれています。アロー関数に型を書くと、この時点で一組の型を決められます。 -->

---

<!-- _class: summary -->
# まとめ

アロー関数は、引数のかっこの後ろに戻り値の型を書けます。

<!-- ノート: アロー関数は、引数のかっこの後ろに戻り値の型を書けます。 -->
