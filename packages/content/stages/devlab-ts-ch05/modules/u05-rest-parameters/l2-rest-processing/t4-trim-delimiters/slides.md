---
sourceRefs: [SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-disjunction-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-string-replace-20261205]
id: 5-2-4
title: 両端の区切りだけを消す
takeaway: "先頭か末尾に続くハイフンを空文字列に置き換えると、棚札の内側のハイフンを残せます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-4 両端の区切りだけを消す

<!-- ノート: 台帳に移す棚札の文字列から、飾りのハイフンだけを取り除きます。 -->

---

# 端のハイフンは飾りとして付いている

棚札には「--児童-閲覧--」と入力されています。「児童」と「閲覧」の間のハイフンは、台帳にも残します。

<!-- ノート: 消したいのは端に付いた飾りです。文字の種類に加えて、文字列のどこにあるかを調べます。 -->

---

# 覚えること

先頭か末尾に続くハイフンを空文字列に置き換えると、棚札の内側のハイフンを残せます。

`^-+` は先頭のハイフンの連続、`-+$` は末尾の連続を表します。

<!-- ノート: プラスは直前のハイフンが一つ以上あることを表します。先頭を示すキャレットと末尾を示すドル記号で、対象の位置をしぼります。 -->

---

# 両端に当てはまる部分を空文字列に変える

```ts
function trimMark(mark: string): string {
  const ends = /^-+|-+$/g;
  return mark.replace(ends, ""); // 両端の飾りを消す
}
console.log(trimMark("--児童-閲覧--")); // => 児童-閲覧
console.log(trimMark("児童-閲覧")); // => 児童-閲覧
console.log(trimMark("---")); // => ""
```

<!-- ノート: 縦棒の左は先頭、右は末尾を調べます。g を付けて一致した部分をすべて置き換えると、先頭と末尾の両方を消せます。 -->

---

# 置き換えたあとで棚札が残るか見る

| 呼び出し | 戻り値 |
| --- | --- |
| `trimMark("--児童-閲覧--")` | 児童-閲覧 |
| `trimMark("児童-閲覧")` | 児童-閲覧 |
| `trimMark("---")` | 空文字列 |

棚札を一覧に入れる前に、整えたあとの値が空かを確かめます。

参考資料は[MDN の「入力境界のアサーション」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)、[「選言」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Disjunction)、[「量指定子」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier)です。説明とコード例は教材用に作成しています。

<!-- ノート: すべて飾りだった棚札は、置き換えると空になります。空の項目を飛ばす処理では、置き換えたあとの値を使います。 -->

---

<!-- _class: summary -->
# まとめ

先頭か末尾に続くハイフンを空文字列に置き換えると、棚札の内側のハイフンを残せます。

<!-- ノート: 先頭か末尾に続くハイフンを空文字列に置き換えると、棚札の内側のハイフンを残せます。 -->
