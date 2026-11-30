---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-logical-not-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-values-types-variables-union]
id: 5-1-4
title: 失敗はそのまま返す
takeaway: "失敗を先に return すると、残りの処理では成功時の値を使えます。"
introduces: []
requires: ["Result 型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-4 失敗はそのまま返す

<!-- ノート: 貸出の受付結果を使って、日数を3日延長します。受付に失敗していた場合は、その理由を引き継ぎます。 -->

---

# 失敗の理由を引き継ぎたい

貸出を受け付けた結果に、延長分の日数を加えます。
受付に失敗していたら、その理由を変えずに呼び出し元へ返したい場面です。

<!-- ノート: 返却待ちで受付できなかった結果には、延長する日数がありません。日数の計算に進む前に、その失敗を呼び出し元へ伝える必要があります。 -->

---

# 覚えること

失敗を先に return すると、残りの処理では成功時の値を使えます。

<!-- ノート: 失敗の分岐で関数を終えると、その後に進むのは成功した結果だけです。失敗の形も戻り値の型に含まれるので、受け取った値をそのまま返せます。 -->

---

# 失敗を先に返してから日数を使う

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した貸出だけを3日延長する
function extendCheckedLoan(result: LoanCheck): LoanCheck {
  // 失敗の形は戻り値の型にも合うので、そのまま返す
  if (!result.ok) {
    return result;
  }
  // この行に進むのは成功の場合だけ
  return { ok: true, days: result.days + 3 };
}
// 成功した日数を延長する
console.log(extendCheckedLoan({ ok: true, days: 7 }));
// => { ok: true, days: 10 }
```

<!-- ノート: ok の前に感嘆符を付け、失敗なら最初に返しています。今回は成功なのでその分岐を通らず、days の7に3を足します。新しい結果の日数は10です。 -->

---

# 返さずに案内を表示しただけでは

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 失敗を表示するだけでは、成功だけに絞れない
function uncheckedExtension(result: LoanCheck): LoanCheck {
  // 表示したあとも、失敗の値のまま次の行へ進む
  if (!result.ok) {
    console.log(result.message);
  }
  // 失敗の可能性が残るため days は読めない
  return { ok: true, days: result.days + 3 };
  // エラー: Property 'days' does not exist on type 'LoanCheck'.
  // Property 'days' does not exist on type '{ ok: false; message: string; }'.
}
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)です。説明とコード例は教材用に作成しています。

<!-- ノート: 案内を表示するだけでは関数が終わらず、失敗の値も次の行へ進みます。そのため days を読む場所でエラーになります。失敗の分岐で結果を return するように直します。 -->

---

<!-- _class: summary -->
# まとめ

失敗を先に return すると、残りの処理では成功時の値を使えます。

<!-- ノート: 失敗を先に return すると、残りの処理では成功時の値を使えます。 -->
