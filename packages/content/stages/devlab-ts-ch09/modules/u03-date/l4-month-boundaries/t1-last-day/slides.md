---
id: 3-4-1
title: 翌月の 0 日から月末を求める
takeaway: "翌月の 0 日を作ると月末の Date になり、getDate で月の日数を読めます。"
introduces: []
requires: [Date, ローカル時刻, 月番号]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-constructor-20261209, SRC-mdn-js-date-get-date-20261209, SRC-mdn-js-date-get-month-20261209]
---

<!-- _class: lead -->
# 3-4-1 翌月の 0 日から月末を求める

<!-- ノート: 月ごとに予約受付の最終日を決めたい。 -->

---

# やりたいこと

月ごとに予約受付の最終日を決めたい。

<!-- ノート: 月によって日数が違うとき、月の最後を求めるにはどう書けばよいでしょうか。 -->

---

# 覚えること

翌月の 0 日を作ると月末の Date になり、getDate で月の日数を読めます。

<!-- ノート: 翌月の 0 日を作ると月末の Date になり、getDate で月の日数を読めます。 -->

---

# 零日で月末を作る

```ts
const endDay = new Date(2026, 5, 0);
console.log(endDay.getMonth() + 1, endDay.getDate()); // 5 31
console.log(leapEnd.getMonth() + 1, leapEnd.getDate()); // 2 29
```

`new Date(2026, 5, 0)` は 5 月 31 日です。月番号の 5 は 6 月なので、その 0 日が一つ前の日になります。

<!-- ノート: 翌月の 0 日は、その月の最終日です。 -->

---

# 予約の日時から月末を作る

```ts
const bookingAt = new Date(2026, 5 - 1, 12, 9);
const year = bookingAt.getFullYear();
const monthEnd = new Date(year, bookingAt.getMonth() + 1, 0);
console.log(monthEnd.getMonth() + 1, monthEnd.getDate()); // 5 31
```

月番号が 12 になるときは年が繰り上がり、0 日で前の年の 12 月 31 日になります。

<!-- ノート: 月番号に 1 を足して、日に 0 を渡します。 -->

---

<!-- _class: summary -->
# まとめ

翌月の 0 日を作ると月末の Date になり、getDate で月の日数を読めます。

<!-- ノート: 翌月の 0 日を作ると月末の Date になり、getDate で月の日数を読めます。 -->
