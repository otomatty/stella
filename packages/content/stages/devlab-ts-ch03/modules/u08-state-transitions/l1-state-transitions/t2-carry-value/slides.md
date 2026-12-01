---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-object-object-literal]
id: 8-1-2
title: 前の状態の値から次の状態を作る
takeaway: "状態を確かめたあとで元の値を読み、計算した値を持つ次の状態を作れます。"
introduces: []
requires: ["判別可能なユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-2 前の状態の値から次の状態を作る

<!-- ノート: 貸出中の本の残り日数に、延長する日数を足します。状態を確かめてから計算し、新しい記録を返します。 -->

---

# 貸出中の本だけ残り日数を延ばす

貸出中の本について、残り5日に3日を足して延長します。返却済みの本には、延長する残り日数がありません。

<!-- ノート: 返却済みの記録には、残り日数がありません。どの記録でも日数を読もうとすると、計算に使う値がない場合があります。 -->

---

# 覚えること

状態を確かめたあとで元の値を読み、計算した値を持つ次の状態を作れます。

<!-- ノート: 返却済みなら先に return すると、その先には貸出中の型だけが残ります。残り日数を読んで計算し、その結果を次の値に入れられます。 -->

---

# 貸出中の残り5日を3日延ばす

```ts
// 貸出中のときだけ残り日数を持つ
type LibraryLoan = { phase: "returned" } | { phase: "lent"; remainingDays: number };
// 貸出中の本だけ日数を延ばす
function extendLibraryLoan(loan: LibraryLoan, extraDays: number): LibraryLoan {
  // 日数のない状態はそのまま返す
  if (loan.phase === "returned") {
    return loan;
  }
  // 元の残り日数から次の値を作る
  return { phase: "lent", remainingDays: loan.remainingDays + extraDays };
}
// 計算した値を持つ新しい状態を表示する
console.log(extendLibraryLoan({ phase: "lent", remainingDays: 5 }, 3));
// => { phase: "lent", remainingDays: 8 }
```

<!-- ノート: 最初の if は、返却済みの記録をそのまま返します。今回は貸出中なので先へ進み、remainingDays の 5 に 3 を足します。新しく返すオブジェクトの残り日数は 8 で、元の値には代入していません。 -->

---

# 返却済みか確かめず残り日数を読むと

```ts
// 貸出中のときだけ残り日数を持つ
type LibraryLoan = { phase: "returned" } | { phase: "lent"; remainingDays: number };
// 状態を確かめずに日数を読もうとする
function uncheckedDays(loan: LibraryLoan): number {
  return loan.remainingDays;
  // エラー: Property 'remainingDays' does not exist on type 'LibraryLoan'.
  // Property 'remainingDays' does not exist on type '{ phase: "returned"; }'.
}
```

返却済みの形には `remainingDays` がありません。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

説明とコード例は教材用に作成しています。

<!-- ノート: 状態を確かめずに remainingDays を読むと、返却済みの型が含まれるためエラーです。日数を使う前に phase を調べます。貸出中に絞り込んだ処理の中で、残り日数を読みます。 -->

---

<!-- _class: summary -->
# まとめ

状態を確かめたあとで元の値を読み、計算した値を持つ次の状態を作れます。

<!-- ノート: 状態を確かめたあとで元の値を読み、計算した値を持つ次の状態を作れます。 -->
