---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-readonly, SRC-typescriptbook-values-types-variables-object-readonly-property, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-functions-pass-by-value, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-type-reuse-utility-types-partial]
id: 3-1-3
title: 書き換えを防ぐ
takeaway: "Readonly<T> を引数の型に使うと、T の項目への代入がコンパイルエラーになります。"
introduces: [Readonly]
requires: [ユーティリティ型]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-1-3 書き換えを防ぐ

<!-- ノート: 町の図書室では、貸出カードの期間を延ばしても、元のカードの記録は残します。 -->

---

# 元のカードを残したい

貸出カードには、借りた本と貸出の期間が書いてあります。
期間を延ばした新しいカードを返し、元のカードはそのまま残したい場面です。

<!-- ノート: 受け取ったカードを関数の中で書き換えると、呼び出し元のカードまで変わってしまいます。 -->

---

# 覚えること

Readonly<T> を引数の型に使うと、T の項目への代入がコンパイルエラーになります。

Readonly<T> は、型 T のプロパティをすべて読み取り専用にするユーティリティ型です。

<!-- ノート: LoanCard の二つの項目が、どちらも書き換えられない項目になります。 -->

---

# 型が LoanCard のままだと元まで変わる

```ts
type LoanCard = { title: string; days: number };
const loan: LoanCard = { title: "森の本", days: 14 };
function renew(card: LoanCard): LoanCard {
  card.days = 21; // 受け取ったカードを書き換える
  return card;
}
renew(loan);
console.log(loan.days); // => 21
```

<!-- ノート: card と loan は同じカードを指すので、元のカードの days まで 21 になります。 -->

---

# Readonly で包み、新しいカードを返す

```ts
type LoanCard = { title: string; days: number };
const loan: LoanCard = { title: "森の本", days: 14 };
function renew(card: Readonly<LoanCard>): LoanCard {
  // card.days = 21;  // コンパイルエラーになる
  return { ...card, days: 21 };
}
const longer = renew(loan);
console.log(loan.days, longer.days); // => 14 21
```

参考資料は[サバイバルTypeScript「Readonly<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/readonly)、[同「オブジェクト型のreadonlyプロパティ」](https://typescriptbook.jp/reference/values-types-variables/object/readonly-property)です。説明とコード例は教材用に作成しています。

<!-- ノート: LoanCard と 14 日の loan を、このスライドで用意し直します。スプレッド構文で写し、days だけを 21 にした新しいカードを返します。元の loan は 14 日のままです。 -->

---

<!-- _class: summary -->
# まとめ

Readonly<T> を引数の型に使うと、T の項目への代入がコンパイルエラーになります。

<!-- ノート: 受け取った値は書き換えず、スプレッド構文で新しい値を作って返します。 -->
