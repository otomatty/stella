---
id: 4-2-1
title: 失敗したらやり直す
takeaway: "失敗を受けたら上限まで呼び直し、全部失敗したら最後の失敗を投げます。"
introduces: []
requires: [async, await, Promise, catch, return await]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-typescriptbook-statements-exception, SRC-typescriptbook-asynchronous-await, SRC-mdn-js-async-function-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-return-20261209]
---

<!-- _class: lead -->
# 4-2-1 失敗したらやり直す

<!-- ノート: 貸出の手続きが失敗したら、もう 1 回だけやり直したい。 -->

---

# やりたいこと

貸出の手続きが失敗したら、もう 1 回だけやり直したい。成功するまで何回か繰り返し、全部失敗したら最後の失敗を知らせたい。

<!-- ノート: 失敗したら同じ手続きをもう一度行い、回数の上限を決めて繰り返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

失敗を受けたら上限まで呼び直し、全部失敗したら最後の失敗を投げます。

<!-- ノート: 失敗を受けたら上限まで呼び直し、全部失敗したら最後の失敗を投げます。 -->

---

# 一回だけ呼び直す

```ts
function loanDesk(failures: number) {
  let calls = 0;
  return async (): Promise<string> => {
    calls++;
    if (calls <= failures) throw new Error(`受付エラー ${calls}`);
    return "貸出票21";
  };
}

async function renewLoanOnce(job: () => Promise<string>) {
  try {
    return await job();
  } catch {
    return await job();
  }
}
```

<!-- ノート: 一回目の失敗だけを受け止めて、もう一度呼びます。 -->

---

# 回数の上限まで試す

```ts
async function renewLoan(job: () => Promise<string>, max: number) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= max; attempt++) {
    try {
      const ticket = await job();
      return { ticket, attempts: attempt };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

console.log(await renewLoanOnce(loanDesk(1))); // 貸出票21
console.log(await renewLoan(loanDesk(2), 3)); // 貸出票21 と 3
try {
  await renewLoanOnce(loanDesk(2));
} catch (error) {
  if (error instanceof Error) console.log(error.message); // 受付エラー 2
}
try {
  await renewLoan(loanDesk(3), 3);
} catch (error) {
  if (error instanceof Error) console.log(error.message); // 受付エラー 3
}
```

前のページの関数を先に置いて実行します。

<!-- ノート: 成功したら何回目かも返せます。全滅なら最後の失敗を知らせます。 -->

---

<!-- _class: summary -->
# まとめ

失敗を受けたら上限まで呼び直し、全部失敗したら最後の失敗を投げます。

<!-- ノート: 失敗を受けたら上限まで呼び直し、全部失敗したら最後の失敗を投げます。 -->
