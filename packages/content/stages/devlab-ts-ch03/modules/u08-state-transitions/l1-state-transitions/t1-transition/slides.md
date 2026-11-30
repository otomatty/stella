---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-typescriptbook-statements-ternary-operator, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 8-1-1
title: 次の状態のオブジェクトを返す
takeaway: "状態を変えられるときは新しいオブジェクトを作り、変えられないときは元の値を返します。"
introduces: []
requires: ["判別可能なユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-1 次の状態のオブジェクトを返す

<!-- ノート: 図書室の閲覧席を、空席から使用中に変えます。今の状態に応じて、新しい席の情報か元の値を返します。 -->

---

# 使用中の席を別の会員に渡さない

図書室の閲覧席を会員に割り当てます。空席なら使えますが、使用中の席を別の会員に渡してはいけません。

<!-- ノート: 会員番号を受け取るたびに上書きすると、使用中の席まで別の人に渡ってしまいます。割り当てる前に、まだ空いている席かを確かめる必要があります。 -->

---

# 覚えること

状態を変えられるときは新しいオブジェクトを作り、変えられないときは元の値を返します。

<!-- ノート: まず phase で状態を見分けます。空席なら会員番号を持つ新しい値を作り、使用中なら受け取った値を返します。元の席のプロパティへ直接代入する必要はありません。 -->

---

# 空席に会員を割り当てる

```ts
// 空席と使用中では持つ情報が違う
type ReadingSeat = { phase: "free" } | { phase: "taken"; memberCode: string };
// 空席のときだけ会員を割り当てる
function occupySeat(seat: ReadingSeat, memberCode: string): ReadingSeat {
  // 空席なら次の状態を作り、使用中なら元の値を返す
  return seat.phase === "free" ? { phase: "taken", memberCode } : seat;
}
// 空席から使用中になることを確かめる
console.log(occupySeat({ phase: "free" }, "M-21").phase);
// => "taken"
```

<!-- ノート: 条件演算子で、phase が free かを調べています。今回は空席なので、会員番号 M-21 を持つ使用中の値が作られます。その phase を表示すると taken になります。 -->

---

# 使用中の席に会員番号を入れ忘れると

```ts
// 空席と使用中では持つ情報が違う
type ReadingSeat = { phase: "free" } | { phase: "taken"; memberCode: string };
// 使用中なのに会員番号を持たない状態を返そうとする
function invalidSeat(): ReadingSeat {
  return { phase: "taken" };
  // エラー: Type '{ phase: "taken"; }' is not assignable to type 'ReadingSeat'.
  // Property 'memberCode' is missing in type '{ phase: "taken"; }' but required in type '{ phase: "taken"; memberCode: string; }'.
}
```

`phase` と、その状態に必要な情報をそろえます。

- [サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

説明とコード例は教材用に作成しています。

<!-- ノート: taken の状態には memberCode が必要ですが、返す値に入っていません。phase だけでは、使用中の型の条件を満たせません。会員番号もプロパティに入れて返すように直します。 -->

---

<!-- _class: summary -->
# まとめ

状態を変えられるときは新しいオブジェクトを作り、変えられないときは元の値を返します。

<!-- ノート: 状態を変えられるときは新しいオブジェクトを作り、変えられないときは元の値を返します。 -->
