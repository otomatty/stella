---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptlang-handbook-object-types-20261201]
id: 5-1-1
title: 成功と失敗を 1 つの型で表す
takeaway: "成功の値と失敗の理由を、ok で見分ける一つのユニオン型にまとめます。"
introduces: ["Result 型"]
requires: ["判別可能なユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-1 成功と失敗を 1 つの型で表す

<!-- ノート: 貸出の受付結果を、成功と失敗に分けて表します。日数だけでなく、貸せなかった理由も戻り値に含めます。 -->

---

# 貸出日数が決まらないこともある

図書室で貸出を受け付けます。
貸せる場合は日数、貸せない場合は理由を返したい場面です。
両方の結果を、同じ戻り値の型にまとめます。

<!-- ノート: 貸出できなかったときに0日とだけ返しても、何が起きたか伝わりません。返却待ちなどの理由も、呼び出した側で受け取る必要があります。 -->

---

# 覚えること

成功の値と失敗の理由を、ok で見分ける一つのユニオン型にまとめます。

<!-- ノート: 成功・失敗を表すこのような型を Result 型と呼びます。TypeScript の組み込み型ではありません。ここでは自分で LoanCheck という型名を付けています。 -->

---

# 成功と失敗の値を作る

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功した結果には日数を入れる
const allowed: LoanCheck = { ok: true, days: 14 };
// 失敗した結果には案内文を入れる
const denied: LoanCheck = { ok: false, message: "返却待ちです" };
// それぞれの値を表示する
console.log(allowed, denied);
// => { ok: true, days: 14 } { ok: false, message: "返却待ちです" }
```

<!-- ノート: allowed は ok が true で、貸出日数の14を持っています。denied は ok が false で、返却待ちという案内文を持っています。最後の行では、この二つの結果を並べて表示します。 -->

---

# 成功には成功の値が必要

```ts
// 成功は貸出日数、失敗は案内文を持つ
type LoanCheck = { ok: true; days: number } | { ok: false; message: string };
// 成功と書きながら、失敗の案内文だけを入れる
const wrongCheck: LoanCheck = { ok: true, message: "返却待ちです" };
// エラー: Object literal may only specify known properties, and 'message' does not exist in type '{ ok: true; days: number; }'.
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)です。説明とコード例は教材用に作成しています。

<!-- ノート: ok が true の形に、失敗用の message を入れたためエラーになります。成功を表すなら message を取り除き、日数を days に入れます。 -->

---

<!-- _class: summary -->
# まとめ

成功の値と失敗の理由を、ok で見分ける一つのユニオン型にまとめます。

<!-- ノート: 成功の値と失敗の理由を、ok で見分ける一つのユニオン型にまとめます。 -->
