---
sourceRefs: [SRC-mdn-js-subtraction-assignment-20261204, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119]
id: 1-2-3
title: 引いた値を同じ変数へ入れる
takeaway: "返却した冊数を差し引き、残った冊数を同じ変数に入れるときは -= を使います。"
introduces: ["-="]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-3 引いた値を同じ変数へ入れる

<!-- ノート: 町の図書室で、返却を受け付けた後の貸出冊数を更新します。引いた結果を、もとの変数へ入れる書き方を見ます。 -->

---

# 返却した冊数だけ貸出が減る

ある会員は本を 5 冊借りていて、そのうち 2 冊を返しました。
次の貸出に備えて、貸出中の冊数を 3 冊に更新します。

<!-- ノート: 受付の前後で、貸出中の冊数を記録する変数は同じです。返却後に記録する値だけが変わります。 -->

---

# 覚えること

返却した冊数を差し引き、残った冊数を同じ変数に入れるときは -= を使います。

<!-- ノート: 数値の変数に使うと、まず右側の値を引き、その結果が左側の変数に入ります。 -->

---

# 返却した 2 冊を引いて更新する

```ts
// 返却前の貸出中の冊数を用意する
let borrowedCopies = 5;
// 受け付けた返却の冊数を用意する
const returnedCopies = 2;
// 返却分を引いて、貸出中の冊数を更新する
borrowedCopies -= returnedCopies;
// 更新した冊数を表示する
console.log(borrowedCopies);
// => 3
```

<!-- ノート: 借りている 5 冊から、返却された 2 冊を引きます。差の 3 が borrowedCopies に入るので、次に読むと 3 が表示されます。 -->

---

# どちらの書き方も結果は同じ

```ts
// 貸出中の冊数と返却した冊数を用意する
let borrowedCopies = 5;
const returnedCopies = 2;
// 返却分を引いて代入する
borrowedCopies = borrowedCopies - returnedCopies;
// 更新後の冊数を表示する
console.log(borrowedCopies);
// => 3
// 貸出中の冊数を 5 に戻す
borrowedCopies = 5;
// 同じ冊数から減算代入を試す
borrowedCopies -= returnedCopies;
// 更新後の冊数を表示する
console.log(borrowedCopies);
// => 3
```

参考資料は[MDN: 減算代入演算子 (-=)](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment)、[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: まず、5 冊から 2 冊を引いて、その差を変数に入れます。次に、貸出中の冊数を 5 に戻してから、引き算と代入を -= の 1 行で行います。どちらも更新後の冊数は 3 です。 -->

---

<!-- _class: summary -->
# まとめ

返却した冊数を差し引き、残った冊数を同じ変数に入れるときは -= を使います。

<!-- ノート: 減算代入を使うと、返却分を引いた結果が同じ変数に入ります。 -->
