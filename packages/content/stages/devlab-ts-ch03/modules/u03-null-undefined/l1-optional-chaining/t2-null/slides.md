---
sourceRefs: [SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-typescriptbook-values-types-variables-union]
id: 3-1-2
title: null で値が無いことを表す
takeaway: "null を型の候補に含めると、値が無いことを null で表せます。"
introduces: ["null"]
requires: ["ユニオン型","?.","オプショナルチェーン"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-2 null で値が無いことを表す

<!-- ノート: 題名の登録を取り消した蔵書を扱います。この例では、題名がないことを null という値で記録します。 -->

---

# 取り消した題名を「なし」として記録する

題名の登録を取り消した記録には、「題名なし」と分かる値を入れます。文字列が入る欄にも、不在を表す値が必要です。

<!-- ノート: 題名を登録しないと決めた記録にも、何か値を入れておきます。文字列だけの型では、題名がないことを表す null を入れられません。 -->

---

# 覚えること

null を型の候補に含めると、値が無いことを null で表せます。

<!-- ノート: null は、値がないことを表す値です。文字列の型に縦棒で null を加えると、文字列と null の両方を使えます。この例では、登録しない題名を null で表します。 -->

---

# 題名がnullなら文字数を0にする

```ts
// 題名なしをnullで表す
function catalogTitleWidth(bookTitle: string | null): number {
  // nullでも読み取りを止め、0を返す
  return bookTitle?.length ?? 0;
}
// 題名なしの場合を確かめる
console.log(catalogTitleWidth(null));
// => 0
```

<!-- ノート: catalogTitleWidth に null を渡しています。オプショナルチェーンは null の場合も length を読まず、undefined になります。続く疑問符二つの記号で代わりの0を選ぶので、0が表示されます。 -->

---

# 文字列だけの型にnullを入れると

```ts
// 文字列だけの型にはnullを入れられない
const catalogTitle: string = null;
// エラー: Type 'null' is not assignable to type 'string'.
```

この章では `strict` を有効にします。`null` を使うなら、型にも `| null` を書いて不在を表します。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)
- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)

<!-- ノート: この章の設定では、string に null を代入すると型のエラーになります。題名なしを null で表すなら、string の後ろに縦棒と null を加えます。 -->

---

<!-- _class: summary -->
# まとめ

null を型の候補に含めると、値が無いことを null で表せます。

<!-- ノート: null を型の候補に含めると、値が無いことを null で表せます。 -->

