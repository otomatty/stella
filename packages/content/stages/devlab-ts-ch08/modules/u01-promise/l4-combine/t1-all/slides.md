---
id: 1-4-1
title: すべて届くまで待ち、型の違う値は組で受け取る
takeaway: "Promise.all で全件の成功を待ち、届いた値を依頼した順に受け取ります。"
introduces: [Promise.all]
requires: [Promise, Promise.resolve, Promise.reject, new Promise, setTimeout, then, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-typescriptbook-asynchronous-promise]
---

<!-- _class: lead -->
# 1-4-1 すべて届くまで待ち、型の違う値は組で受け取る

<!-- ノート: 3 つの分館に同時に在庫を問い合わせ、全部の返事がそろってから集計したい。 -->

---

# 一斉に問い合わせる

3 つの分館に同時に在庫を問い合わせ、全部の返事がそろってから集計したい。同じ本の題名と冊数を別々に問い合わせ、2 つがそろったら 1 行にしたい。

<!-- ノート: 複数の約束が全部決まるまで待ち、型の違う値は別々の型のまま受け取るには、どう書けばよいでしょうか。 -->

---

# 覚えること

Promise.all で全件の成功を待ち、届いた値を依頼した順に受け取ります。

<!-- ノート: Promise.all で全件の成功を待ち、届いた値を依頼した順に受け取ります。 -->

---

# 分館の冊数を集める

```ts
function stockAt(branch: number): Promise<number> {
  const copies = [3, 2, 5][branch - 1] ?? 0;
  const ms = [300, 100, 200][branch - 1] ?? 0;
  return new Promise((resolve) => {
    setTimeout(() => resolve(copies), ms);
  });
}

const started = Date.now();
const slips = [stockAt(1), stockAt(2), stockAt(3)];
const stocks = Promise.all(slips);
stocks.then((counts) => {
  console.log(counts, Date.now() - started);
  // [3, 2, 5]、約 0.3 秒
});
```

同時に問い合わせると、約 0.3 秒で `[3, 2, 5]` がそろいます。1 館でも断れば全体が失敗します。冊数を合計する問14は `for` 文で足せます。

<!-- ノート: 返事は順不同で届きますが、配列からは依頼した順に読めます。 -->

---

# 題名と冊数を組で受け取る

```ts
function stockAt(branch: number): Promise<number> {
  const copies = [3, 2, 5][branch - 1] ?? 0;
  const ms = [300, 100, 200][branch - 1] ?? 0;
  return new Promise((resolve) => {
    setTimeout(() => resolve(copies), ms);
  });
}

const findTitle = (id: number) =>
  Promise.resolve(id === 1 ? "月の本" : "題名不明");
const catalog = Promise.all([findTitle(1), stockAt(1)]);
catalog.then(([title, copies]) => {
  console.log(title, copies); // 月の本 3
});
```

最初に題名、2 つ目に冊数が届きます。`[title, copies]` の分割代入で、それぞれを別の変数に入れます。

<!-- ノート: 問い合わせた順に、題名の「月の本」と冊数の 3 を受け取ります。 -->

---

<!-- _class: summary -->
# まとめ

Promise.all で全件の成功を待ち、届いた値を依頼した順に受け取ります。

<!-- ノート: Promise.all で全件の成功を待ち、届いた値を依頼した順に受け取ります。 -->
