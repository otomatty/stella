---
id: 2-1-3
title: 同時に待って、そろってから使う
takeaway: "複数の問い合わせを先に始め、await と Promise.all でそろった結果を受け取ります。"
introduces: []
requires: [async, await, Promise, Promise.resolve, Promise.all, new Promise, setTimeout, resolve, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-using-promises-20261209, SRC-mdn-js-promise-all-20261209, SRC-typescriptbook-asynchronous-promise, SRC-mdn-js-await-20261209, SRC-typescriptbook-asynchronous-await, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

<!-- _class: lead -->
# 2-1-3 同時に待って、そろってから使う

<!-- ノート: 2 つの分館の在庫を、同時に問い合わせて合計したい。 -->

---

# やりたいこと

2 つの分館の在庫を、同時に問い合わせて合計したい。本の番号の一覧から、全部の本を同時に取り寄せて、そろったら題名を並べたい。

<!-- ノート: 複数の待ちを同時に行い、結果を受け取るには、どう書けばよいでしょうか。 -->

---

# 覚えること

複数の問い合わせを先に始め、await と Promise.all でそろった結果を受け取ります。

<!-- ノート: 複数の問い合わせを先に始め、await と Promise.all でそろった結果を受け取ります。 -->

---

# 二つの照会を同時に待つ

```ts
const pause = (ms: number): Promise<void> =>
  new Promise<void>((resolve) => setTimeout(() => resolve(), ms));
const stockAt = async (branch: number): Promise<number> => {
  await pause(300);
  return branch === 1 ? 3 : 5;
};

async function sumTogether(): Promise<number> {
  const [a, b] = await Promise.all([stockAt(1), stockAt(2)]);
  return a + b;
}
const started = Date.now();
sumTogether().then((total) => {
  console.log(total, Date.now() - started); // 8 300（約 0.3 秒）
});
```

<!-- ノート: 順に待つと約六百ミリ秒だった例が、約三百ミリ秒になります。 -->

---

# 本の配列を受け取ってから集計する

```ts
type Book = { id: number; title: string; copies: number };
const findBook = (id: number): Promise<Book> =>
  Promise.resolve({ id, title: id === 1 ? "月の本" : "星の本", copies: id + 2 });

async function collectTogether(ids: number[]): Promise<Book[]> {
  const books = await Promise.all(ids.map((id) => findBook(id)));
  return books;
}
collectTogether([1, 2]).then((books) => {
  console.log(books.map((book) => book.title)); // ["月の本", "星の本"]
});

collectTogether([1, 2]).then((books) => {
  let total = 0;
  let mostCopies = 0;
  for (const book of books) {
    total += book.copies;
    if (book.copies > mostCopies) mostCopies = book.copies;
  }
  if (books.length > 0) console.log(mostCopies, total / books.length); // 4 3.5
});
```

`map` だけでは `books[0]?.title` に TS2339 が出ます。問12の解答例は `reduce` ですが、`for` 文で足して解けます。

<!-- ノート: 配列を受け取ってから、題名を読み、冊数を集計します。 -->

---

<!-- _class: summary -->
# まとめ

複数の問い合わせを先に始め、await と Promise.all でそろった結果を受け取ります。

<!-- ノート: 複数の問い合わせを先に始め、await と Promise.all でそろった結果を受け取ります。 -->
