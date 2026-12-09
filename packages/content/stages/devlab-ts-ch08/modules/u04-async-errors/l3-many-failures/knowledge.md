---
sourceRefs: [SRC-mdn-js-promise-all-settled-20261209, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-await-20261209, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-promise-race-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 失敗した位置の配列には何が入りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-collect-failures -->

```ts
const outcomes = await Promise.allSettled([
  Promise.reject(new Error("休館")),
  Promise.resolve("貸出票31"),
  Promise.reject(new Error("貸出中")),
]);
const failures: number[] = [];
for (const [index, outcome] of outcomes.entries()) {
  if (outcome.status === "rejected") failures.push(index);
}
console.log(failures);
```

- A. 位置一と二が入る
- B. 位置一だけが入る
- C. 位置〇と二が入る

<details>
<summary>解答</summary>

**C** — 結果は渡した順に並びます。先頭と最後が失敗なので、〇から数えた位置は 0 と 2 です。

</details>

### Q2. どの順で記録が残りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-finally -->

```ts
const events: string[] = [];
async function acceptReturn() {
  await Promise.resolve();
  events.push("返却済み");
  return "受付票";
}

async function finishReturn() {
  try {
    return await acceptReturn();
  } finally {
    events.push("棚の片付け");
  }
}

await finishReturn();
console.log(events);
```

- A. 返却済み、棚の片付けの順
- B. 棚の片付け、返却済みの順
- C. 棚の片付けの記録だけ

<details>
<summary>解答</summary>

**A** — try の中で先に返却を待ちます。返却済みと記録したあとに finally に移ります。

</details>

### Q3. この二つの約束から何が届きますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t3-timeout-race -->

```ts
const reply = new Promise<string>((resolve) => {
  setTimeout(() => resolve("予約票41"), 5);
});
const cutoff = new Promise<never>((_, reject) => {
  setTimeout(() => reject(new Error("受付の時間切れ")), 100);
});

try {
  console.log(await Promise.race([cutoff, reply]));
} catch (error) {
  if (error instanceof Error) console.log(error.message);
}
```

- A. 先に並べた時間切れの文
- B. 先に届いた予約票41
- C. 後から届く時間切れの文

<details>
<summary>解答</summary>

**B** — 配列内での位置に関係なく、先に決まった約束の結果が届きます。この例では予約票が先です。

</details>
