---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-array-slice-20261203, SRC-mdn-js-array-push, SRC-typescriptbook-statements-exception, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-return-20261119, SRC-mdn-js-for-20261204]
id: 3-2-5
title: 次の開始位置まで切り出す
takeaway: "予約一覧をページに分けるには、次の開始位置を slice の終端に指定します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-5 次の開始位置まで切り出す

<!-- ノート: 町の図書室で、予約一覧を 1 ページに 3 件ずつ表示します。 -->

---

# 最後のページにも残りの予約を載せる

4 件の予約を 1 ページ 3 件で表示します。
1 ページ目には最初の 3 件、2 ページ目には残りの 1 件を載せます。

<!-- ノート: ページをめくると、前のページに載らなかった最初の予約から表示します。 -->

---

# 覚えること

予約一覧をページに分けるには、次の開始位置を slice の終端に指定します。

<!-- ノート: slice は開始位置を含み、終端の位置は含みません。次のページの開始位置を、いまのページの終端にできます。 -->

---

# 切り出すたびに開始位置を 3 進める

```ts
function bookingPages(bookings: readonly number[]): number[][] {
  const pages: number[][] = [];
  const pageSize = 3;
  for (let start = 0; start < bookings.length; start += pageSize) {
    // 次の開始位置の手前までを、1 ページにする
    pages.push(bookings.slice(start, start + pageSize));
  }
  return pages;
}
const bookings = [4, 7, 9, 6];
console.log(bookingPages(bookings)); // => [[4,7,9],[6]]
```

<!-- ノート: 1 ページ目は添字 0、1、2 を切り出します。添字 3 は次のページの先頭です。slice が返した配列を、1 ページとして追加します。 -->

---

# 終端が一覧の長さを超えても切り出せる

| 開始位置 | 終端 | ページ |
| --- | --- | --- |
| 0 | 3 | `[4,7,9]` |
| 3 | 6 | `[6]` |

参考資料は[サバイバルTypeScript: 配列の型 (how-to-loop-an-array)](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)、[Addition assignment (+=)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment)、[Array.prototype.slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: 終端が一覧の長さより大きいときは末尾までを取り出します。例では歩幅を 3 に固定しています。ページの件数を引数で受け取る場合は、0 以下なら開始位置が前に進まないため、反復の前に例外を投げます。 -->

---

<!-- _class: summary -->
# まとめ

予約一覧をページに分けるには、次の開始位置を slice の終端に指定します。

<!-- ノート: 切り出しの終端と、次に読む開始位置に同じ歩幅を使います。 -->
