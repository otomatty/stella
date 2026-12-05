---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-unknown, SRC-mdn-js-comparison-20261119, SRC-typescriptlang-release-notes-5-5-20261205, SRC-mdn-js-typeof, SRC-mdn-js-return-20261119]
id: 9-1-1
title: 型述語で真の分岐を絞る
takeaway: "引数 is 型と書いた判定が true なら、呼び出し側で引数をその型として使えます。"
introduces: [型述語, 型ガード関数]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-1-1 型述語で真の分岐を絞る

<!-- ノート: 町の図書室で、端末が受け取った値から閲覧席の番号を出します。 -->

---

# 端末から届く値の型はまだ分からない

端末は、閲覧席の位置を 0 から数えます。利用者に表示する席番号は 1 からです。
入力の型が `unknown` のとき、どこで 1 を足せるでしょうか。

<!-- ノート: 位置が 2 なら、表示する席番号は 3 です。文字列の入力もあり得るので、計算の前に確かめます。 -->

---

# 覚えること

引数 is 型と書いた判定が true なら、呼び出し側で引数をその型として使えます。

`input is number` のような型注釈を**型述語**と呼びます。
型述語を持ち、値の型を判定する関数が**型ガード関数**です。

<!-- ノート: 引数 is 型と書いた判定が true なら、呼び出し側で引数をその型として使えます。 -->

---

# 数値か確かめてから席番号を計算する

```ts
function isNumericInput(input: unknown): input is number {
  return typeof input === "number"; // 実行時に型を調べる
}
function seatNo(input: unknown): number | string {
  if (isNumericInput(input)) {
    return input + 1; // この分岐では input は number
  }
  return "番号を確認";
}
console.log(seatNo(2)); // => 3
console.log(seatNo("東")); // => 番号を確認
```

<!-- ノート: isNumericInput の本体が返すのは真偽値です。呼び出し側の if で true になったときに、input を数値として足し算に使えます。 -->

---

# 戻り値の型注釈を読む

| 呼び出し | 数値の判定 | 結果 |
| --- | --- | --- |
| `seatNo(2)` | `true` | 3 |
| `seatNo("東")` | `false` | 番号を確認 |

`input is number` の `input` は、判定関数の仮引数の名前です。

参考資料は[サバイバルTypeScriptの「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: is の左に書いた仮引数が絞り込みの対象です。戻り値を boolean と明記した場合は、実行結果は同じでも、呼び出し側に input を number に絞る情報は渡りません。 -->

---

<!-- _class: summary -->
# まとめ

引数 is 型と書いた判定が true なら、呼び出し側で引数をその型として使えます。

<!-- ノート: 引数 is 型と書いた判定が true なら、呼び出し側で引数をその型として使えます。 -->
