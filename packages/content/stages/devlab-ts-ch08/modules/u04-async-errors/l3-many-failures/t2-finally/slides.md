---
id: 4-3-2
title: finally の中で後始末を待つ
takeaway: "try の中で手続きを待ち、finally の中で片付けも待つと、結果が届く前に片付きます。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, finally, return await]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-async-function-20261209]
---

<!-- _class: lead -->
# 4-3-2 finally の中で後始末を待つ

<!-- ノート: 貸出の手続きが成功しても失敗しても、最後に返却棚の片付けを行いたい。 -->

---

# やりたいこと

貸出の手続きが成功しても失敗しても、最後に返却棚の片付けを行いたい。

<!-- ノート: 結果にかかわらず、最後に片付けを待つには、どう書けばよいでしょうか。 -->

---

# 覚えること

try の中で手続きを待ち、finally の中で片付けも待つと、結果が届く前に片付きます。

<!-- ノート: try の中で手続きを待ち、finally の中で片付けも待つと、結果が届く前に片付きます。 -->

---

# 手続きと片付けの順を比べる

```ts
function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function issueLoan(log: string[], available = true): Promise<string> {
  await pause(300);
  log.push(available ? "手続き完了" : "手続き失敗");
  if (!available) throw new Error("貸出中");
  return "貸出票21";
}

async function tidyShelf(log: string[]): Promise<void> {
  await pause(0);
  log.push("片付け");
}
```

### 約束の待ち方で順が変わる

```ts
async function tidyTooSoon(log: string[]) {
  try {
    return issueLoan(log);
  } finally {
    await tidyShelf(log);
  }
}

async function lendAndTidy(log: string[], available = true) {
  try {
    return await issueLoan(log, available);
  } finally {
    await tidyShelf(log);
  }
}
```

<!-- ノート: 手続きの待ちを足すと、片付けを始める順が変わります。 -->

---

# 成功と失敗の記録を確かめる

```ts
const early: string[] = [];
await tidyTooSoon(early);
console.log(early); // ["片付け", "手続き完了"]

const inOrder: string[] = [];
await lendAndTidy(inOrder);
console.log(inOrder); // ["手続き完了", "片付け"]

const failed: string[] = [];
try {
  await lendAndTidy(failed, false);
} catch (error) {
  if (error instanceof Error) console.log(error.message); // 貸出中
}
console.log(failed); // ["手続き失敗", "片付け"]
```

前のページまでの関数に続けて実行します。

<!-- ノート: 正しい順なら、失敗した場合も片付けが後に来ます。 -->

---

<!-- _class: summary -->
# まとめ

try の中で手続きを待ち、finally の中で片付けも待つと、結果が届く前に片付きます。

<!-- ノート: try の中で手続きを待ち、finally の中で片付けも待つと、結果が届く前に片付きます。 -->
