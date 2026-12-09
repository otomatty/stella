---
id: 3-3-3
title: 時刻を外して暦の日数を数える
takeaway: "Date.UTC で年月日を共通の目盛りに置き、1 日分のミリ秒で割って暦の日数を数えます。"
introduces: [Date.UTC]
requires: [Date, ローカル時刻, 月番号, getTime]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-get-time-20261209, SRC-mdn-js-date-utc-20261209]
---

<!-- _class: lead -->
# 3-3-3 時刻を外して暦の日数を数える

<!-- ノート: 予約が日付を何日またいだかを数えたい。 -->

---

# やりたいこと

予約が日付を何日またいだかを数えたい。

<!-- ノート: 過ぎた時間の長さと分けて、暦の日数をどう数えればよいでしょうか。 -->

---

# 覚えること

Date.UTC で年月日を共通の目盛りに置き、1 日分のミリ秒で割って暦の日数を数えます。

<!-- ノート: Date.UTC で年月日を共通の目盛りに置き、1 日分のミリ秒で割って暦の日数を数えます。 -->

---

# 時間の差と暦の日数

```ts
const start = new Date(2026, 5 - 1, 12, 23);
const end = new Date(2026, 5 - 1, 13, 1);
console.log((end.getTime() - start.getTime()) / (60 * 60 * 1000)); // 2
```

二十三時から翌日の一時までは 2 時間ですが、日付は 1 日進んでいます。

<!-- ノート: getTime の差は、過ぎた時間の長さを表します。 -->

---

# 年月日を UTC の目盛りに置いて数える

```ts
const calendarMark = (d: Date): number =>
  Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
const dayLength = 24 * 60 * 60 * 1000;
const start = new Date(2026, 5 - 1, 12, 23);
const end = new Date(2026, 5 - 1, 13, 1);
console.log((calendarMark(end) - calendarMark(start)) / dayLength); // 1
console.log((calendarMark(start) - calendarMark(end)) / dayLength); // -1
```

`Date.UTC` は年を 0〜99 にすると 1900〜1999 と解釈します。ここでは 2026 年に固定します。

<!-- ノート: 暦の日数は、目盛りの差を 1 日分で割ります。 -->

---

<!-- _class: summary -->
# まとめ

Date.UTC で年月日を共通の目盛りに置き、1 日分のミリ秒で割って暦の日数を数えます。

<!-- ノート: Date.UTC で年月日を共通の目盛りに置き、1 日分のミリ秒で割って暦の日数を数えます。 -->
