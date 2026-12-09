---
sourceRefs: [SRC-mdn-js-date-constructor-20261209, SRC-mdn-js-date-get-month-20261209, SRC-mdn-js-date-get-hours-20261209, SRC-mdn-js-date-get-day-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示される組はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-local-date -->

```ts
const d = new Date(2026, 8 - 1, 20, 14);
console.log(d.getMonth(), d.getHours());
```

- A. 8 14
- B. 7 14
- C. 8 2

<details>
<summary>解答</summary>

**B** — `8 - 1` で月番号の 7 を渡しています。`getMonth()` はその月番号の 7 を、`getHours()` は 14 を返します。

</details>

### Q2. 表示される値はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-weekday -->

```ts
const day = new Date(2026, 5 - 1, 18).getDay();
console.log(day === 0 || day === 6);
```

- A. true を表示する
- B. false を表示する
- C. 1 を表示する

<details>
<summary>解答</summary>

**B** — 2026 年 5 月 18 日は月曜日で、`getDay()` は 1 です。0 でも 6 でもないので `false` を表示します。

</details>
