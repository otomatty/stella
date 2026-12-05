---
sourceRefs: [SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-typescriptbook-values-types-variables-object-destructuring-assignment-from-objects, SRC-typescriptbook-values-types-variables-string]
id: 6-1-2
title: 省略できる項目に既定値を使う
takeaway: "型のプロパティに ? を付け、取り出す変数に = で既定値を指定します。"
introduces: []
requires: [分割代入引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-2 省略できる項目に既定値を使う

<!-- ノート: 町の図書室の閲覧席に、予約の日数を書いた札を出します。 -->

---

# 予約の日数が書かれていないことがある

予約には席番号が必要です。日数の記入は任意で、空欄なら 7 日とします。

<!-- ノート: 2 番席を申し込む人が、予約の日数を書かなかったとします。図書室では通常の 7 日を使います。 -->

---

# 覚えること

型のプロパティに ? を付け、取り出す変数に = で既定値を指定します。

<!-- ノート: 型の days? は、呼び出す人が日数を省けるという約束です。分割代入の days = 7 で、省いたときに使う値を決めます。 -->

---

# 日数を取り出すときに補う

```ts
function deskTag(
  { deskNo, days = 7 }: { deskNo: number; days?: number },
): string {
  return `${deskNo}席${days}日`; // 補った日数も札に載せる
}
const sameDay = { deskNo: 2, days: 0 };
console.log(deskTag({ deskNo: 2 })); // => 2席7日
console.log(deskTag(sameDay)); // => 2席0日
```

<!-- ノート: 最初の呼び出しでは days がないので 7 が入ります。sameDay には 0 が入っているため、その値を使います。 -->

---

# 指定した 0 はそのまま使う

| 呼び出し | 日数の指定 | 戻り値 |
| --- | --- | --- |
| `deskTag({ deskNo: 2 })` | 省略 | 2席7日 |
| `deskTag(sameDay)` | 0 | 2席0日 |

`days` が省略された場合や `undefined` の場合に、既定値の 7 を使います。

参考資料は[サバイバルTypeScriptの「分割代入引数」](https://typescriptbook.jp/reference/functions/destructuring-assignment-parameters)、[サバイバルTypeScriptの「キーワード引数とOptions Objectパターン」](https://typescriptbook.jp/reference/functions/keyword-arguments-and-options-object-pattern)です。説明とコード例は教材用に作成しています。

<!-- ノート: オブジェクトはどちらの呼び出しにも渡します。省ける項目が複数あるときは、項目ごとに型の ? と取り出すときの既定値を書けます。 -->

---

<!-- _class: summary -->
# まとめ

型のプロパティに ? を付け、取り出す変数に = で既定値を指定します。

<!-- ノート: 型のプロパティに ? を付け、取り出す変数に = で既定値を指定します。 -->
