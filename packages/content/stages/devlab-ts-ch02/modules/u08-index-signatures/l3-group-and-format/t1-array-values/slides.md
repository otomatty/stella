---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature]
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
// 題名と棚を持つ本の型を定義する
type Book = { title: string; shelf: string };
// 棚ごとにまとめたい本を用意する
const books: readonly Book[] = [
  // A 棚にある本
  { title: "海の図鑑", shelf: "A" },
  // B 棚にある本
  { title: "星の地図", shelf: "B" },
  // A 棚にある別の本
  { title: "森の手紙", shelf: "A" },
];
```

<!-- ノート: A 棚には海の図鑑と森の手紙、B 棚には星の地図があります。棚をキーにすると、一つのキーに複数の題名を持たせる必要があります。 -->

---

# 覚えること

インデックスシグネチャの値の型には、配列の型も書けます。

<!-- ノート: 棚のキーは string、題名の一覧は string[] なので、値の型に string[] と書きます。まだない棚は undefined です。空の配列を補ってから、題名を足した新しい配列を入れます。 -->

---

# 棚ごとに題名の配列を作る

```ts
// 本の一覧を、棚ごとの題名の配列にまとめる関数
function titlesByShelf(books: readonly Book[]): { [shelf: string]: string[] } {
  // 棚をキー、題名の配列を値に持つ空のオブジェクトを用意する
  const byShelf: { [shelf: string]: string[] } = {};
  // 本を一冊ずつ見る
  for (const book of books) {
    // 配列がなければ空から始め、題名を足した新しい配列を入れる
    byShelf[book.shelf] = [...(byShelf[book.shelf] ?? []), book.title];
  }
  // 棚ごとの一覧を返す
  return byShelf;
}
// 先ほどの本を棚ごとにまとめて表示する
console.log(titlesByShelf(books));
// => { A: ["海の図鑑", "森の手紙"], B: ["星の地図"] }
```

<!-- ノート: 二つの疑問符の部分を丸かっこで囲み、その結果の配列をスプレッドで広げます。最初の A は空の配列から始めます。二度目の A は海の図鑑を写してから森の手紙を足すので、二つの題名が残ります。 -->

---

# 配列がまだない棚もある

```ts
// まだ棚がないオブジェクトを用意する
const byShelf: { [shelf: string]: string[] } = {};
// A 棚に置く本を用意する
const book: Book = { title: "海の図鑑", shelf: "A" };
// 配列があると決めつけて題名を足そうとする
byShelf[book.shelf].push(book.title);
// エラー: Object is possibly 'undefined'.
```

参考資料は[サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初の A 棚には配列がありません。undefined かもしれない値に push を呼ぶとエラーになります。先ほどの関数では、空の配列を補ってから新しい配列を作っていました。 -->

---

<!-- _class: summary -->
# まとめ

インデックスシグネチャの値の型には、配列の型も書けます。

<!-- ノート: インデックスシグネチャの値の型には、配列の型も書けます。 -->
