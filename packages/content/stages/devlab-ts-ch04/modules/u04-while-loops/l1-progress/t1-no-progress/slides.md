---
sourceRefs: [SRC-mdn-js-while-20261204, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-if-else]
id: 4-1-1
title: 更新が止まる初期値を先に扱う
takeaway: "返却箱が空なら、冊数を割って仕分けるループに入る前に 0 を返します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-1 更新が止まる初期値を先に扱う

<!-- ノート: 町の図書室で、返却箱に届いた本を同じ冊数の束に仕分けます。 -->

---

# 返却箱が空の日もある

返却箱の本は、冊数が 3 で割り切れる間、同じ冊数の 3 束に分けます。
できた束も同じように分け、1 束あたりの冊数を更新します。

<!-- ノート: 54 冊なら最初の束は 18 冊です。箱が空の日に同じ手順を始めると何が起きるでしょうか。 -->

---

# 覚えること

返却箱が空なら、冊数を割って仕分けるループに入る前に 0 を返します。

<!-- ノート: while は本体に入る前に条件を調べます。0 は 3 で割り切れます。割ったあとも 0 なので、同じ条件が成り立ち続けます。 -->

---

# 0 冊はループの手前で返す

```ts
function boxBundle(copies: number): number {
  if (copies === 0) {
    return 0; // 空の箱はここで終える
  }
  let bundle = copies;
  while (bundle % 3 === 0) {
    bundle = bundle / 3; // 次の束の冊数に更新する
  }
  return bundle;
}
console.log(boxBundle(54)); // => 2
console.log(boxBundle(0)); // => 0
```

<!-- ノート: 冊数は 0 以上の整数です。54 冊なら 18、6、2 と変わり、2 は 3 で割り切れないので止まります。0 冊は最初の return で関数を終えます。 -->

---

# 0 冊を先に返す理由を確かめる

最初の `if` を外し、0 冊のまま `while` に進むとどうなりますか？

- A. 条件が最初から成り立たず、0 回で終わる
- B. 0 を割ったあとも条件が成り立ち続ける
- C. 1 回だけ 0 を割ってループから出る

参考資料は[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは B です。A の条件は 0 でも成り立ちます。B のとおり 0 を 3 で割っても値は変わりません。C のように 1 回で出るには、次の条件が成り立たない必要があります。 -->

---

<!-- _class: summary -->
# まとめ

返却箱が空なら、冊数を割って仕分けるループに入る前に 0 を返します。

<!-- ノート: 返却箱が空なら、冊数を割って仕分けるループに入る前に 0 を返します。 -->
