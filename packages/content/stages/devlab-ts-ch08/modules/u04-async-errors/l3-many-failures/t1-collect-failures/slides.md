---
id: 4-3-1
title: 失敗を残して全体は続ける
takeaway: "手続きごとに成功と失敗を分けて記録すると、失敗があっても全体の結果を集められます。"
introduces: []
requires: [async, await, Promise, catch, return await, Promise.allSettled, allSettled の status]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-async-function-20261209, SRC-mdn-js-error-message-20261204]
---

<!-- _class: lead -->
# 4-3-1 失敗を残して全体は続ける

<!-- ノート: 貸出の手続きを順に行い、失敗した手続きは記録に残して、残りを続けたい。 -->

---

# やりたいこと

貸出の手続きを順に行い、失敗した手続きは記録に残して、残りを続けたい。全部同時に動かしたときも、失敗した数・失敗した位置・成功した値と失敗の文を調べたい。

<!-- ノート: 失敗を記録に残しながら最後まで続け、同時に動かした結果を成功と失敗に分けて集めるには、どう書けばよいでしょうか。 -->

---

# 覚えること

手続きごとに成功と失敗を分けて記録すると、失敗があっても全体の結果を集められます。

<!-- ノート: 手続きごとに成功と失敗を分けて記録すると、失敗があっても全体の結果を集められます。 -->

---

# 順に呼び、失敗を記録する

```ts
const desks = [
  async () => "貸出票21",
  async () => { throw new Error("貸出中"); },
  async () => "貸出票23",
  async () => { throw "休館"; },
];

function loanMessage(error: unknown): string {
  return error instanceof Error ? error.message : "不明なエラー";
}

const log: string[] = [];
const tickets: string[] = [];
for (const desk of desks) {
  try {
    tickets.push(await desk());
  } catch (error) {
    log.push(loanMessage(error));
  }
}
console.log(tickets); // ["貸出票21", "貸出票23"]
console.log(log); // ["貸出中", "不明なエラー"]
```

### 最初の成功で止める

```ts
async function firstTicket(): Promise<string | undefined> {
  for (const desk of desks) {
    try {
      return await desk();
    } catch {
      // この窓口が失敗したら次へ
    }
  }
  return undefined;
}
console.log(await firstTicket()); // 貸出票21
```

上と同じ desks を使います。

<!-- ノート: 一件だけ欲しいときは、成功した値をその場で返します。 -->

---

# 同時に呼び、結果ごとに集める

```ts
const outcomes = await Promise.allSettled(desks.map((desk) => desk()));
const failedAt: number[] = [];
const issued: string[] = [];
const reasons: string[] = [];
for (const [index, outcome] of outcomes.entries()) {
  if (outcome.status === "rejected") {
    failedAt.push(index);
    reasons.push(loanMessage(outcome.reason));
  } else {
    issued.push(outcome.value);
  }
}
console.log(failedAt.length, failedAt); // 2、[1, 3]
console.log(issued, reasons); // 貸出票21・23、貸出中・不明なエラー
```

前のページまでの desks と loanMessage を使います。問16の解答例は flatMap ですが、ここで使う for 文と push でも解けます。

<!-- ノート: 失敗の位置は、二番目と四番目なので一と三です。 -->

---

<!-- _class: summary -->
# まとめ

手続きごとに成功と失敗を分けて記録すると、失敗があっても全体の結果を集められます。

<!-- ノート: 手続きごとに成功と失敗を分けて記録すると、失敗があっても全体の結果を集められます。 -->
