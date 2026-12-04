---
sourceRefs: [SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-while-20261204, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-number-to-string-20261204, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-math-floor-20261204]
id: 4-3-2
title: 余りから別の基数の表記を作る
takeaway: "棚の管理番号を 8 で繰り返し割り、余りを先頭につなぐと 8 進の表記になります。"
introduces: ["基数"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-3-2 余りから別の基数の表記を作る

<!-- ノート: 町の図書室で、棚の管理番号を、0 から 7 の数字だけを使う札に印刷します。 -->

---

# 同じ番号を別の桁の並びで表す

新しい札では、8 個まとまるたびに左の位が 1 増えます。
たとえば十進の 8 は、新しい札では「10」と書きます。

<!-- ノート: 管理番号 83 を、この札ではどんな桁の並びで書けばよいでしょうか。 -->

---

# 覚えること

棚の管理番号を 8 で繰り返し割り、余りを先頭につなぐと 8 進の表記になります。

<!-- ノート: 基数は、いくつ集まると 1 つ上の位に進むかを決める数です。10 進の桁を取り出したときの 10 を、ここでは 8 に替えます。 -->

---

# 取り出した右端の桁を文字列の前に足す

```ts
function shelfTag(id: number): string {
  if (id === 0) {
    return "0"; // 番号 0 の札を先に用意する
  }
  let remaining = id;
  let label = "";
  while (remaining > 0) {
    label = `${remaining % 8}${label}`; // 余りを先頭につなぐ
    remaining = Math.floor(remaining / 8); // 残りの桁へ進む
  }
  return label;
}
console.log(shelfTag(83)); // => "123"
console.log(shelfTag(0)); // => "0"
```

<!-- ノート: 管理番号は 0 以上の安全な整数です。83 を 8 で割ると商は 10、余りは 3。10 からは 2、1 からは 1 を取り出します。商が 0 になったら文字列を返します。 -->

---

# 二つ目の余りを足す位置

最初の余りで札が「3」になりました。次に余りの 2 を取り出したとき、札はどうなりますか？

- A. 「32」
- B. 「2」
- C. 「23」

参考資料は[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)、[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは C です。A は右に足した並びです。B は先に取り出した 3 を消した並びです。C は上の位の 2 を 3 の前に置いた並びです。番号 0 は、余りを調べる前に「0」を返します。 -->

---

<!-- _class: summary -->
# まとめ

棚の管理番号を 8 で繰り返し割り、余りを先頭につなぐと 8 進の表記になります。

<!-- ノート: 棚の管理番号を 8 で繰り返し割り、余りを先頭につなぐと 8 進の表記になります。 -->
