---
sourceRefs: [SRC-typescriptbook-statements-unknown, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-number-20261119, SRC-mdn-js-trim-20261119, SRC-mdn-js-number-isfinite-20261204, SRC-mdn-js-typeof, SRC-typescriptbook-statements-ternary-operator, SRC-typescriptbook-values-types-variables-number]
id: 6-2-2
title: 違う型の値から有限な数値を得る
takeaway: "延滞日数は、数値か空でない文字列から数値を用意し、有限な場合だけ採用します。"
introduces: []
requires: [unknown]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-2-2 違う型の値から有限な数値を得る

<!-- ノート: 二つの入力元から届く延滞日数を、同じ数値として使える形にします。 -->

---

# 同じ延滞日数でも形が違う

貸出端末からは日数が数値で、紙の記録を入力する画面からは文字列で届きます。空欄も届くことがあります。

<!-- ノート: 二つの入力元の日数を同じように集計できるよう、採用する条件を考えます。 -->

---

# 覚えること

延滞日数は、数値か空でない文字列から数値を用意し、有限な場合だけ採用します。

<!-- ノート: 数値はそのまま使い、文字列は trim で両端の空白を除いて空か確かめます。残った文字列は Number で変換し、どちらの経路でも Number.isFinite で有限かを確かめます。 -->

---

# 型で分けてから有限か確かめる

```ts
function readLateDays(value: unknown): number | null {
  let days: number;
  if (typeof value === "number") {
    days = value;
  } else if (typeof value === "string" && value.trim() !== "") {
    days = Number(value); // 空白だけの入力を除いてから変換
  } else {
    return null;
  }
  return Number.isFinite(days) ? days : null;
}
console.log(readLateDays(3)); // => 3
console.log(readLateDays(" 9 ")); // => 9
console.log(readLateDays(" ")); // => null
```

<!-- ノート: 数値の 3 はそのまま使います。空白付きの 9 は、空白を除いても文字があるので数値に変換します。空白だけのときは変換せずに null を返します。 -->

---

# 空の入力と有限でない結果を外す

| 入力 | 判定 | 戻り値 |
| --- | --- | --- |
| `0` | 有限な数値 | `0` |
| `""`、`" "` | 変換前に外す | `null` |
| `"休"` | 変換すると `NaN` | `null` |
| `Infinity` | 数値型だが有限でない | `null` |

参考資料は[サバイバルTypeScriptの「unknown型」](https://typescriptbook.jp/reference/statements/unknown)、[サバイバルTypeScriptの「制御フロー分析と型ガードによる型の絞り込み」](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[MDN の「Number()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number#return_value)、[MDN の「String.prototype.trim()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim#return_value)、[MDN の「Number」の数値変換](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion)、[MDN の「Number.isFinite()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空の文字列や空白だけの文字列を Number に渡すと 0 になります。空欄を 0 日と区別するため、先に除きます。Number.isFinite は NaN と正負の Infinity も除きます。 -->

---

<!-- _class: summary -->
# まとめ

延滞日数は、数値か空でない文字列から数値を用意し、有限な場合だけ採用します。

<!-- ノート: 延滞日数は、数値か空でない文字列から数値を用意し、有限な場合だけ採用します。 -->
