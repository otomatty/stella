---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-return-20261119]
id: 6-1-3
title: 配列の先頭を引数で取り出す
takeaway: "配列の先頭を仮引数の角かっこで取り出し、空の配列では undefined を返します。"
introduces: []
requires: [分割代入引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-3 配列の先頭を引数で取り出す

<!-- ノート: 町の図書室で、待ち列の先頭にある席番号を調べます。 -->

---

# 待ち列に席番号がないこともある

待ち列の数字は並んだ順に記録されています。列が空なら、次に案内する席番号はありません。

<!-- ノート: 待ち列の先頭は次に案内する席です。閉館直前など、待ち列が空になることもあります。 -->

---

# 覚えること

配列の先頭を仮引数の角かっこで取り出し、空の配列では undefined を返します。

<!-- ノート: 仮引数の [seatNo] で先頭を取り出します。この課題では noUncheckedIndexedAccess が有効なので、seatNo の型は number | undefined です。 -->

---

# 先頭の席番号をそのまま返す

```ts
function firstSeat([seatNo]: readonly number[]): number | undefined {
  return seatNo; // 先頭がなければ undefined
}
console.log(firstSeat([4, 8])); // => 4
console.log(firstSeat([])); // => undefined
```

<!-- ノート: 角かっこの左端が配列の先頭に対応します。4 と 8 の列なら 4 が入り、空なら undefined が入ります。 -->

---

# 先頭があるかを確かめる

| 呼び出し | 先頭の要素 | 戻り値 |
| --- | --- | --- |
| `firstSeat([4, 8])` | 4 | 4 |
| `firstSeat([])` | なし | `undefined` |

`readonly number[]` は読み取り用の配列型で、空の配列も受け取れます。

参考資料は[サバイバルTypeScriptの「分割代入引数」](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)、[サバイバルTypeScriptの「配列の分割代入」](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 配列の型に要素数の保証がないため、空の場合も戻り値の型に含めます。 -->

---

<!-- _class: summary -->
# まとめ

配列の先頭を仮引数の角かっこで取り出し、空の配列では undefined を返します。

<!-- ノート: 配列の先頭を仮引数の角かっこで取り出し、空の配列では undefined を返します。 -->
