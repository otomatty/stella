---
sourceRefs: [SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-functions-arrow-functions, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-api-console-log-20261205]
id: 1-1-5
title: 中間の単位をそろえる
takeaway: "利用時間をいったん分にそろえ、その戻り値を次の関数に渡して 15 分枠の数を求めます。"
introduces: []
requires: [関数宣言]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-5 中間の単位をそろえる

<!-- ノート: 図書室の閲覧席を、15 分枠でいくつ使うか数えます。受付では利用時間を時間または分で受け取ります。 -->

---

# 違う単位で届く予約を数える

予約票には「1.5 時間」と書かれる場合と、「45 分」と書かれる場合があります。
どちらも、15 分枠をいくつ取ればよいか知りたいとします。

<!-- ノート: この例では、利用時間は 15 分の倍数です。二つの入力に対して、枠を数える計算を共通にする書き方を考えます。 -->

---

# 覚えること

利用時間をいったん分にそろえ、その戻り値を次の関数に渡して 15 分枠の数を求めます。

<!-- ノート: 先に時間から分への変換を行い、そこで得た分数を、枠の数を求める別の関数の引数にします。入力がすでに分なら、その値をそのまま渡せます。 -->

---

# 分への変換と枠の計算を分ける

```ts
function hoursAsMinutes(hours: number): number {
  return hours * 60;
}
const toQuarterHours = (minutes: number): number => minutes / 15;
const seatQuarters = (value: number, unit: "hour" | "min"): number => {
  const minutes = unit === "hour" ? hoursAsMinutes(value) : value;
  return toQuarterHours(minutes); // 分にそろえた値を渡す
};
console.log(seatQuarters(1.5, "hour")); // => 6
console.log(seatQuarters(45, "min")); // => 3
```

<!-- ノート: hoursAsMinutes は function のあとに名前を書く関数宣言です。toQuarterHours は const の変数に入れたアロー関数です。seatQuarters は入力の単位を調べ、どちらの場合も分数を toQuarterHours に渡します。 -->

---

# 次の関数へ渡す値を追う

| 呼び出し | 分にそろえた値 | 枠の計算 | 戻り値 |
| --- | --- | --- | --- |
| `seatQuarters(1.5, "hour")` | 90 分 | `90 / 15` | 6 |
| `seatQuarters(45, "min")` | 45 分 | `45 / 15` | 3 |

参考資料はサバイバルTypeScriptの[「関数宣言」](https://typescriptbook.jp/reference/functions/function-declaration)と[「アロー関数」](https://typescriptbook.jp/reference/functions/arrow-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初の入力は 1.5 に 60 を掛けて 90 分にします。二つ目は最初から 45 分です。枠を求める関数は、元の単位を調べずに分数を 15 で割ります。 -->

---

<!-- _class: summary -->
# まとめ

利用時間をいったん分にそろえ、その戻り値を次の関数に渡して 15 分枠の数を求めます。

<!-- ノート: 利用時間をいったん分にそろえ、その戻り値を次の関数に渡して 15 分枠の数を求めます。 -->
