---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-array-entries-20261204, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-typescriptbook-values-types-variables-string, SRC-mdn-js-comparison-20261119, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-return-20261119]
id: 3-1-4
title: 配列から位置と値を一緒に受け取る
takeaway: "返却順と書名を一緒に使うときは、配列の entries() を for-of で読みます。"
introduces: [entries]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-4 配列から位置と値を一緒に受け取る

<!-- ノート: 町の図書室で、返却の順番と書名を 1 行の案内にまとめます。 -->

---

# 返却順を本の名前に添える

返却された本は受付順に並んでいます。
表示するときは、書名の前に 1 から数えた受付順を添えます。

<!-- ノート: 書名を受け取るたびに、その本が配列の何番目かも必要になります。 -->

---

# 覚えること

返却順と書名を一緒に使うときは、配列の entries() を for-of で読みます。

<!-- ノート: 配列の entries は、添字と値をこの順に入れた組を反復するためのメソッドです。 -->

---

# 受け取った組を二つの変数に分ける

```ts
function returnLabels(returns: readonly string[]): string {
  let labels = "";
  for (const [position, bookTitle] of returns.entries()) {
    // 添字に 1 を足して受付順を表示する
    const label = `${position + 1}${bookTitle}`;
    labels += position === 0 ? label : ` ${label}`;
  }
  return labels;
}
const returns = ["月", "森"];
console.log(returnLabels(returns)); // => "1月 2森"
```

<!-- ノート: 角かっこで二つの名前を並べる分割代入を使います。組の 1 番目を position、2 番目を bookTitle で受け取ります。空白は 2 冊目から足します。 -->

---

# 最初の組では添字が 0 になる

1 冊目の組は `[0, "月"]`、2 冊目の組は `[1, "森"]` です。
以前使った `Object.entries()` の組では、最初にプロパティ名を受け取ります。

参考資料は[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)、[サバイバルTypeScript: タプル (destructuring-assignment-from-array)](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)、[Array.prototype.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/entries)です。説明とコード例は教材用に作成しています。

<!-- ノート: 配列では、表示用の順番にするときだけ 1 を足します。position に入る添字は 0 から始まります。 -->

---

<!-- _class: summary -->
# まとめ

返却順と書名を一緒に使うときは、配列の entries() を for-of で読みます。

<!-- ノート: 添字と値の両方が必要なら、entries の組を for-of の左側で分けて受け取ります。 -->
