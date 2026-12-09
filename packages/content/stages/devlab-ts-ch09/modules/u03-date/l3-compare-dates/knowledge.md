---
sourceRefs: [SRC-mdn-js-date-get-full-year-20261209, SRC-mdn-js-date-get-date-20261209, SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-mdn-js-date-utc-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示される値はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-calendar-match -->

```ts
const a = new Date(2026, 5 - 1, 12, 23, 30);
const b = new Date(2026, 5 - 1, 13, 0, 10);
console.log(
  a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate(),
);
```

- A. true を表示する
- B. false を表示する
- C. 何も表示しない

<details>
<summary>解答</summary>

**B** — 2 つの時刻は 40 分しか離れていませんが、日が 12 と 13 で違います。年月日がすべて同じではないので `false` です。

</details>

### Q2. 表示される時の並びはどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-instant-order -->

```ts
const at = (hour: number): Date => new Date(2026, 5 - 1, 12, hour);
const times = [at(15), at(9), at(12)];
const ordered = [...times].sort((a, b) => a.getTime() - b.getTime());
console.log(times.map((d) => d.getHours()));
```

- A. [9, 12, 15]
- B. [15, 9, 12]
- C. [12, 9, 15]

<details>
<summary>解答</summary>

**B** — 並べ替えたのはスプレッドで作ったコピーの `ordered` です。表示しているのは元の `times` なので、並べる前の順のままです。

</details>

### Q3. 表示される日数はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-calendar-distance -->

```ts
const calendarMark = (d: Date): number =>
  Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
const dayLength = 24 * 60 * 60 * 1000;
const a = new Date(2026, 5 - 1, 12, 23);
const b = new Date(2026, 5 - 1, 14, 1);
console.log((calendarMark(b) - calendarMark(a)) / dayLength);
```

- A. 1
- B. 2
- C. 26

<details>
<summary>解答</summary>

**B** — 時刻を外した日付は、12 日と 14 日です。目盛りの差を 1 日分で割ると 2 日です。26 は、時間の差です。

</details>
