---
sourceRefs: [SRC-mdn-js-string-indexof-20261130, SRC-mdn-js-string-slice, SRC-mdn-js-string-split-20261203, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 8-1-1
title: 最初の区切りだけで分ける
takeaway: "最初の区切りの位置を indexOf で探し、その前後を slice で取り出します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-1 最初の区切りだけで分ける

<!-- ノート: 町の図書室で、閲覧席の番号とメモが入った記録を読みます。 -->

---

# メモの中にもコロンがある

閲覧席の記録 `4:窓:右` は、席番号が `4`、メモが `窓:右` です。
メモの中のコロンも保存します。

<!-- ノート: コロンが二つあります。席番号とメモの境目はどちらでしょうか。 -->

---

# 覚えること

最初の区切りの位置を indexOf で探し、その前後を slice で取り出します。

`indexOf(":")` は最初のコロンの添字を返します。見つからないときは `-1` です。

<!-- ノート: 切り出しを始める前に、コロンが見つかったかを判定します。 -->

---

# 境目のコロンを飛ばして切る

```ts
function readSeat(text: string): [string, string] | string {
  const divider = text.indexOf(":");
  if (divider === -1) {
    return "区切りなし";
  }
  // 席番号の終端はコロンの手前、メモの開始はその次。
  return [text.slice(0, divider), text.slice(divider + 1)];
}
const record = "4:窓:右";
console.log(readSeat(record)); // => ["4","窓:右"]
console.log(readSeat("4")); // => 区切りなし
```

<!-- ノート: 最初のコロンの添字は 1 です。前半は添字 1 の手前まで、後半は添字 2 から末尾までを取ります。 -->

---

# すべてのコロンを区切るとメモも分かれる

```ts
const record = "4:窓:右";
console.log(record.split(":")); // => ["4","窓","右"]
```

参考資料は[String.prototype.indexOf()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf)、[String.prototype.slice()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/slice)です。説明とコード例は教材用に作成しています。

<!-- ノート: split にコロンを指定すると、メモの中のコロンも区切りになります。境目の一つだけを使う場合は、その位置で切ります。 -->

---

<!-- _class: summary -->
# まとめ

最初の区切りの位置を indexOf で探し、その前後を slice で取り出します。

<!-- ノート: 最初の区切りの位置を indexOf で探し、その前後を slice で取り出します。 -->
