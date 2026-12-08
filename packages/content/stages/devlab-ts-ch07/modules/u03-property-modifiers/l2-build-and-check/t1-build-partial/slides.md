---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-statements-if-else, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-api-console-log-20261205, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 3-2-1
title: 空から少しずつ組み立てる
takeaway: "空の Partial<T> の箱から始め、条件に合う項目だけを 1 つずつ足すと、その項目だけを持つ値を作れます。"
introduces: []
requires: [Partial]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-2-1 空から少しずつ組み立てる

<!-- ノート: 町の図書室では、閲覧席の予約を二つ比べて、違う項目だけを集めたい場面があります。 -->

---

# 違う項目だけを集めたい

最初の予約と、あとの予約の二つがあります。
どちらも席の番号とランプは同じで、利用時間だけが違います。
違う項目だけを集めた値を作りたい場面です。

<!-- ノート: 集める箱は、はじめは項目が 1 つもありません。そこへ、条件に合う項目だけを足していきます。 -->

---

# 覚えること

空の Partial<T> の箱から始め、条件に合う項目だけを 1 つずつ足すと、その項目だけを持つ値を作れます。

Partial<T> は、すべてのプロパティがオプションプロパティなので、項目が 1 つも無い値 {} を入れられます。

<!-- ノート: SeatPlan のままだと、{} は三つの項目が足りないのでコンパイルエラーになります。 -->

---

# 違うときだけ足す

```ts
type SeatPlan = { seat: number; lamp: boolean; hours: number };
const first: SeatPlan = { seat: 1, lamp: false, hours: 1 };
const second: SeatPlan = { seat: 1, lamp: false, hours: 3 };
function diff(a: SeatPlan, b: SeatPlan): Partial<SeatPlan> {
  const result: Partial<SeatPlan> = {}; // 項目が 1 つも無い箱から始める
  if (a.seat !== b.seat) result.seat = b.seat;
  if (a.lamp !== b.lamp) result.lamp = b.lamp;
  if (a.hours !== b.hours) result.hours = b.hours; // 違うので足す
  return result;
}
console.log(diff(first, second)); // => { hours: 3 }
```

<!-- ノート: seat と lamp は同じなので足さず、hours だけが違うので result.hours に second の値を入れます。 -->

---

# 全部同じなら空のまま

| 呼び出し | 返る値 |
| --- | --- |
| `diff(first, second)` | `{ hours: 3 }` |
| `diff(first, first)` | `{}` |

どの項目も足さなかったときは、項目が 1 つも無い値が返ります。

参考資料は[サバイバルTypeScript「Partial<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/partial)、[同「オブジェクト型のオプションプロパティ」](https://typescriptbook.jp/reference/values-types-variables/object/optional-property)です。説明とコード例は教材用に作成しています。

<!-- ノート: 条件に合う項目が無ければ、空の箱のまま返ります。 -->

---

<!-- _class: summary -->
# まとめ

空の Partial<T> の箱から始め、条件に合う項目だけを 1 つずつ足すと、その項目だけを持つ値を作れます。

<!-- ノート: 空の Partial<T> の箱から始め、条件に合う項目だけを 1 つずつ足すと、その項目だけを持つ値を作れます。 -->
