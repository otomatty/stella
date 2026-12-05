---
sourceRefs: [SRC-typescriptbook-functions-optional-parameters, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-mdn-js-object-keys-20261203, SRC-typescriptbook-statements-ternary-operator, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-functions-keyword-arguments-and-options-object-pattern, SRC-mdn-js-comparison-20261119]
id: 3-2-1
title: 値が無ければキーを省く
takeaway: "窓口コードを省略したときは、`deskCode` キーを持たないオブジェクトを返します。"
introduces: []
requires: [オプション引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-1 値が無ければキーを省く

<!-- ノート: 町の図書室で、本の受け取りに使う伝票データを作ります。 -->

---

# 指定があったときだけ窓口欄を作る

伝票には本の番号を記録します。
受取窓口の指定があった場合は、窓口コードの欄も記録します。

<!-- ノート: 窓口の指定がない伝票は、本の番号の欄だけで表します。 -->

---

# 覚えること

窓口コードを省略したときは、`deskCode` キーを持たないオブジェクトを返します。

戻り値の型にある `deskCode?: string` は、`deskCode` キーを省けるという意味です。

<!-- ノート: 引数名の後ろの `?` は、受け取る値を省ける印です。戻り値の型にある `?` は、返すオブジェクトのキーを省ける印です。 -->

---

# 値の有無で返す形を選ぶ

```ts
type LoanSlip = { bookCode: string; deskCode?: string };
function loanSlip(bookCode: string, deskCode?: string): LoanSlip {
  return deskCode === undefined
    ? { bookCode } // 窓口コードのキーを省く
    : { bookCode, deskCode };
}
console.log(loanSlip("B42")); // => { bookCode: "B42" }
console.log(loanSlip("B42", "北")); // => { bookCode: "B42", deskCode: "北" }
```

<!-- ノート: 省略時は本の番号だけを入れます。指定時は窓口コードを含むオブジェクトを返します。 -->

---

# キーが無い形と値が undefined の形を見分ける

| 形 | `deskCode` キー |
| --- | --- |
| `{ bookCode: "B42" }` | 無い |
| `{ bookCode: "B42", deskCode: undefined }` | ある |
| `{ bookCode: "B42", deskCode: "北" }` | ある |

この伝票では、省略時に一番上の形を返します。

参考資料は[サバイバルTypeScriptの「オブジェクト型のオプションプロパティ」](https://typescriptbook.jp/reference/values-types-variables/object/optional-property)です。説明とコード例は教材用に作成しています。

<!-- ノート: `?` は型でキーの省略を許します。実際にキーを省くには、返すオブジェクトに書かずに組み立てます。 -->

---

<!-- _class: summary -->
# まとめ

窓口コードを省略したときは、`deskCode` キーを持たないオブジェクトを返します。

<!-- ノート: 窓口コードを省略したときは、`deskCode` キーを持たないオブジェクトを返します。 -->
