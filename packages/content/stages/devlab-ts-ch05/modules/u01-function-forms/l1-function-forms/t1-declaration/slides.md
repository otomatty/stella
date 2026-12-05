---
sourceRefs: [SRC-typescriptbook-functions-function-declaration, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-functions-function-is-a-value, SRC-mdn-js-return-20261119, SRC-typescriptbook-functions-pass-by-value, SRC-typescriptlang-handbook-functions-20261205, SRC-typescriptbook-functions-function-parameters, SRC-mdn-api-console-log-20261205]
id: 1-1-1
title: 宣言した関数を名前で呼ぶ
takeaway: "関数宣言では function の直後に名前を書き、その名前で呼び出します。"
introduces: [関数宣言]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-1 宣言した関数を名前で呼ぶ

<!-- ノート: 町の図書室では、閲覧席を 60 分ずつ予約できます。受付で、利用者にあと何分使えるかを案内します。 -->

---

# 利用者ごとに残り時間を出す

60 分の枠を取った人が、すでに 20 分使いました。
何分使ったかを受け取って、残りを計算する処理を用意しましょう。

<!-- ノート: 別の利用者が来たら、使った分数が変わります。計算に使う 60 分は、どの利用者でも同じです。 -->

---

# 覚えること

関数宣言では function の直後に名前を書き、その名前で呼び出します。

<!-- ノート: function に続けて名前、引数のかっこ、戻り値の型、本体を書きます。この形で関数を定義することを関数宣言と呼びます。 -->

---

# 名前のあとに値を渡す

```ts
function minutesLeft(used: number): number {
  return 60 - used; // 利用済みの分数を引く
}
console.log(minutesLeft(20)); // => 40
console.log(minutesLeft(35)); // => 25
```

<!-- ノート: 一つ目の呼び出しでは 20 が used に入り、60 から引いた 40 が返ります。二つ目では、同じ計算に 35 が入ります。 -->

---

# 二つの型注釈の位置を読む

| 書く位置 | この例の型 | 型が示すもの |
| --- | --- | --- |
| 引数名 `used` の直後 | `number` | 使った分数を受け取る |
| 引数の閉じかっこの直後 | `number` | 残りの分数を返す |

参考資料はサバイバルTypeScriptの[「関数宣言」](https://typescriptbook.jp/reference/functions/function-declaration)です。説明とコード例は教材用に作成しています。

<!-- ノート: 引数の型はかっこの中に書きます。戻り値の型はかっこの外に書き、return の式がその型に合うようにします。 -->

---

<!-- _class: summary -->
# まとめ

関数宣言では function の直後に名前を書き、その名前で呼び出します。

<!-- ノート: 関数宣言では function の直後に名前を書き、その名前で呼び出します。 -->
