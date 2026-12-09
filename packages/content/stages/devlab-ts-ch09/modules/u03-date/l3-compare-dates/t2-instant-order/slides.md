---
id: 3-3-2
title: 時刻の前後を数で比べる
takeaway: "getTime の数で時刻の前後を比べ、最後の予約を選び、コピーを並べ替えます。"
introduces: []
requires: [Date, ローカル時刻, 月番号, getTime]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-get-time-20261209, SRC-typescriptbook-builtin-api-date, SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array]
---

<!-- _class: lead -->
# 3-3-2 時刻の前後を数で比べる

<!-- ノート: 予約の開始順を並べ、いちばん遅い開始時刻を見つけたい。 -->

---

# やりたいこと

予約の開始順を並べ、いちばん遅い開始時刻を見つけたい。

<!-- ノート: 分まで含めて前後を比べるには、何を基準にすればよいでしょうか。 -->

---

# 覚えること

getTime の数で時刻の前後を比べ、最後の予約を選び、コピーを並べ替えます。

<!-- ノート: getTime の数で時刻の前後を比べ、最後の予約を選び、コピーを並べ替えます。 -->

---

# getTime の数で前後を比べる

```ts
const nine = new Date(2026, 5 - 1, 12, 9);
const eleven = new Date(2026, 5 - 1, 12, 11);
console.log(nine.getTime() < eleven.getTime()); // true
```

<!-- ノート: 数が小さいほうが、前の時刻です。 -->

---

# 最後を選び、コピーを並べる

```ts
const at = (hour: number): Date => new Date(2026, 5 - 1, 12, hour);
const bookingTimes = [at(11), at(9), at(10)];
let lastStart: Date | undefined;
for (const time of bookingTimes) {
  if (!lastStart || time.getTime() > lastStart.getTime()) lastStart = time;
}
console.log(lastStart?.getHours()); // 11

const ordered = [...bookingTimes].sort((a, b) => a.getTime() - b.getTime());
console.log(ordered.map((d) => d.getHours())); // [9, 10, 11]
console.log(bookingTimes.map((d) => d.getHours())); // [11, 9, 10]
```

空の配列では `lastStart` が `undefined` のままです。

<!-- ノート: 選ぶときも並べるときも、getTime の数を基準にします。 -->

---

<!-- _class: summary -->
# まとめ

getTime の数で時刻の前後を比べ、最後の予約を選び、コピーを並べ替えます。

<!-- ノート: getTime の数で時刻の前後を比べ、最後の予約を選び、コピーを並べ替えます。 -->
