---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-type-alias]
id: 1-1-1
title: 値を直すと型も変わる
takeaway: "typeof 定数で型を作ると、定数を直したときに型も一緒に変わります。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 1-1-1 値を直すと型も変わる

<!-- ノート: 町の図書室では、貸出の決まりを一つの定数にまとめ、その決まりを受け取る側にも同じ項目の型を持たせます。 -->

---

# 項目を足したら、型も直したい

貸出の決まりには、日数と回数の二つの項目があります。
ここに延滞の罰金の項目を足したとき、決まりを受け取る側の型にも同じ項目を持たせたい場面です。

<!-- ノート: 定数と型を別々に手で書くと、片方だけ直し忘れることがあります。 -->

---

# 手で書き写した型は古くなる

```ts
const LOAN_RULE = { days: 14, renewals: 1, fine: 0 };
type LoanRule = { days: number; renewals: number };
function showFine(rule: LoanRule) {
  return rule.fine; // コンパイルエラー
}
```

<!-- ノート: 定数に fine を足しても、手で書いた型は書き写したままなので、rule.fine を読めません。 -->

---

# 覚えること

`type LoanRule = typeof LOAN_RULE;` と書くと、定数 `LOAN_RULE` の値から型を作れます。
定数を直せば、型も一緒に変わります。

<!-- ノート: typeof は 03 章で習った型演算子です。ここでは、手で書き写さない理由として使います。 -->

---

# typeof で作った型

```ts
const LOAN_RULE = { days: 14, renewals: 1, fine: 0 };
type LoanRule = typeof LOAN_RULE;
function showFine(rule: LoanRule) {
  return rule.fine;
}
console.log(showFine(LOAN_RULE));
// => 0
```

const の文字列は "中央" のような値そのものの型に、as const のない配列は number[] になります。

<!-- ノート: 前のスライドの showFine と同じ関数です。typeof は、定数が持つ型をそのまま取り出します。 -->

---

<!-- _class: summary -->
# まとめ

typeof 定数で型を作ると、定数を直したときに型も一緒に変わります。

<!-- ノート: 手で書き写した型は、直し忘れると古いままです。 -->
