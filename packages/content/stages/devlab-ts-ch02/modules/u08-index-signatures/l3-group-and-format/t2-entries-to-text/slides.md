---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-object-entries-20261203, SRC-mdn-js-array-map-20261203, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-array-join]
id: 8-3-2
title: 組を文字列にしてつなぐ
takeaway: "Object.entries の結果に map と join を続けると、キーと値を 1 つの文字列にできます。"
introduces: []
requires: ["Object.entries", "map", "join", "アロー関数", "分割代入"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-2 組を文字列にしてつなぐ

<!-- ノート: 町の図書室で、題名と在庫の冊数を掲示用の一行にまとめます。 -->

---

# 組の配列をそのまま掲示はできない

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// キーと値の組を表示する
console.log(Object.entries(stock));
// => [["海の図鑑", 2], ["星の地図", 0], ["森の手紙", 5]]
```

掲示には「海の図鑑: 2冊」のような文を並べたい場面です。

<!-- ノート: 題名と冊数は取り出せていますが、今は組を並べた配列です。各組を読みやすい文字列に変え、間に読点を入れて一行にします。 -->

---

# 覚えること

Object.entries の結果に map と join を続けると、キーと値を 1 つの文字列にできます。

<!-- ノート: map に渡すアロー関数の引数を、丸かっこの中に角かっこの title と count を置く形で書きます。6-1-3 の関数の引数でタプルを分けたときと同じ考え方です。アロー関数でも、分割代入の角かっこを丸かっこで囲みます。 -->

---

# 組を受け取る位置で分割代入する

```ts
// 在庫を掲示用の一行にする関数
function stockText(stock: { [title: string]: number }): string {
  // キーと値の組を取り出す
  return Object.entries(stock)
    // 組を題名と冊数に分け、文字列に変える
    .map(([title, count]) => `${title}: ${count}冊`)
    // 各文字列を読点でつなぐ
    .join("、");
}
```

<!-- ノート: 最初の組では title が海の図鑑、count が 2 です。map が「海の図鑑: 2冊」のような文字列を三つ作り、join が読点でつなぎます。長い一行にせず、map と join の前で改行しています。 -->

---

# 文字列にした結果を確かめる

```ts
// 先ほどの在庫を掲示用の一行にして表示する
console.log(stockText(stock));
// => "海の図鑑: 2冊、星の地図: 0冊、森の手紙: 5冊"
```

参考資料は[サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: map の段階では文字列の配列です。最後に join を呼ぶことで、一つの文字列になります。題名と冊数の組を分けて受け取ったので、どちらも文に埋め込めました。 -->

---

<!-- _class: summary -->
# まとめ

Object.entries の結果に map と join を続けると、キーと値を 1 つの文字列にできます。

<!-- ノート: Object.entries の結果に map と join を続けると、キーと値を 1 つの文字列にできます。 -->
