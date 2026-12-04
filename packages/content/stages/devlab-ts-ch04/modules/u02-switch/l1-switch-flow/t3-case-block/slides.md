---
sourceRefs: [SRC-mdn-js-switch-20261130, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-exception]
id: 2-1-3
title: case の中だけで変数を使う
takeaway: "case の中だけで使う変数は、波かっこで囲んだブロックの中に宣言します。"
introduces: []
requires: [switch, case]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-3 case の中だけで変数を使う

<!-- ノート: 町の図書室で、予約の取り置きをあと何日分延長できるかを計算します。 -->

---

# 延長するときだけ残りの日数を調べる

予約の延長は合計で 7 日までです。
延長の申請があったときだけ、すでに延長した日数を引いて、残りの日数を出します。

<!-- ノート: すでに 2 日延長した予約なら、あと 5 日延長できます。現状のままなら、今回追加する日数は 0 日です。 -->

---

# 覚えること

case の中だけで使う変数は、波かっこで囲んだブロックの中に宣言します。

<!-- ノート: case の行は実行を始める位置を示します。変数を使える範囲は、case のコロンのあとに波かっこを書いて作ります。 -->

---

# 延長分の計算を波かっこで囲む

```ts
function holdDays(action: "extend" | "keep", usedDays: number): number {
  switch (action) {
    case "extend": {
      const remainingDays = 7 - usedDays; // 延長するときだけ計算する
      return remainingDays;
    }
    case "keep":
      return 0;
  }
}
console.log(holdDays("extend", 2)); // => 5
console.log(holdDays("extend", 7)); // => 0
console.log(holdDays("keep", 2)); // => 0
```

<!-- ノート: usedDays にはすでに延長した 0 日から 7 日までの日数が入ります。extend では残りを計算し、波かっこの内側で remainingDays を読んで返します。keep ではその計算を通りません。 -->

---

# 変数を使える範囲を確かめる

`remainingDays` を使えるのは `case "extend":` の波かっこの内側です。
`case "keep":` や `switch` のあとからは参照できません。

受講環境では、ブロックで囲まずに `case` の直下で `const` や `let` を宣言すると lint で止まります。

参考資料は[MDNの「switch」の字句スコープ](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Statements/switch#字句スコープ)です。説明とコード例は教材用に作成しています。

<!-- ノート: case のラベルだけでは、変数を使える範囲は分かれません。波かっこを足すと、その宣言が必要な分岐の中に変数を置けます。 -->

---

<!-- _class: summary -->
# まとめ

case の中だけで使う変数は、波かっこで囲んだブロックの中に宣言します。

<!-- ノート: case の中だけで使う変数は、波かっこで囲んだブロックの中に宣言します。 -->
