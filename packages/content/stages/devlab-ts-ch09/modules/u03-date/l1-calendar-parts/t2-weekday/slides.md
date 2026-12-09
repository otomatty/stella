---
id: 3-1-2
title: 曜日の番号を使う
takeaway: "getDay の番号から曜日の文字を取り出し、0 と 6 を週末と判定します。"
introduces: [getDay]
requires: [Date, ローカル時刻, 月番号]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-get-day-20261209]
---

<!-- _class: lead -->
# 3-1-2 曜日の番号を使う

<!-- ノート: 予約票に曜日を出し、週末の予約も判別したい。 -->

---

# やりたいこと

予約票に曜日を出し、週末の予約も判別したい。

<!-- ノート: 日付から、曜日を表示や判定に使える形で得るにはどう書けばよいでしょうか。 -->

---

# 覚えること

getDay の番号から曜日の文字を取り出し、0 と 6 を週末と判定します。

<!-- ノート: getDay の番号から曜日の文字を取り出し、0 と 6 を週末と判定します。 -->

---

# getDate と getDay は別の値

```ts
const bookingAt = new Date(2026, 4, 16);
console.log(bookingAt.getDate()); // 16
console.log(bookingAt.getDay()); // 6
```

`getDate()` は月の中の日付、`getDay()` は日曜日を 0 とする曜日の番号です。

<!-- ノート: 日付の数と曜日の番号を、同じ予約から読み分けます。 -->

---

# 番号から曜日の文字と週末を作る

```ts
const bookingAt = new Date(2026, 4, 16);
const dayLabels = [
  "日", "月", "火", "水", "木", "金", "土",
];
const day = bookingAt.getDay();
console.log(dayLabels[day] ?? ""); // 土
console.log(day === 0 || day === 6); // true
```

`dayLabels[day] ?? ""` で、添字が範囲外のときも文字列にそろえます。

<!-- ノート: 配列の添字に番号を使い、0 か 6 なら週末です。 -->

---

<!-- _class: summary -->
# まとめ

getDay の番号から曜日の文字を取り出し、0 と 6 を週末と判定します。

<!-- ノート: getDay の番号から曜日の文字を取り出し、0 と 6 を週末と判定します。 -->
