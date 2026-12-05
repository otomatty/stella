---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-number]
id: 6-1-4
title: 位置が決まった組を引数で受ける
takeaway: "タプル型を引数に書くと、各位置の値をそこに決めた型で取り出せます。"
introduces: []
requires: [分割代入引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-4 位置が決まった組を引数で受ける

<!-- ノート: 町の図書室で、取り置き中の資料に案内札を付けます。 -->

---

# 札には棚の名前と残り日数を載せる

取り置きの記録では、棚の名前が最初、残りの日数が次に入ります。

<!-- ノート: 取り置きの記録は位置ごとに意味が決まっています。今回は棚の名前と残りの日数を案内札に載せます。 -->

---

# 覚えること

タプル型を引数に書くと、各位置の値をそこに決めた型で取り出せます。

<!-- ノート: タプルは位置ごとに型を決めた配列です。[string, number] は一つ目が文字列で、二つ目が数値の組です。 -->

---

# 二つの位置に対応する変数を書く

```ts
function holdTag([shelf, days]: [string, number]): string {
  return `${shelf}${days}日`; // 棚の名前の後ろに残り日数を付ける
}
console.log(holdTag(["児童", 2])); // => 児童2日
console.log(holdTag(["資料", 5])); // => 資料5日
```

<!-- ノート: 児童は最初の位置から shelf に入り、2 は次の位置から days に入ります。 -->

---

# 値の型は位置で決まる

| 呼び出し | `shelf` の値と型 | `days` の値と型 | 戻り値 |
| --- | --- | --- | --- |
| `holdTag(["児童", 2])` | 児童（`string`） | 2（`number`） | 児童2日 |
| `holdTag(["資料", 5])` | 資料（`string`） | 5（`number`） | 資料5日 |

型で指定した二つの位置には、どちらも要素が必要です。

参考資料は[サバイバルTypeScriptの「分割代入引数」](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)、[サバイバルTypeScriptの「配列の分割代入」](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: このタプルでは両方の位置が必須です。順番の違う組や要素が足りない組を渡すと、型の確認で止まります。 -->

---

<!-- _class: summary -->
# まとめ

タプル型を引数に書くと、各位置の値をそこに決めた型で取り出せます。

<!-- ノート: タプル型を引数に書くと、各位置の値をそこに決めた型で取り出せます。 -->
