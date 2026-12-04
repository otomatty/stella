---
sourceRefs: [SRC-mdn-js-array-isarray-20261204, SRC-typescriptbook-statements-unknown, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-array-length-20261204, SRC-mdn-js-typeof, SRC-mdn-js-return-20261119]
id: 6-1-1
title: 配列かを確かめる
takeaway: "受取記録を Array.isArray で確かめると、配列だと分かった側で件数を読めます。"
introduces: [Array.isArray]
requires: [unknown]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-1 配列かを確かめる

<!-- ノート: 町の図書室で、届いた受取記録の件数を読み取ります。 -->

---

# 受取記録の形が決まっていない

受取端末から記録が届きます。受付番号の一覧が届いたときだけ、件数を表示します。

<!-- ノート: 端末からは一覧のほかに、連絡用の文字列も届きます。どちらの入力にも使える処理を書きます。 -->

---

# 覚えること

受取記録を Array.isArray で確かめると、配列だと分かった側で件数を読めます。

<!-- ノート: Array.isArray は、渡した値が配列なら true、配列以外なら false を返します。true の側では length で件数を読めます。 -->

---

# 配列のときだけ件数を読む

```ts
function pickupCount(value: unknown): number {
  if (Array.isArray(value)) {
    return value.length; // 配列の件数を読む
  }
  return 0;
}
const slips = ["P4", "P8"];
console.log(pickupCount(slips)); // => 2
console.log(pickupCount("P4")); // => 0
```

<!-- ノート: 配列の slips では length を読み、件数の 2 を返します。文字列の P4 は false の側へ進むので、文字数は読まずに 0 を返します。 -->

---

# 同じ length でも数えるものが違う

| 受取端末から届いた値 | Array.isArray の結果 | pickupCount の結果 |
| --- | --- | --- |
| `["P4", "P8"]` | `true` | `2` |
| `"P4"` | `false` | `0` |
| `[]` | `true` | `0` |

参考資料は[MDN の「Array.isArray()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)、[サバイバルTypeScriptの「unknown型」](https://typescriptbook.jp/reference/statements/unknown)、[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[MDN の「Array: length」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空の配列も判定は true です。空の配列の 0 は件数を読んだ結果で、文字列の 0 は配列以外に用意した結果です。 -->

---

<!-- _class: summary -->
# まとめ

受取記録を Array.isArray で確かめると、配列だと分かった側で件数を読めます。

<!-- ノート: 受取記録を Array.isArray で確かめると、配列だと分かった側で件数を読めます。 -->
