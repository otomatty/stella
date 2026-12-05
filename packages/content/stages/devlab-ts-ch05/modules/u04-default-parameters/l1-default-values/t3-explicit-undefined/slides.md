---
sourceRefs: [SRC-typescriptbook-functions-default-parameters, SRC-mdn-js-return-20261119]
id: 4-1-3
title: undefined を渡して既定値を使う
takeaway: "デフォルト引数に undefined を渡すと、引数を省略したときと同じ既定値が使われます。"
introduces: []
requires: [デフォルト引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-3 undefined を渡して既定値を使う

<!-- ノート: 町の図書室では、予約棚を利用できるようになる時刻を端末に表示します。 -->

---

# 時刻の設定には 0 も使える

予約棚は通常 9 時から使えます。
特別に午前 0 時から使える日は、設定に 0 を入れます。

<!-- ノート: 端末の設定が未入力なら undefined が渡ります。時刻を 0 に設定した日と区別できるでしょうか。 -->

---

# 覚えること

デフォルト引数に undefined を渡すと、引数を省略したときと同じ既定値が使われます。

<!-- ノート: 省略したときも undefined を明示したときも、関数は同じ既定値を使います。 -->

---

# 未入力と午前 0 時の結果を見比べる

```ts
function openingHour(hour = 9): number {
  return hour; // 決まった時刻を返す
}
console.log(openingHour()); // => 9
console.log(openingHour(undefined)); // => 9
console.log(openingHour(0)); // => 0
```

<!-- ノート: はじめの二つの呼び出しでは、hour に 9 が入ります。最後の呼び出しで渡した 0 はそのまま hour に入ります。 -->

---

# どの値を使うか確かめる

| 呼び出し | 引数の渡し方 | 戻り値 |
| --- | --- | --- |
| `openingHour()` | 省略 | 9 |
| `openingHour(undefined)` | 未入力の値を渡す | 9 |
| `openingHour(0)` | 時刻 0 を渡す | 0 |

参考資料は[サバイバルTypeScriptの「デフォルト引数」](https://typescriptbook.jp/reference/functions/default-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 0 は有効な数値です。デフォルト引数が既定値を使う条件は、受け取る値が undefined かどうかです。 -->

---

<!-- _class: summary -->
# まとめ

デフォルト引数に undefined を渡すと、引数を省略したときと同じ既定値が使われます。

<!-- ノート: デフォルト引数に undefined を渡すと、引数を省略したときと同じ既定値が使われます。 -->
