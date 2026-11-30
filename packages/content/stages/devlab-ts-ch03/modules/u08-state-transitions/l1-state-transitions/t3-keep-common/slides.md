---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 8-1-3
title: どの状態にもある値を引き継ぐ
takeaway: "状態を変えるときは、共通の値と次の状態で必要な値だけを新しいオブジェクトへ写します。"
introduces: []
requires: ["判別可能なユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-3 どの状態にもある値を引き継ぐ

<!-- ノート: 貸出中の本を、返却済みの記録に変えます。題名を引き継ぎ、返却後には不要な残り日数を外します。 -->

---

# 返却後は題名を残し、残り日数を外す

本を返却しても、どの本の記録かは残す必要があります。一方、貸出中の残り日数は返却済みの記録には要りません。

<!-- ノート: 記録を丸ごと写すと、返却後にも残り日数が残ります。反対に題名まで落とすと、どの本を返したのか分からなくなります。 -->

---

# 覚えること

状態を変えるときは、共通の値と次の状態で必要な値だけを新しいオブジェクトへ写します。

<!-- ノート: 次の状態を作るときは、残すプロパティを選んで書きます。共通の bookTitle を写し、返却済みには不要な remainingDays は入れません。 -->

---

# 題名を写して返却済みの記録を作る

```ts
// 本の題名はどちらの状態にも残す
type TitledLoan =
  | { phase: "returned"; bookTitle: string }
  | { phase: "lent"; bookTitle: string; remainingDays: number };
// 題名を残して返却済みにする
function returnLibraryBook(loan: TitledLoan): TitledLoan {
  // 返却済みなら元の値を使う
  if (loan.phase === "returned") {
    return loan;
  }
  // 次の状態に必要なプロパティだけを写す
  return { phase: "returned", bookTitle: loan.bookTitle };
}
// 返却後に残る情報を表示する
console.log(returnLibraryBook({ phase: "lent", bookTitle: "海の図鑑", remainingDays: 5 }));
// => { phase: "returned", bookTitle: "海の図鑑" }
```

<!-- ノート: 返却済みなら最初の if で元の値を返します。貸出中なら、新しい値に returned と元の題名だけを入れます。表示される記録には海の図鑑が残り、remainingDays はありません。 -->

---

# 返却済みの記録に題名を写し忘れると

```ts
// 本の題名はどちらの状態にも残す
type TitledLoan =
  | { phase: "returned"; bookTitle: string }
  | { phase: "lent"; bookTitle: string; remainingDays: number };
// 題名を写し忘れた返却済みの値を返そうとする
function missingLoanTitle(): TitledLoan {
  return { phase: "returned" };
  // エラー: Type '{ phase: "returned"; }' is not assignable to type 'TitledLoan'.
  // Property 'bookTitle' is missing in type '{ phase: "returned"; }' but required in type '{ phase: "returned"; bookTitle: string; }'.
}
```

どの状態にも必要な題名を忘れると型エラーになります。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

説明とコード例は教材用に作成しています。

<!-- ノート: 返却済みの型でも bookTitle は必須なので、phase だけを返すとエラーです。元の記録を受け取り、その題名を新しい値へ写します。型注釈が自動で情報を補ったり、不要な日数を消したりすることはありません。 -->

---

<!-- _class: summary -->
# まとめ

状態を変えるときは、共通の値と次の状態で必要な値だけを新しいオブジェクトへ写します。

<!-- ノート: 状態を変えるときは、共通の値と次の状態で必要な値だけを新しいオブジェクトへ写します。 -->
