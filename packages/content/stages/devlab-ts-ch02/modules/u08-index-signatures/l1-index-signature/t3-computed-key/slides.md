---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-mdn-js-array-literals-20261203, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-mdn-js-object-initializer-20261203, SRC-typescriptbook-values-types-variables-object-object-literal]
id: 8-1-3
title: 変数をキーにしてプロパティを書く
takeaway: "オブジェクトリテラルのキーを角かっこで囲むと、変数の値がキーになります。"
introduces: []
requires: ["インデックスシグネチャ", "スプレッド構文", "オブジェクトリテラル"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-3 変数をキーにしてプロパティを書く

<!-- ノート: 町の図書室で、新しく入った本を 1 冊として在庫に登録します。 -->

---

# 題名をキーにして登録したい

```ts
// 新しく入った本の題名を用意する
const title = "川の音";
// title という名前のキーを作ってしまう
console.log({ title: 1 });
// => { title: 1 }
```

元の在庫を残しながら、「川の音」を足したい場面です。

<!-- ノート: コロンの左に title とだけ書くと、キーも title になります。スプレッドで元の在庫を写しても、title コロン 1 の部分は変数の題名を使いません。 -->

---

# 覚えること

オブジェクトリテラルのキーを角かっこで囲むと、変数の値がキーになります。

<!-- ノート: コロンの左を角かっこの title にすると、引数に入った題名がキーになります。スプレッドで元の在庫を写した後ろに書けば、その題名を 1 冊にした新しいオブジェクトを作れます。 -->

---

# 新しく入った本を 1 冊で登録する

```ts
// 元の在庫を残し、新しい本を登録した在庫を返す関数
function withNewBook(stock: { [title: string]: number }, title: string): { [title: string]: number } {
  // 元の在庫を写し、引数の題名を 1 冊で登録する
  return { ...stock, [title]: 1 };
}
```

<!-- ノート: 波かっこの中のスプレッドが元のプロパティを写します。その後ろの角かっこが引数の値をキーにします。すでに同じ題名がある場合も、後ろに書いた 1 が優先されます。 -->

---

# 新しい在庫と元の在庫を確かめる

```ts
// 登録前の在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 川の音を登録した新しい在庫を表示する
console.log(withNewBook(stock, "川の音"));
// => { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5, 川の音: 1 }
// 元の在庫を表示する
console.log(stock);
// => { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 }
```

参考資料は[サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)です。説明とコード例は教材用に作成しています。

<!-- ノート: 返された在庫には川の音があります。元の stock に書き込んでいないので、最後に表示する stock は三つの題名のままです。title という名前のキーは増えていません。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトリテラルのキーを角かっこで囲むと、変数の値がキーになります。

<!-- ノート: オブジェクトリテラルのキーを角かっこで囲むと、変数の値がキーになります。 -->
