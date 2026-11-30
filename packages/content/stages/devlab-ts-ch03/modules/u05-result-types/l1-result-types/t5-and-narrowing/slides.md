---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-logical-and-20261119]
id: 5-1-5
title: かつの右側で成功した値を読む
takeaway: "&& の右側は左側が真のときだけ評価されるので、ok の確認後に成功時の値を読めます。"
introduces: []
requires: ["Result 型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-5 かつの右側で成功した値を読む

<!-- ノート: 貸出できた日数が、読書会に必要な日数に足りるか調べます。成功した結果だけを、日数の比較へ進めます。 -->

---

# 成功した日数だけを追加で調べる

貸出できた日数が、読書会に必要な日数より短いか調べます。
受付の失敗には日数が無いので、その比較を行いたくありません。

<!-- ノート: 受付が失敗した結果では、比較に使う日数がありません。日数が足りないかを調べる前に、貸出できたかを確かめる必要があります。 -->

---

# 覚えること

&& の右側は左側が真のときだけ評価されるので、ok の確認後に成功時の値を読めます。

<!-- ノート: かつを表す記号では、左側が偽なら右側を評価しません。左側で成功を確認すると、右側では成功した日数を読めます。 -->

---

# ok の右で日数を比べる

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した日数が必要日数に足りないかを調べる
function needsLongerLoan(result: LoanCheck, minDays: number): boolean {
  // 左がtrueのときだけ、右で成功の値を読む
  return result.ok && result.days < minDays;
}
// 成功しているが、7日は10日に足りない
console.log(needsLongerLoan({ ok: true, days: 7 }, 10));
// => true
```

<!-- ノート: まず左側の ok が true なので、右側の日数の比較に進みます。7は必要な10より小さいため、返す値は true です。失敗なら右側を読まず、false を返します。 -->

---

# 比較の順序を逆にすると

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 判別する前に日数を読もうとする
function wrongLoanOrder(result: LoanCheck, minDays: number): boolean {
  // 左側の時点では失敗の形も残っている
  return result.days < minDays && result.ok;
  // エラー: Property 'days' does not exist on type 'LoanCheck'.
  // Property 'days' does not exist on type '{ ok: false; message: string; }'.
}
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)です。説明とコード例は教材用に作成しています。

<!-- ノート: 左側で days を読もうとした時点では、失敗の可能性が残っています。右側で後から ok を確かめても、このエラーは防げません。成功の確認を左に、日数の比較を右に並べ直します。 -->

---

<!-- _class: summary -->
# まとめ

&& の右側は左側が真のときだけ評価されるので、ok の確認後に成功時の値を読めます。

<!-- ノート: かつを表す記号の右側は、左側が真のときだけ評価されます。ok の確認後に、成功時の値を読めます。 -->
