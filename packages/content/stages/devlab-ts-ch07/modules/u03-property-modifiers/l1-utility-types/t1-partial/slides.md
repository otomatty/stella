---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 3-1-1
title: 一部だけ受け取る
takeaway: "Partial<T> を引数の型に使うと、T の項目を一部だけ渡せます。"
introduces: [Partial]
requires: [ユーティリティ型]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-1-1 一部だけ受け取る

<!-- ノート: 町の図書室では、閲覧席を予約するときに、ふだんの設定から変えたい項目だけを伝えます。 -->

---

# 変えたい設定だけを伝える

閲覧席の予約には、席の番号、ランプ、利用時間の三つの設定があります。
今日は利用時間だけを 3 時間に変え、残りは標準の設定のままにしたい場面です。

<!-- ノート: 三つの設定をすべて渡し直さずに、変えたい項目だけを渡したいところです。 -->

---

# 覚えること

Partial<T> を引数の型に使うと、T の項目を一部だけ渡せます。

Partial<T> は、型 T のすべてのプロパティをオプションプロパティにするユーティリティ型です。

<!-- ノート: SeatPlan の三つの項目すべてに ? が付いた型になります。 -->

---

# 標準の設定の上に重ねる

```ts
type SeatPlan = { seat: number; lamp: boolean; hours: number };
const STANDARD_PLAN: SeatPlan = { seat: 1, lamp: false, hours: 1 };
function planFor(patch: Partial<SeatPlan>): SeatPlan {
  return { ...STANDARD_PLAN, ...patch }; // 後ろの patch が優先される
}
console.log(planFor({ hours: 3 })); // => { seat: 1, lamp: false, hours: 3 }
```

<!-- ノート: 引数の型を Partial<SeatPlan> にすると、hours だけを渡せます。スプレッドで後ろに書いた patch の項目が、標準の設定を上書きします。 -->

---

# 渡す項目を変えて確かめる

| 呼び出し | 返る値 |
| --- | --- |
| `planFor({})` | `{ seat: 1, lamp: false, hours: 1 }` |
| `planFor({ lamp: true })` | `{ seat: 1, lamp: true, hours: 1 }` |
| `planFor({ hours: 3 })` | `{ seat: 1, lamp: false, hours: 3 }` |

参考資料は[サバイバルTypeScript「Partial<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/partial)、[同「オブジェクトのスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 渡さなかった項目は、標準の設定のままです。 -->

---

<!-- _class: summary -->
# まとめ

Partial<T> を引数の型に使うと、T の項目を一部だけ渡せます。

<!-- ノート: Partial<T> を引数の型に使うと、T の項目を一部だけ渡せます。 -->
