---
id: 5-1-1
title: 取得した 1 件の形を整える
takeaway: "取得を待ってから、一覧を必要な形に整えて返します。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-array-length-20261204, SRC-mdn-js-array-map-20261203, SRC-mdn-js-for-of-20261209, SRC-mdn-js-return-20261209]
---

<!-- _class: lead -->
# 5-1-1 取得した 1 件の形を整える

<!-- ノート: 会員の貸出の一覧を取り寄せ、件数・題名の並び・いちばん新しい貸出を調べたい。 -->

---

# やりたいこと

会員の貸出の一覧を取り寄せ、件数・題名の並び・いちばん新しい貸出を調べたい。

取得した一覧から、知りたい形の値を取り出して返すには、どう書けばよいでしょうか。

<!-- ノート: 取得した一覧から、知りたい形の値を取り出して返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

取得を待ってから、一覧を必要な形に整えて返します。

<!-- ノート: 一覧を待ってから読みたい値を選びます。 -->

---

# 待って貸出を返す関数

```ts
function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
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

<!-- ノート: 貸出は三件ある例を使います。 -->

---

# 一覧から三つの値を取り出す

```ts
async function describeLoans(memberId: number) {
  const loans = await fetchLoans(memberId);
  const titles = loans.map((loan) => loan.title);
  let newest: Loan | undefined;
  for (const loan of loans) {
    if (newest === undefined || loan.id > newest.id) newest = loan;
  }
  return { count: loans.length, titles, newestId: newest?.id };
}
const overview = await describeLoans(1);
console.log(overview.count, overview.titles, overview.newestId);
// 3, ["川の図鑑", "月の地図", "森の手帳"], 15
```

<!-- ノート: 件数と題名を読み、番号は一件ずつ比べます。 -->

---

<!-- _class: summary -->
# まとめ

取得を待ってから、一覧を必要な形に整えて返します。

<!-- ノート: 取得を待ってから、一覧を必要な形に整えて返します。 -->
