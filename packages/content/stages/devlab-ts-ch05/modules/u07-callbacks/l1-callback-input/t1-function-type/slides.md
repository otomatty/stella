---
sourceRefs: [SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119]
id: 7-1-1
title: 引数に関数の型を書く
takeaway: "関数型の左に受け取る値の型、右に返す値の型を書き、呼び出したい処理を引数で受け取ります。"
introduces: [関数型, コールバック関数]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-1 引数に関数の型を書く

<!-- ノート: 町の図書室で、貸出日を控えに印字します。 -->

---

# 窓口によって印字する文言が違う

貸出日は同じ 7 日でも、返却票と貸出控えで印字する文言が違います。窓口によって印字を切り替えるには、どこで処理を選べばよいでしょうか。

<!-- ノート: ここでは貸出控えに「貸出7日」と印字します。受付の処理に日付が届いたら、この文言を作る仕事を別の関数に任せます。 -->

---

# 覚えること

関数型の左に受け取る値の型、右に返す値の型を書き、呼び出したい処理を引数で受け取ります。

`(day: number) => string` の形を**関数型**と呼びます。引数として渡す関数は**コールバック関数**です。

<!-- ノート: 関数型には、呼び出しに必要な引数と、受け取れる戻り値を書きます。受付の関数は、受け取ったコールバック関数を呼び出します。 -->

---

# 貸出日を受け取る処理を渡す

```ts
function loanSlip(day: number, stamp: (day: number) => string): string {
  return stamp(day); // 受け取った処理に貸出日を渡す
}
const stamp = (day: number): string => `貸出${day}日`;
console.log(loanSlip(7, stamp)); // => 貸出7日
```

<!-- ノート: 呼び出し側は stamp という関数を渡します。loanSlip の中で stamp(day) を実行すると、日付 7 が印字用の処理に届きます。 -->

---

# 矢印の右側を読み分ける

| 書く位置 | 矢印の右 | 役割 |
| --- | --- | --- |
| 引数の関数型 | `string` | 返す値の型を決める |
| 印字のアロー関数 | テンプレートリテラル | 返す文字列を作る |

`loanSlip(7, stamp)` の戻り値は「貸出7日」です。

参考資料は[サバイバルTypeScript: コールバック関数 (function-type-declaration)](https://typescriptbook.jp/reference/functions/function-type-declaration)、[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型の矢印は、どんな呼び出しができるかを示します。アロー関数の矢印の右には、実行時に値を作る式を書きます。 -->

---

<!-- _class: summary -->
# まとめ

関数型の左に受け取る値の型、右に返す値の型を書き、呼び出したい処理を引数で受け取ります。

<!-- ノート: 関数型の左に受け取る値の型、右に返す値の型を書き、呼び出したい処理を引数で受け取ります。 -->
