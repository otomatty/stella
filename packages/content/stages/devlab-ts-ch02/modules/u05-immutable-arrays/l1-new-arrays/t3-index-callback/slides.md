---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-filter, SRC-mdn-js-array-from, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-map-20261203]
id: 5-1-3
title: 位置を使って除く・置き換える
takeaway: "filter や map に渡す関数は、2 つ目の引数で要素の位置を受け取れます。"
introduces: []
requires: ["filter","map","アロー関数","要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-3 位置を使って除く・置き換える

<!-- ノート: 町の図書室で、返却棚の本の位置に応じて一覧を作り直します。 -->

---

# 二冊目だけを一覧から除きたい

返却棚の二冊目が貸し出されました。
題名を条件にするのではなく、並んでいる位置で本を選びます。
先頭の本だけに予約の印を付けたい場合もあります。

<!-- ノート: 題名だけを受け取る関数では、何冊目かが分かりません。二冊目を除く処理と、先頭だけ表示を変える処理を考えます。 -->

---

# 覚えること

filter や map に渡す関数は、2 つ目の引数で要素の位置を受け取れます。

<!-- ノート: forEach の count と i と同じように、filter と map でも二つ目の引数で位置を受け取れます。最初の要素の位置はゼロです。一つ目の引数を使わない場合も、二つ目で位置を受け取るために書いておきます。 -->

---

# 位置 1 の本を除く

```ts
// 返却棚の題名を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
// 位置 1 以外の本を残した一覧を作る
const remaining = titles.filter((title, i) => i !== 1);
// 残った題名を表示する
console.log(remaining);
// => ["海の図鑑", "森の手紙"]
```

<!-- ノート: title には題名、i には元の配列の位置が入ります。今回は title の値は使いません。i が一のときだけ条件が false になるので、二冊目の星の地図を除きます。 -->

---

# 位置 0 の題名だけを変える

先ほどの `titles` から、予約の印を付けた一覧を作ります。

```ts
// 先頭の題名だけに予約の印を付ける
const marked = titles.map((title, i) => (i === 0 ? `${title} (予約あり)` : title));
// 印を付けた一覧を表示する
console.log(marked);
// => ["海の図鑑 (予約あり)", "星の地図", "森の手紙"]
// 元の一覧を表示する
console.log(titles);
// => ["海の図鑑", "星の地図", "森の手紙"]
```

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: map では、i がゼロのときだけ印を付けた題名を返します。ほかの位置では元の title を返します。filter もこの map も、元の titles を書き換えていません。 -->

---

<!-- _class: summary -->
# まとめ

filter や map に渡す関数は、2 つ目の引数で要素の位置を受け取れます。

<!-- ノート: filter や map に渡す関数は、2 つ目の引数で要素の位置を受け取れます。 -->
