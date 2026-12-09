---
id: 2-3-1
title: 手続きの列を順に動かす・一度に動かす
takeaway: "手続きは関数のまま並べ、動かしたい時点で一件ずつ、または一度に呼びます。"
introduces: []
requires: [async, await, Promise, new Promise, resolve, setTimeout, Promise.all, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-using-promises-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-mdn-js-promise-all-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-array-length-20261204]
---

<!-- _class: lead -->
# 2-3-1 手続きの列を順に動かす・一度に動かす

<!-- ノート: 「本を取り寄せる」「貸出票を印刷する」などの手続きを、1 つ終わったら次へ、の順で進めたい。 -->

---

# やりたいこと

「本を取り寄せる」「貸出票を印刷する」などの手続きを、1 つ終わったら次へ、の順で進めたい。全部を同時に動かして、そろったら結果を使いたいときもある。

<!-- ノート: まだ動かしていない手続きを並べておいて、順番に、または一度に動かすには、どう書けばよいでしょうか。 -->

---

# 覚えること

手続きは関数のまま並べ、動かしたい時点で一件ずつ、または一度に呼びます。

<!-- ノート: 手続きは関数のまま並べ、動かしたい時点で一件ずつ、または一度に呼びます。 -->

---

# 依頼の中身を用意する

```ts
const starts: string[] = [];
const startA = (): Promise<string> =>
  new Promise((resolve) => {
    starts.push("開始 a");
    setTimeout(() => resolve("a"), 300);
  });
const startB = (): Promise<string> =>
  new Promise((resolve) => {
    starts.push("開始 b");
    setTimeout(() => resolve("b"), 200);
  });
```

`[startA(), startB()]` と書くと、並べた時点で「開始 a」「開始 b」が記録されます。

<!-- ノート: 取り寄せを a、貸出票の印刷を b として、待ち時間を変えます。 -->

---

# 用意した依頼を、順番にまたは一度に出す

```ts
const jobs: (() => Promise<string>)[] = [startA, startB];

async function processSlips(): Promise<string[]> {
  const results: string[] = [];
  for (const job of jobs) results.push(await job());
  return results;
}

async function submitSlipsTogether(): Promise<string[]> {
  return await Promise.all(jobs.map((job) => job()));
}

async function compareProcessing(): Promise<void> {
  const serialStart = Date.now();
  const serial = await processSlips();
  console.log(serial, Date.now() - serialStart); // ["a", "b"] 約 500 ms
  const parallelStart = Date.now();
  const parallel = await submitSlipsTogether();
  console.log(parallel, Date.now() - parallelStart); // ["a", "b"] 約 300 ms
}
compareProcessing();
```

<!-- ノート: 上のスライドの定義を使います。同時に頼むと結果がそろうまでの時間が短くなります。 -->

---

<!-- _class: summary -->
# まとめ

手続きは関数のまま並べ、動かしたい時点で一件ずつ、または一度に呼びます。

<!-- ノート: 手続きは関数のまま並べ、動かしたい時点で一件ずつ、または一度に呼びます。 -->
