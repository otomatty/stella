---
sourceRefs: [SRC-mdn-js-regexp-quantifier-20261204, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-typescriptbook-builtin-api-regexp]
id: 5-1-2
title: 文字の出現回数を決める
takeaway: "返却番号に付けてもよいハイフンは -?、1 桁以上続く数字は \d+ で表します。"
introduces: [量指定子]
requires: [アンカー]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-2 文字の出現回数を決める

<!-- ノート: 町の図書室で、返却番号の形が合っているかを確かめます。 -->

---

# 返却番号にはハイフンが付くことがある

返却番号は R から始まり、あとに数字が続きます。
「R7」と「R-28」はどちらも受け付けます。

<!-- ノート: 入力によってハイフンの有無と数字の桁数が変わります。 -->

---

# 覚えること

返却番号に付けてもよいハイフンは -?、1 桁以上続く数字は \d+ で表します。

量指定子は、直前の部分が何回現れてよいかを示す記号です。
`?` は 0 回か 1 回、`+` は 1 回以上を表します。

<!-- ノート: この例では疑問符が直前のハイフンに、プラスが直前の数字 1 桁の指定にかかります。 -->

---

# ハイフンと数字の回数を指定する

```ts
function fitsReturnId(text: string): boolean {
  return /^R-?\d+$/.test(text); // R から末尾まで照合する
}
console.log(fitsReturnId("R7")); // => true
console.log(fitsReturnId("R-28")); // => true
console.log(fitsReturnId("R-")); // => false
console.log(fitsReturnId("R--8")); // => false
```

<!-- ノート: R7 はハイフンが 0 個で数字が 1 桁です。R-28 はハイフンが 1 個で数字が 2 桁です。どちらも指定した回数に収まります。 -->

---

# 回数の条件を外れる入力を確かめる

| 呼び出し | 回数の条件 | 戻り値 |
| --- | --- | --- |
| `fitsReturnId("R-")` | 数字が 0 桁 | false |
| `fitsReturnId("R--8")` | ハイフンが 2 個 | false |

参考資料は[Quantifier: *, +, ?, {n}, {n,}, {n,m}](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier)、[Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)、[Input boundary assertion: ^, $](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)、[サバイバルTypeScript: 発展問題 正規表現（RegExp） (regexp)](https://typescriptbook.jp/reference/builtin-api/regexp)です。説明とコード例は教材用に作成しています。

<!-- ノート: R- は数字が最低 1 桁という条件を満たしません。R--8 では最初のハイフンの次に数字が必要ですが、もう一つハイフンがあります。 -->

---

<!-- _class: summary -->
# まとめ

返却番号に付けてもよいハイフンは -?、1 桁以上続く数字は \d+ で表します。

<!-- ノート: 返却番号に付けてもよいハイフンは -?、1 桁以上続く数字は \d+ で表します。 -->
