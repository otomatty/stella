---
sourceRefs: [SRC-mdn-js-division-assignment-20261204, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 4-1-2
title: 割った結果を同じ変数へ入れる
takeaway: "1 台あたりの冊数を 3 分の 1 に更新するときは copiesPerCart /= 3 と書けます。"
introduces: ["/="]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-2 割った結果を同じ変数へ入れる

<!-- ノート: 町の図書室で、本を載せた台車を 1 台から 3 台に増やします。 -->

---

# 台車を増やすと 1 台あたりの冊数が変わる

1 台に載せた本を、3 台に均等に分けます。
記録には、分けたあとの 1 台あたりの冊数を残します。

<!-- ノート: 分ける前も後も、記録する項目は同じです。24 冊なら 1 台あたり何冊に変わるでしょうか。 -->

---

# 覚えること

1 台あたりの冊数を 3 分の 1 に更新するときは copiesPerCart /= 3 と書けます。

<!-- ノート: スラッシュとイコールを続けた記号は、割り算と代入をまとめます。数値の変数では、左の値を右の値で割り、結果を左の変数に入れます。 -->

---

# 今の冊数を 3 で割って入れ直す

```ts
function cartShare(copies: number): number {
  let copiesPerCart = copies;
  copiesPerCart /= 3; // 割った結果を同じ変数に入れる
  return copiesPerCart;
}
console.log(cartShare(24)); // => 8
console.log(cartShare(30)); // => 10
```

<!-- ノート: この例では 3 で割り切れる冊数を渡します。24 を 3 で割った 8 が左の変数に入ります。30 冊なら 10 に更新します。 -->

---

# 更新する式を選ぶ

1 台あたり 24 冊の記録を 8 冊に更新する行はどれですか？

- A. `copiesPerCart / 3`
- B. `copiesPerCart = 3`
- C. `copiesPerCart /= 3`

参考資料は[MDN: Division assignment (/=)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division_assignment)、[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは C です。A は割り算だけなので 24 が残ります。B は変数に 3 を入れます。C は 24 を 3 で割った 8 を左の変数に保存します。copiesPerCart = copiesPerCart / 3 と同じ更新です。 -->

---

<!-- _class: summary -->
# まとめ

1 台あたりの冊数を 3 分の 1 に更新するときは copiesPerCart /= 3 と書けます。

<!-- ノート: 1 台あたりの冊数を 3 分の 1 に更新するときは copiesPerCart /= 3 と書けます。 -->
