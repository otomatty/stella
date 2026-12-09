---
id: 3-1-1
title: 年月日の部品で現地の日付を作る
takeaway: "月から 1 を引いた番号で現地の日時を作り、年月日と時を部品で読みます。"
introduces: [Date, ローカル時刻, 月番号]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-constructor-20261209, SRC-mdn-js-date, SRC-typescriptbook-builtin-api-date, SRC-mdn-js-date-get-month-20261209, SRC-mdn-js-date-get-full-year-20261209, SRC-mdn-js-date-get-date-20261209, SRC-mdn-js-date-get-hours-20261209]
---

<!-- _class: lead -->
# 3-1-1 年月日の部品で現地の日付を作る

<!-- ノート: 5 月 12 日の朝の予約を作り、当日分の集計用に同じ日の始まりも作りたい。 -->

---

# やりたいこと

5 月 12 日の朝の予約を作り、当日分の集計用に同じ日の始まりも作りたい。

<!-- ノート: 画面の年月日を現地の日時にし、日時から日付の部品を読むにはどう書けばよいでしょうか。 -->

---

# 覚えること

月から 1 を引いた番号で現地の日時を作り、年月日と時を部品で読みます。

<!-- ノート: 月から 1 を引いた番号で現地の日時を作り、年月日と時を部品で読みます。 -->

---

# 年月日と時を渡して作る

```ts
const bookingAt = new Date(2026, 5 - 1, 12, 9);
```

月は 0〜11 の月番号です。5 月は 4 を渡します。

<!-- ノート: 月は 1 を引いて月番号にして渡します。 -->

---

# 部品を読んで同じ日の始まりを作る

```ts
const bookingAt = new Date(2026, 5 - 1, 12, 9);
const dayStart = new Date(
  bookingAt.getFullYear(), bookingAt.getMonth(), bookingAt.getDate());
console.log(dayStart.getHours(), bookingAt.getHours()); // 0 9
```

`getMonth()` は月番号なので、作り直すときはそのまま渡します。表示するときは 1 を足します。

<!-- ノート: 年月日だけで作ると、時は 0 になります。 -->

---

<!-- _class: summary -->
# まとめ

月から 1 を引いた番号で現地の日時を作り、年月日と時を部品で読みます。

<!-- ノート: 月から 1 を引いた番号で現地の日時を作り、年月日と時を部品で読みます。 -->
