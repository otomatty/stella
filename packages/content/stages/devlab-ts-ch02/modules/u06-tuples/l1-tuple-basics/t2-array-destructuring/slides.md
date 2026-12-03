---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array]
id: 6-1-2
title: 配列を変数に分けて取り出す
takeaway: "角かっこの中に変数を並べると、配列の要素を並び順のとおりに取り出せます。"
introduces: []
requires: ["タプル", "分割代入", "要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-2 配列を変数に分けて取り出す

<!-- ノート: 町の図書室で、題名と貸出回数の組から案内文を作ります。 -->

---

# 番号だけでは値の意味を追いにくい

`entry[0]` は題名、`entry[1]` は貸出回数です。
案内文の中に番号が並ぶと、どちらが何の値か読み取りにくくなります。
取り出した値に、意味が分かる名前を付けたい場面です。

<!-- ノート: entry の一つ目と二つ目を使って、貸出回数を案内します。番号を見るたびに組の順番を思い出すより、題名や貸出回数だと分かる名前で使いたいところです。 -->

---

# 覚えること

角かっこの中に変数を並べると、配列の要素を並び順のとおりに取り出せます。

<!-- ノート: オブジェクトの分割代入では、波かっことプロパティ名を使いました。配列の分割代入では、角かっこを使います。値の対応はプロパティ名ではなく、並び順で決まります。 -->

---

# 題名と貸出回数に分ける

```ts
// 題名と貸出回数の組から、案内文を返す関数
function describeEntry(entry: [string, number]): string {
  // 一つ目を title、二つ目を loans に取り出す
  const [title, loans] = entry;
  // 取り出した値を案内文に埋め込んで返す
  return `${title}は${loans}回貸し出されました`;
}
// 組を渡して、案内文を表示する
console.log(describeEntry(["海の図鑑", 12]));
// => "海の図鑑は12回貸し出されました"
```

<!-- ノート: title の型は string、loans の型は number です。タプルの型で二つの要素が決まっているので、どちらにも undefined は付きません。 -->

---

# 変数名を変えても順番は同じ

```ts
// 題名と貸出回数の組を用意する
const entry: [string, number] = ["星の地図", 7];
// 同じ並び順で、別の名前の変数に取り出す
const [bookTitle, total] = entry;
// 一つ目の値を表示する
console.log(bookTitle);
// => "星の地図"
// 二つ目の値を表示する
console.log(total);
// => 7
```

参考資料は[サバイバルTypeScript: 配列の分割代入](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 変数名は自由に付けられます。bookTitle が一つ目、total が二つ目なので、題名と貸出回数を受け取ります。名前を変えても、値を取り出す順番や型は変わりません。 -->

---

<!-- _class: summary -->
# まとめ

角かっこの中に変数を並べると、配列の要素を並び順のとおりに取り出せます。

<!-- ノート: 角かっこの中に変数を並べると、配列の要素を並び順のとおりに取り出せます。 -->
