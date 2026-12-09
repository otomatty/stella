---
sourceRefs: [SRC-mdn-js-date-constructor-20261209, SRC-mdn-js-date-get-date-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示される日数はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-last-day -->

```ts
const endDay = new Date(2026, 2, 0);
console.log(endDay.getDate());
```

- A. 28
- B. 29
- C. 31

<details>
<summary>解答</summary>

**A** — 月番号の 2 は 3 月で、その 0 日は 2 月の最終日です。2026 年の 2 月は 28 日までです。

</details>
