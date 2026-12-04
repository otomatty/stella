---
sourceRefs: [SRC-mdn-js-regexp-disjunction-20261204, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204]
id: 8-2-1
title: 正規表現で候補を選べるようにする
takeaway: "正規表現の括弧の中で候補を | で並べ、どれかに合う表記を受け付けます。"
introduces: ["選言"]
requires: ["アンカー"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-1 正規表現で候補を選べるようにする

<!-- ノート: 町の図書室の閲覧券には紙と電子の二種類があります。 -->

---

# 二種類の券に共通する文字がある

窓口の端末では `紙券` と `電子券` を受け付けます。
どちらの券も、入力は「券」で終わることになっています。

<!-- ノート: 二種類の券に共通する部分と、券によって変わる部分を探します。 -->

---

# 覚えること

正規表現の括弧の中で候補を | で並べ、どれかに合う表記を受け付けます。

`紙|電子` のように `|` で候補を並べる書き方を選言と呼びます。括弧で候補をまとめると、あとに続く「券」を共有できます。

<!-- ノート: この例で変わるのは紙と電子の部分です。そのどちらかの後ろに券が続く形を指定します。 -->

---

# 「紙券」「電子券」に照合する

```ts
function isReadingPass(text: string): boolean {
  // 券の種類を括弧の中で選び、^ と $ で入力全体を見る。
  return /^(紙|電子)券$/.test(text);
}
console.log(isReadingPass("紙券")); // => true
console.log(isReadingPass("電子券")); // => true
console.log(isReadingPass("電子")); // => false
```

<!-- ノート: 紙券と電子券はどちらも一致します。電子だけでは、後ろに続く券がありません。 -->

---

# 括弧を外すと候補の範囲が変わる

```ts
const loose = /^紙|電子券$/;
const text = "紙";
console.log(loose.test(text)); // => true
```

参考資料は[Disjunction の |](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Disjunction)、[サバイバルTypeScript の 発展問題 正規表現（RegExp） (regexp)](https://typescriptbook.jp/reference/builtin-api/regexp)です。説明とコード例は教材用に作成しています。

<!-- ノート: 括弧がない式では、先頭に紙があるという候補と、末尾に電子券があるという候補になります。券の表記全体を確かめるには、候補だけを括弧に入れて両端を共有します。 -->

---

<!-- _class: summary -->
# まとめ

正規表現の括弧の中で候補を | で並べ、どれかに合う表記を受け付けます。

<!-- ノート: 正規表現の括弧の中で候補を | で並べ、どれかに合う表記を受け付けます。 -->
