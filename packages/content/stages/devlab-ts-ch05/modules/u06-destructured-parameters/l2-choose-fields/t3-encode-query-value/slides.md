---
sourceRefs: [SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-mdn-js-encodeuricomponent-20261205, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-string, SRC-mdn-glossary-percent-encoding-20261205]
id: 6-2-3
title: URL に入れる値を符号化する
takeaway: "クエリに検索語を入れるときは、値を encodeURIComponent で符号化します。"
introduces: [encodeURIComponent]
requires: [分割代入引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-3 URL に入れる値を符号化する

<!-- ノート: 町の図書室の蔵書検索で、入力した検索語を URL に入れます。 -->

---

# 検索語に区切り記号が入る

URL のクエリは検索条件などを渡す部分です。クエリでは `&` が項目を区切るため、「本&雑誌」の `&` も区切りに見えてしまいます。

<!-- ノート: 蔵書検索では、利用者が入力した文字を URL に入れます。値に区切りと同じ記号があると、入力をそのまま読めなくなります。 -->

---

# 覚えること

クエリに検索語を入れるときは、値を encodeURIComponent で符号化します。

<!-- ノート: encodeURIComponent は、値の中の区切り記号などを % で始まる表記に変える関数です。例えば & は %26 になります。 -->

---

# 検索語を符号化してからつなぐ

```ts
function bookKey({ term = "A" }: { term?: string }): string {
  return `s=${encodeURIComponent(term)}`; // 検索語だけを符号化する
}
console.log(bookKey({})); // => s=A
console.log(bookKey({ term: "&" })); // => s=%26
```

<!-- ノート: 書架の分類 A を既定の検索語にします。先に term を取り出して値を決め、その値を符号化してから s= のあとにつなぎます。 -->

---

# 記号は値の一部として渡る

| 呼び出し | 符号化する値 | 戻り値 |
| --- | --- | --- |
| `bookKey({})` | A | `s=A` |
| `bookKey({ term: "&" })` | & | `s=%26` |

名前と値を結ぶ `=` や、項目を区切る `&` はクエリを組み立てるときに付けます。

参考資料は[サバイバルTypeScriptの「キーワード引数とOptions Objectパターン」](https://typescriptbook.jp/reference/functions/keyword-arguments-and-options-object-pattern)、[MDNの「encodeURIComponent()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent)です。説明とコード例は教材用に作成しています。

<!-- ノート: 検索条件が複数あっても、項目をつなぐ記号は組み立てる側に残します。検索語の中のアンパサンドだけが、値として %26 になります。 -->

---

<!-- _class: summary -->
# まとめ

クエリに検索語を入れるときは、値を encodeURIComponent で符号化します。

<!-- ノート: クエリに検索語を入れるときは、値を encodeURIComponent で符号化します。 -->
