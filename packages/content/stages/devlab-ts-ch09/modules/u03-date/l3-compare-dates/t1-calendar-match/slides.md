---
id: 3-3-1
title: 暦の部品だけで基準日と比べる
takeaway: "年月日の部品をすべて比べて同じ日を判定し、月日が節目の手前なら年の差から 1 を引きます。"
introduces: []
requires: [Date, ローカル時刻, 月番号]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date-get-date-20261209, SRC-mdn-js-date-get-full-year-20261209, SRC-mdn-js-date-get-month-20261209]
---

<!-- _class: lead -->
# 3-3-1 暦の部品だけで基準日と比べる

<!-- ノート: 時刻が違っても同じ日の予約をまとめたい。 -->

---

# やりたいこと

時刻が違っても同じ日の予約をまとめたい。部屋の運用を始めてから丸何年かも知りたい。

<!-- ノート: 年月日のどこを比べれば、同じ日か、今年の節目を迎えたかが分かるでしょうか。 -->

---

# 覚えること

年月日の部品をすべて比べて同じ日を判定し、月日が節目の手前なら年の差から 1 を引きます。

<!-- ノート: 年月日の部品をすべて比べて同じ日を判定し、月日が節目の手前なら年の差から 1 を引きます。 -->

---

# 年月日をすべて比べる

```ts
const morning = new Date(2026, 5 - 1, 12, 9);
const evening = new Date(2026, 5 - 1, 12, 16);
const sameDay =
  morning.getFullYear() === evening.getFullYear() &&
  morning.getMonth() === evening.getMonth() &&
  morning.getDate() === evening.getDate();
console.log(sameDay); // true
```

<!-- ノート: 時刻が違っても、年月日がすべて同じなら同じ日です。 -->

---

# 満年数を数える

```ts
function fullYears(from: Date, to: Date): number {
  const gap = to.getFullYear() - from.getFullYear();
  const earlierMonth = to.getMonth() < from.getMonth();
  const sameMonth = to.getMonth() === from.getMonth();
  const early = earlierMonth || (sameMonth && to.getDate() < from.getDate());
  return early ? gap - 1 : gap;
}
const opened = new Date(2023, 5 - 1, 13);
console.log(fullYears(opened, new Date(2026, 5 - 1, 12))); // 2
console.log(fullYears(opened, new Date(2026, 5 - 1, 13))); // 3
```

利用開始が 2023 年 5 月 13 日なら、2026 年 5 月 12 日は満 2 年、13 日は満 3 年です。

<!-- ノート: 年の差から始めて、月日が節目の手前なら 1 を引きます。 -->

---

<!-- _class: summary -->
# まとめ

年月日の部品をすべて比べて同じ日を判定し、月日が節目の手前なら年の差から 1 を引きます。

<!-- ノート: 年月日の部品をすべて比べて同じ日を判定し、月日が節目の手前なら年の差から 1 を引きます。 -->
