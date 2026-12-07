---
sourceRefs: [SRC-typescriptbook-statements-never, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-github-typescript-pr-30769-20261207, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object]
id: 3-2-3
title: キーごとに書き戻す
takeaway: "項目名を変数で受けて書き戻すときは、key で分岐して、項目ごとに 1 つずつ代入します。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-2-3 キーごとに書き戻す

<!-- ノート: 町の図書室の閲覧席の予約で、指定した項目だけを標準の設定に戻します。 -->

---

# 指定した項目だけを標準に戻す

閲覧席の予約が、席 4 番・ランプをつける・3 時間になっています。
利用時間だけを、標準の設定の 1 時間に戻したいと思います。

<!-- ノート: 戻す項目の名前は、引数で受け取ります。 -->

---

# 覚えること

項目名を変数で受けて書き戻すときは、key で分岐して、項目ごとに 1 つずつ代入します。

<!-- ノート: result[key] = STANDARD_PLAN[key] は、書き込む先の型が never になるため、コンパイルエラーになります。 -->

---

# result[key] への代入は通らない

```ts
type Key = keyof SeatPlan;
function resetKeys(plan: SeatPlan, keys: Key[]): SeatPlan {
  const result = { ...plan };
  for (const key of keys) {
    result[key] = STANDARD_PLAN[key]; // コンパイルエラー
  }
  return result;
}
```

<!-- ノート: key は 3 つの項目名のどれかなので、書き込む先は number と boolean の両方に合う型になり、never になります。 -->

---

# key で分岐して 1 つずつ書く

```ts
for (const key of keys) {
  if (key === "seat") result.seat = STANDARD_PLAN.seat;
  if (key === "lamp") result.lamp = STANDARD_PLAN.lamp;
  if (key === "hours") result.hours = STANDARD_PLAN.hours;
}
const plan: SeatPlan = { seat: 4, lamp: true, hours: 3 };
console.log(resetKeys(plan, ["hours"]));
// => { seat: 4, lamp: true, hours: 1 }
```

参考資料は[サバイバルTypeScript「never型」](https://typescriptbook.jp/reference/statements/never)、[同「ユニオン型」](https://typescriptbook.jp/reference/values-types-variables/union)、[同「keyof型演算子」](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)です。説明とコード例は教材用に作成しています。

<!-- ノート: 条件の中では key が 1 つに決まるので、左も右も同じ型になります。 -->

---

<!-- _class: summary -->
# まとめ

項目名を変数で受けて書き戻すときは、key で分岐して、項目ごとに 1 つずつ代入します。

<!-- ノート: 1 つの代入で済ませず、項目ごとに書き戻します。 -->
