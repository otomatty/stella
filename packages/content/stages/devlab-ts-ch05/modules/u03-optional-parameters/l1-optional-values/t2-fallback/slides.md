---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-mdn-js-nullish-coalescing-20261203, SRC-mdn-js-return-20261119]
id: 3-1-2
title: 省略した引数に値を補う
takeaway: "延長日数を `??` で補うと、省略時は 7 日になり、指定した 0 日はそのまま残ります。"
introduces: []
requires: [オプション引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-2 省略した引数に値を補う

<!-- ノート: 町の図書室で、貸出期間を何日延長するか決めます。 -->

---

# 日数を指定しないときは 7 日延長する

延長日数を省略すると、図書室で決めた 7 日を使います。
0 日を指定するのは、延長しないという意思表示です。

<!-- ノート: 日数の指定がない場合と、0 日と指定された場合を区別します。 -->

---

# 覚えること

延長日数を `??` で補うと、省略時は 7 日になり、指定した 0 日はそのまま残ります。

<!-- ノート: `??` の左が `undefined` または `null` のときだけ、右の値を使います。この関数で引数を省略すると `undefined` になります。 -->

---

# 日数が省略されたときだけ 7 を使う

```ts
function extension(extraDays?: number): number {
  return extraDays ?? 7; // 日数がなければ 7 を使う
}
console.log(extension()); // => 7
console.log(extension(3)); // => 3
console.log(extension(0)); // => 0
```

<!-- ノート: `extension()` では左が `undefined` なので 7 が返ります。0 や 3 を渡すと、その数値が返ります。 -->

---

# 0 日も指定した日数として扱う

| 呼び出し | `extraDays` | 戻り値 |
| --- | --- | --- |
| `extension()` | `undefined` | 7 |
| `extension(3)` | 3 | 3 |
| `extension(0)` | 0 | 0 |

参考資料は[MDNの「Nullish coalescing operator (??)」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)です。説明とコード例は教材用に作成しています。

<!-- ノート: 0 は数値なので、`??` では左側の値を使います。 -->

---

<!-- _class: summary -->
# まとめ

延長日数を `??` で補うと、省略時は 7 日になり、指定した 0 日はそのまま残ります。

<!-- ノート: 延長日数を `??` で補うと、省略時は 7 日になり、指定した 0 日はそのまま残ります。 -->
