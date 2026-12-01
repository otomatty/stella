---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-conditional-operator-20261201]
id: 5-1-2
title: ok を確かめてから値を読む
takeaway: "ok で成功か失敗かを確かめてから、その結果にあるプロパティを読みます。"
introduces: []
requires: ["Result 型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-2 ok を確かめてから値を読む

<!-- ノート: 貸出結果から、画面に表示する日数を選びます。成功した場合と失敗した場合で、読む値を分けます。 -->

---

# 失敗した受付には日数がない

貸出結果から、画面に表示する日数を決めます。
受付に失敗したときには、表示用の代わりの日数を使いたい場面です。

<!-- ノート: 受付に失敗した記録には、貸出日数そのものが入っていません。どの結果からも同じように日数を取り出そうとすると、型のエラーになります。 -->

---

# 覚えること

ok で成功か失敗かを確かめてから、その結果にあるプロパティを読みます。

<!-- ノート: ok は成功と失敗の両方にあるので、先にその値を調べられます。成功だと分かった場所でだけ、days を読むようにします。 -->

---

# 成功したときだけ日数を読む

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 結果に応じた表示用の日数を返す
function loanDaysForDisplay(result: LoanCheck, fallback: number): number {
  // 成功の枝でだけ days を読み、失敗の枝では代わりを使う
  return result.ok ? result.days : fallback;
}
// 失敗した場合の表示を確かめる
console.log(loanDaysForDisplay({ ok: false, message: "返却待ちです" }, 0));
// => 0
```

<!-- ノート: 条件演算子で ok を確かめ、真なら days、偽なら fallback を返します。渡した結果は失敗なので、日数を読まずに fallback を選びます。今回は代わりの値が0なので、表示も0です。 -->

---

# 判別せずに days を読むと

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 失敗の可能性を残したまま日数を返す
function uncheckedDays(result: LoanCheck): number {
  // days は成功の形にしかない
  return result.days;
  // エラー: Property 'days' does not exist on type 'LoanCheck'.
  // Property 'days' does not exist on type '{ ok: false; message: string; }'.
}
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)です。説明とコード例は教材用に作成しています。

<!-- ノート: ok を確かめていないため、引数には days のない失敗の形も残っています。成功かどうかを先に調べ、成功の分岐で days を読むように直します。 -->

---

<!-- _class: summary -->
# まとめ

ok で成功か失敗かを確かめてから、その結果にあるプロパティを読みます。

<!-- ノート: ok で成功か失敗かを確かめてから、その結果にあるプロパティを読みます。 -->
