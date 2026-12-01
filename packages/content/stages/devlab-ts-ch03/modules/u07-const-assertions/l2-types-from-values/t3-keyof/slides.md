---
sourceRefs: [SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-tips-generates-type-from-object-key, SRC-mdn-js-property-accessors, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-literal-types]
id: 7-2-3
title: オブジェクトのキーから型を作る
takeaway: "keyof typeof LOAN_DAYS でキーの型を作ると、そのキーで貸出日数を読めます。"
introduces: ["keyof"]
requires: ["typeof 型演算子","as const","ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-3 オブジェクトのキーから型を作る

<!-- ノート: 貸出区分を受け取って、設定にある日数を返します。オブジェクトのキーから、受け取れる区分の型を作ります。 -->

---

# 存在する貸出区分だけを受け取りたい

貸出区分ごとの日数はオブジェクトに書いてあります。存在しない区分を渡す間違いを、型で見つけたい場面です。

<!-- ノート: 設定にあるのは short と long の二つです。区分をただの文字列で受け取ると、設定にない名前まで渡せてしまいます。 -->

---

# 覚えること

keyof typeof LOAN_DAYS でキーの型を作ると、そのキーで貸出日数を読めます。

<!-- ノート: keyof は、オブジェクトの型からキーの候補を取り出します。typeof で定数の型を参照し、その前に keyof を書きます。この例では short か long を表す型になります。 -->

---

# 貸出区分をキーにして日数を読む

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// キーの候補を貸出区分の型にする
type LoanKind = keyof typeof LOAN_DAYS;
// 存在するキーで日数を読む
function loanDuration(kind: LoanKind): number {
  // 対応する日数を返す
  return LOAN_DAYS[kind];
}
// 長期貸出の日数を表示する
console.log(loanDuration("long"));
// => 14
```

<!-- ノート: LoanKind は short と long を候補にした型です。loanDuration は、受け取った kind を角かっこの中に書いて日数を読みます。long を渡すと、そのキーに対応する 14 が返ります。 -->

---

# 日数表にない貸出区分を選ぶと

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// キーから型を作る
type LoanKind = keyof typeof LOAN_DAYS;
// 存在しないキーを選ぶ
const selectedKind: LoanKind = "extended";
// エラー: Type '"extended"' is not assignable to type '"long" | "short"'.
```

`LoanKind` はキーの候補であり、値の `7 | 14` ではありません。

- [サバイバルTypeScript: keyof型演算子](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)
- [サバイバルTypeScript: typeof型演算子](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)

説明とコード例は教材用に作成しています。

<!-- ノート: extended というキーは LOAN_DAYS に定義されていません。LoanKind の候補にないので、代入がエラーになります。定義済みの区分を選ぶなら、short か long に直します。 -->

---

<!-- _class: summary -->
# まとめ

keyof typeof LOAN_DAYS でキーの型を作ると、そのキーで貸出日数を読めます。

<!-- ノート: keyof typeof LOAN_DAYS でキーの型を作ると、そのキーで貸出日数を読めます。 -->
