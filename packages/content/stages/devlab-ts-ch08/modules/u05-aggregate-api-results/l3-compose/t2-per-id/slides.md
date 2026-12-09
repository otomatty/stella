---
id: 5-3-2
title: 番号ごとに複数の取得を束ねる
takeaway: "会員番号ごとに取得を一組にして、外側で全体の失敗の扱いを選びます。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, Promise.all, Promise.allSettled, allSettled の status]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-destructuring-20261204, SRC-mdn-js-array-length-20261204, SRC-mdn-js-array-map-20261203, SRC-mdn-js-for-of-20261209, SRC-mdn-js-continue-20261204, SRC-mdn-js-array-push]
---

<!-- _class: lead -->
# 5-3-2 番号ごとに複数の取得を束ねる

<!-- ノート: 会員番号の一覧から、貸出がいちばん多い人を調べたい。貸出の一覧に、借りた人の名前を付けたい。 -->

---

# やりたいこと

会員番号の一覧から、貸出がいちばん多い人を調べたい。貸出の一覧に、借りた人の名前を付けたい。

番号ごとに、複数の取得を組み合わせた 1 つの値を作るには、どう書けばよいでしょうか。

<!-- ノート: 番号ごとに、複数の取得を組み合わせた 1 つの値を作るには、どう書けばよいでしょうか。 -->

---

# 覚えること

会員番号ごとに取得を一組にして、外側で全体の失敗の扱いを選びます。

**会員と貸出の取得**

```ts
function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type Member = { id: number; name: string };

async function fetchMember(id: number): Promise<Member> {
  await pause(id === 1 || id === 4 ? 300 : 100);
  if (id === 9 || id === 8) throw new Error("会員を取得できません");
  return { id, name: id === 1 ? "月の花子" : `会員${id}` };
}

type Loan = { id: number; title: string };

async function fetchLoans(memberId: number): Promise<Loan[]> {
  await pause(300);
  if (memberId === 2 || memberId === 8) throw new Error("貸出を取得できません");
  if (memberId !== 1) return [{ id: 21, title: "風の地図" }];
  return [
    { id: 11, title: "川の図鑑" },
    { id: 15, title: "月の地図" },
    { id: 12, title: "森の手帳" },
  ];
}
```

<!-- ノート: 会員二は、会員情報が取れても貸出の取得が失敗します。 -->

---

# 番号ごとに組み、成功した人の中で比べる

```ts
async function fetchShelf(id: number) {
  const [member, loans] = await Promise.all([
    fetchMember(id), fetchLoans(id),
  ]);
  return { name: member.name, loanCount: loans.length, loans };
}

const outcomes = await Promise.allSettled([3, 2, 1].map(fetchShelf));
let busiest: { name: string; loanCount: number } | undefined;
for (const item of outcomes) {
  if (item.status !== "fulfilled") continue;
  const { name, loanCount } = item.value;
  if (busiest === undefined || loanCount > busiest.loanCount) {
    busiest = { name, loanCount };
  }
}
console.log(busiest?.name); // 月の花子
```

<!-- ノート: 会員二の組を飛ばし、取れた人の件数を比べます。 -->

---

# 全員を待ち、名前を付けた貸出を並べる

```ts
const shelves = await Promise.all([3, 1].map(fetchShelf));
const labeled: { title: string; borrower: string }[] = [];
for (const shelf of shelves) {
  for (const loan of shelf.loans) {
    labeled.push({ title: loan.title, borrower: shelf.name });
  }
}
console.log(labeled[0]); // { title: "風の地図", borrower: "会員3" }
console.log(labeled.length); // 4
```

外側の `Promise.all` では一人でも失敗したら全体が失敗します。問16の解答例は `flatMap` を使いますが、`for` 文で解けます。

<!-- ノート: 全員分がそろった例では、貸出一件ごとに会員名を添えます。 -->

---

<!-- _class: summary -->
# まとめ

会員番号ごとに取得を一組にして、外側で全体の失敗の扱いを選びます。

<!-- ノート: 会員番号ごとに取得を一組にして、外側で全体の失敗の扱いを選びます。 -->
