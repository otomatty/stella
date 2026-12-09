---
id: 4-2-2
title: やり直す前に待ち、やり直す価値のない失敗はすぐ投げる
takeaway: "やり直す価値のある失敗だけを、次の試行があるときに少し待ってからやり直します。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, catch, return await]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-return-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-async-function-20261209]
---

<!-- _class: lead -->
# 4-2-2 やり直す前に待ち、やり直す価値のない失敗はすぐ投げる

<!-- ノート: 通信が途切れた失敗は少し待ってからやり直したいが、本が存在しない失敗はやり直しても同じなので、すぐ知らせたい。 -->

---

# やりたいこと

通信が途切れた失敗は少し待ってからやり直したいが、本が存在しない失敗はやり直しても同じなので、すぐ知らせたい。

<!-- ノート: やり直す前に待ち、失敗の種類によってやり直すかを決めるには、どう書けばよいでしょうか。 -->

---

# 覚えること

やり直す価値のある失敗だけを、次の試行があるときに少し待ってからやり直します。

<!-- ノート: やり直す価値のある失敗だけを、次の試行があるときに少し待ってからやり直します。 -->

---

# やり直す手続きと待ち時間

```ts
function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function pickupDesk(missing = false) {
  let calls = 0;
  return async (): Promise<string> => {
    calls++;
    if (missing) throw new Error("本がありません");
    if (calls <= 2) throw new Error("通信が途切れました");
    return "取り寄せ票21";
  };
}

function shouldRetry(error: unknown): boolean {
  return error instanceof Error && error.message === "通信が途切れました";
}
```

<!-- ノート: 通信の失敗だけをやり直す例にします。 -->

---

# 種類を見て、次があるときだけ待つ

```ts
async function requestPickup(job: () => Promise<string>, max: number, ms: number) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= max; attempt++) {
    try {
      return await job();
    } catch (error) {
      if (!shouldRetry(error)) throw error;
      lastError = error;
      if (attempt < max) await pause(ms);
    }
  }
  throw lastError;
}

const started = Date.now();
const ticket = await requestPickup(pickupDesk(), 3, 100);
console.log(ticket, Date.now() - started); // 取り寄せ票21、約 200 ミリ秒

try {
  await requestPickup(pickupDesk(true), 3, 100);
} catch (error) {
  if (error instanceof Error) console.log(error.message); // 本がありません
}
```

前のページの関数を先に置いて実行します。

<!-- ノート: 二度失敗する例では、百ミリ秒の待ちが二度入ります。 -->

---

<!-- _class: summary -->
# まとめ

やり直す価値のある失敗だけを、次の試行があるときに少し待ってからやり直します。

<!-- ノート: やり直す価値のある失敗だけを、次の試行があるときに少し待ってからやり直します。 -->
