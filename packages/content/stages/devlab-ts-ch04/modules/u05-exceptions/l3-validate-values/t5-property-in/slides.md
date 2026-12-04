---
sourceRefs: [SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-unknown, SRC-mdn-js-in-operator-20261204, SRC-mdn-js-return-20261119, SRC-typescriptlang-release-notes-4-9-20261204]
id: 5-3-5
title: プロパティの有無を確かめる
takeaway: "蔵書情報に貸出日数のキーがあるかは、in 演算子で確かめてから値を取り出します。"
introduces: [in 演算子]
requires: [unknown]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-3-5 プロパティの有無を確かめる

<!-- ノート: オブジェクトに絞った蔵書情報から、貸出日数の値を取り出します。 -->

---

# 貸出日数が登録されていない蔵書もある

蔵書によっては `loanDays` という名前で貸出日数を登録しています。
書かれた値を使う前に、まずキーがあるか確かめます。

<!-- ノート: ここでは、入力が null 以外のオブジェクトだと分かったところから始めます。 -->

---

# 覚えること

蔵書情報に貸出日数のキーがあるかは、in 演算子で確かめてから値を取り出します。

<!-- ノート: in の左にはキーの名前、右には調べるオブジェクトを書きます。結果は true または false です。 -->

---

# キーがある側で中身を取り出す

```ts
function peekDays(entry: object): unknown {
  if ("loanDays" in entry) {
    return entry.loanDays; // この側ではキーを読める
  }
  return undefined;
}
const book = { loanDays: 5 };
const journal = { shelf: "西4" };
console.log(peekDays(book)); // => 5
console.log(peekDays(journal)); // => undefined
```

<!-- ノート: 蔵書に loanDays がある場合だけ、その値を取り出します。存在が分かった直後の entry.loanDays の型は unknown です。 -->

---

# 値の型はキーの有無と別に確かめる

```ts
function peekDays(entry: object): unknown {
  if ("loanDays" in entry) {
    return entry.loanDays;
  }
  return undefined;
}
const book = { loanDays: "未定" };
console.log(peekDays(book)); // => 未定
console.log("toString" in book); // => true
```
`in` が調べる範囲には、オブジェクトが継承したプロパティも含まれます。

参考資料は[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing)です。説明とコード例は教材用に作成しています。

<!-- ノート: 未定という文字列でも loanDays のキーはあります。toString は、この蔵書のオブジェクトに直接書いていなくても、継承したプロパティなので true です。 -->

---

<!-- _class: summary -->
# まとめ

蔵書情報に貸出日数のキーがあるかは、in 演算子で確かめてから値を取り出します。

<!-- ノート: 蔵書情報に貸出日数のキーがあるかは、in 演算子で確かめてから値を取り出します。 -->
