---
sourceRefs: [SRC-mdn-js-number-20261119, SRC-mdn-js-trim-20261119, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-string-split-20261203, SRC-typescriptbook-statements-for-of, SRC-mdn-js-string-tolowercase, SRC-typescriptbook-statements-switch, SRC-typescriptbook-statements-switch-fallthrough, SRC-mdn-js-comparison-20261119, SRC-mdn-js-number-isfinite-20261204, SRC-mdn-js-array-push, SRC-mdn-js-return-20261119]
id: 8-1-2
title: 数値候補を 1 つずつ確かめる
takeaway: "区切った欄ごとに空欄と有限性を確かめ、使える数値を集めます。"
introduces: []
requires: ["switch", "case", "default", "フォールスルー"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-2 数値候補を 1 つずつ確かめる

<!-- ノート: 棚の計測値を記録から読み取り、集計に使える値を確かめます。 -->

---

# 測っていない棚の欄が空いている

棚の奥行きをセンチメートル単位で入力します。
たとえば `25; 30` は 25 と 30 です。`25; ` には計測値が一つ足りません。

<!-- ノート: 欄ごとに、空白を除いた文字列と変換後の数値を見ます。 -->

---

# 覚えること

区切った欄ごとに空欄と有限性を確かめ、使える数値を集めます。

`trim()` は前後の空白を除きます。`Number.isFinite` で変換後の値が有限かを確かめます。

<!-- ノート: 空欄と、有限な数値に変換できるかは、別の条件で確かめます。 -->

---

# 計測値を 1 欄ずつ集める

```ts
function readDepths(text: string): number[] | string {
  const depths: number[] = [];
  for (const part of text.split(";")) {
    const field = part.trim();
    const depth = Number(field);
    // 空欄も有限でない値も、配列に加える前に断る。
    if (field === "" || !Number.isFinite(depth)) {
      return "計測値エラー";
    }
    depths.push(depth);
  }
  return depths;
}
console.log(readDepths("25; 30")); // => [25,30]
```

<!-- ノート: 各欄を順に調べます。空白だけの欄も、文字や無限大が入った欄も、配列に足す前に関数を終えます。 -->

---

# 欄に何を入れたかで結果が変わる

| 入力 | 調べる欄 | 結果 |
| --- | --- | --- |
| `25; ` | 空欄 | 計測値エラー |
| `25;不明` | `Number` の結果が `NaN` | 計測値エラー |
| `25;Infinity` | 有限でない | 計測値エラー |

「済み／未確認」のような語を読む場合も、英字を含む入力なら `text.toLowerCase()` で小文字にそろえてから、受け付ける表記を `case` で分けられます。同じ結果になる表記は同じ処理に進めます。

参考資料は[Number() constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number#return_value)、[String.prototype.trim()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim#return_value)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空文字列は Number で 0 になるため、空欄の確認も行います。数値の欄も決まった語の欄も、その欄で受け付ける値を先に決めます。 -->

---

<!-- _class: summary -->
# まとめ

区切った欄ごとに空欄と有限性を確かめ、使える数値を集めます。

<!-- ノート: 区切った欄ごとに空欄と有限性を確かめ、使える数値を集めます。 -->
