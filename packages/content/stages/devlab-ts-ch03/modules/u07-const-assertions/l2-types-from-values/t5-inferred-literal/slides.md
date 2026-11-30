---
sourceRefs: [SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-values-types-variables-union]
id: 7-2-5
title: 戻り値の型を書かずにリテラル型を返す
takeaway: "as const の定数から値を返すと、戻り値の型注釈がなくてもリテラル型の候補が推論されます。"
introduces: []
requires: ["as const","keyof","typeof 型演算子","リテラル型","ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-5 戻り値の型を書かずにリテラル型を返す

<!-- ノート: 貸出区分から日数を返す関数を作ります。戻り値の型を書かずに、7 か 14 という候補が残ることを確かめます。 -->

---

# 戻り値にも7日か14日の候補を残す

貸出日数は7日か14日と決まっています。関数の戻り値にも、この二つの候補を残したいところです。

<!-- ノート: 日数が決まっていても、戻り値を number と書くと候補の情報は失われます。呼び出し元でも 7 か 14 だと分かる型で受け取りたいところです。 -->

---

# 覚えること

as const の定数から値を返すと、戻り値の型注釈がなくてもリテラル型の候補が推論されます。

<!-- ノート: as const を付けた設定では、日数の型が 7 か 14 に保たれます。その値を返す関数の戻り値も、二つの候補から推論されます。 -->

---

# 貸出区分から7か14の日数を返す

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// 区分の候補をキーから作る
type LoanKind = keyof typeof LOAN_DAYS;
// 戻り値は 7 | 14 に推論される
function libraryLoanDays(kind: LoanKind) {
  // 候補の値をそのまま返す
  return LOAN_DAYS[kind];
}
// 実際に選ばれた値を表示する
console.log(libraryLoanDays("long"));
// => 14
```

<!-- ノート: libraryLoanDays には、戻り値の型注釈を書いていません。return で読む値は区分に応じて 7 か 14 なので、それが戻り値の型になります。今回は long を渡しているため、実際に表示されるのは 14 です。 -->

---

# 日数の定数からas constを外すと

```ts
// as const を付けない日数の定数
const LOAN_DAYS = { short: 7, long: 14 };
// 値の型が number なので、戻り値も number になる
function wideLoanDays(kind: keyof typeof LOAN_DAYS) {
  return LOAN_DAYS[kind];
}
// number を 7 | 14 だけに限定された変数へ入れようとする
const chosenDays: 7 | 14 = wideLoanDays("short");
// エラー: Type 'number' is not assignable to type '7 | 14'.
```

`as const` のないオブジェクトでは、日数の型が `number` に広がります。

- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)
- [サバイバルTypeScript: keyof型演算子](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)
- [サバイバルTypeScript: typeof型演算子](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)

説明とコード例は教材用に作成しています。

<!-- ノート: as const がない設定では、日数も関数の戻り値も number になります。7 か 14 だけを受け取る chosenDays には入れられません。定数のオブジェクトリテラルに as const を付けて、候補の型を保ちます。 -->

---

<!-- _class: summary -->
# まとめ

as const の定数から値を返すと、戻り値の型注釈がなくてもリテラル型の候補が推論されます。

<!-- ノート: as const の定数から値を返すと、戻り値の型注釈がなくてもリテラル型の候補が推論されます。 -->
