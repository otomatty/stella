---
sourceRefs: [SRC-typescriptbook-functions-default-parameters, SRC-mdn-js-array-slice-20261203, SRC-mdn-js-array-from, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-if-else, SRC-typescriptbook-statements-exception, SRC-mdn-js-error-constructor-20261205]
id: 4-1-5
title: ページ番号を添字に直す
takeaway: "ページ番号から 1 を引いて 1 ページの件数を掛けると、切り出しの開始添字が求まります。"
introduces: []
requires: [デフォルト引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-5 ページ番号を添字に直す

<!-- ノート: 町の図書室の端末で、予約番号の一覧をページに分けて表示します。 -->

---

# 予約番号を 6 件ずつ表示する

予約番号は 101 から 108 までの 8 件です。
1 ページ目には最初の 6 件を表示します。

<!-- ノート: 2 ページ目を選んだときは、最初の 6 件より後ろを取り出します。配列のどの位置から読み始めればよいでしょうか。 -->

---

# 覚えること

ページ番号から 1 を引いて 1 ページの件数を掛けると、切り出しの開始添字が求まります。

<!-- ノート: ページ番号は 1 から、配列の添字は 0 から数えます。2 ページ目の前には 1 ページ分あるので、最初の 6 件を飛ばします。 -->

---

# 配列の開始位置と終了位置を決める

```ts
const holds = Array.from({ length: 8 }, (_, i): number => 101 + i);
function holdPage(pageNo = 1, batchSize = 6): number[] {
  if (pageNo < 1) {
    throw new Error("頁を確認");
  }
  const start = (pageNo - 1) * batchSize; // 前のページの件数を飛ばす
  return holds.slice(start, start + batchSize);
}
console.log(holdPage()); // => [101, 102, 103, 104, 105, 106]
console.log(holdPage(2)); // => [107, 108]
console.log(holdPage(3)); // => []
```

<!-- ノート: Array.from で、添字 0 から 7 に 101 を足した予約番号を用意します。省略時は 1 ページ目を選び、1 ページに 6 件を表示します。1 未満の番号は、負の添字で切り出す前に例外で知らせます。2 ページ目は開始添字が 6、終了位置が 12 です。slice は終了位置の要素を含めず、配列の末尾までの 2 件を返します。 -->

---

# 開始添字と残りの件数を確かめる

| 呼び出し | ページ番号 | 開始添字 | 戻り値 |
| --- | --- | --- | --- |
| `holdPage()` | 1 | 0 | `[101, 102, 103, 104, 105, 106]` |
| `holdPage(2)` | 2 | 6 | `[107, 108]` |
| `holdPage(3)` | 3 | 12 | `[]` |

開始添字が配列の長さ以上なら、`slice` は空の配列を返します。
`holdPage(0)` では切り出しの前に例外を投げます。

参考資料は[MDNの「slice()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)、[「Array.from()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/from)、[サバイバルTypeScriptの「デフォルト引数」](https://typescriptbook.jp/reference/functions/default-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 3 ページ目は添字 12 から始まります。予約は 8 件なので、開始位置以降に要素がなく、空の配列が返ります。 -->

---

<!-- _class: summary -->
# まとめ

ページ番号から 1 を引いて 1 ページの件数を掛けると、切り出しの開始添字が求まります。

<!-- ノート: ページ番号から 1 を引いて 1 ページの件数を掛けると、切り出しの開始添字が求まります。 -->
