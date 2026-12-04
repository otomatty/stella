---
sourceRefs: [SRC-mdn-js-number-parseint-20261204, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-string-slice, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-number-to-string-20261204, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 8-2-5
title: 16 進表記を数値として読む
takeaway: "16 進表記の桁を確かめてから、基数 16 を指定して整数に変換します。"
introduces: ["16 進数"]
requires: ["アンカー", "量指定子", "基数"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-5 16 進表記を数値として読む

<!-- ノート: 棚のバーコードには、数字とアルファベットを使った区画番号が含まれます。 -->

---

# バーコードの一部を区画番号として使う

町の図書室の棚バーコード `S2A` では、`S` の次の 2 桁が区画番号です。
検索画面には区画番号を数値で渡します。

<!-- ノート: 末尾の A を含む 2 桁を、どの基数で読めばよいか見ていきます。 -->

---

# 覚えること

16 進表記の桁を確かめてから、基数 16 を指定して整数に変換します。

16 進数では、一桁に `0`〜`9` と `A`〜`F` を使います。`A` は 10、`F` は 15 です。

<!-- ノート: 2A は十六が二つと十が一つなので、十進で四十二です。基数を 16 と指定すれば、その整数を取り出せます。 -->

---

# バーコードを照合してから変換する

```ts
function readZone(text: string): number | string {
  if (!/^S[0-9a-fA-F]{2}$/.test(text)) {
    return "桁を確認";
  }
  const code = text.slice(1);
  // S を除いた 2 桁を基数 16 で読む。
  return Number.parseInt(code, 16);
}
console.log(readZone("S2A")); // => 42
console.log(readZone("S2G")); // => 桁を確認
```

<!-- ノート: 先頭の S と、16 進数に使う文字が 2 桁続く形を確かめます。S を外してから基数 16 で変換します。 -->

---

# 変換だけでは途中まで読める

```ts
const code = "2G";
console.log(Number.parseInt(code, 16)); // => 2
```

参考資料は[Number.parseInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt)、[Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)です。説明とコード例は教材用に作成しています。

<!-- ノート: G は基数 16 の数字に含まれないので、その手前の 2 だけが変換されます。桁数と各桁を確かめてから変換すると、S2G を区画番号として受け付けずに済みます。 -->

---

<!-- _class: summary -->
# まとめ

16 進表記の桁を確かめてから、基数 16 を指定して整数に変換します。

<!-- ノート: 16 進表記の桁を確かめてから、基数 16 を指定して整数に変換します。 -->
