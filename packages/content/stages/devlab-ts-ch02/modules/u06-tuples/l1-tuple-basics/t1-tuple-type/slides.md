---
sourceRefs: [SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-array-tuple-quick-reference-20261203, SRC-typescriptbook-functions-destructuring-assignment-parameters]
id: 6-1-1
title: 並び順と型が決まった配列
takeaway: "タプルの型は、角かっこの中に、要素の型を並び順のとおりに書きます。"
introduces: ["タプル"]
requires: ["要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-1 並び順と型が決まった配列

<!-- ノート: 町の図書室で、本の題名と貸出回数を関数からまとめて返します。 -->

---

# 題名と貸出回数を一緒に返したい

題名は文字列、貸出回数は数値です。
`string[]` や `number[]` では、この二つを混ぜた組を表せません。
「一つ目は文字列、二つ目は数値」という順番も決めたい場面です。

<!-- ノート: 海の図鑑という題名と、12 という貸出回数を一つの組にします。文字列だけの配列や数値だけの配列では、今回の組に合いません。 -->

---

# 覚えること

タプルの型は、角かっこの中に、要素の型を並び順のとおりに書きます。

<!-- ノート: 要素の個数と、それぞれの位置の型を決めた配列をタプルと呼びます。今回は string、number の順に書き、題名と貸出回数の二つを持たせます。 -->

---

# 本から二つの値を取り出して返す

```ts
// 題名と貸出回数を持つ本の型を定義する
type Book = { title: string; loans: number };
// 本を受け取り、題名と貸出回数の組を返す関数
function toEntry(book: Book): [string, number] {
  // 型に書いた順に、題名と貸出回数を並べて返す
  return [book.title, book.loans];
}
// 本から作った組を表示する
console.log(toEntry({ title: "海の図鑑", loans: 12 }));
// => ["海の図鑑", 12]
```

<!-- ノート: 引数の本はオブジェクトです。その二つのプロパティを、return の角かっこに並べます。戻り値の型の一つ目が string なので題名、二つ目が number なので貸出回数を置きます。 -->

---

# 順番を逆にすると

先ほどの `toEntry` の、返す順番だけを変えます。

```ts
// 同じ Book を受け取り、順番の誤りを確かめる関数
function toEntry(book: Book): [string, number] {
  // 数値を先、文字列を後にすると、両方の要素でエラーになる
  return [book.loans, book.title];
  // エラー: Type 'number' is not assignable to type 'string'.
  // エラー: Type 'string' is not assignable to type 'number'.
}
```

参考資料は[サバイバルTypeScript: タプル](https://typescriptbook.jp/reference/values-types-variables/tuple)です。説明とコード例は教材用に作成しています。

<!-- ノート: 一つ目のエラーは、文字列が必要な位置に数値があるという意味です。二つ目は、数値が必要な位置に文字列があるという意味です。要素の型は、並べた順に確かめられます。 -->

---

<!-- _class: summary -->
# まとめ

タプルの型は、角かっこの中に、要素の型を並び順のとおりに書きます。

<!-- ノート: タプルの型は、角かっこの中に、要素の型を並び順のとおりに書きます。 -->
