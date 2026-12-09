---
id: 2-1-2
title: await を並べると待ちが足し算になる
takeaway: "await を一つずつ通ると、先の待ちが終わってから次の処理に進みます。"
introduces: []
requires: [async, await, Promise, Promise.resolve, new Promise, setTimeout, resolve, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-using-promises-20261209, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-typescriptbook-asynchronous-await]
---

<!-- _class: lead -->
# 2-1-2 await を並べると待ちが足し算になる

<!-- ノート: 2 つの分館の在庫を、1 つ目が届いたら 2 つ目を問い合わせて合計したい。 -->

---

# やりたいこと

2 つの分館の在庫を、1 つ目が届いたら 2 つ目を問い合わせて合計したい。本の番号の一覧から題名を 1 冊ずつ順に取り寄せ、少し待ってから返却の手続きを進めたい。

<!-- ノート: 待ちを 1 つずつ順に行い、結果を合わせるには、どう書けばよいでしょうか。 -->

---

# 覚えること

await を一つずつ通ると、先の待ちが終わってから次の処理に進みます。

<!-- ノート: await を一つずつ通ると、先の待ちが終わってから次の処理に進みます。 -->

---

# 二つの分館を順に待って測る

```ts
const pause = (ms: number): Promise<void> =>
  new Promise<void>((resolve) => setTimeout(() => resolve(), ms));
const stockAt = async (branch: number): Promise<number> => {
  await pause(300);
  return branch === 1 ? 3 : 5;
};

async function sumInOrder(): Promise<number> {
  const a = await stockAt(1);
  const b = await stockAt(2);
  return a + b;
}
const started = Date.now();
sumInOrder().then((total) => {
  console.log(total, Date.now() - started); // 8 600（約 0.6 秒）
});
```

<!-- ノート: 開始からのミリ秒を取り、待ちが二つ分あることを確かめます。 -->

---

# 一周ずつ待つ・値を使わずに待つ

```ts
const titleOf = (id: number): Promise<string> =>
  Promise.resolve(id === 1 ? "月の本" : "星の本");

async function collectTitles(ids: number[]): Promise<string[]> {
  const titles: string[] = [];
  for (const id of ids) {
    titles.push(await titleOf(id));
  }
  return titles;
}
collectTitles([1, 2]).then(console.log); // ["月の本", "星の本"]

async function stampReturn(): Promise<string> {
  await pause(100);
  return "返却済み";
}
stampReturn().then(console.log); // 返却済み
```

ループも一周ずつ待ちます。`Promise<void>` は待ったあとに使う値がない約束です。

<!-- ノート: pause は前のスライドで定義した関数です。 -->

---

<!-- _class: summary -->
# まとめ

await を一つずつ通ると、先の待ちが終わってから次の処理に進みます。

<!-- ノート: await を一つずつ通ると、先の待ちが終わってから次の処理に進みます。 -->
