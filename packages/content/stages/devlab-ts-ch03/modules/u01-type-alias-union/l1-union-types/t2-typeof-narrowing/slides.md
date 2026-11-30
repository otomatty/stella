---
sourceRefs: [SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-union, SRC-mdn-js-number-tofixed, SRC-mdn-js-string-tolowercase, SRC-mdn-js-typeof]
id: 1-1-2
title: typeof で型を確かめて分ける
takeaway: "typeof で型を確かめて return すると、そのあとは残った型として扱えます。"
introduces: ["typeof","型の絞り込み"]
requires: ["ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-2 typeof で型を確かめて分ける

<!-- ノート: 会員番号の表示を整えます。数値は小数部分を表示せず、文字列は小文字にします。 -->

---

# 会員番号の型によって使う操作が違う

数値の会員番号は小数部分を表示せず、文字列の会員番号は小文字にして表示します。値に応じて使う操作が違います。

<!-- ノート: 数値には toFixed、文字列には toLowerCase を使います。受け取った会員番号がどちらなのか分からないと、使う操作を決められません。 -->

---

# 覚えること

typeof で型を確かめて return すると、そのあとは残った型として扱えます。

<!-- ノート: typeof は、値の種類を文字列で返します。条件で型の候補を減らすことを、型の絞り込みと呼びます。数値の場合に return で終えると、その先には文字列の場合だけが進みます。 -->

---

# 数値は整数表示、文字列は小文字にする

```ts
// 会員番号の種類に応じて表示を整える
function memberStamp(memberCode: string | number): string {
  // 数値なら数値の操作を使って、ここで返す
  if (typeof memberCode === "number") {
    return memberCode.toFixed(0);
  }
  // ここまで来る会員番号は文字列
  return memberCode.toLowerCase();
}
// 文字列の分岐を確かめる
console.log(memberStamp("R-8"));
// => "r-8"
```

<!-- ノート: 最初の if で、会員番号が数値かを確かめています。数値なら toFixed で小数部分のない文字列を返して終わります。今回は文字列のR-8なので、その先で小文字のr-8にして返します。 -->

---

# 型を調べずに小数点以下を整えると

```ts
// 絞り込む前の会員番号を受け取る
function memberStamp(memberCode: string | number): string {
  // 数値であるとはまだ分からない
  return memberCode.toFixed(0);
  // エラー: Property 'toFixed' does not exist on type 'string | number'.
  // Property 'toFixed' does not exist on type 'string'.
}
```

`toFixed()` は文字列にはありません。呼び出す前に数値だと確かめます。条件を調べるだけで型を変換することはありません。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: 文字列かもしれない会員番号に、数値用の toFixed を呼んでいます。文字列にはこのメソッドがないため、型のエラーになります。呼び出す前に typeof で数値かを確かめます。 -->

---

<!-- _class: summary -->
# まとめ

typeof で型を確かめて return すると、そのあとは残った型として扱えます。

<!-- ノート: typeof で型を確かめて return すると、そのあとは残った型として扱えます。 -->

