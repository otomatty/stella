---
sourceRefs: [SRC-mdn-js-regexp-quantifier-20261204, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-typescriptbook-builtin-api-regexp]
id: 8-2-4
title: 桁数を決めて照合する
takeaway: "数字の直後に {n} を付け、決めた桁数に一致するかを調べます。"
introduces: []
requires: ["アンカー", "量指定子"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-4 桁数を決めて照合する

<!-- ノート: 臨時に預かった資料にも、台帳に登録する番号があります。 -->

---

# 臨時の資料番号は長さが決まっている

臨時の資料番号は `T0042` のように、`T` のあとに数字が 4 桁続く表記です。
桁を省略すると、その番号では登録できません。

<!-- ノート: 登録前に、先頭の文字と数字の桁数をまとめて確かめます。 -->

---

# 覚えること

数字の直後に {n} を付け、決めた桁数に一致するかを調べます。

`\d{4}` の `{4}` は、直前の `\d` がちょうど 4 回出る指定です。`\d` は半角数字 1 桁に一致します。

<!-- ノート: 使うのは出現回数を決める量指定子です。今回は最小と最大の回数が同じです。 -->

---

# ちょうど 4 桁の資料番号を通す

```ts
function isTempId(text: string): boolean {
  // T のあとに半角数字が 4 桁続く入力だけに一致する。
  return /^T\d{4}$/.test(text);
}
console.log(isTempId("T0042")); // => true
console.log(isTempId("T042")); // => false
console.log(isTempId("T00421")); // => false
```

<!-- ノート: 0042は先頭がゼロでも 4 桁です。042は 3 桁、00421は 5 桁なので、どちらも外れます。 -->

---

# 固定回数と 1 回以上の違い

| 入力 | `/^T\d{4}$/` | `/^T\d+$/` |
| --- | --- | --- |
| `T0042` | `true` | `true` |
| `T042` | `false` | `true` |
| `T00421` | `false` | `true` |

参考資料は[Quantifier の *, +, ?, {n}, {n,}, {n,m}](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier)、[Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)です。説明とコード例は教材用に作成しています。

<!-- ノート: プラスだと 1 桁以上を受け付けます。入力全体を T と数字 4 桁に固定するには、両端のアンカーと固定回数を組み合わせます。 -->

---

<!-- _class: summary -->
# まとめ

数字の直後に {n} を付け、決めた桁数に一致するかを調べます。

<!-- ノート: 数字の直後に {n} を付け、決めた桁数に一致するかを調べます。 -->
