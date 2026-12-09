---
sourceRefs: [SRC-mdn-js-await-20261209, SRC-typescriptbook-asynchronous-await, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-async-function-20261209, SRC-typescriptbook-statements-exception, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 何回目で呼び出しが止まりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-retry -->

```ts
let visits = 0;
async function getSlip(): Promise<string> {
  visits++;
  if (visits === 1) throw new Error("受付中断");
  return "貸出票31";
}

async function issueSlip(): Promise<string> {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      return await getSlip();
    } catch {
      // 次の手続きに進む
    }
  }
  throw new Error("受付終了");
}

await issueSlip();
console.log(visits);
```

- A. 一回目のあとで止まる
- B. 二回目のあとで止まる
- C. 四回目のあとで止まる

<details>
<summary>解答</summary>

**B** — 一回目は catch に移ります。二回目は成功し、その場で return が関数を終えます。

</details>

### Q2. この例では待つ処理が何回動きますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-pause-should-retry -->

```ts
let breaks = 0;
function pause(ms: number): Promise<void> {
  breaks++;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function findSlip(): Promise<string> {
  throw new Error("通信が途切れました");
}

for (let attempt = 1; attempt <= 2; attempt++) {
  try {
    await findSlip();
  } catch {
    if (attempt < 2) await pause(5);
  }
}
console.log(breaks);
```

- A. 待つ処理は〇回
- B. 待つ処理は一回
- C. 待つ処理は二回

<details>
<summary>解答</summary>

**B** — 一回目は次の手続きが残っています。二回目は上限に達しているので、待つ処理を呼びません。

</details>
