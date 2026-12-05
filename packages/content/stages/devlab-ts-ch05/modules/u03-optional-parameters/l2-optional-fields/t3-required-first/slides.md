---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119]
id: 3-2-3
title: 必須引数を先に置く
takeaway: "必須引数を先に置くと、最初に渡した値をいつも閲覧室のコードとして受け取れます。"
introduces: []
requires: [オプション引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-3 必須引数を先に置く

<!-- ノート: 町の図書室で、閲覧室だけ分かっているときにも座席案内を出します。 -->

---

# 値が一つでも閲覧室を案内する

閲覧室のコードは座席案内に必ず使います。
呼び出しで「西」だけを渡すとき、どの位置で受け取ればよいでしょうか。

<!-- ノート: 列にも閲覧室にも文字列を使います。渡す値が一つでも、受け取る位置を決めておきます。 -->

---

# 覚えること

必須引数を先に置くと、最初に渡した値をいつも閲覧室のコードとして受け取れます。

必須引数は、呼び出すときに必ず渡す引数です。

<!-- ノート: 値は書いた順に入ります。閲覧室を最初に置けば、列や席番号を省いても、閲覧室を受け取れます。 -->

---

# 閲覧室を 1 番目に置く

```ts
function seat(roomCode: string, row?: string, seatNo?: number): string {
  const rowLabel = row ?? "";
  const seatLabel = seatNo === undefined ? "" : `${seatNo}番`;
  return `${roomCode}${rowLabel}${seatLabel}`; // 部屋、列、席の順に並べる
}
console.log(seat("西")); // => 西
console.log(seat("西", "甲", 12)); // => 西甲12番
```

<!-- ノート: どちらの呼び出しでも最初の値は roomCode に入ります。列と席番号は、そのあとで必要なときに渡します。 -->

---

# 必須引数を後ろに置くと型エラーになる

引数を `row?: string, roomCode: string` の順に宣言すると、TypeScript は次のエラーを出します。

> A required parameter cannot follow an optional parameter.

引数は左から対応します。この順では、最初に渡した「西」が `row` の位置に来て、`roomCode` の値が足りません。

参考資料は[サバイバルTypeScriptの「オプション引数」](https://typescriptbook.jp/reference/functions/optional-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 必須の位置を先に決めておけば、その後ろに並べた欄だけを省略できます。 -->

---

<!-- _class: summary -->
# まとめ

必須引数を先に置くと、最初に渡した値をいつも閲覧室のコードとして受け取れます。

<!-- ノート: 必須引数を先に置くと、最初に渡した値をいつも閲覧室のコードとして受け取れます。 -->
