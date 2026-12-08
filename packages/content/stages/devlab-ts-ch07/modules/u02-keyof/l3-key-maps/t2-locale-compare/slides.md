---
sourceRefs: [SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-string-localecompare-20261207, SRC-typescriptbook-values-types-variables-union]
id: 2-3-2
title: 文字列を辞書順に比べる
takeaway: "文字列の大小は localeCompare で比べると、書名を Atlas、Birds の順に並べ替えられます。"
introduces: [localeCompare]
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 2-3-2 文字列を辞書順に比べる

<!-- ノート: 町の図書室の本を、ページ数だけでなく、書名の順にも並べます。 -->

---

# 書名の順にも並べたい

図書室の本の札には、書名とページ数があります。
ページ数は数値なので、引き算で比べて並べています。
書名のような文字列も、同じ並べ替えに載せたいと思います。

<!-- ノート: 引き算で比べられるのは数値です。文字列の大小は別の方法で比べます。 -->

---

# 覚えること

文字列の大小は、localeCompare で比べます。
a.localeCompare(b) が負の数なら、a が先に並びます。

<!-- ノート: sort の比較関数に使うと、書名を順に並べ替えられます。 -->

---

# 書名を並べ替える

```ts
const titles = ["Clouds", "Birds", "Atlas"];
const order = "Atlas".localeCompare("Birds");
titles.sort((a, b) => a.localeCompare(b));
console.log(order); // 負の数
console.log(titles); // ["Atlas", "Birds", "Clouds"]
```

<!-- ノート: Atlas を Birds と比べると負の数が返るので、Atlas が先に並びます。 -->

---

# typeof で二つの道に分ける

```ts
type Value = string | number;
function compare(a: Value, b: Value): number {
  if (typeof a === "number" && typeof b === "number") {
    return a - b; // 数値の道
  }
  if (typeof a === "string" && typeof b === "string") {
    return a.localeCompare(b); // 文字列の道
  }
  return 0;
}
```

<!-- ノート: 数値は引き算、文字列は localeCompare です。typeof で数値か文字列かを確かめて分けます。 -->

---

<!-- _class: summary -->
# まとめ

文字列の大小は localeCompare で比べます。数値は引き算のままで、typeof で道を分けます。

<!-- ノート: 数値の項目は引き算、文字列の項目は localeCompare です。 -->
