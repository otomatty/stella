---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array]
id: 4-2-4
title: 配列の中を探す
takeaway: "includes と indexOf は、配列の要素を探すのにも使えます。"
introduces: []
requires: ["要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-4 配列の中を探す

<!-- ノート: 町の図書室で、新着の本に「山の図鑑」があるかを調べます。 -->

---

# 探している題名はあるか

新着の本は「海の図鑑」「山の図鑑」「星の図鑑」です。
探している本があるかと、並んでいる位置を知りたい場面です。

<!-- ノート: 01章では、文字列の中を探すときに includes と indexOf を使いました。今回は題名を並べた配列の中を探します。 -->

---

# 覚えること

includes と indexOf は、配列の要素を探すのにも使えます。

<!-- ノート: 配列の includes は、探す要素があれば true、無ければ false を返します。indexOf は最初に見つかった要素の番号を返します。番号は 0 から始まり、見つからなければマイナス 1 です。 -->

---

# 題名の有無と番号を調べる

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 山の図鑑があるかを表示する
console.log(titles.includes("山の図鑑"));
// => true
// 山の図鑑の番号を表示する
console.log(titles.indexOf("山の図鑑"));
// => 1
```

<!-- ノート: 山の図鑑は二つ目の要素なので、番号は 1 です。includes の戻り値は真偽値、indexOf の戻り値は数値です。 -->

---

# 要素全体が同じかを確かめる

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 配列に「山」という要素があるかを表示する
console.log(titles.includes("山"));
// => false
// 文字列の一部に「山」があるかを表示する
console.log("山の図鑑".includes("山"));
// => true
// 配列にない題名の番号を調べる
console.log(titles.indexOf("月の図鑑"));
// => -1
```

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 配列では、題名の一部に山という文字があるだけでは一致しません。要素全体が山と同じではないので false です。月の図鑑も要素にないため、indexOf はマイナス 1 を返します。 -->

---

<!-- _class: summary -->
# まとめ

includes と indexOf は、配列の要素を探すのにも使えます。

<!-- ノート: includes と indexOf は、配列の要素を探すのにも使えます。 -->
