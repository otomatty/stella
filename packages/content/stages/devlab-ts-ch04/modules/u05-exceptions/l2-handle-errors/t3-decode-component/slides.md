---
sourceRefs: [SRC-mdn-js-decodeuricomponent-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261119, SRC-mdn-glossary-percent-encoding-20261204, SRC-mdn-js-urierror-20261204]
id: 5-2-3
title: URL の一部を元の文字に戻す
takeaway: "URL に埋めた書名の一部は decodeURIComponent で元に戻し、読めないときは予備の表示にします。"
introduces: [decodeURIComponent]
requires: [URL, try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-3 URL の一部を元の文字に戻す

<!-- ノート: 町の図書室で、URL に埋めた書名の一部分を画面に表示します。 -->

---

# 書名の一部が % から始まる並びで届く

図書室の検索リンクには書名の一部が埋め込まれています。
画面では、アドレス用に変えた文字を読める形に戻します。

<!-- ノート: 書名に使う部分は取り出してあります。その中の記号の並びが途中で切れていることもあります。 -->

---

# 覚えること

URL に埋めた書名の一部は decodeURIComponent で元に戻し、読めないときは予備の表示にします。

URL の一部では、文字を `%20` のような並びに置き換えられます。
`decodeURIComponent` は、このような符号化を元の文字に戻す関数です。

<!-- ノート: この例の %20 は半角の空白 1 文字に戻ります。% のあとに必要な 2 桁がなければ、例外が出ます。 -->

---

# 書名に含まれる空白を元に戻す

```ts
function titleLabel(part: string): string {
  try {
    return decodeURIComponent(part); // 書名の一部分を戻す
  } catch {
    return "書名不明";
  }
}
const titlePart = "Star%20Map";
const cutPart = "Star%2";
console.log(titleLabel(titlePart)); // => Star Map
console.log(titleLabel(cutPart)); // => 書名不明
```

<!-- ノート: Star と Map の間の %20 が空白に戻ります。Star%2 の末尾では % のあとに 1 桁しかなく、catch に進みます。 -->

---

# 符号化された部分を一つ渡す

| 呼び出し | 取り出しておいた部分 | 戻り値 |
| --- | --- | --- |
| `titleLabel(titlePart)` | `"Star%20Map"` | Star Map |
| `titleLabel(cutPart)` | `"Star%2"` | 書名不明 |

参考資料は[decodeURIComponent()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: decodeURIComponent に渡すのは、この例では書名の一部分です。元に戻せない入力には、窓口の画面で使う書名不明の表示を返します。 -->

---

<!-- _class: summary -->
# まとめ

URL に埋めた書名の一部は decodeURIComponent で元に戻し、読めないときは予備の表示にします。

<!-- ノート: URL に埋めた書名の一部は decodeURIComponent で元に戻し、読めないときは予備の表示にします。 -->
