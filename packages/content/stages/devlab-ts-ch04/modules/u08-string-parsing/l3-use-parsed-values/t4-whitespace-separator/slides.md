---
sourceRefs: [SRC-mdn-js-string-split-20261203, SRC-mdn-js-trim-20261119, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-array-length-20261204, SRC-mdn-js-comparison-20261119, SRC-mdn-js-lexical-grammar-20261204, SRC-mdn-js-regexp-character-class-escape-20261204]
id: 8-3-4
title: 空白のまとまりを区切りにする
takeaway: "前後の空白を trim で除き、split(/\\s+/) で空白のまとまりを一つの区切りとして扱います。"
introduces: []
requires: ["量指定子"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-4 空白のまとまりを区切りにする

<!-- ノート: 町の図書室で、返却受付の窓口と資料番号が並んだ入力を読みます。 -->

---

# 窓口と資料番号の間に空白が入る

返却受付では、窓口の記号と資料番号を入力します。
`B  17` のように空白が続いたり、前後に空白が入ったりします。

<!-- ノート: 空白の数が違っても、窓口と資料番号の二つを読み取れる形にします。 -->

---

# 覚えること

前後の空白を trim で除き、split(/\s+/) で空白のまとまりを一つの区切りとして扱います。

`\s` はスペースやタブなどの空白文字 1 つに一致し、`+` は 1 回以上の出現を指定します。空白だけの入力は、`trim()` の結果が空文字列かを先に調べます。

<!-- ノート: 一つ以上の空白文字にまとめて一致させ、そのまとまりで分けます。 -->

---

# 空の入力と欄数も確かめる

```ts
function readDrop(text: string): string[] | string {
  const entry = text.trim();
  if (entry === "") {
    return "入力なし";
  }
  const fields = entry.split(/\s+/);
  // 窓口と資料番号の 2 欄を受け付ける。
  return fields.length === 2 ? fields : "欄数エラー";
}
const entry = " B \t17 ";
console.log(readDrop(entry)); // => ["B","17"]
console.log(readDrop("   ")); // => 入力なし
console.log(readDrop("B")); // => 欄数エラー
console.log(readDrop("B 17 2")); // => 欄数エラー
```

<!-- ノート: 空白だけなら入力なしです。空白のまとまりで分けたあとは、不足も余分な欄も数で見分けます。 -->

---

# 区切りが空白 1 文字の場合と比べる

```ts
const entry = "B  17";
console.log(entry.split(" ")); // => ["B","","17"]
console.log(entry.split(/\s+/)); // => ["B","17"]
```

行ごとの記録が必要な場合は改行で分け、各行を `trim()` して空の行を除きます。

参考資料は[String.prototype.split()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)、[String.prototype.trim()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim#return_value)です。説明とコード例は教材用に作成しています。

<!-- ノート: スペース一つずつで分けると、続く二つのスペースの間に空欄ができます。改行も空白文字に含まれるため、行の区切りを使う処理では先に行を分けます。 -->

---

<!-- _class: summary -->
# まとめ

前後の空白を trim で除き、split(/\s+/) で空白のまとまりを一つの区切りとして扱います。

<!-- ノート: 前後の空白を trim で除き、split(/\s+/) で空白のまとまりを一つの区切りとして扱います。 -->
