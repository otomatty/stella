---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-mdn-js-return-20261119]
id: 3-1-1
title: 省略できる引数を書く
takeaway: "引数名の後ろに `?` を付けると、呼び出すときにその引数を省略できます。"
introduces: [オプション引数]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-1 省略できる引数を書く

<!-- ノート: 町の図書室で、本の番号と受取窓口を貸出ラベルに記録します。 -->

---

# 受取窓口がまだ決まっていない

本の番号は貸し出す本を特定するために使います。
受取窓口がまだ決まっていないときも、分かっている情報でラベルを作ります。

<!-- ノート: 本の番号はいつも必要です。受取窓口は、決まっていれば一緒に渡します。 -->

---

# 覚えること

引数名の後ろに `?` を付けると、呼び出すときにその引数を省略できます。

このように、呼び出すときに省略できる引数を**オプション引数**と呼びます。

<!-- ノート: `deskCode?: string` の `?` は、引数名とコロンの間に書きます。 -->

---

# 窓口の値を受け取る

```ts
type LoanLabel = { bookCode: string; deskCode: string | undefined };
function loanLabel(bookCode: string, deskCode?: string): LoanLabel {
  return { bookCode, deskCode }; // 受け取った値をラベルのデータにする
}
console.log(loanLabel("B42")); // => { bookCode: "B42", deskCode: undefined }
console.log(loanLabel("B42", "北")); // => { bookCode: "B42", deskCode: "北" }
```

<!-- ノート: どちらの呼び出しでも本の番号は B42 です。窓口を渡すと北が入り、省略すると undefined が入ります。 -->

---

# 省略した位置には undefined が入る

| 呼び出し | 関数内の `bookCode` | 関数内の `deskCode` |
| --- | --- | --- |
| `loanLabel("B42")` | B42 | `undefined` |
| `loanLabel("B42", "北")` | B42 | 北 |

関数の中で `deskCode` の型は `string | undefined` です。

参考資料は[サバイバルTypeScriptの「オプション引数」](https://typescriptbook.jp/reference/functions/optional-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型の `|` は、どちらかの型の値が入るという意味です。宣言の `?` が、呼び出し側で値を省ける印です。 -->

---

<!-- _class: summary -->
# まとめ

引数名の後ろに `?` を付けると、呼び出すときにその引数を省略できます。

<!-- ノート: 引数名の後ろに `?` を付けると、呼び出すときにその引数を省略できます。 -->
