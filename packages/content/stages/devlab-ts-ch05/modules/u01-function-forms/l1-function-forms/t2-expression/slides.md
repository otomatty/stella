---
sourceRefs: [SRC-typescriptbook-functions-function-expression, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-functions-pass-by-value]
id: 1-1-2
title: 関数式を変数に入れる
takeaway: "関数式は値になるので、const の変数に入れて変数名で呼び出せます。"
introduces: [関数式]
requires: [関数宣言]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-2 関数式を変数に入れる

<!-- ノート: 図書室の残り閲覧時間を求める処理を、変数に入れて使います。 -->

---

# 変数に計算する処理を持たせる

受付の処理では、利用済みの分数が分かるたびに残り時間を出します。
残り時間を求める処理を `minutesLeft` という変数に入れるには、どう書けばよいでしょうか。

<!-- ノート: 60 分から利用済みの分数を引く計算は同じです。今度は処理を定義する位置と名前の付け方を見ます。 -->

---

# 覚えること

関数式は値になるので、const の変数に入れて変数名で呼び出せます。

<!-- ノート: 式は評価すると値になる書き方です。ここでは function を使った式が関数そのものを作り、その関数を const の変数に入れます。 -->

---

# function を代入の右に置く

```ts
const minutesLeft = function (used: number): number {
  return 60 - used; // 呼び出した時点で計算する
};
console.log(minutesLeft(20)); // => 40
console.log(minutesLeft(35)); // => 25
```

<!-- ノート: この関数式では function のすぐあとに引数のかっこを書きます。変数に入った関数を、その変数の名前と引数で呼び出します。 -->

---

# 名前を書く位置を比べる

| 書き方 | `minutesLeft` を書く位置 |
| --- | --- |
| 関数宣言 | `function` の直後 |
| この関数式を使った変数の宣言 | `const` の直後 |

参考資料はサバイバルTypeScriptの[「関数式」](https://typescriptbook.jp/reference/functions/function-expression)です。説明とコード例は教材用に作成しています。

<!-- ノート: この形の関数式では function のあとに関数名を書かず、const のあとに変数名を書きます。引数の型と戻り値の型を書く位置は、どちらも同じです。 -->

---

<!-- _class: summary -->
# まとめ

関数式は値になるので、const の変数に入れて変数名で呼び出せます。

<!-- ノート: 関数式は値になるので、const の変数に入れて変数名で呼び出せます。 -->
