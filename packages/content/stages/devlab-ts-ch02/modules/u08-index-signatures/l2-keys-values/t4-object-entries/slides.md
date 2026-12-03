---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-mdn-js-object-entries-20261203, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array]
id: 8-2-4
title: キーと値を組で取り出す
takeaway: "Object.entries は、キーと値の組を並べた配列を返します。"
introduces: ["Object.entries"]
requires: ["インデックスシグネチャ", "タプル", "分割代入"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-4 キーと値を組で取り出す

<!-- ノート: 町の図書室で、在庫が 0 冊の本の題名を一覧にします。 -->

---

# 冊数を調べて題名を残したい

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
```

0 冊かどうかは値で調べます。
一覧に残すには、その値に対応する題名も必要です。

<!-- ノート: 値だけを取り出すと、0 冊の本がどの題名か分かりません。題名と冊数を対応させたまま、一つずつ調べたい場面です。 -->

---

# 覚えること

Object.entries は、キーと値の組を並べた配列を返します。

<!-- ノート: この在庫では、一つの組は文字列の題名と数値の冊数を持つタプルです。for-of の変数の位置に角かっこの title と count を書くと、組の二つの値を分割代入で取り出せます。 -->

---

# 題名と冊数を一緒に取り出す

```ts
// 0 冊の本の題名を配列で返す関数
function soldOutTitles(stock: { [title: string]: number }): string[] {
  // 見つけた題名を入れる空の配列を用意する
  const soldOut: string[] = [];
  // キーと値の組を、題名と冊数に分けて受け取る
  for (const [title, count] of Object.entries(stock)) {
    // 在庫が 0 冊かを調べる
    if (count === 0) {
      // 0 冊の本の題名を足す
      soldOut.push(title);
    }
  }
  // 集めた題名を返す
  return soldOut;
}
```

<!-- ノート: 最初の組では title が海の図鑑、count が 2 です。次の組では星の地図と 0 を受け取るので、その題名を push します。最後は森の手紙と 5 なので、配列には足しません。 -->

---

# 組の配列と残した題名を確かめる

```ts
// 先ほどの在庫から取り出した組を表示する
console.log(Object.entries(stock));
// => [["海の図鑑", 2], ["星の地図", 0], ["森の手紙", 5]]
// 0 冊の本の題名を表示する
console.log(soldOutTitles(stock));
// => ["星の地図"]
```

参考資料は[サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 各組の先頭がキー、二つ目が値です。冊数を調べるときも、その組の題名を一緒に使えます。結果には星の地図だけが残りました。 -->

---

<!-- _class: summary -->
# まとめ

Object.entries は、キーと値の組を並べた配列を返します。

<!-- ノート: Object.entries は、キーと値の組を並べた配列を返します。 -->
