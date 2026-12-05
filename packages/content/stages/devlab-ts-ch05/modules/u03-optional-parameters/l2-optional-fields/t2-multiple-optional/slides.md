---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-typescriptlang-handbook-functions-20261205, SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-mdn-js-nullish-coalescing-20261203, SRC-typescriptbook-statements-ternary-operator, SRC-typescriptbook-values-types-variables-string]
id: 3-2-2
title: 省略できる引数を並べる
takeaway: "途中のオプション引数だけを省くときは、その位置に `undefined` を渡します。"
introduces: []
requires: [オプション引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-2 省略できる引数を並べる

<!-- ノート: 町の図書室で、閲覧室の座席を案内します。 -->

---

# 列が決まっていなくても席番号は案内できる

座席の案内には閲覧室のコードを使います。
列と席番号は分かっているものを表示します。

<!-- ノート: 西の閲覧室で 12 番の席を案内します。列の情報がないので、列だけが空きます。 -->

---

# 覚えること

途中のオプション引数だけを省くときは、その位置に `undefined` を渡します。

`roomCode`、`row`、`seatNo` は左から順に受け取ります。

<!-- ノート: 2 番目が列、3 番目が席番号です。席番号を 3 番目に渡すために、列の位置を `undefined` で表します。 -->

---

# 列の位置を残して席番号を渡す

```ts
function seat(roomCode: string, row?: string, seatNo?: number): string {
  const rowLabel = row ?? "";
  const seatLabel = seatNo === undefined ? "" : `${seatNo}番`;
  return `${roomCode}${rowLabel}${seatLabel}`; // 部屋、列、席の順に並べる
}
console.log(seat("西")); // => 西
console.log(seat("西", "甲")); // => 西甲
console.log(seat("西", undefined, 12)); // => 西12番
console.log(seat("西", "甲", 12)); // => 西甲12番
```

<!-- ノート: undefined を 2 番目に置くと、列の表示は空になり、12 は 3 番目の席番号に入ります。 -->

---

# 左から受け取る値を確かめる

| 呼び出し | `row` | `seatNo` | 戻り値 |
| --- | --- | --- | --- |
| `seat("西")` | `undefined` | `undefined` | 西 |
| `seat("西", "甲")` | 甲 | `undefined` | 西甲 |
| `seat("西", undefined, 12)` | `undefined` | 12 | 西12番 |
| `seat("西", "甲", 12)` | 甲 | 12 | 西甲12番 |

参考資料は[TypeScript Handbookの「Optional Parameters」](https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 末尾の欄を省くときは、そこから先を書かずに呼び出せます。 -->

---

<!-- _class: summary -->
# まとめ

途中のオプション引数だけを省くときは、その位置に `undefined` を渡します。

<!-- ノート: 途中のオプション引数だけを省くときは、その位置に `undefined` を渡します。 -->
