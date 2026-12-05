---
sourceRefs: [SRC-mdn-js-array-pop-20261205, SRC-mdn-js-closures-20261205, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-api-console-log-20261205]
id: 8-3-1
title: 末尾の要素を取り出して消す
takeaway: "配列の pop を呼ぶと、末尾の要素を取り出して消し、空なら undefined を返します。"
introduces: [pop]
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-1 末尾の要素を取り出して消す

<!-- ノート: 町の図書室で、返却箱のいちばん上にある資料を取り出します。 -->

---

# 最後に置いた資料から取り出す

返却箱には地図、詩集の順に置きました。
取り出すたびに、箱に残っている資料の記録も変わります。

<!-- ノート: 最初に取り出すのは、あとから置いた詩集です。すべて取り出したあとは、箱は空です。 -->

---

# 覚えること

配列の pop を呼ぶと、末尾の要素を取り出して消し、空なら undefined を返します。

`pop()` は元の配列を更新し、取り出した要素を返します。

<!-- ノート: この例では、文字列か undefined が戻るので、戻り値の型に両方を書きます。 -->

---

# 返却箱の最後の資料を取り出す

```ts
function openReturnBox(): () => string | undefined {
  const returnedTitles = ["地図", "詩集"];
  return () => returnedTitles.pop(); // 元の配列からも消す
}
const takeBook = openReturnBox();
console.log(takeBook()); // => 詩集
console.log(takeBook()); // => 地図
console.log(takeBook()); // => undefined
```

<!-- ノート: 最初の pop で詩集が消え、次の pop で地図が消えます。配列は外側で作ってあるため、次の呼び出しは減った状態から始まります。 -->

---

# 空の箱からは undefined が返る

| 呼び出し | 戻り値 | 箱に残る資料 |
| --- | --- | --- |
| 1 回目の `takeBook()` | 詩集 | 地図 |
| 2 回目の `takeBook()` | 地図 | なし |
| 3 回目の `takeBook()` | `undefined` | なし |

参考資料は[MDN「Array.prototype.pop()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop)、[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空のときも呼び出しは正常に終わります。呼び出し元で資料名を使うときは、先に undefined かを確かめます。 -->

---

<!-- _class: summary -->
# まとめ

配列の pop を呼ぶと、末尾の要素を取り出して消し、空なら undefined を返します。

<!-- ノート: 配列の pop を呼ぶと、末尾の要素を取り出して消し、空なら undefined を返します。 -->
