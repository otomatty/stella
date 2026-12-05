---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-typescriptlang-handbook-functions-20261205, SRC-typescriptbook-functions-function-parameters, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119, SRC-mdn-js-rest-parameters-20261205]
id: 5-1-2
title: 先頭の引数を必須にする
takeaway: "必須の引数を残余引数の前に置くと、先頭の値を受け取ったうえで残りを配列に集められます。"
introduces: []
requires: [残余引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-2 先頭の引数を必須にする

<!-- ノート: 棚の点検を始める前に、受付端末で閲覧室を指定します。 -->

---

# 棚が未指定でも閲覧室は決めたい

西の閲覧室を選び、棚番号を 2、5 の順に指定します。閲覧室だけを選んでおく場合もあります。

<!-- ノート: 必要な閲覧室コードと、個数が変わる棚番号を受け取ります。 -->

---

# 覚えること

必須の引数を残余引数の前に置くと、先頭の値を受け取ったうえで残りを配列に集められます。

`roomCode: string` を先頭に置き、`...shelfNos: number[]` を最後に置きます。

<!-- ノート: 残余引数は最後に一つだけ書けます。ここでは最初の引数が roomCode に入り、二つ目以降が shelfNos に入ります。 -->

---

# 閲覧室のあとに棚番号を渡す

```ts
function shelfNotice(roomCode: string, ...shelfNos: number[]): string {
  return `${roomCode}${shelfNos.length}棚`; // 部屋と棚の数を表示する
}
console.log(shelfNotice("西", 2, 5)); // => 西2棚
console.log(shelfNotice("西")); // => 西0棚
```

<!-- ノート: どちらも閲覧室コードは西です。棚番号が二つあれば西2棚、棚番号を省けば西0棚と表示します。 -->

---

# 必須の値と残りを分けて読む

| 呼び出し | `roomCode` | `shelfNos` |
| --- | --- | --- |
| `shelfNotice("西", 2, 5)` | `"西"` | `[2, 5]` |
| `shelfNotice("西")` | `"西"` | `[]` |
| `shelfNotice()` | 型エラー | 型エラー |

引数を一つも渡さないと、必須の閲覧室コードが足りません。

参考資料は[サバイバルTypeScriptの「残余引数」](https://typescriptbook.jp/reference/functions/rest-parameters)、[TypeScript Handbook の「Rest Parameters」](https://www.typescriptlang.org/docs/handbook/2/functions.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: 棚番号が 0 個でも、先頭には閲覧室コードを渡します。型の検査は、先頭の値を省いた呼び出しをここで止めます。 -->

---

<!-- _class: summary -->
# まとめ

必須の引数を残余引数の前に置くと、先頭の値を受け取ったうえで残りを配列に集められます。

<!-- ノート: 必須の引数を残余引数の前に置くと、先頭の値を受け取ったうえで残りを配列に集められます。 -->
