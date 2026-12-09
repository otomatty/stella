---
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-for-of-20261209, SRC-mdn-js-promise-resolve-20261208, SRC-mdn-js-promise-reject-20261208]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 二つの関数が呼ばれるのは、どこですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-in-order-at-once -->

```ts
const borrowSteps: (() => Promise<number>)[] = [
  () => Promise.resolve(2),
  () => Promise.resolve(5),
];

async function finishLoans(): Promise<void> {
  const copies = await Promise.all(borrowSteps.map((step) => step()));
  console.log(copies);
}
finishLoans();
```

- A. `borrowSteps` に関数を並べる行
- B. `map` の中で `step()` と書く行
- C. `console.log` で配列を表示する行

<details>
<summary>解答</summary>

**B** — 関数を並べただけでは処理は始まりません。`map` の中の `step()` で各手続きを呼び、戻ってきた約束を `Promise.all` に渡します。

</details>

### Q2. この処理から返る配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-until-failure -->

```ts
const notices: (() => Promise<string>)[] = [
  () => Promise.resolve("受取案内"),
  () => Promise.reject(new Error("送信失敗")),
  () => Promise.resolve("返却案内"),
];

async function sendNotices(): Promise<string[]> {
  const sent: string[] = [];
  for (const notice of notices) {
    try {
      sent.push(await notice());
    } catch {
      break;
    }
  }
  return sent;
}
sendNotices().then(console.log);
```

- A. 受取案内と返却案内
- B. 案内が一件もない
- C. 受取案内だけがある

<details>
<summary>解答</summary>

**C** — 二件目で失敗し、その周の `break` でループを抜けます。返却案内は呼ばれず、最初に足した受取案内だけが残ります。

</details>
