---
id: 3-2-2
title: 日時の部品をそろえて表示する
takeaway: "getMinutes などの部品を padStart で桁をそろえ、決めた書式に組み立てます。"
introduces: [getMinutes, padStart]
requires: [Date, ローカル時刻, 月番号, getDay]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-get-minutes-20261209, SRC-mdn-js-string-pad-start-20261209, SRC-mdn-js-date-get-hours-20261209, SRC-mdn-js-date-get-full-year-20261209, SRC-typescriptbook-builtin-api-date, SRC-mdn-js-date-get-date-20261209, SRC-mdn-js-date-get-day-20261209]
---

<!-- _class: lead -->
# 3-2-2 日時の部品をそろえて表示する

<!-- ノート: 予約一覧と案内札で、同じ日時をそれぞれの書式で出したい。 -->

---

# やりたいこと

予約一覧と案内札で、同じ日時をそれぞれの書式で出したい。

<!-- ノート: 必要な部品を取り出し、指定の桁や曜日で表示するにはどう書けばよいでしょうか。 -->

---

# 覚えること

getMinutes などの部品を padStart で桁をそろえ、決めた書式に組み立てます。

<!-- ノート: getMinutes などの部品を padStart で桁をそろえ、決めた書式に組み立てます。 -->

---

# 桁をそろえて時分を作る

```ts
const bookingAt = new Date(2026, 5 - 1, 12, 9, 5);
const pad = (n: number): string => String(n).padStart(2, "0");
const hours = pad(bookingAt.getHours());
const minutes = pad(bookingAt.getMinutes());
console.log(`${hours}:${minutes}`); // 09:05
```

`String(5).padStart(2, "0")` は `"05"` です。すでに 2 桁の `12` は変わりません。

<!-- ノート: 分の 5 は padStart で 05 にそろえます。 -->

---

# 年月日と曜日つきの札を作る

```ts
const bookingAt = new Date(2026, 5 - 1, 12, 9, 5);
const pad = (n: number): string => String(n).padStart(2, "0");
const month = pad(bookingAt.getMonth() + 1);
const day = pad(bookingAt.getDate());
console.log(`${bookingAt.getFullYear()}-${month}-${day}`); // 2026-05-12

const days = ["日", "月", "火", "水", "木", "金", "土"];
const year = bookingAt.getFullYear();
const month = bookingAt.getMonth() + 1;
const date = bookingAt.getDate();
const weekday = days[bookingAt.getDay()] ?? "";
console.log(`${year}年${month}月${date}日（${weekday}）`);
// 2026年5月12日（火）
```

<!-- ノート: 同じ予約から、一覧用と案内札用の書式を作ります。 -->

---

<!-- _class: summary -->
# まとめ

getMinutes などの部品を padStart で桁をそろえ、決めた書式に組み立てます。

<!-- ノート: getMinutes などの部品を padStart で桁をそろえ、決めた書式に組み立てます。 -->
