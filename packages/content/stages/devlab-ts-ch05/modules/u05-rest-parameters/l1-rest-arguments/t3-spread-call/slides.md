---
sourceRefs: [SRC-typescriptbook-functions-rest-parameters, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptlang-handbook-functions-20261205, SRC-mdn-js-array-length-20261204, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-return-20261119]
id: 5-1-3
title: 配列を呼び出しの引数に広げる
takeaway: "呼び出すときに配列の名前の前に `...` を付けると、配列の要素を順に一つずつ渡せます。"
introduces: []
requires: [残余引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-3 配列を呼び出しの引数に広げる

<!-- ノート: 点検する棚番号を配列に保存してから、閲覧室の案内を作ります。 -->

---

# 端末の選択結果は配列で届く

端末で棚 2 と棚 5 を選ぶと、棚番号が `[2, 5]` に入ります。選んだ棚の数を表示するには、どう渡せばよいでしょうか。

<!-- ノート: 選ばれた棚の数は毎回同じとは限りません。ここでは、保存した配列を使って前と同じ案内を作ります。 -->

---

# 覚えること

呼び出すときに配列の名前の前に `...` を付けると、配列の要素を順に一つずつ渡せます。

`...nos` は配列を引数に広げるスプレッド構文です。

<!-- ノート: 点を三つ書く位置を見比べます。宣言側では値が一つの配列に集まり、呼び出し側では配列の中身が個別の引数に広がります。 -->

---

# 棚 2 と棚 5 を個別の引数に広げる

```ts
function shelfNotice(roomCode: string, ...shelfNos: number[]): string {
  return `${roomCode}${shelfNos.length}棚`; // 部屋と棚の数を表示する
}
const nos = [2, 5];
console.log(shelfNotice("西", ...nos)); // => 西2棚
console.log(shelfNotice("西", 2, 5)); // => 西2棚
console.log(Math.max(...nos)); // => 5
console.log(Math.min(...nos)); // => 2
```

<!-- ノート: nos の先頭の 2 と次の 5 が、閲覧室コードのあとに順に渡ります。宣言側はそれを棚番号の配列として受け取ります。 -->

---

# 配列を渡す位置の型を確かめる

| 呼び出し | 閲覧室コードのあとに渡す値 | 結果 |
| --- | --- | --- |
| `shelfNotice("西", ...nos)` | 数値の `2` と `5` | 西2棚 |
| `shelfNotice("西", nos)` | 配列 `[2, 5]` 一つ | 型エラー |

`Math.max(...nos)` は 5、`Math.min(...nos)` は 2 を返します。手元の配列を数値の引数へ広げるのは同じです。

参考資料は[サバイバルTypeScriptの「配列を残余引数として渡す」](https://typescriptbook.jp/reference/functions/rest-parameters)、[「配列のスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: ドットがない呼び出しは配列一つを渡そうとします。棚番号一つの型は number なので、その位置に配列を渡すと型の検査で止まります。 -->

---

<!-- _class: summary -->
# まとめ

呼び出すときに配列の名前の前に `...` を付けると、配列の要素を順に一つずつ渡せます。

<!-- ノート: 呼び出すときに配列の名前の前に `...` を付けると、配列の要素を順に一つずつ渡せます。 -->
