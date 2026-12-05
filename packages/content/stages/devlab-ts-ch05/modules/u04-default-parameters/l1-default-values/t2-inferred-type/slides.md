---
sourceRefs: [SRC-typescriptbook-functions-default-parameters, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-functions-function-parameters, SRC-typescriptlang-handbook-functions-20261205, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-string]
id: 4-1-2
title: 既定値から引数の型を決める
takeaway: "数値の既定値を書いた引数は、関数の中で number として使えます。"
introduces: []
requires: [デフォルト引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-2 既定値から引数の型を決める

<!-- ノート: 町の図書室で、本を貸し出せる日数を時間に直します。 -->

---

# 貸出日数を時間に直す

貸出期間は通常 14 日で、資料によっては 7 日です。
貸出端末では日数を 24 倍した時間を使います。

<!-- ノート: 日数を省略できる形にしても、関数の中では、その日数をそのまま掛け算に使えるでしょうか。 -->

---

# 覚えること

数値の既定値を書いた引数は、関数の中で number として使えます。

<!-- ノート: 既定値に数値を書くと、TypeScript が number 型だと判断します。型を推論するとは、このように書かれた値から型を決めることです。 -->

---

# 日数を 24 倍する

```ts
function loanLimit(days = 14): number {
  return days * 24; // 貸出日数を時間に直す
}
console.log(loanLimit()); // => 336
console.log(loanLimit(7)); // => 168
```

<!-- ノート: days の型は、既定値の 14 から number と決まります。引数を省略すると 14、7 を渡せば 7 が入ります。どちらも数値が入った状態で return の行へ進みます。 -->

---

# 渡せる値を型で確かめる

| 呼び出し | `days` に入る値 | 結果 |
| --- | --- | --- |
| `loanLimit()` | 14 | 336 |
| `loanLimit(7)` | 7 | 168 |
| `loanLimit("7")` | — | 型エラー |

文字列の `"7"` を渡すと、TypeScript の型検査で止まります。
戻り値の型注釈は、閉じかっこの右に書きます。

参考資料は[サバイバルTypeScriptの「デフォルト引数」](https://typescriptbook.jp/reference/functions/default-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 呼ぶ側では値を省略できます。値を指定するときは、数値の 7 のように、既定値から決まった型に合う値を渡します。 -->

---

<!-- _class: summary -->
# まとめ

数値の既定値を書いた引数は、関数の中で number として使えます。

<!-- ノート: 数値の既定値を書いた引数は、関数の中で number として使えます。 -->
