---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-exception, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-mdn-js-conditional-operator-20261201, SRC-mdn-js-throw-20261201]
id: 5-1-3
title: 例外を投げずに失敗を返す
takeaway: "条件を満たさないときは失敗の値を return し、呼び出し元で結果を扱います。"
introduces: []
requires: ["Result 型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-3 例外を投げずに失敗を返す

<!-- ノート: 貸出日数に0が入力されたとき、受付の失敗として返します。呼び出し元で、その結果を受け取る書き方を見ます。 -->

---

# 入力し直すための案内を返したい

貸出日数は1日以上にします。
0日が入力されたら、呼び出し元で案内を表示したい場面です。

<!-- ノート: 0日では受付できないことを、入力した人に伝える必要があります。呼び出した側で案内を表示するために、失敗の理由も受け取れる形にします。 -->

---

# 覚えること

条件を満たさないときは失敗の値を return し、呼び出し元で結果を扱います。

<!-- ノート: 失敗を表すオブジェクトも、return で普通の戻り値として渡せます。呼び出し元は ok を確かめて、案内を表示するなどの処理を選べます。 -->

---

# 条件を満たさなければ失敗を返す

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// ここでは有限の整数の日数を受け取る
function checkLoanDays(days: number): LoanCheck {
  // 1日未満なら失敗として関数を終える
  if (days < 1) {
    return { ok: false, message: "日数を確認してください" };
  }
  // 条件を満たした日数を成功として返す
  return { ok: true, days };
}
// 0日では、失敗の値を受け取れる
console.log(checkLoanDays(0));
// => { ok: false, message: "日数を確認してください" }
```

<!-- ノート: 引数の0は1未満なので、最初の if の中へ進みます。ok が false で案内文を持つ値を返し、関数を終えます。呼び出し元では、その失敗の値が表示されます。 -->

---

# return と throw の違い

`return { ok: false, message: "日数を確認してください" }` は、失敗の値を呼び出し元へ返します。

`throw new Error("日数を確認してください")` は、例外の処理へ移ります。呼び出し元の次の行へ普通に戻るわけではありません。

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[サバイバルTypeScript: 例外処理](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: return は、呼び出し元へ戻り値を渡します。throw は例外の処理へ移るため、同じようには受け取れません。ここでは受付の失敗を値として返し、その後の案内に使います。 -->

---

<!-- _class: summary -->
# まとめ

条件を満たさないときは失敗の値を return し、呼び出し元で結果を扱います。

<!-- ノート: 条件を満たさないときは失敗の値を return し、呼び出し元で結果を扱います。 -->
