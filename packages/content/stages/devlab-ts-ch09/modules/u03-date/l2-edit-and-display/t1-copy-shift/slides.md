---
id: 3-2-1
title: コピーの暦を進める
takeaway: "getTime でコピーを作り、setDate と setHours で月や日をまたいでずらします。"
introduces: [getTime, setDate, setHours]
requires: [Date, ローカル時刻, 月番号]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-get-time-20261209, SRC-mdn-js-date-constructor-20261209, SRC-mdn-js-date-set-date-20261209, SRC-mdn-js-date-set-hours-20261209]
---

<!-- _class: lead -->
# 3-2-1 コピーの暦を進める

<!-- ノート: 元の予約を残して、翌日の同じ時間や 3 時間あとを提案したい。 -->

---

# やりたいこと

元の予約を残して、翌日の同じ時間や 3 時間あとを提案したい。

<!-- ノート: 元の日時を残し、月や日をまたいで予約をずらすにはどう書けばよいでしょうか。 -->

---

# 覚えること

getTime でコピーを作り、setDate と setHours で月や日をまたいでずらします。

<!-- ノート: getTime でコピーを作り、setDate と setHours で月や日をまたいでずらします。 -->

---

# コピーを作って日を進める

```ts
const bookingAt = new Date(2026, 6 - 1, 30, 22);
const proposal = new Date(bookingAt.getTime());
proposal.setDate(proposal.getDate() + 1);
console.log(proposal.getMonth() + 1, proposal.getDate()); // 7 1
console.log(bookingAt.getMonth() + 1, bookingAt.getDate()); // 6 30
```

`setDate` は Date を書き換えます。コピーに使えば、元の予約は残ります。範囲を超えた日は次の月に繰り上がります。

<!-- ノート: getTime のコピーに setDate を使います。 -->

---

# コピーを作って時を進める

```ts
const bookingAt = new Date(2026, 6 - 1, 30, 22);
const later = new Date(bookingAt.getTime());
later.setHours(later.getHours() + 3);
console.log(later.getMonth() + 1, later.getDate(), later.getHours()); // 7 1 1
console.log(bookingAt.getDate(), bookingAt.getHours()); // 30 22
```

`setHours` は現地の時計を進める操作です。夏時間をまたぐと、経過ミリ秒で同じ時間数を足した場合とずれることがあります。

<!-- ノート: setHours で時を進めると、日付も繰り上がります。 -->

---

<!-- _class: summary -->
# まとめ

getTime でコピーを作り、setDate と setHours で月や日をまたいでずらします。

<!-- ノート: getTime でコピーを作り、setDate と setHours で月や日をまたいでずらします。 -->
